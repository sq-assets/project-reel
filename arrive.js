/* Project Reel arrival: a page opened from the reel starts with the clicked photo full screen, which shrinks to one half while the first section glides up beside it. Settings on the script tag: data-pages, data-side, data-radius, data-gap, data-back-text, data-back-bg. */
(()=>{
/* arriving from a solid-colour reel heart: the colour opens up through a growing heart-shaped window onto the page */
try{const f=JSON.parse(sessionStorage.getItem('rl-arrive-fill')||'null');const p=location.pathname.replace(/\/$/,'')||'/';
  if(f&&f.url.replace(/\/$/,'')===p&&Date.now()-f.t<20000){sessionStorage.removeItem('rl-arrive-fill');
    const H="url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 90"><path d="M50 88C20 66 2 49 2 28 2 13 13 2 27 2c10 0 18 6 23 14C55 8 63 2 73 2c14 0 25 11 25 26 0 21-18 38-48 60z"/></svg>')+"\")";
    const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:'+f.c+';-webkit-mask:'+H+' center/0 0 no-repeat,linear-gradient(#000 0 0);mask:'+H+' center/0 0 no-repeat,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude';
    (document.body||document.documentElement).append(o);
    let gone=0;const go=()=>{if(gone++)return;const t0=performance.now(),D=900,ease=x=>1-Math.pow(1-x,3);const step=n=>{const k=Math.min(1,(n-t0)/D),z=(ease(k)*320).toFixed(1)+'vmax';o.style.webkitMaskSize=o.style.maskSize=z+' '+z+',auto';if(k<1)requestAnimationFrame(step);else o.remove()};requestAnimationFrame(step)};
    if(document.readyState==='complete')setTimeout(go,60);else addEventListener('load',()=>setTimeout(go,60),{once:true});setTimeout(()=>{if(o.isConnected)go()},2500)}}catch(e){}
const CSS=".sh-sec{position:relative}\n.sh-stick{position:absolute;inset:0;z-index:1;pointer-events:none}\n.sh-pin{position:sticky;top:0;height:100vh;overflow:visible}\n.sh-img{position:absolute;overflow:hidden;will-change:left,top,width,height}\n.sh-img img{display:block;width:100%;height:100%;object-fit:cover}\n.sh-sec>.content-wrapper{position:relative;z-index:2;padding-top:100vh!important}\n@media(min-width:768px){.sh-sec.sh-left>.content-wrapper{margin-left:50%!important;width:50%!important;max-width:50%!important}.sh-sec.sh-right>.content-wrapper{width:50%!important;max-width:50%!important}}\n@media(max-width:767px){.sh-sec>.content-wrapper{padding-top:calc(75vh + 20px)!important}.sh-sec .sh-pin{position:relative;height:75vh}}\n.sh-solo{position:relative;height:200vh}\n.sh-solo .sh-stick{position:absolute;inset:0}\n.sh-back{position:fixed;z-index:9999;top:var(--sh-top,90px);left:max(3vw,16px);padding:10px 18px;border:1px solid currentColor;border-radius:300px;background:var(--sh-back-bg,#E8A6D6);color:#383838;text-decoration:none;font-size:14px}\nbody.sqs-edit-mode-active .sh-stick,body.sqs-edit-mode-active .sh-back,body.sqs-edit-mode-active .sh-solo{display:none}\nbody.sqs-edit-mode-active .sh-sec>.content-wrapper{padding-top:revert!important;margin-left:revert!important;width:revert!important;max-width:revert!important}\n";
(()=>{
  const me=document.currentScript,ds=(me&&me.dataset)||{};
  const PAGES=(ds.pages||'').split(',').map(p=>p.trim().replace(/\/$/,'')).filter(Boolean),SIDE=ds.side==='right'?'right':'left',R=parseFloat(ds.radius||30),GAP=parseFloat(ds.gap||24);
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  if(ds.backBg)document.documentElement.style.setProperty('--sh-back-bg',ds.backBg);
  let arr=null;try{arr=JSON.parse(sessionStorage.getItem('rl-arrive')||'null')}catch(e){}
  const path=location.pathname.replace(/\/$/,'')||'/';
  const reelHit=!!(arr&&arr.src&&arr.url.replace(/\/$/,'')===path&&Date.now()-arr.t<=20000);
  let fromReel=reelHit&&(!PAGES.length||PAGES.includes(path));
  /* came from the reel to a page that isn't in data-pages: the photo just fades away as the page opens */
  if(reelHit&&!fromReel){const c=document.createElement('div');c.style.cssText='position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:#F8F7F6 url("'+arr.src.replace(/"/g,'%22')+'") '+(arr.pos||'50% 50%')+'/cover no-repeat;transition:opacity .35s ease';document.documentElement.append(c);
    /* fade as soon as the page's first section has drawn, not when the whole page has finished loading */
    let gone=0;const fade=()=>{if(gone)return;gone=1;c.style.opacity='0';setTimeout(()=>c.remove(),400)};
    const mo=new MutationObserver(()=>{if(document.querySelector('main .page-section .content-wrapper, main .page-section .section-background')){mo.disconnect();setTimeout(fade,30)}});mo.observe(document.documentElement,{childList:true,subtree:true});
    document.addEventListener('DOMContentLoaded',()=>{mo.disconnect();fade()});setTimeout(fade,1500);return}
  /* data-always="/about=IMAGE URL, …": these pages always open with that photo, however people arrive (menu, links, typed in) */
  if(!fromReel){const AL={};(ds.always||'').split(',').forEach(x=>{const k=x.indexOf('=');if(k>0)AL[x.slice(0,k).trim().replace(/\/$/,'')||'/']=x.slice(k+1).trim()});if(!AL[path])return;arr={src:AL[path],pos:'50% 50%'}}
  /* show the photo full screen straight away (this file can sit in the Header), so the new page never flashes up without it */
  const cover=document.createElement('div');cover.style.cssText='position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:#F8F7F6 url("'+arr.src.replace(/"/g,'%22')+'") '+(arr.pos||'50% 50%')+'/cover no-repeat';document.documentElement.append(cover);
  const done=()=>{cover.style.transition='opacity .3s ease';cover.style.opacity='0';setTimeout(()=>cover.remove(),350)};
  const build=()=>{
  const first=document.querySelector('main .page-section');if(!first){done();return}
  /* a first section that already pins (scroll-scrawl etc.) gets the photo in its own space above it */
  const wrapped=first.parentElement&&/scene|pin/i.test(first.parentElement.className)||getComputedStyle(first).position==='sticky';
  const stick=document.createElement('div');stick.className='sh-stick';const pin=document.createElement('div');pin.className='sh-pin';const box=document.createElement('div');box.className='sh-img';
  const im=new Image();im.src=arr.src;if(arr.pos)im.style.objectPosition=arr.pos;im.alt='';box.append(im);pin.append(box);stick.append(pin);
  let host;
  if(wrapped){host=document.createElement('div');host.className='sh-solo';host.append(stick);const top=first.parentElement.matches('main,article,.sections,[class*=page-region]')?first:first.parentElement;top.before(host)}
  else{host=first;first.classList.add('sh-sec');if(ds.shift==='on')first.classList.add('sh-'+SIDE);first.prepend(stick)}
  const hd=document.querySelector('#header');
  if(fromReel){const b=document.createElement('a');b.className='sh-back';b.href='/';b.textContent='← Back';b.addEventListener('click',e=>{e.preventDefault();history.back()});document.body.append(b)}
  /* the title bar's height, measured once (the title may scroll away, so don't follow its moving edge) */let HH=0;const hh=()=>{HH=hd?Math.max(0,hd.getBoundingClientRect().bottom+(getComputedStyle(hd).position==='fixed'?0:scrollY)):0};hh();
  const t=()=>{hh();document.documentElement.style.setProperty('--sh-top',(HH+16)+'px')};t();addEventListener('resize',t);
  const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  const paint=()=>{const W=innerWidth,H=innerHeight,top=HH+GAP;
    if(W<768&&!wrapped){box.style.cssText='left:0;top:0;width:100%;height:100%;border-radius:0';return}
    const span=wrapped?host.offsetHeight-H:H,p=ease(Math.min(1,Math.max(0,-host.getBoundingClientRect().top/span)));
    let L1,T1,W1,H1;
    if(wrapped){H1=Math.min(H-top-GAP,H*.7);W1=Math.min(W-GAP*2,H1*.75);L1=(W-W1)/2;T1=top+(H-top-GAP-H1)/2}
    else{W1=W/2-GAP*1.5;H1=H-top-GAP;L1=SIDE==='left'?GAP:W/2+GAP/2;T1=top}
    box.style.left=(L1*p)+'px';box.style.top=(T1*p)+'px';box.style.width=(W+(W1-W)*p)+'px';box.style.height=(H+(H1-H)*p)+'px';box.style.borderRadius=(R*p)+'px'};
  let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint()})},{passive:true});addEventListener('resize',paint);paint();
  /* hand over from the cover to the real hero once its photo is ready */
  (im.decode?im.decode():Promise.resolve()).catch(()=>{}).then(()=>requestAnimationFrame(()=>requestAnimationFrame(done)));
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
})();
