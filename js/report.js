/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 janavduraikkannan and Linguae contributors */
/* ---------- Settings (the gear in the top bar) and "Report a problem" ----------
   Nothing here ever sends anything by itself. A report leaves the browser only when a student presses "Send report" in the
   confirmation, which lists what is sent and shows the exact data. The one setting turns the button off for good.
   The setting is the GLOBAL key "reports" (js/core.js): saved in this browser, synced into the account, shared by the
   sister sites, and when the browser and the account disagree the account wins (applyRemote in js/sync.js).
   check.js calls reportButton() on a wrong translation. The Worker that receives reports is in reports/. */
var REPORT_URL='https://verba-reports.janav-durai.workers.dev/report';
const reportsOn=()=>store.get('reports',true)!==false;

/* Copy a value as plain JSON only: no functions, DOM nodes or loops, with sizes capped. */
function plainJSON(v,depth,seen){
  depth=depth||0;seen=seen||new WeakSet();
  if(v===null||typeof v==='boolean')return v;
  if(typeof v==='number')return isFinite(v)?v:null;
  if(typeof v==='string')return v.length>2000?v.slice(0,2000)+'…':v;
  if(typeof v!=='object'||depth>5||seen.has(v)||(typeof Node!=='undefined'&&v instanceof Node))return undefined;
  seen.add(v);
  if(Array.isArray(v))return v.slice(0,80).map(x=>{const y=plainJSON(x,depth+1,seen);return y===undefined?null:y});
  const o={};Object.keys(v).slice(0,60).forEach(k=>{const y=plainJSON(v[k],depth+1,seen);if(y!==undefined)o[k]=y});
  return o;
}
/* Everything useful about one question, as it stands right now. Never the account key, username or AI key. */
function reportSnapshot(qq){
  const c=ctxOf(qq),rep=qq.rep||{},ai=rep.ai,tr=qq.aiTrace||null;
  const verdict=x=>x?(x.ok?'accepted':'rejected'):'no verdict';
  const summary='Built-in checker: '+verdict(rep.builtin)+(rep.builtin&&rep.builtin.essential?' (a macron mattered)':'')+'. AI: '
    +(ai?verdict(ai)+(ai.reason?' ('+ai.reason+')':''):rep.aiErr?'failed ('+rep.aiErr+')':'not asked')+'. '+(rep.counted?'Counted as correct.':'Counted as wrong.');
  const d={
    v:1,site:SITE.id,page:typeof tab==='string'?tab:'',
    question:{shown:c.src,modelAnswer:c.model,direction:qq.mode,topic:plainJSON(qq.topic),vocab:c.vocab,tokens:plainJSON(qq.tokens),raw:plainJSON(qq)},
    answer:{submitted:qq.submitted||'',result:qq.result||''},
    grading:{summary,builtin:plainJSON(rep.builtin),ai:plainJSON(ai),aiError:rep.aiErr||'',aiReply:plainJSON(tr),leaked:!!qq.leaked,feedbackShown:rep.feedback||''},
    tutorChat:plainJSON((qq.chat||[]).filter(x=>!x.pending).map(x=>({q:x.q,a:x.a,afterAnswer:!!x.after,draft:x.draft,judgedLeading:x.leading,edit:x.edit}))),
  };
  for(const k of['raw','tutorChat','tokens']){ // the Worker refuses anything over about 28,000 characters: drop the bulkiest parts first
    if(JSON.stringify(d).length<=26000)break;
    if(k==='tutorChat')delete d.tutorChat;else delete d.question[k];
  }
  return d;
}
const reportBody=(qq,note)=>({site:SITE.id,mode:qq.mode||'',topic:(qq.topic&&qq.topic.name)||'',note:note||'',data:reportSnapshot(qq)});

