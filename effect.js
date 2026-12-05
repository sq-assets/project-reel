/* phones: keep the screen height steady while the browser bar shows/hides, so the reel doesn't resize mid-scroll */
var __rlVH=(()=>{let w=innerWidth,h=innerHeight;const touch=matchMedia('(hover:none)').matches;return()=>{if(!touch||innerWidth!==w){w=innerWidth;h=innerHeight}return h}})();
/* Project Reel by Kill Vanilla Studio: https://github.com/sq-assets/project-reel */
document.querySelectorAll('.reel').forEach(async row=>{
  const SMOOTH=.12;
  const ds=row.dataset,sec=row.closest('.page-section');if(!sec)return;
  /* intros typed in the Code Block: <p data-for="about bea">text</p> */
  const INTRO={};row.querySelectorAll('[data-for]').forEach(e=>{INTRO[e.dataset.for.trim().toLowerCase()]=e.textContent.trim()});
  const num=(v,d)=>{const n=parseFloat(v);return isNaN(n)?d:n};
  const clamp=(v,a=0,b=1)=>Math.min(Math.max(v,a),b);
  const esc=s=>String(s||'').replace(/&amp;/g,'&').replace(/&#39;|&rsquo;/g,'’').replace(/&quot;/g,'"').replace(/<[^>]+>/g,'').trim();
  const isMob=()=>innerWidth<(num(ds.mobileBreak,768))||matchMedia('(hover:none)').matches;
  const MSCROLL=(ds.mobile||'swipe').toLowerCase()==='scroll';let ph=false;
  let items=[];
  try{const r=await fetch(ds.collection+(ds.collection.includes('?')?'&':'?')+'format=json');items=(await r.json()).items||[]}catch(e){return}
  if((ds.order||'newest')==='oldest')items.reverse();
  items=items.filter(i=>i.assetUrl).slice(0,num(ds.max,12));const ORIG=items.length;
  /* data-repeat="2": run the set through more than once before the page moves on */
  {const rep=Math.max(1,Math.round(num(ds.repeat,1)));if(rep>1)items=Array.from({length:rep},()=>items).flat()}
  if(!items.length)return;
  const on=k=>(ds[k]||'').toLowerCase()==='on',off=k=>(ds[k]||'').toLowerCase()==='off';
  const INFO=(ds.info||'hover').toLowerCase(),LINK=!off('link'),NEWTAB=on('linkNewTab');
  const FIT=(ds.fit||'block').toLowerCase()==='section'?'section':'block',BLEED=on('bleed');
  const host=FIT==='block'?(row.closest('.fe-block')||row.parentElement):sec;if(FIT==='block')host.classList.add('rl-host');
    const PAT=[0,.7,.3,1,.15,.55,.85,.4];
  /* click an image: it grows to fill the screen, then the post opens (post.js picks it up) */
  const OPEN0=(ds.open||'grow').toLowerCase(),HEARTOPEN=OPEN0==='heart',OPEN=HEARTOPEN?'grow':OPEN0,GMS=num(ds.growSpeed,1400);let growing=0;
  const HEART="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 90'%3E%3Cpath d='M50 88C20 66 2 49 2 28 2 13 13 2 27 2c10 0 18 6 23 14C55 8 63 2 73 2c14 0 25 11 25 26 0 21-18 38-48 60z'/%3E%3C/svg%3E\")";
  const grow=(fr,im,it,url)=>{if(growing)return;growing=1;
    const r=fr.getBoundingClientRect(),big=IMGS[(it.title||'').trim().toLowerCase()]||it.assetUrl.split('?')[0]+'?format=2500w';
    /* data-heart-photo="meet bea" + data-heart-fill="#E8A6D6": only those titles show their photo in the heart; the rest open in a solid-colour heart */
    const tl=(it.title||'').trim().toLowerCase(),PH=(ds.heartPhoto||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean),FILL=HEARTOPEN&&PH.length&&!PH.includes(tl)?(ds.heartFill||'#E8A6D6'):'';
    if(FILL)try{sessionStorage.setItem('rl-arrive-fill',JSON.stringify({url:new URL(url,location.href).pathname,c:FILL,t:Date.now()}))}catch(e){}
    if(!FILL)try{sessionStorage.setItem('rl-arrive',JSON.stringify({url:new URL(url,location.href).pathname,src:big,pos:im.style.objectPosition||'50% 50%',t:Date.now()}))}catch(e){}
    /* data-open="heart": a heart-shaped window grows out from the middle of the image until it fills the screen */
    if(HEARTOPEN){const cx=r.left+r.width/2,cy=r.top+r.height/2,s0=num(ds.heartSize,120),far=Math.max(Math.hypot(cx,cy),Math.hypot(innerWidth-cx,cy),Math.hypot(cx,__rlVH()-cy),Math.hypot(innerWidth-cx,__rlVH()-cy)),s1=far*3.2;
      const g=document.createElement('div'),gi=new Image();g.className='rl-hgrow';if(FILL){g.style.background=FILL}else{gi.src=im.currentSrc||im.src;gi.style.objectPosition=im.style.objectPosition;g.append(gi)}
      g.style.cssText=(FILL?'background:'+FILL+';':'')+'-webkit-mask-image:'+HEART+';mask-image:'+HEART+';-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat';document.body.append(g);
      /* glowing heart edge (data-heart-glow, data-heart-glow-size), like the reviews heart */
      const GL=ds.heartGlow||ds.glowColor||'';let hl=null;if(GL&&GL!=='off'){hl=document.createElement('div');hl.className='rl-hglow';hl.innerHTML='<svg viewBox="0 0 100 90" preserveAspectRatio="none"><path d="M50 88C20 66 2 49 2 28 2 13 13 2 27 2c10 0 18 6 23 14C55 8 63 2 73 2c14 0 25 11 25 26 0 21-18 38-48 60z"/></svg>';hl.style.setProperty('--g',GL);hl.style.setProperty('--gs',(ds.heartGlowSize||'25')+'px');document.body.append(hl)}
      if(!FILL){const pre=new Image();pre.onload=()=>{gi.src=big};pre.src=big}
      const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,t0=performance.now();let done=0;const go=()=>{if(!done){done=1;location.href=url}};
      const step=now=>{const t=Math.min(1,(now-t0)/GMS),k=ease(t),s=s0+(s1-s0)*k,h=s*.9,y=cy-h*.46;
        g.style.webkitMaskSize=g.style.maskSize=s+'px '+h+'px';g.style.webkitMaskPosition=g.style.maskPosition=(cx-s/2)+'px '+y+'px';if(hl){hl.style.cssText+=';left:'+(cx-s/2)+'px;top:'+y+'px;width:'+s+'px;height:'+h+'px';hl.style.opacity=t>.85?(1-t)/.15:1}
        if(t<1)requestAnimationFrame(step);else{g.style.webkitMaskImage=g.style.maskImage='none';hl&&hl.remove();go()}};
      requestAnimationFrame(step);setTimeout(go,GMS+600);return}
    const g=document.createElement('div'),gi=new Image();g.className='rl-grow';gi.src=im.currentSrc||im.src;gi.style.objectPosition=im.style.objectPosition;g.append(gi);
    g.style.cssText='top:'+r.top+'px;left:'+r.left+'px;width:'+r.width+'px;height:'+r.height+'px;border-radius:'+getComputedStyle(fr).borderRadius+';--rl-gms:'+GMS+'ms';
    document.body.append(g);const pre=new Image();pre.onload=()=>{gi.src=big};pre.src=big;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.top=g.style.left='0px';g.style.width=innerWidth+'px';g.style.height=__rlVH()+'px';g.style.borderRadius='0px'}));
    let done=0;const go=()=>{if(!done){done=1;location.href=url}};
    g.addEventListener('transitionend',e=>{if(e.propertyName==='height')go()});setTimeout(go,GMS+400)};
  /* page-to-page crossfade (Chrome/Safari): the full-screen image stays on screen while the post loads */
  if(OPEN==='grow'&&!document.getElementById('rl-vt')){const v=document.createElement('style');v.id='rl-vt';v.textContent='@view-transition{navigation:auto}::view-transition-group(root){animation-duration:.6s}';document.head.append(v)}
  addEventListener('pageshow',()=>{document.querySelectorAll('.rl-grow,.rl-hgrow,.rl-hglow').forEach(n=>n.remove());growing=0});
  /* data-grow-only="meet bea": only these titles grow open; every other image opens its page straight away */
  const GONLY=(ds.growOnly||'').split(',').map(t=>t.trim().toLowerCase()).filter(Boolean);
  const isPost=(it,url)=>!String(url).startsWith('#')&&!NEWTAB&&OPEN==='grow'&&it.assetUrl&&new URL(url,location.href).origin===location.origin&&(!GONLY.length||GONLY.includes((it.title||'').trim().toLowerCase()));
  row.innerHTML='';sec.classList.add('rl-on');
  const layer=document.createElement('div');layer.className='rl-layer';
  const track=document.createElement('div');track.className='rl-track';layer.append(track);
  const css=(p,v)=>v!=null&&v!==''&&layer.style.setProperty(p,v);
  const px=v=>/^[\d.]+$/.test(String(v))?v+'px':v;
  css('--rl-y',ds.y&&num(ds.y,14)+'%');css('--rl-ym',ds.yMobile&&num(ds.yMobile,22)+'%');css('--rl-gm',ds.gapMobile&&px(ds.gapMobile));css('--rl-tsm',ds.titleSizeMobile);css('--rl-gap',ds.gap&&px(ds.gap));css('--rl-pad',ds.padding);
  css('--rl-radius',ds.radius&&px(ds.radius));css('--rl-border',ds.border);css('--rl-color',ds.textColor);css('--rl-accent',ds.linkColor);
  css('--rl-ts',ds.titleSize);css('--rl-xs',ds.textSize);css('--rl-font',ds.fontName&&'"'+ds.fontName+'", var(--heading-font-font-family,sans-serif)');
  css('--rl-zoom',ds.zoom);css('--rl-wm',ds.widthMobile&&num(ds.widthMobile,78)+'vw');css('--rl-ratio-m',ds.ratioMobile);
  if((ds.uppercase||'on')==='off')css('--rl-case','none');
  const DIM=ds.dim==='off'?null:num(ds.dim,.35);if(DIM!=null)css('--rl-dim',DIM);
  if(INFO==='always')layer.classList.add('rl-always');
  const capH=()=>Math.max(0,...[...track.querySelectorAll('.rl-cap')].map(c=>c.offsetHeight+parseFloat(getComputedStyle(c).marginTop)));
  const phBlock=()=>ph&&FIT==='block'&&!ds.yMobile&&host.getBoundingClientRect().height>0;
  const H=()=>{if(ph){const hm=String(ds.heightMobile||'').trim();
      const minH=num(ds.minHeightMobile,42)*__rlVH()/100;
      if(phBlock()&&(!hm||hm==='fill'))return Math.max(minH,host.clientHeight-capH());
      return /px$/.test(hm)?parseFloat(hm):num(hm,50)*__rlVH()/100}
    const hv=String(ds.height||'').trim();
    if(FIT==='block'&&(!hv||hv==='fill'))return Math.max(60,host.clientHeight-capH());
    return /px$/.test(hv)?parseFloat(hv):num(hv,48)*__rlVH()/100};
  const FEAT=(ds.feature||'').split(',').map(t=>t.trim().toLowerCase()).filter(Boolean),FR=(()=>{const r=(ds.featureRatio||'3/4').split('/').map(Number);return r[0]&&r[1]?r[0]/r[1]:.75})();
  const FS=Math.max(1,num(ds.featureSize,1.5));let HASF=false;
  const ratio=(()=>{const r=(ds.ratio||'auto').split('/').map(Number);return r.length===2&&r[0]&&r[1]?r[0]/r[1]:null})();
  const img=u=>/\.(gif|webp)$/i.test(u.split('?')[0])?u:u+'?format=1000w';
  if(ds.heartColor)sec.style.setProperty('--rl-heart-color',ds.heartColor);if(ds.heartTextColor)sec.style.setProperty('--rl-heart-text',ds.heartTextColor);if(ds.heartSize)sec.style.setProperty('--rl-heart-size',ds.heartSize);if(ds.heartTextSize)sec.style.setProperty('--rl-heart-text-size',ds.heartTextSize);if(ds.hoverTitleSize)sec.style.setProperty('--rl-ht-size',ds.hoverTitleSize);if(ds.hoverTitleBg)sec.style.setProperty('--rl-ht-bg',ds.hoverTitleBg);if(ds.hoverTitleColor)sec.style.setProperty('--rl-ht-color',ds.hoverTitleColor);if(ds.hoverTitleFont)sec.style.setProperty('--rl-ht-font','"'+ds.hoverTitleFont.replace(/["']/g,'')+'", var(--heading-font-font-family,sans-serif)');{const g=ds.heartGlow||ds.glowColor;if(g&&g!=='off')sec.style.setProperty('--rl-heart-glow',g)}if(ds.heartGlowSize)sec.style.setProperty('--rl-heart-glow-size',num(ds.heartGlowSize,14)+'px');
  /* pink glow round the image on hover, and the intro text's look */
  if(ds.imageGlow&&ds.imageGlow!=='off')sec.style.setProperty('--rl-img-glow',ds.imageGlow);if(ds.imageGlowSize)sec.style.setProperty('--rl-img-glow-size',num(ds.imageGlowSize,25)+'px');
  {const xf=(ds.excerptFont||'').replace(/["']/g,'').trim();if(xf){sec.style.setProperty('--rl-ex-font','"'+xf+'", var(--body-font-font-family,sans-serif)');if(!document.fonts.check('16px "'+xf+'"')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+xf.replace(/ /g,'+')+':ital,wght@0,300..800;1,300..800&display=swap';document.head.append(l)}}
   /* data-excerpt-style="p1" / "p2" / "p3": copy that paragraph style from the site's own settings */
   {const st={p1:'sqsrte-large',p2:'',p3:'sqsrte-small'}[(ds.excerptStyle||'').toLowerCase()];if(st!=null){const box=document.createElement('div');box.className='sqs-html-content';box.style.cssText='position:absolute;visibility:hidden;pointer-events:none';const q=document.createElement('p');q.className=st;q.textContent='x';box.append(q);sec.append(box);const c=getComputedStyle(q);
     sec.style.setProperty('--rl-ex-font',c.fontFamily);sec.style.setProperty('--rl-xs',c.fontSize);sec.style.setProperty('--rl-ex-lh',c.lineHeight);sec.style.setProperty('--rl-ex-ls',c.letterSpacing);sec.style.setProperty('--rl-ex-w',c.fontWeight);box.remove()}}
   if(ds.excerptWidth)sec.style.setProperty('--rl-ex-width',/^[\d.]+$/.test(ds.excerptWidth)?ds.excerptWidth+'px':ds.excerptWidth);
   if(ds.excerptCase)sec.style.setProperty('--rl-ex-case',ds.excerptCase);
[['excerptSize','--rl-xs'],['mobileExcerptSize','--rl-xs-m'],['mobileExcerptAlign','--rl-ex-align-m'],['excerptColor','--rl-ex-color'],['excerptWeight','--rl-ex-w']].forEach(([k,v])=>{if(ds[k])sec.style.setProperty(v,ds[k])})}
  /* data-images="one page website=/s/laptop.webp": use an uploaded file (keeps animated WebPs moving) */
  const IMGS={};(ds.images||'').split(',').forEach(p=>{const k=p.indexOf('=');if(k>0)IMGS[p.slice(0,k).trim().toLowerCase()]=p.slice(k+1).trim()});
  if(on('cutout'))sec.classList.add('rl-cutout');
  /* held reels keep the section exactly as laid out in the editor (same height live and in the editor) */
  if(on('keep')||on('mobileKeep'))sec.classList.add('rl-keep');
  /* data-heart-position="top-right": the heart sits on the image's top-right corner, just over the edge */
  const HCORNER=['top-right','top-left'].includes((ds.heartPosition||'').toLowerCase());if(HCORNER)sec.classList.add('rl-hc-'+ds.heartPosition.toLowerCase());
  const REVEAL=(ds.reveal||'').toLowerCase()==='heart',REV=Math.max(.3,num(ds.revealLength,1));
  const DB0=(ds.position||'').toLowerCase()==='bottom',HCUR=(ds.hover||'').toLowerCase()==='heart-cursor';
  const LMAP={};(ds.links||'').split(',').forEach(p=>{const k=p.indexOf('=');if(k>0)LMAP[p.slice(0,k).trim().toLowerCase()]=p.slice(k+1).trim()});
  const cards=items.map((it,i)=>{
    const el=document.createElement('article');el.className='rl-item';el.dataset.t=(it.title||'').trim().toLowerCase();el.dataset.title=esc(it.title);
    const url=LMAP[(it.title||'').trim().toLowerCase()]||it.sourceUrl||it.fullUrl;
    const fr=document.createElement(LINK?'a':'div');fr.className='rl-frame';if(LINK){fr.href=url;if(NEWTAB){fr.target='_blank';fr.rel='noopener'}}
    const im=document.createElement('img');im.alt=i<ORIG?esc(it.title):'';im.loading=i<4?'eager':'lazy';im.decoding='async';im.src=IMGS[(it.title||'').trim().toLowerCase()]||img(it.assetUrl);fr.append(im);
    /* data-hover="title": the title shows over the image on hover, on a pink highlight */
    if(ds.hover==='title'){const t=document.createElement('span');t.className='rl-htitle';t.setAttribute('aria-hidden','true');t.textContent=esc(it.title);fr.append(t)}
    if(ds.hover==='heart'||HCUR){const h=document.createElement('span');h.className='rl-heart';h.setAttribute('aria-hidden','true');h.innerHTML='<svg viewBox="0 0 100 90"><path d="M50 88C20 66 2 49 2 28 2 13 13 2 27 2c10 0 18 6 23 14C55 8 63 2 73 2c14 0 25 11 25 26 0 21-18 38-48 60z"/></svg><b></b>';h.querySelector('b').textContent=HCUR?esc(it.title):(ds.heartText||ds.linkText||'Read more');if(HCORNER){el.classList.add('rl-hc');el.append(h)}else fr.append(h)}
    const fs=(it.mediaFocalPoint||{});if(fs.x!=null)im.style.objectPosition=(fs.x*100)+'% '+(fs.y*100)+'%';
    el.append(fr);
    if(!off('captions')){const c=document.createElement('p');c.className='rl-cap';
      if(!off('numbers')){const n=document.createElement('span');n.className='rl-num';n.textContent=String(i%ORIG+1).padStart(2,'0');c.append(n)}
      const t=document.createElement('span');t.className='rl-title';t.textContent=esc(it.title);c.append(t);el.append(c)}
    if(INFO!=='off'){const box=document.createElement('div');box.className='rl-info';const inner=document.createElement('div');
      const ex=INTRO[(it.title||'').trim().toLowerCase()]||esc(it.excerpt);if(ex&&!off('excerpt')){const p=document.createElement('p');p.className='rl-ex';p.textContent=ex;inner.append(p)}
      const tags=[...(it.categories||[]),...(it.tags||[])];if(tags.length&&!off('tags')){const p=document.createElement('p');p.className='rl-tags';p.textContent=tags.join(' · ');inner.append(p)}
      if(LINK&&!off('more')){const a=document.createElement('a');a.className='rl-more';a.href=url;a.textContent=ds.linkText||'View project';if(NEWTAB){a.target='_blank';a.rel='noopener'}inner.append(a)}
      box.append(inner);el.append(box)}
    /* data-feature="meet bea": that image always shows at full height in its own shape (data-feature-ratio, 3/4) */
    if(FEAT.includes((it.title||'').trim().toLowerCase())){el.feat=1;HASF=true;el.classList.add('rl-feat')}{const t=(it.title||'').trim().toLowerCase();(ds.sizes||'').split(',').forEach(x=>{const m=x.split('=');if(m[1]&&m[0].trim()&&t.startsWith(m[0].trim().toLowerCase()))el.sz=+m[1]})}
    el.ar=el.feat?FR:ratio;if(!el.ar)im.addEventListener('load',()=>{if(im.naturalWidth){el.ar=im.naturalWidth/im.naturalHeight;size()}},{once:true});
    if(LINK&&isPost(it,url)){let pf=0;
      el.addEventListener('pointerenter',()=>{if(pf)return;pf=1;const l=document.createElement('link');l.rel='prefetch';l.href=url;document.head.append(l)});
      el.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();grow(fr,im,it,url)}))}
    else if(LINK&&!NEWTAB){let pf=0;el.addEventListener('pointerenter',()=>{if(pf)return;pf=1;const l=document.createElement('link');l.rel='prefetch';l.href=url;document.head.append(l)})}
    /* data-links "title=#SECTION-ID": that image glides down to a section on this page instead of opening another page */
    if(LINK&&String(url).startsWith('#')){const id=url.slice(1);el.querySelectorAll('a').forEach(a=>{a.removeAttribute('target');a.addEventListener('click',e=>{const t=document.getElementById(id)||document.querySelector('[data-section-id="'+id+'"]');if(!t)return;e.preventDefault();e.stopPropagation();
      const hd=document.querySelector('#header'),off=hd&&/fixed|sticky/.test(getComputedStyle(hd).position)?hd.getBoundingClientRect().height:0;scrollTo({top:t.getBoundingClientRect().top+scrollY-off,behavior:'smooth'})},true)})}
    track.append(el);return el});
  /* data-hover="heart-cursor": one heart follows the mouse over the images and shows that image's title */
  if(HCUR){sec.classList.add('rl-hcur');const ch=document.createElement('span');ch.className='rl-heart rl-cheart';ch.setAttribute('aria-hidden','true');ch.innerHTML='<svg viewBox="0 0 100 90"><path d="M50 88C20 66 2 49 2 28 2 13 13 2 27 2c10 0 18 6 23 14C55 8 63 2 73 2c14 0 25 11 25 26 0 21-18 38-48 60z"/></svg><b></b>';sec.append(ch);
    let mx=-1,my=-1,over=null;const hb_=ch.querySelector('b');
    const look=()=>{if(mx<0||document.body.classList.contains('sqs-edit-mode-active')){ch.classList.remove('on');return}const t=document.elementFromPoint(mx,my),c=t&&t.closest&&t.closest('.rl-frame')&&t.closest('.rl-item');
      if(c&&cards.includes(c)){if(c!==over){over=c;hb_.textContent=c.dataset.title||''}ch.style.left=mx+'px';ch.style.top=my+'px';ch.classList.add('on')}else{over=null;ch.classList.remove('on')}};
    addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;look()},{passive:true});
    addEventListener('scroll',()=>requestAnimationFrame(look),{passive:true});document.addEventListener('pointerleave',()=>{mx=-1;look()})}
  /* hover: open one panel at a time, dim the rest */
  let openT=null;
  const open=el=>{clearTimeout(openT);cards.forEach(c=>c.classList.toggle('on',c===el));layer.classList.toggle('rl-dim',!!el&&DIM!=null&&!ph)};
  cards.forEach(el=>{el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open(el)});el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')openT=setTimeout(()=>open(null),120)})});
  (FIT==='block'?host:sec).append(layer);if(sec.querySelectorAll('.fe-block').length<2)sec.classList.add('rl-solo');
  /* layout and scroll */
  let W=0,D=0,O=0,ST=null,len=0,cur=0,tgt=0,raf=null,mob=null;
  const scene=document.createElement('div');scene.className='rl-scene';
  const stage=document.createElement('div');stage.className='rl-stage';let kept=[];
  const hb=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-bottom'))||0;
  const size=()=>{
    /* in the editor: leave the section exactly as Squarespace lays it out, so the Code Block can be seen and moved */
    if(document.body.classList.contains('sqs-edit-mode-active')){['min-height','height','top'].forEach(k=>sec.style.removeProperty(k));sec.classList.remove('rl-bot');track.style.top='';return}
    const frames=cards.map(c=>c.querySelector('.rl-frame'));
    if(mob){cards.forEach((c,i)=>{c.style.width=c.style.marginTop=frames[i].style.height=''});return}
    if(FIT==='block'&&!ph&&!DB0){const o=BLEED?host.getBoundingClientRect().left-sec.getBoundingClientRect().left:0;
      layer.style.left=-o+'px';layer.style.width=(BLEED?sec.clientWidth:host.clientWidth)+'px';if(BLEED&&!ds.padding)layer.style.setProperty('--rl-pad',o+'px')}
    const VARY=on('vary'),AMT=clamp(num(ds.varyAmount,.3),0,.9),AL={top:0,center:.5,middle:.5,bottom:1}[(ds.align||'bottom').toLowerCase()];
    /* phones: the strip sits where the Code Block is in your phone layout */
    let mh=H();
    const MA=(ds.mobileAlign||'').toLowerCase(),BOT=MA==='bottom'||DB0,TOPA=MA==='top',PB=ph?BOT:DB0;
    /* data-mobile-align="top": on phones the strip sits just under the header (data-mobile-top gap) and the section shrinks to fit it */
    const hdb=()=>{if(hb())return hb();const hd=document.querySelector('#header');if(!hd)return 0;const c=getComputedStyle(hd);return /fixed|sticky/.test(c.position)?hd.getBoundingClientRect().bottom:0};
    if(ph&&TOPA){const g=num(ds.mobileTop,16),t=hdb()+g;track.style.top=t.toFixed(1)+'px';sec.style.setProperty('min-height',(t+mh+capH()+g)+'px','important');sec.style.setProperty('height',(t+mh+capH()+g)+'px','important')}
    else if(TOPA){sec.style.removeProperty('min-height');sec.style.removeProperty('height')}
    /* data-mobile-align="bottom": on phones the strip sits at the bottom of the screen from the moment the page opens, and stays there while it scrolls */
    /* bottom of the first screen: data-position="bottom" (desktop and phones) or data-mobile-align="bottom" (phones) */
    ST=null;if(PB){const gB=num(ph?(ds.mobileBottom??ds.bottom):ds.bottom,24),docTop=(scene.isConnected?scene:sec).getBoundingClientRect().top+scrollY,kept=stage.isConnected&&!stage.classList.contains('rl-reveal')?stage.offsetHeight-sec.offsetHeight:0,above=stage.isConnected?docTop+kept:Math.max(hb(),0);
      let exH=INFO==='off'||(ph&&off('mobileInfo'))?0:Math.max(0,...cards.map(c=>{const x=c.querySelector('.rl-info>div');return x?x.scrollHeight+12:0}));
      const ex=cards[0]&&cards[0].querySelector('.rl-ex'),lh=ex?parseFloat(getComputedStyle(ex).lineHeight)||17:17,minEx=exH?Math.min(exH,2*lh+12):0;
      /* photos only get smaller if they truly can't fit on the first screen */
      {const fit=__rlVH()-above-capH()-minEx-gB-16;if(fit>80&&mh>fit)mh=fit}
      {const room=__rlVH()-above-mh-capH()-gB-16-12,lines=Math.max(2,Math.min(ph?99:3,Math.floor(room/lh)));sec.style.setProperty('--rl-ex-lines',lines);if(exH>lines*lh+12)exH=lines*lh+12}
      const need=mh+capH()+exH+gB+16;
      const FILL=ph&&ds.mobileFill!=null&&ds.mobileFill!=='off';sec.classList.toggle('rl-fill',FILL);ST=stage.isConnected?docTop:FILL?hb():Math.max(hb(),Math.min(docTop,__rlVH()-need));const hgt=Math.max(need,__rlVH()-(stage.isConnected?above:ST));
      ['min-height','height'].forEach(k=>sec.style.setProperty(k,hgt+'px','important'));if(stage.isConnected)sec.style.removeProperty('top');else sec.style.setProperty('top',ST+'px','important');
      track.style.top=Math.max(0,hgt-mh-capH()-exH-gB).toFixed(1)+'px'}
    else if(BOT){['min-height','height','top'].forEach(k=>sec.style.removeProperty(k))}
    sec.classList.toggle('rl-bot',PB);
    if(ph&&TOPA){}else if(PB){}
    else if(phBlock()){const view=Math.min(sec.clientHeight,__rlVH()-hb()),bt=host.getBoundingClientRect().top-sec.getBoundingClientRect().top;
      track.style.top=Math.max(0,bt+num(ds.mobileNudge,0)).toFixed(1)+'px'}else track.style.top='';
    cards.forEach((c,i)=>{const h=c.feat?mh:Math.min(mh,mh/(HASF?FS:1)*(VARY?1-AMT*PAT[i%PAT.length]:1)*(c.sz||1));
      frames[i].style.height=h.toFixed(1)+'px';c.style.width=(h*(c.ar||num(ds.fallbackRatio,.8))).toFixed(1)+'px';c.style.marginTop=((mh-h)*(AL??1)).toFixed(1)+'px'});
    W=layer.clientWidth;D=Math.max(0,track.scrollWidth-W);
    /* data-mobile-start="meet bea": on phones the strip starts with that image in the middle */
    O=0;if(ph&&ds.mobileStart){const k=ds.mobileStart.trim().toLowerCase(),c=cards.find(c=>(c.dataset.t||'')===k);if(c)O=clamp(c.offsetLeft+c.offsetWidth/2-W/2,0,D)}
    len=(D-O)/(__rlVH()*num(ds.speed,1));
    /* held stage: sticks at the top, or (if taller than the screen) with its bottom on the screen's bottom */
    if(stage.isConnected){const st=Math.min(0,__rlVH()-stage.offsetHeight);stage.style.top=st+'px';if(ST==null)ST=st}else{stage.style.top=''}
    if(scene.isConnected)scene.style.height=((stage.isConnected?stage:sec).getBoundingClientRect().height+__rlVH()*len+(stage.classList.contains('rl-reveal')?__rlVH()*REV:0)+__rlVH()*num(ds.hold,.3))+'px';
    update();paint()};
  let mid=null;
  const paint=()=>{if(mob)return;const p=len?clamp(cur/len):0;track.style.transform='translateX('+(-(O+(D-O)*p)).toFixed(1)+'px)';
    /* phones: the image in the middle of the screen shows its intro */
    if(ph&&INFO!=='off'&&!off('mobileInfo')){const cx=innerWidth/2;let best=null,bd=1e9;cards.forEach(c=>{const r=c.getBoundingClientRect();const d=Math.abs(r.left+r.width/2-cx);if(d<bd){bd=d;best=c}});if(best!==mid){mid=best;open(best)}}
    else if(mid){mid=null;open(null)}};
  const tick=()=>{cur+=(tgt-cur)*SMOOTH;if(Math.abs(tgt-cur)<.0005)cur=tgt;paint();raf=cur!==tgt?requestAnimationFrame(tick):null};
  /* data-reveal="heart": the reel sits over the section(s) above and shows through a heart that grows to fill the screen, then the laps start */
  let hgl=null;
  const reveal=p=>{if(!stage.classList.contains('rl-reveal')){sec.style.webkitMaskImage=sec.style.maskImage='';hgl&&(hgl.style.display='none');return}
    if(!hgl){hgl=document.createElement('div');hgl.className='rl-rvglow';hgl.innerHTML='<svg viewBox="0 0 100 90" preserveAspectRatio="none"><path d="M50 88C20 66 2 49 2 28 2 13 13 2 27 2c10 0 18 6 23 14C55 8 63 2 73 2c14 0 25 11 25 26 0 21-18 38-48 60z"/></svg>';{const gc=ds.revealGlow||ds.heartGlow;if(gc)hgl.style.setProperty('--g',gc)}if(ds.revealGlowSize)hgl.style.setProperty('--gs',num(ds.revealGlowSize,14)+'px');stage.append(hgl)}
    /* the heart starts where the Code Block is, at its size (drag and size the block in the editor); data-reveal-y / data-reveal-size override */
    const br=(!ds.revealY&&host&&host!==sec&&host.getBoundingClientRect().width>0)?host.getBoundingClientRect():null;
    const W=innerWidth,Hh=__rlVH(),cx=br?br.left+br.width/2:W/2,cy=br?br.top+br.height/2:Hh*num(ds.revealY,62)/100,s0=ds.revealSize?num(ds.revealSize,220):br?Math.max(60,Math.min(br.width,br.height/.9)):(ph?150:220),far=Math.max(Math.hypot(cx,cy),Math.hypot(W-cx,cy),Math.hypot(cx,Hh-cy),Math.hypot(W-cx,Hh-cy))*3.2;
    const k=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,sz=s0+(far-s0)*k,h=sz*.9,y=cy-h*.46;
    if(p>=1){sec.style.webkitMaskImage=sec.style.maskImage='none';hgl.style.display='none';return}
    sec.style.webkitMaskImage=sec.style.maskImage=HEART;sec.style.webkitMaskRepeat=sec.style.maskRepeat='no-repeat';
    sec.style.webkitMaskSize=sec.style.maskSize=sz+'px '+h+'px';sec.style.webkitMaskPosition=sec.style.maskPosition=(cx-sz/2)+'px '+y+'px';
    hgl.style.display='block';hgl.style.cssText+=';left:'+(cx-sz/2)+'px;top:'+y+'px;width:'+sz+'px;height:'+h+'px;opacity:'+(p>.8?(1-p)/.2:1)};
  const update=()=>{if(mob||!scene.isConnected)return;const t=((ST??hb())-scene.getBoundingClientRect().top)/__rlVH();
    if(stage.classList.contains('rl-reveal')){reveal(clamp(t/REV));tgt=clamp(t-REV,0,len)}else{reveal(1);tgt=clamp(t,0,len)}
    if(!raf)raf=requestAnimationFrame(tick)};
  const mode=()=>{
    const edit=document.body.classList.contains('sqs-edit-mode-active');const sm=isMob(),m=sm&&!MSCROLL,p=sm&&MSCROLL;
    if(m!==mob||p!==ph){mob=m;ph=p;layer.classList.toggle('rl-inblock',FIT==='block'&&!m&&!p&&!DB0);(m||p||FIT==='section'||DB0?sec:host).append(layer);if(DB0&&!m&&!p){layer.style.left=layer.style.width=''}if(m||p){layer.style.left=layer.style.width=''}layer.classList.toggle('rl-phone',p);sec.classList.toggle('rl-phone',p);layer.classList.toggle('rl-mobile',m);sec.classList.toggle('rl-mobile',m);if(m){track.style.transform='';layer.classList.add('rl-always')}else if(INFO!=='always')layer.classList.remove('rl-always')}
    const want=!edit&&!mob,keep=want&&(ph?on('mobileKeep'):on('keep'));
    /* data-keep="on" (desktop) / data-mobile-keep="on" (phones): the sections above the reel stay put too, until the images finish */
    if(!keep&&stage.isConnected){scene.before(...kept);scene.append(sec);stage.remove();stage.classList.remove('rl-reveal');kept=[];sec.style.webkitMaskImage=sec.style.maskImage=''}
    if(!want&&scene.isConnected){scene.replaceWith(sec)}
    if(want&&!scene.isConnected){sec.before(scene);scene.append(sec)}
    if(keep&&!stage.isConnected){kept=[];let n=scene.previousElementSibling;while(n&&n.matches('.page-section')){kept.unshift(n);n=n.previousElementSibling}if(kept.length){stage.append(...kept,sec);scene.append(stage);stage.classList.toggle('rl-reveal',REVEAL);requestAnimationFrame(()=>{size();requestAnimationFrame(size)});if(document.fonts)document.fonts.ready.then(()=>size())}}
    size()};
  if(mob===null)mode();
  new MutationObserver(mode).observe(document.body,{attributes:true,attributeFilter:['class']});
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',mode);if(window.ResizeObserver&&FIT==='block'){let q;new ResizeObserver(()=>{cancelAnimationFrame(q);q=requestAnimationFrame(size)}).observe(host)}addEventListener('load',size);
  if(document.fonts)document.fonts.ready.then(size);
});
