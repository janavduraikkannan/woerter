/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 janavduraikkannan and Linguae contributors */
/* ---------- Settings (the gear in the top bar) ----------
   Everything about the AI lives here, in the AI dropdown. Its markup is in index.html so js/keys.js can find it. */
function settingsDialog(){
  let d=$('settingsdlg');if(d)return d;
  d=document.createElement('dialog');d.className='acct settingsdlg';d.id='settingsdlg';d.setAttribute('aria-labelledby','setTitle');
  d.innerHTML=`<button class="x" type="button" id="setClose" aria-label="Close">×</button>
  <h2 id="setTitle">Settings</h2>`;
  const ai=$('aiDet');if(ai){ai.hidden=false;d.appendChild(ai)}
  document.body.appendChild(d);
  $('setClose').addEventListener('click',()=>d.close());
  return d;
}
$('setbtn').addEventListener('click',()=>{settingsDialog().showModal();const a=$('aiDet'),f=a&&a.querySelector('summary');if(f)f.focus()});
