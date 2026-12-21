/* Staff Hub tap-through forms engine (incident.html, sick.html). No data leaves the phone except in the text/email the worker sends. */
const HUB={
 TO:'hr@mbelectrical.net.au',
 // Planned sessions: [date 'YYYY-MM-DD', topic, 'talk' or 'training']. On that date the Toolbox talk page pre-fills the topic.
 // Used by index.html and signin.html. Example: ['2027-01-05','SWMS changes','talk'], ['2027-01-12','Asbestos awareness','training'].
 TALKS:[],
 // Sign-offs (Shan 21/12/2026): every sign-off is hub buttons only, never a Microsoft form. Paste the Power Automate HTTP URL of the
 // sign-on flow here once built (writes to the sign-on spreadsheet). Empty = nothing is recorded yet (fine before launch).
 // Sends JSON {name,item,raise,sent,page}. Used by signon.html (toolbox, training, modules, Shorts, alerts) and the Home safety alert banner.
 SIGNON_FLOW:'',
 // Practice mode (hub tour, Shan 21/12): ?practice=1 on sick.html / report.html shows an orange banner and sends nothing.
 PRACTICE:/[?&]practice=1/.test(location.search),
 SMS:'+61480322801', // TEST 13/12: Shan's mobile for her test runs. Switch to '+61458551116' (3CX line) once she confirms.
 IOS:/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),
 esc:s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
 sms(body){return 'sms:'+HUB.SMS+(HUB.IOS?'&':'?')+'body='+encodeURIComponent(body)},
 mail(subj,body){return 'mailto:'+HUB.TO+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)},
 pad:n=>String(n).padStart(2,'0'),
 today(){const d=new Date();return d.getFullYear()+'-'+HUB.pad(d.getMonth()+1)+'-'+HUB.pad(d.getDate())},
 stamp(){const d=new Date();return HUB.pad(d.getDate())+'/'+HUB.pad(d.getMonth()+1)+'/'+d.getFullYear()+' '+HUB.pad(d.getHours())+':'+HUB.pad(d.getMinutes())},
 me(){try{return JSON.parse(localStorage.getItem('hubMe')||'{}')}catch(e){return{}}},
 bodyMap(q){
  /* front view: viewer's left = person's right. back view: viewer's left = person's left */
  const R=[['shoulder',30,44,16,14],['upper arm',28,58,14,30],['elbow',26,88,14,10],['forearm',24,98,14,28],['wrist',23,126,14,7],['hand',21,133,16,20],
   ['thigh',46,114,13,44],['knee',46,158,13,12],['lower leg',47,170,12,44],['ankle',47,214,12,8],['foot',43,222,16,12]];
  const mid={f:[['head','ellipse',60,20,13,16],['face','ellipse',60,24,8,8],['neck',54,36,12,8],['chest',46,44,28,30],['stomach',46,74,28,26],['groin',46,100,28,14]],
   b:[['back of head','ellipse',60,20,13,16],['neck',54,36,12,8],['upper back',46,44,28,30],['lower back',46,74,28,26],['buttocks',46,100,28,14]]};
  const nm={b:{'knee':'back of knee','lower leg':'calf'}};
  const rect=(n,x,y,w,h)=>`<rect data-p="${n}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"><title>${n}</title></rect>`;
  const fig=v=>{let o='';
   for(const m of mid[v])o+=m[1]==='ellipse'?`<ellipse data-p="${m[0]}" cx="${m[2]}" cy="${m[3]}" rx="${m[4]}" ry="${m[5]}"><title>${m[0]}</title></ellipse>`:rect(...m);
   for(const [p,x,y,w,h] of R){const pn=(nm[v]||{})[p]||p,mx=120-x-w;
    const vl=v==='f'?'right':'left',vr=v==='f'?'left':'right';
    o+=rect(vl+' '+pn,x,y,w,h)+rect(vr+' '+pn,mx,y,w,h)}
   return `<figure><svg viewBox="0 0 120 240" role="group" aria-label="${v==='f'?'Front':'Back'} of body">${o}</svg><figcaption>${v==='f'?'Front':'Back'}</figcaption></figure>`};
  const ex=['left eye','right eye','fingers','whole body (shock or heat)'];
  return `<div class="bmap" data-q="${q.id}"><div class="figs">${fig('f')}${fig('b')}</div>
   <p class="bside">Front: their right is on your left.</p>
   <div class="chips bx">${ex.map(n=>`<button type="button" data-p="${n}" aria-pressed="false">${n[0].toUpperCase()+n.slice(1)}</button>`).join('')}</div>
   <p class="bsel">Nothing marked yet. Tap the body where it hurts.</p></div>`},
 bodyPaint(g,list){g.querySelectorAll('[data-p]').forEach(e=>{const on=list.includes(e.dataset.p);e.classList.toggle('on',on);if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',on)});
  g.querySelector('.bsel').innerHTML=list.length?'<b>Marked:</b> '+HUB.esc(list.join(', '))+'<br><span>Tap a part again to take it off.</span>':'Nothing marked yet. Tap the body where it hurts.'},
 signOn(o){if(!HUB.SIGNON_FLOW)return Promise.resolve(false);return fetch(HUB.SIGNON_FLOW,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(Object.assign({raise:'',sent:new Date().toISOString(),page:location.pathname},o))}).then(r=>r.ok).catch(()=>false)},
 saveMe(o){try{localStorage.setItem('hubMe',JSON.stringify(Object.assign(HUB.me(),o)))}catch(e){}}
};
function Flow(root,qs){
 const V={},esc=HUB.esc,id=q=>root.id+'-'+q.id;let MAP='',cb=null;
 let h='';
 for(const q of qs){
  if(q.type==='head'){h+=`<h3 class="fh" data-h="${q.id}"${q.show?' hidden':''}>${esc(q.t)}</h3>${q.note?`<p class="hint fnote">${esc(q.note)}</p>`:''}`;continue}
  const T=`<span${q.req?' class="req"':''}>${esc(q.t)}</span>${q.hint?`<span class="hint">${esc(q.hint)}</span>`:''}`;
  let inner='';
  if(q.type==='text'||q.type==='tel')inner=`<input id="${id(q)}" type="${q.type}" ${q.type==='tel'?'inputmode="tel" autocomplete="tel"':''}${q.ac?` autocomplete="${q.ac}"`:''}>`;
  else if(q.type==='area')inner=`<textarea id="${id(q)}"></textarea>`;
  else if(q.type==='date')inner=`<input id="${id(q)}" type="date" value="${q.today?HUB.today():''}">`;
  else if(q.type==='time')inner=`<input id="${id(q)}" type="time">`;
  else if(q.type==='body')inner=HUB.bodyMap(q);
  else if(q.type==='chips'||q.type==='multi')inner=`<div class="chips" data-q="${q.id}" data-m="${q.type==='multi'?1:0}">${q.o.map(o=>`<button type="button" aria-pressed="false">${esc(o)}</button>`).join('')}</div>`;
  if(q.loc)inner+=`<button type="button" class="btn ghost loc" data-loc="1">📍 Use my location</button><p class="locok"></p>`;
  if(q.type==='tick')h+=`<div class="q" data-id="${q.id}"${q.show?' hidden':''}><label class="tick"><input id="${id(q)}" type="checkbox"><span${q.req?' class="req"':''}>${esc(q.t)}</span></label></div>`;
  else h+=`<div class="q" data-id="${q.id}"${q.show?' hidden':''}>${['text','tel','area','date','time'].includes(q.type)?`<label for="${id(q)}">${T}</label>`:`<span class="lb">${T}</span>`}${inner}</div>`;
  if(q.after)h+=q.after;
 }
 root.innerHTML=h;
 const box=qid=>root.querySelector(`[data-id="${qid}"]`);
 function shown(q){if(!q.show)return true;return typeof q.show==='function'?q.show(V):(V[q.show[0]]||[]).includes(q.show[1])}
 function refresh(){for(const q of qs){const on=shown(q);const el=q.type==='head'?root.querySelector(`[data-h="${q.id}"]`):box(q.id);if(el)el.hidden=!on}cb&&cb(V)}
 function val(q){
  if(q.type==='chips'||q.type==='multi'||q.type==='body')return (V[q.id]||[]).join(', ');
  const el=document.getElementById(id(q));if(!el)return '';
  if(q.type==='tick')return el.checked?'Yes':'';
  if(q.type==='date'&&el.value){const [y,m,d]=el.value.split('-');return d+'/'+m+'/'+y}
  return el.value.trim()}
 root.addEventListener('click',e=>{
  const P=e.target.closest('[data-p]');
  if(P){const g=P.closest('.bmap'),n=P.dataset.p,cur=V[g.dataset.q]||[],on=!cur.includes(n);
   V[g.dataset.q]=on?cur.concat(n):cur.filter(x=>x!==n);HUB.bodyPaint(g,V[g.dataset.q]);g.closest('.q').classList.remove('bad');refresh();return}
  const b=e.target.closest('.chips button');
  if(b){const g=b.parentNode,m=g.dataset.m==='1';
   if(!m)g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));else b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');
   V[g.dataset.q]=[...g.querySelectorAll('[aria-pressed=true]')].map(x=>x.textContent);g.closest('.q').classList.remove('bad');refresh();return}
  const L=e.target.closest('[data-loc]');if(!L)return;const o=L.nextElementSibling;
  if(!navigator.geolocation){o.textContent='Location isn\'t available on this phone. Just type where you are.';o.style.display='block';return}
  L.textContent='Finding you…';
  navigator.geolocation.getCurrentPosition(p=>{MAP='https://maps.google.com/?q='+p.coords.latitude.toFixed(5)+','+p.coords.longitude.toFixed(5);L.textContent='📍 Location added. Tap to update';o.style.color='';o.textContent='✓ A map link will go with your report.';o.style.display='block';cb&&cb(V)},
  err=>{L.textContent='📍 Try again';o.style.color='#5A1410';
   o.innerHTML=err.code===1?(HUB.IOS?'<b>Your phone blocked location.</b> To fix it:<br>1. Open <b>Settings › Privacy &amp; Security › Location Services</b> and turn it on.<br>2. In the same list tap <b>Safari Websites</b> and choose <b>While Using the App</b>.<br>3. Come back and tap Try again, then <b>Allow</b>.<br>Opened this from a text or another app? Open it in <b>Safari</b> instead.':'<b>Your phone blocked location.</b> To fix it: tap the icon left of the web address › <b>Permissions</b> › <b>Location</b> › <b>Allow</b>. Also check Location is on in your phone settings. Then tap Try again.<br>Opened this from a text or another app? Open it in <b>Chrome</b> instead.')+'<br><br>Or just type where you are.':'Couldn\'t find you just now (weak signal). Tap Try again, or just type where you are.';o.style.display='block'},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})});
 root.addEventListener('input',e=>{const q=e.target.closest('.q');if(q)q.classList.remove('bad');cb&&cb(V)});
 root.addEventListener('change',()=>cb&&cb(V));
 return{
  V,val,
  get map(){return MAP},
  validate(via){let first=null;for(const q of qs){if(q.type==='head'||!shown(q))continue;const need=q.req||(q.mail&&via==='mail');if(need&&!val(q)){const el=box(q.id);el.classList.add('bad');first=first||el}}
   if(first)first.scrollIntoView({behavior:'smooth',block:'center'});return !first},
  lines(){let out='';for(const q of qs){if(!shown(q))continue;if(q.type==='head'){if(q.k)out+='\n## '+q.k+'\n';continue}const v=val(q);if(v)out+=(q.k||q.t.replace(/\?$/,''))+': '+v.replace(/\n+/g,' / ')+'\n';if(q.loc&&MAP)out+='Map: '+MAP+'\n'}return out},
  dump(){const o={_map:MAP};for(const q of qs){if(q.type==='head')continue;if(q.type==='chips'||q.type==='multi')o[q.id]=V[q.id]||[];else if(q.type==='body')o[q.id]=V[q.id]||[];else{const el=document.getElementById(id(q));if(el)o[q.id]=q.type==='tick'?el.checked:el.value}}return o},
  load(o){if(!o)return;MAP=o._map||'';for(const q of qs){if(!(q.id in o)||q.type==='head')continue;
   if(q.type==='chips'||q.type==='multi'){V[q.id]=o[q.id];root.querySelectorAll(`[data-q="${q.id}"] button`).forEach(b=>b.setAttribute('aria-pressed',o[q.id].includes(b.textContent)?'true':'false'))}
   else if(q.type==='body'){V[q.id]=o[q.id]||[];const g=root.querySelector(`.bmap[data-q="${q.id}"]`);if(g)HUB.bodyPaint(g,V[q.id])}
   else{const el=document.getElementById(id(q));if(el){if(q.type==='tick')el.checked=!!o[q.id];else if(o[q.id]!==undefined&&o[q.id]!=='')el.value=o[q.id]}}}
   if(MAP){const L=root.querySelector('[data-loc]');if(L){L.textContent='📍 Location added. Tap to update';L.nextElementSibling.textContent='✓ A map link will go with your report.';L.nextElementSibling.style.display='block'}}refresh()},
  set(qid,v){const q=qs.find(x=>x.id===qid);if(!q)return;const o={};o[qid]=v;this.load(Object.assign(this.dump(),o))},
  onChange(f){cb=f},refresh
 };
}

// Practice banner (hub tour): orange strip at the top, nothing is sent.
if(HUB.PRACTICE)document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');b.setAttribute('role','status');
 b.style.cssText='position:sticky;top:0;z-index:50;background:#F7901E;color:#141A47;font:900 15px/1.3 Lato,sans-serif;text-align:center;padding:10px 14px calc(10px);padding-top:calc(env(safe-area-inset-top) + 10px)';
 b.innerHTML='PRACTICE: nothing is sent. Have a go. <a href="index.html?tour=preview" style="color:#141A47;text-decoration:underline">Back to the tour</a>';document.body.prepend(b)});