function reportDialog(){
  let d=$('reportdlg');if(d)return d;
  d=document.createElement('dialog');d.className='acct reportdlg';d.id='reportdlg';d.setAttribute('aria-labelledby','repTitle');
  d.innerHTML=`<button class="x" type="button" id="repClose" aria-label="Close">×</button>
  <h2 id="repTitle">Report a problem with this question</h2>
  <p>If ${esc(SITE.name)} graded this wrongly, or the sentence, vocabulary or grammar looks off, you can send a copy of this one question to the person who runs ${esc(SITE.name)}, so they can look at it and fix it.</p>
  <p><b>What gets sent:</b> the sentence, your answer, the site’s answer, how the built-in checker and the AI graded it (including the AI’s own reply), any questions you asked the tutor about this sentence, and the note below.</p>
  <p><b>What never gets sent:</b> your name, username, account key or AI key. ${esc(SITE.name)} doesn’t save your IP address.</p>
  <p><b>Nothing is sent unless you press “Send report”.</b> Reports are kept for up to 90 days and are only read by the person who runs ${esc(SITE.name)}. This button can be turned off in Settings (the gear at the top).</p>
  <label for="repNote"><b>What looks wrong?</b> (optional)</label>
  <textarea id="repNote" maxlength="500" rows="3" placeholder="For example: my answer means the same thing, or this word is wrong"></textarea>
  <details class="repdet"><summary>Show exactly what will be sent</summary><pre id="repPreview"></pre></details>
  <p class="msg" id="repMsg" role="status"></p>
  <div class="row"><button class="btn" type="button" id="repSend">Send report</button><button class="btn quiet" type="button" id="repCancel">Cancel</button></div>`;
  document.body.appendChild(d);
  const close=()=>d.close();
  $('repClose').addEventListener('click',close);$('repCancel').addEventListener('click',close);
  $('repNote').addEventListener('input',()=>{if(d._q)$('repPreview').textContent=JSON.stringify(reportBody(d._q,$('repNote').value.trim()),null,2)});
  $('repSend').addEventListener('click',sendReport);
  return d;
}
function openReport(qq){
  const d=reportDialog();d._q=qq;
  $('repNote').value='';$('repNote').disabled=false;$('repMsg').textContent='';$('repMsg').className='msg';
  $('repSend').hidden=false;$('repSend').disabled=false;$('repCancel').textContent='Cancel';
  $('repPreview').textContent=JSON.stringify(reportBody(qq,''),null,2);
  d.showModal();$('repNote').focus();
}
async function sendReport(){
  const d=$('reportdlg'),qq=d._q,msg=$('repMsg');if(!qq)return;
  const body=JSON.stringify(reportBody(qq,$('repNote').value.trim()));
  $('repSend').disabled=true;msg.className='msg';msg.textContent='Sending…';
  let ok=false,why='';
  try{
    // text/plain keeps this a simple request (no CORS preflight); the Worker reads the body as JSON either way
    const r=await fetch(REPORT_URL,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=UTF-8'},body});
    if(r.ok)ok=true;else why=r.status===429?'Too many reports were sent just now. Please try again in a minute.':r.status===413||r.status===400?'This report couldn’t be accepted.':'The report server returned error '+r.status+'.';
  }catch(e){why='The report server couldn’t be reached.'}
  if(ok){
    qq.reported=true;msg.className='msg ok';msg.textContent='Thank you! Your report was sent.';
    $('repSend').hidden=true;$('repNote').disabled=true;$('repCancel').textContent='Close';
    const b=$('reportbtn');if(b&&qq===q){b.textContent='Reported. Thank you!';b.disabled=true}
  }else{msg.className='msg bad';msg.textContent=why+' Nothing was saved. You can try again.';$('repSend').disabled=false}
}
/* check.js: add the button to the feedback line of a wrong answer (only when the setting allows it) */
function reportButton(li,qq){
  if(!li||!reportsOn())return;
  const b=document.createElement('button');b.type='button';b.className='btn quiet';b.id='reportbtn';
  if(qq.reported){b.textContent='Reported. Thank you!';b.disabled=true}
  else{b.textContent='Report a problem with this question';b.addEventListener('click',()=>openReport(qq))}
  li.appendChild(document.createElement('br'));li.appendChild(b);
}

/* ---------- Settings dialog ---------- */
function settingsDialog(){
  let d=$('settingsdlg');if(d)return d;
  d=document.createElement('dialog');d.className='acct settingsdlg';d.id='settingsdlg';d.setAttribute('aria-labelledby','setTitle');
  d.innerHTML=`<button class="x" type="button" id="setClose" aria-label="Close">×</button>
  <h2 id="setTitle">Settings</h2>
  <label class="setrow"><input type="checkbox" id="setReports"><span><b>Show the “Report a problem” button</b> when an answer is marked wrong</span></label>
  <p class="hint">With this on, you get the choice to send a copy of one question to the person who runs ${esc(SITE.name)}, so they can find and fix mistakes. It is on by default only so that you have that choice: <b>nothing is ever sent unless you press “Send report” and confirm</b>. Turn it off and the button never appears.</p>
  <p class="hint" id="setSaved"></p>`;
  const ai=$('aiDet');if(ai){ai.hidden=false;d.querySelector('#setSaved').before(ai)} // everything about AI lives here, in the AI dropdown (markup is in index.html so js/keys.js can find it)
  document.body.appendChild(d);
  $('setClose').addEventListener('click',()=>d.close());
  $('setReports').addEventListener('change',e=>{store.set('reports',e.target.checked);settingsUI()});
  return d;
}
function settingsUI(){
  if(!$('settingsdlg'))return;
  $('setReports').checked=reportsOn();
  $('setSaved').textContent=acct&&acct.key?'Saved in this browser and in your account, so it follows you to other devices. If the two ever disagree, your account’s choice is used.':'Saved in this browser. If you sign in to an account, it is saved there too, and the account’s choice is used if the two disagree.';
}
$('setbtn').addEventListener('click',()=>{settingsDialog().showModal();settingsUI();$('setReports').focus()});
