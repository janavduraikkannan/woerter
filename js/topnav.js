/* SPDX-License-Identifier: AGPL-3.0-or-later
 * Copyright (C) 2026 janavduraikkannan and Linguae contributors */
/* ---------- Top row: the language-site menu, links to the ranks page, and squircles that also work in Safari ---------- */
(function(){
  /* Every Linguae site, in menu order. The menu is the same on all of them; the current site is marked. */
  const SITES=[
    {id:'linguae',name:'Linguae',lang:'All languages',icon:'sparkles',href:'../linguae/'},
    {id:'verba',name:'Verba',lang:'Latin',icon:'greek-temple',href:'../verba/'},
    {id:'palabras',name:'Palabras',lang:'Español',icon:'guitar',href:'../palabras/'},
    {id:'mots',name:'Mots',lang:'Français',icon:'quill-ink',href:'../mots/'},
    {id:'woerter',name:'Wörter',lang:'Deutsch',icon:'castle',href:'../woerter/'}
  ];
  const btn=document.getElementById('sitebtn'),menu=document.getElementById('sitemenu');
  menu.innerHTML=SITES.map((s,i)=>`${i===1?'<hr>':''}<a href="${s.href}"${s.id===SITE.id?' aria-current="page"':''}><svg class="gi" aria-hidden="true"><use href="#gi-${s.icon}"/></svg><span>${s.name}</span><small>${s.lang}</small></a>`).join('');
  const setOpen=o=>{menu.hidden=!o;btn.setAttribute('aria-expanded',o)};
  btn.addEventListener('click',e=>{e.stopPropagation();setOpen(menu.hidden)});
  document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setOpen(false);btn.focus()}});
  menu.addEventListener('focusout',e=>{if(!menu.hidden&&e.relatedTarget&&!menu.contains(e.relatedTarget)&&e.relatedTarget!==btn)setOpen(false)});

  /* Level, XP and streak open the ranks page. */
  ['hudStreak','hudLevel','hudXPchip'].forEach(id=>{const el=document.getElementById(id);
    const go=()=>{page.inside=true;location.hash='ranks'};
    el.addEventListener('click',go);
    el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target===el){e.preventDefault();go()}})});

  /* Squircles. Browsers with CSS corner-shape draw them natively; the rest (Safari today) get the same shape from an
     SVG outline behind the element and a clip-path on the element itself. */
  if(window.CSS&&CSS.supports('corner-shape','squircle'))return;
  const NS='http://www.w3.org/2000/svg',K=.28;
  const path=(w,h,r,x=0,y=0)=>{const c=Math.min(r*1.55,w/2,h/2),k=c*K,X=x+w,Y=y+h,l=x,t=y;
    return`M${l+c} ${t}H${X-c}C${X-k} ${t} ${X} ${t+k} ${X} ${t+c}V${Y-c}C${X} ${Y-k} ${X-k} ${Y} ${X-c} ${Y}H${l+c}C${l+k} ${Y} ${l} ${Y-k} ${l} ${Y-c}V${t+c}C${l} ${t+k} ${l+k} ${t} ${l+c} ${t}Z`};
  const draw=el=>{const w=el.offsetWidth,h=el.offsetHeight;if(!w)return;
    const r=parseFloat(getComputedStyle(el).getPropertyValue('--sqr'))||14;
    el.style.clipPath=`path('${path(w,h,r)}')`;
    const s=el.previousElementSibling;s.setAttribute('width',w+4);s.setAttribute('height',h+4);
    s.querySelector('.sh').setAttribute('d',path(w+4,h+4,r+2,2,2));
    s.querySelector('.ol').setAttribute('d',path(w+4,h+4,r+2,0,0))};
  const clipOnly=el=>{const w=el.offsetWidth,h=el.offsetHeight;if(w)el.style.clipPath=`path('${path(w,h,parseFloat(el.dataset.sqclip)||12)}')`};
  const ro=window.ResizeObserver?new ResizeObserver(es=>es.forEach(e=>draw(e.target))):null;
  document.querySelectorAll('.sq').forEach(el=>{
    el.classList.add('sqjs');
    /* the clip-path would cut off an outline drawn inside the element, so the outline and shadow live in a sibling layer */
    const w=document.createElement('span'),s=document.createElementNS(NS,'svg');w.className='sqw';
    s.setAttribute('class','sqbg');s.setAttribute('aria-hidden','true');s.innerHTML='<path class="sh"/><path class="ol"/>';
    el.replaceWith(w);w.append(s,el);
    ro?ro.observe(el):draw(el)});
  document.querySelectorAll('[data-sqclip]').forEach(el=>{ro?new ResizeObserver(()=>clipOnly(el)).observe(el):clipOnly(el)});
})();
