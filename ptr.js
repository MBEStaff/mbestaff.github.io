/* Pull to refresh for the Staff Hub (Shan 21/12/2026). iPhone Home Screen web apps have no pull-to-refresh of their own.
   Only runs when the hub is opened as an app (Home Screen icon). Pull down from the very top of the page, let go past the line,
   and the page reloads fresh from the internet (the hub's service worker never caches pages). Normal scrolling is untouched. Skipped while a dialog/modal is open, inside anything marked class="no-ptr", or inside a scrolled box. */
(function(){
 const app=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
 if(!app||!('ontouchstart' in window))return;
 const NEED=70, MAX=110;
 const css=document.createElement('style');
 css.textContent='#ptr{position:fixed;left:50%;top:env(safe-area-inset-top,0px);z-index:9999;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:#fff;box-shadow:0 4px 14px rgba(20,26,71,.25);display:flex;align-items:center;justify-content:center;transform:translateY(-60px);opacity:0;pointer-events:none}'+
  '#ptr i{width:22px;height:22px;border:3px solid #DDE4F3;border-top-color:#F7901E;border-radius:50%;display:block}#ptr.go i{animation:ptrspin .8s linear infinite}@keyframes ptrspin{to{transform:rotate(360deg)}}'+
  '@media (prefers-reduced-motion:reduce){#ptr.go i{animation-duration:2s}}';
 document.head.appendChild(css);
 const el=document.createElement('div');el.id='ptr';el.setAttribute('aria-hidden','true');el.innerHTML='<i></i>';
 const add=()=>document.body.appendChild(el); document.body?add():document.addEventListener('DOMContentLoaded',add);
 let y0=null, x0=0, d=0, busy=false, lock=null;
 const top=()=>(window.scrollY||document.documentElement.scrollTop||0)<=0;
 const set=v=>{const p=Math.min(v,MAX);el.style.transform='translateY('+(p-50)+'px)';el.style.opacity=Math.min(1,p/NEED);el.firstChild.style.transform='rotate('+(p*4)+'deg)'};
 const blocked=e=>{if(document.querySelector('dialog[open],[aria-modal="true"]'))return true;
  for(let n=e.target;n&&n!==document.body;n=n.parentElement){if(n.classList&&n.classList.contains('no-ptr'))return true;if(n.scrollTop>0)return true}return false};
 window.addEventListener('touchstart',e=>{if(busy||e.touches.length!==1||!top()||blocked(e)){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;d=0;lock=null},{passive:true});
 window.addEventListener('touchmove',e=>{if(y0===null)return;const dy=e.touches[0].clientY-y0,dx=e.touches[0].clientX-x0;
  if(lock===null&&(Math.abs(dx)>8||Math.abs(dy)>8))lock=Math.abs(dy)>Math.abs(dx)?'v':'h';if(lock!=='v'){return}d=dy*0.5;if(d<=0||!top()){d=0;el.style.opacity=0;return}
  if(e.cancelable)e.preventDefault();el.style.transition='none';set(d)},{passive:false});
 window.addEventListener('touchend',()=>{if(y0===null)return;y0=null;el.style.transition='transform .2s,opacity .2s';
  if(d>=NEED){busy=true;el.classList.add('go');el.firstChild.style.transform='';set(NEED+10);setTimeout(()=>location.reload(),250)}
  else{el.style.transform='translateY(-60px)';el.style.opacity=0}d=0},{passive:true});
 window.addEventListener('pageshow',e=>{if(e.persisted){busy=false;el.classList.remove('go');el.style.transform='translateY(-60px)';el.style.opacity=0}});
})();
