/* SPDX-License-Identifier: AGPL-3.0-or-later AND CC-BY-SA-4.0
 * Copyright (C) 2026 janavduraikkannan and Linguae contributors */
/* ---------- Wörter's Practice Test mode: the pages it lists, the study guide, and the verb test with its answer checker ----------
   The mechanics (the tab, the page, check-as-you-go or check-at-the-end, the AI explanations) are in js/tests.js, which is the same on
   every practice site. This file holds what is specific to German.

   PTESTS.groups   the groups the tab lists; each page is {id, kind:'test'|'guide', title, blurb}
   PTESTS.guide    id → the study guide page, as HTML
   PTESTS.tests    id → {title, intro, bank(), make(), grade(q, raw, strict), tutor, rules, describe(q)}
   Everything is inside one function so none of these names clash with the rest of the site. */
const PTESTS=(function(){
  /* ================= The verbs and the conjugation engine ================= */
  const PAST_STYLE='past';
  const TENSE_NAME={pres:'present (Präsens)',fut:'future (Futur I)',imp:'simple past (Präteritum)'};
  /* stem: the present stem; pstem: the stem for du and er/sie/es when it changes; ei: adds an e (arbeitest); prat: 'weak' (stem + te) or the strong past stem */
  const VERBS=[
    {inf:'spielen',kind:'weak verb',gloss:'to play',base:'play',s3:'plays',ing:'playing',past:'played',stem:'spiel',weak:true},
    {inf:'arbeiten',kind:'weak verb',gloss:'to work',base:'work',s3:'works',ing:'working',past:'worked',stem:'arbeit',weak:true,ei:true},
    {inf:'sprechen',kind:'strong verb',gloss:'to speak',base:'speak',s3:'speaks',ing:'speaking',past:'spoke',stem:'sprech',pstem:'sprich',prat:'sprach'},
    {inf:'fahren',kind:'strong verb',gloss:'to drive, go',base:'drive',s3:'drives',ing:'driving',past:'drove',stem:'fahr',pstem:'fähr',prat:'fuhr'},
    {inf:'gehen',kind:'strong verb',gloss:'to go, walk',base:'go',s3:'goes',ing:'going',past:'went',stem:'geh',prat:'ging'},
    {inf:'kommen',kind:'strong verb',gloss:'to come',base:'come',s3:'comes',ing:'coming',past:'came',stem:'komm',prat:'kam'},
    {inf:'sein',kind:'irregular verb',gloss:'to be',base:'be',ing:'being',pres:['bin','bist','ist','sind','seid','sind'],prae:['war','warst','war','waren','wart','waren'],
      enPres:['am','are','is','are','are','are'],enImp:['was','were','was','were','were','were']},
    {inf:'haben',kind:'irregular verb',gloss:'to have',base:'have',s3:'has',ing:'having',pres:['habe','hast','hat','haben','habt','haben'],prae:['hatte','hattest','hatte','hatten','hattet','hatten'],
      noProg:true,enImp:Array(6).fill('had')}
  ];
  const E=['e','st','t','en','t','en'],E_EI=['e','est','et','en','et','en'];
  const WERDEN=['werde','wirst','wird','werden','werdet','werden'];
  const WEAK_P=['te','test','te','ten','tet','ten'],STRONG_P=['','st','','en','t','en'];
  function variants(v,t,p){
    if(t==='fut')return[[[WERDEN[p],'t'],[' ',''],[v.inf,'s']]];
    if(t==='pres'){
      if(v.pres)return[[[v.pres[p],'']]];
      const st=v.pstem&&(p===1||p===2)?v.pstem:v.stem;
      return[[[st,'s'],[(v.ei?E_EI:E)[p],'e']]];
    }
    if(v.prae)return[[[v.prae[p],'']]];
    if(v.weak)return[[[v.stem,'s'],[(v.ei?'e':'')+WEAK_P[p],'t']]];
    return[[[v.prat,'s'],[STRONG_P[p],'e']]];
  }
  /* a form is a list of [text, role] pieces: s stem, e ending, t tense sign, '' plain; every accepted spelling is a "variant" */
  const join=segs=>segs.map(x=>x[0]).join('');
  const forms=(v,t,p)=>variants(v,t,p).map(join);

  /* ================= Making a test ================= */
  const PERSON=['I','you (sing.)','he/she','we','you all','they'];
  const AM=['am','are','is','are','are','are'],WAS=['was','were','was','were','were','were'];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  function english(v,t,p){
    const s=p===2?pick(['he','she']):PERSON[p];
    if(t==='pres'){
      if(v.enPres)return s+' '+v.enPres[p];
      return v.noProg||Math.random()<.5?s+' '+(p===2?v.s3:v.base):s+' '+AM[p]+' '+v.ing;
    }
    if(t==='fut')return s+' will '+(v.enFut||v.base);
    if(v.enImp)return s+' '+v.enImp[p];
    return PAST_STYLE==='past'?s+' '+v.past:s+' '+WAS[p]+' '+v.ing;
  }
  const label=(t,p)=>TENSE_NAME[t]+', “'+PERSON[p]+'”';
  /* 18 questions: every person in every tense once, with the verbs shuffled so each is used before any repeats */
  function make(){
    const slots=[];
    ['pres','fut','imp'].forEach(t=>{for(let p=0;p<6;p++)slots.push([t,p])});
    const pool=shuffle(VERBS.concat(VERBS,VERBS));
    return shuffle(slots).map(([t,p])=>{const v=pool.pop();return{v,t,p,en:english(v,t,p),answers:forms(v,t,p)}});
  }

  /* ================= Checking an answer (code only; the AI never decides) ================= */
  /* the subject pronoun is optional; umlauts are checked, but ae/oe/ue and a missing umlaut only count as a small slip */
  const clean=s=>(s||'').normalize('NFC').toLowerCase().replace(/[^a-zäöüß ]/g,'').trim().replace(/\s+/g,' ')
    .replace(/^(ich|du|er|sie|es|wir|ihr)\s+(?=\S)/,'');
  const bare=s=>s.replace(/ä|ae/g,'a').replace(/ö|oe/g,'o').replace(/ü|ue/g,'u').replace(/ß/g,'ss');
  /* which forms of this verb the student's spelling actually is, so the note can say what they wrote instead */
  function diagnose(q,raw){
    const b=bare(clean(raw)),hits=[];
    ['pres','fut','imp'].forEach(t=>{for(let p=0;p<6;p++){if(forms(q.v,t,p).some(f=>bare(f)===b))hits.push(label(t,p))}});
    return hits;
  }
  function grade(q,raw,strict){
    const c=clean(raw);
    if(!c)return{status:'bad',note:'No answer.'};
    if(q.answers.includes(c))return{status:'ok'};
    if(q.answers.some(a=>bare(a)===bare(c)))return{status:strict?'bad':'warn',note:'Right letters, but check the umlauts.'};
    const hits=diagnose(q,raw);
    return{status:'bad',note:hits.length?'That spelling is the '+hits.join(' or ')+' form of '+q.v.inf+'.':'That isn’t a form of '+q.v.inf+' in these tenses.'};
  }

  /* ================= What the AI is told ================= */
  const RULES=[
    'Subject pronouns: ich, du, er / sie / es, wir, ihr, sie. The student may leave the pronoun out; only the verb form is graded.',
    'Present of regular verbs: drop -en and add -e, -st, -t, -en, -t, -en (spiele, spielst, spielt, spielen, spielt, spielen). Stems ending in -t or -d add an extra e: arbeitest, arbeitet, arbeitet (du, er, ihr).',
    'Stem-changing verbs change the vowel only in du and er / sie / es: sprechen (spreche, sprichst, spricht, sprechen, sprecht, sprechen), fahren (fahre, fährst, fährt, fahren, fahrt, fahren).',
    'Irregular present: sein (bin, bist, ist, sind, seid, sind), haben (habe, hast, hat, haben, habt, haben).',
    'Future (Futur I): the present of werden (werde, wirst, wird, werden, werdet, werden) plus the infinitive at the end: ich werde spielen. The student writes the two words.',
    'Simple past (Präteritum), weak verbs: stem + te + -, -st, -, -n, -t, -n (spielte, spieltest, spielte, spielten, spieltet, spielten; arbeitete, arbeitetest ...). Strong verbs change the stem and have no -te: sprach, fuhr, ging, kam + -, -st, -, -en, -t, -en (sprach, sprachst, sprach, sprachen, spracht, sprachen). The ich and er / sie / es forms are the same.',
    'Irregular simple past: sein (war, warst, war, waren, wart, waren), haben (hatte, hattest, hatte, hatten, hattet, hatten).'
  ].join('\n');
  const describe=(q,n,raw,note)=>({n,english:q.en,verb:q.v.inf+' ('+q.v.kind+')',target:label(q.t,q.p),student:raw||'(blank)',correct:q.answers.join(' or '),checker:note});

  const bank=()=>VERBS.map(v=>`<div><b class="la">${v.inf}</b> <i>(${v.gloss})</i></div>`).join('');

  const tests={
    pfi:{
      title:'Present, future & simple past practice test',
      intro:'Write the German for each phrase; the verb to use is shown beside it. Your answers are graded by code, and the AI then explains anything you missed.',
      bankTitle:'Verbs on this test',
      tutor:'You are a friendly German tutor. A student took a practice test on the present, future and simple past tenses.',
      rules:RULES,
      bank,make,grade,describe,hint:q=>q.v.inf+', '+({pres:'present',fut:'future',imp:'simple past'})[q.t]
    }
  };

  /* ================= The study guide ================= */
  const persons=['ich','du','er / sie / es','wir','ihr','sie'];
  const seg=([text,role])=>text?(role?`<span class="pt-${role}">${text}</span>`:text):'';
  const form=segs=>segs.map(seg).join('');
  const cell=(v,t,p)=>`<td class="f">${variants(v,t,p).map(form).join('<span class="or">or</span>')}</td>`;
  const byInf=inf=>VERBS.find(v=>v.inf===inf);
  /* one table: a tense, with a column per verb */
  function table(t,infs){
    const vs=infs.map(byInf);
    return`<div class="ptscroll"><table${vs.length<4?` class="narrow${vs.length}"`:''}><thead><tr><th></th>${vs.map(v=>`<th>${v.inf}<small>${v.head||v.gloss}</small></th>`).join('')}</tr></thead><tbody>`+
      persons.map((n,p)=>`<tr><th scope="row">${n}</th>${vs.map(v=>cell(v,t,p)).join('')}</tr>`).join('')+`</tbody></table></div>`;
  }
  const L=s=>`<i class="la">${s}</i>`;
  const note=(h,body)=>`<aside class="ptnote"><b>${h}</b>${body}</aside>`;
  const guide=()=>`
<header class="pthero">
  <p class="lkick">Study guide · German</p>
  <h1>Present, future &amp; simple past verbs</h1>
  <p class="lblurb">Every form on the test is built from a stem and an ending, or from werden plus the infinitive. Learn what each tense adds and you can build any verb.</p>
  <div class="ptanat" role="img" aria-label="spiel, te, n: we played">
    <div><span class="pt-s">spiel</span><small>stem</small></div><div><span class="pt-t">te</span><small>past sign</small></div><div><span class="pt-e">n</span><small>ending</small></div>
    <p>wir spielten: we played</p>
  </div>
  <nav class="ptjump" aria-label="Sections">${[['build','Building a form'],['present','Present'],['future','Future'],['past','Simple past'],['irregular','Sein &amp; haben'],['english','English to German'],['traps','Traps']].map(([id,n])=>`<a href="#" data-jump="pt-${id}">${n}</a>`).join('')}</nav>
</header>

<section id="pt-build"><h2>Building any form</h2>
  <div class="ptpanel"><ol class="ptsteps">
    <li>Look at the <b>infinitive</b>: is it weak (${L('spielen')}), strong (${L('sprechen')}, ${L('fahren')}, ${L('gehen')}, ${L('kommen')}), or ${L('sein')} / ${L('haben')}?</li>
    <li>Pick the <b>tense</b> from the English: simple (${L('I play')}) is present, ${L('will')} is future, and a plain past (${L('I played')}) is the simple past on this test.</li>
    <li>Build it: <b class="pt-s">stem</b> + <b class="pt-t">past sign</b> (past only) + <b class="pt-e">ending</b>, or ${L('werden')} + infinitive for the future.</li>
  </ol></div>
  <p class="ptlegend"><span class="pt-s">stem</span><span class="pt-t">past sign / werden</span><span class="pt-e">ending</span></p>
  <p>On the test you can write just the verb (${L('spielen')}) or the pronoun too (${L('wir spielen')}); both are graded the same way.</p>
</section>

<section id="pt-present"><h2>Present tense</h2>
  <p class="sub">“I play, I am playing.” German has one present for both.</p>
  ${table('pres',['spielen','arbeiten','sprechen','fahren'])}
  ${note('Two things change the du / er forms.',`<p>A stem ending in ${L('-t')} adds an ${L('e')}: ${L('du arbeitest, er arbeitet')}. Some strong verbs change their vowel in ${L('du')} and ${L('er / sie / es')} only: ${L('sprichst, spricht')}, ${L('fährst, fährt')}. ${L('Ihr')} and ${L('wir')} keep the plain stem.</p>`)}
</section>

<section id="pt-future"><h2>Future tense (Futur I)</h2>
  <p class="sub">“I will play.” The present of ${L('werden')}, and the infinitive goes last.</p>
  ${table('fut',['spielen','sprechen','gehen'])}
  <div class="ptpanel"><p>Only ${L('werden')} changes with the person; the infinitive never does. ${L('Du wirst')} and ${L('er wird')} have an ${L('i')}, not an ${L('e')}.</p></div>
</section>

<section id="pt-past"><h2>Simple past (Präteritum)</h2>
  <p class="sub">“I played, I went.” Weak verbs add <b class="pt-t">te</b>; strong verbs change their stem.</p>
  <div class="pttwo">
    <div class="ptpanel"><h3>Weak: stem + te + ending</h3>
      <p class="ptrecipe"><span class="pt-s">spiel</span><span class="pt-t">te</span><span class="pt-e">st</span> <span class="plus">=</span> spieltest</p>
      <p class="ptrecipe"><span class="pt-s">arbeit</span><span class="pt-t">ete</span><span class="pt-e">n</span> <span class="plus">=</span> arbeiteten</p></div>
    <div class="ptpanel"><h3>Strong: new stem + ending</h3>
      <p class="ptrecipe"><span class="pt-s">sprach</span><span class="pt-e">st</span> <span class="plus">=</span> sprachst</p>
      <p class="ptrecipe"><span class="pt-s">ging</span><span class="pt-e">en</span> <span class="plus">=</span> gingen</p></div>
  </div>
  ${table('imp',['spielen','arbeiten','sprechen','fahren','gehen','kommen'])}
  ${note('Ich and er / sie / es are identical in the past.',`<p>${L('ich spielte, er spielte')}, ${L('ich sprach, er sprach')}. Strong verbs add nothing to those two forms.</p>`)}
</section>

<section id="pt-irregular"><h2>Sein and haben</h2>
  <p class="sub">Learn these by heart in all three tenses.</p>
  <h3>Present</h3>${table('pres',['sein','haben'])}
  <h3>Future</h3>${table('fut',['sein','haben'])}
  <h3>Simple past</h3>${table('imp',['sein','haben'])}
</section>

<section id="pt-english"><h2>Reading the English</h2>
  <p class="sub">The English wording tells you the tense before you write a letter. On this test a plain past (${L('I played')}) means the simple past.</p>
  <div class="ptscroll"><table class="plain"><thead><tr><th>English looks like</th><th>Tense</th><th>Example</th></tr></thead><tbody>
    <tr><td>I play, I am playing</td><td>present</td><td class="f">ich spiele</td></tr>
    <tr><td>will ___</td><td>future</td><td class="f">wir werden gehen</td></tr>
    <tr><td>played, went, was</td><td>simple past</td><td class="f">sie sprachen</td></tr>
  </tbody></table></div>
  <p>Then match the subject to the ending: <b>you (sing.)</b> is ${L('du')}, <b>you all</b> is ${L('ihr')}, <b>he / she</b> is ${L('er / sie')}, <b>they</b> is ${L('sie')}.</p>
</section>

<section id="pt-traps"><h2>Easy points to lose</h2>
  <ul class="pttraps">
    <li><b>The future needs two words.</b> ${L('ich werde spielen')}, not ${L('ich spiele werden')}.</li>
    <li><b>Strong verbs have no -te in the past.</b> ${L('er sprach')}, not ${L('er sprechte')}.</li>
    <li><b>The vowel change is only in du and er / sie / es.</b> ${L('du sprichst, wir sprechen')}; ${L('du fährst, wir fahren')}.</li>
    <li><b>Stems in -t add an e.</b> ${L('du arbeitest')}, ${L('ihr arbeitet')}, ${L('er arbeitete')}.</li>
    <li><b>${L('ich / er')} are the same in the past, but never in the present.</b> ${L('ich spreche')} but ${L('er spricht')}.</li>
    <li><b>Umlauts count.</b> ${L('fährst')} is not ${L('fahrst')}. If you cannot type ä, write ${L('ae')}; either counts as a small slip unless you turn on the strict option.</li>
    <li><b>${L('sie')} means “they”, “she” and “you” (formal).</b> The verb ending shows which: ${L('sie spielen')} (they), ${L('sie spielt')} (she).</li>
  </ul>
</section>`;

  return{
    groups:[{
      id:'pfi',title:'Present, future & simple past verbs',blurb:'German verb test',
      pages:[
        {id:'pfi-test',kind:'test',test:'pfi',title:'Practice Test',blurb:'18 phrases to write in German: every person in the present, future and simple past'},
        {id:'pfi-guide',kind:'guide',title:'Study Guide',blurb:'How each form is built, with the irregular verbs and the traps to avoid'}
      ]}],
    guide:{'pfi-guide':guide},
    tests,
    /* exposed so the checker can be tested without a browser */
    _engine:{forms,make,grade,VERBS}
  };
})();
