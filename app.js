(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const A=id=>ARTISTS.find(a=>a.id===id);
/* ---------- pixel icons ---------- */
function ico(name,size=16){const g=GLYPHS[name];if(!g)return '';const u=size/16;let r='';g.forEach((row,y)=>{let x=0;while(x<16){if(row[x]==='1'){let w=1;while(x+w<16&&row[x+w]==='1')w++;r+=`<rect x="${x}" y="${y}" width="${w}" height="1"/>`;x+=w}else x++}});return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">${r}</svg>`}
function paintIcons(root=document){$$('[data-ico]',root).forEach(e=>{if(!e.dataset.done){e.innerHTML=ico(e.dataset.ico,+e.dataset.s||16);e.dataset.done=1}})}
/* Brand-colored 16x16 pixel icons ported from realseanmcmahon.com (BrandIcon / SocialIcon) */
const GLOBE=["0000000000000000", "0000011111100000", "0001100110011000", "0010010010010100", "0010010010010100", "0100010010001010", "0100010010001010", "0111111111111110", "0111111111111110", "0100010010001010", "0100010010001010", "0010010010010100", "0010010010010100", "0001100110011000", "0000011111100000", "0000000000000000"];
const SHOP=["0000000000000000","0011111111111100","0010000000000110","0010111111110110","0010000000000110","0010111111110110","0010000000000110","0010111111110110","0010000000000110","0010111111110110","0010000000000110","0011111111111110","0001111111111100","0000000000000000","0000000000000000","0000000000000000"];
function svgOpen(size){return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true">`}
function brandSvg(name,size=48){const ic=BRANDS[name];if(!ic)return '';let r='';ic.rows.forEach((row,y)=>{[...row].forEach((ch,x)=>{const i=+ch-1;if(i>=0&&ic.palette[i])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${ic.palette[i]}"/>`})});return svgOpen(size)+r+'</svg>'}
const IG=[[0x83,0x3A,0xB4],[0xE1,0x30,0x6C],[0xF7,0x77,0x37],[0xFC,0xAF,0x45]];
function igFill(x,y){const t=(x+y)/30;let f,to,u;if(t<0.4){f=IG[0];to=IG[1];u=t/0.4}else if(t<0.75){f=IG[1];to=IG[2];u=(t-0.4)/0.35}else{f=IG[2];to=IG[3];u=(t-0.75)/0.25}const h=n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,'0');return '#'+h(f[0]+(to[0]-f[0])*u)+h(f[1]+(to[1]-f[1])*u)+h(f[2]+(to[2]-f[2])*u)}
function socialSvg(name,size=48,fg='currentColor'){const rows=name==='website'?GLOBE:name==='shop'?SHOP:SOCIALS[name];let r='';rows.forEach((row,y)=>{[...row].forEach((b,x)=>{if(b!=='1')return;let f=fg;if(name==='substack')f='#FF6719';else if(name==='youtube')f='#FF0000';else if(name==='instagram')f=igFill(x,y);r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${f}"/>`})});return svgOpen(size)+r+'</svg>'}
/* items: [label, url, kind, icon] */
function tiles(items,cat=''){return `<div class="tiles"${cat?` data-cat="${cat}"`:''}>${items.map(([l,u,kind,ic])=>{const img=kind==='brand'?brandSvg(ic,48):socialSvg(ic,48);
 const demo=!u;const tag=demo?`<span class="tag sample" style="margin-top:6px">SAMPLE</span>`:'';
 return demo?`<a class="tile" href="#" data-demo="${esc(l)}" aria-label="${esc(l)} (sample)">${img}<span class="lbl">${esc(l)}</span>${tag}</a>`
  :`<a class="tile" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(l)}">${img}<span class="lbl">${esc(l)}</span></a>`}).join('')}</div>`}
const FIX={PAYPAL:'PayPal',YOUTUBE:'YouTube'};const lab=l=>FIX[l]||l.split(' ').map(w=>w[0].toUpperCase()+w.slice(1).toLowerCase()).join(' ');
function avatarSvg(seed){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;let r=h||1;const rnd=()=>{r^=r<<13;r>>>=0;r^=r>>17;r^=r<<5;r>>>=0;return r/4294967296};let cells='';for(let y=0;y<8;y++)for(let x=0;x<4;x++)if(rnd()>.5){cells+=`<rect x="${x}" y="${y}" width="1" height="1"/><rect x="${7-x}" y="${y}" width="1" height="1"/>`}return `<svg viewBox="0 0 8 8" preserveAspectRatio="none"><rect width="8" height="8" fill="#0E4580"/><g fill="#DE3B15">${cells}</g></svg>`}
function photo(a){return a.photo?`<div class="avatar"><img src="${esc(a.photo)}" alt="Photo of ${esc(a.name)}"></div>`:`<div class="avatar" role="img" aria-label="Sample photo placeholder">${avatarSvg(a.id)}</div>`}
/* ---------- toast / modal ---------- */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
function modal(html){const m=$('#modal');m.innerHTML=`<div class="modal-in" role="dialog" aria-modal="true">${html}</div>`;m.hidden=false;paintIcons(m);const f=$('button,a,input',m);f&&f.focus()}
function closeModal(){$('#modal').hidden=true}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'||e.target.closest('[data-x]'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();closeCart()}});
const demoModal=(what)=>modal(`<h2 class="prompt">COMING SOON</h2><p>${esc(what)}</p><button class="btn solid" data-x>[ OK ]</button>`);
/* ---------- dates / shows ---------- */
const DAYS=['SUN','MON','TUE','WED','THU','FRI','SAT'],MONS=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const dayLbl=d=>`${DAYS[d.getDay()]} ${MONS[d.getMonth()]} ${d.getDate()}`;
const timeLbl=d=>{let h=d.getHours(),m=d.getMinutes(),ap=h>=12?'PM':'AM';h=h%12||12;return `${h}:${String(m).padStart(2,'0')} ${ap}`};
const startOfDay=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const dayDiff=d=>Math.round((startOfDay(d)-startOfDay(new Date()))/864e5);
let SHOWS=[];
function buildShows(){
  const out=[];
  (window.__seanEvents||[]).forEach(e=>{const d=new Date(e.datetime);if(isNaN(d)||d<new Date(Date.now()-3*36e5))return;
    let venue=e.venue||e.title,note='';const m=/^(.*?)\s+(?:at|@)\s+(.+)$/i.exec(e.title||'');if(m){venue=m[2];note=m[1].replace(/^Seán McMahon\s*/,'').trim()||''}
    if(!m&&e.title&&e.title!==e.venue)note=e.title;
    out.push({id:'b'+e.id,date:d,artist:'sean',venue,town:e.city==='Tisbury'?'Vineyard Haven (Tisbury)':e.city,src:'BANDSINTOWN',sample:false,url:e.url,note:note.replace(/^Live$/,'')})});
  ARTISTS.filter(a=>a.live).forEach(a=>(a.shows||[]).forEach(s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s.date||'');if(!m)return;const tm=/^(\d{2}):(\d{2})$/.exec(s.time||'');
    const d=new Date(+m[1],+m[2]-1,+m[3],tm?+tm[1]:12,tm?+tm[2]:0);if(tm?d<new Date(Date.now()-3*36e5):dayDiff(d)<0)return;
    out.push({id:s.id,date:d,artist:a.id,venue:s.venue,town:s.town||'',src:'ARTIST',sample:false,note:s.note||'',noTime:!tm})}));
  out.sort((a,b)=>a.date-b.date);SHOWS=out}
const SRC_LONG={BANDSINTOWN:'BANDSINTOWN',ARTIST:'ARTIST-SUBMITTED',VENUE:'VENUE CALENDAR'};
let F={sec:'ALL',town:'ALL',src:'ALL'};
function showRow(s){const a=A(s.artist)||{id:s.artist,name:'Unknown artist'};const past=dayDiff(s.date)===0&&s.date<new Date(Date.now()-3*36e5);
  const who=`<a href="#/artists/${a.id}">${esc(a.name)}</a>${s.note?` <span class="muted">· ${esc(s.note)}</span>`:''}`;
  return `<div class="row${past?' past':''}"><div class="tm">${s.noTime?'TIME TBA':timeLbl(s.date)}</div><div class="ar">${who}</div><div class="tags"><span class="tag src" title="Source">${SRC_LONG[s.src]}</span>${s.sample?'<span class="tag sample">SAMPLE</span>':'<span class="tag acc">REAL</span>'}</div><div class="vn">${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.venue)}</a>`:esc(s.venue)} · ${esc(s.town)}${past?' · EARLIER TODAY':''}</div></div>`}
function groupByDay(list,withDay){let h='',last='';list.forEach(s=>{const k=dayLbl(s.date);if(withDay&&k!==last){h+=`<div class="day">== ${k} ==</div>`;last=k}h+=showRow(s)});return h}
function feedHTML(opts){
  const lim=opts.limitUpcoming;let list=SHOWS.filter(s=>(F.town==='ALL'||s.town===F.town)&&(F.src==='ALL'||s.src===F.src));
  const tonight=list.filter(s=>dayDiff(s.date)===0),week=list.filter(s=>{const d=dayDiff(s.date);return d>=1&&d<=7}),later=list.filter(s=>dayDiff(s.date)>7);
  const towns=[...new Set(SHOWS.map(s=>s.town))].sort();
  const secs=[['TONIGHT','TONIGHT',tonight,false,'NO SHOWS FOUND FOR TONIGHT WITH THESE FILTERS. TRY ALL TOWNS.'],['WEEK','THIS WEEK',week,true,'NOTHING LISTED YET.'],['UPCOMING','UPCOMING',later,true,'NOTHING LISTED YET.']];
  let body='';
  secs.forEach(([key,label,items,days,empty])=>{if(F.sec!=='ALL'&&F.sec!==key)return;
    let shown=items,more='';if(key==='UPCOMING'&&lim&&F.sec==='ALL'&&items.length>lim){shown=items.slice(0,lim);more=`<div class="more"><a class="btn" href="#/shows">[ SEE ALL ${items.length} UPCOMING SHOWS ]</a></div>`}
    body+=`<section class="grp" aria-label="${label}"><div class="grp-h${key==='TONIGHT'?' tn':''}"><span>${key==='TONIGHT'?'★ ':''}${label}${key==='TONIGHT'?' · '+dayLbl(new Date()):''}</span><span>${items.length} SHOW${items.length===1?'':'S'}</span></div>${shown.length?groupByDay(shown,days||key==='UPCOMING'):`<div class="empty">${empty}</div>`}${more}</section>`});
  const chip=(k,l)=>`<button class="btn sm${F.sec===k?' sel':''}" data-sec="${k}">${l}</button>`;
  return `<div class="feed" id="feed"><div class="feed-top"><h2><span class="live">● LIVE</span> LIVE MUSIC ON THE ISLAND</h2><div class="srcs muted">ONE LIST, MERGED FROM: <span class="tag src">BANDSINTOWN</span><span class="tag src">ARTIST-SUBMITTED</span><span class="tag src">VENUE CALENDARS</span></div></div>
  <div class="filters">${chip('ALL','ALL')}${chip('TONIGHT','TONIGHT')}${chip('WEEK','THIS WEEK')}${chip('UPCOMING','UPCOMING')}
  <label>TOWN <select id="fTown"><option value="ALL">ALL TOWNS</option>${towns.map(t=>`<option${F.town===t?' selected':''}>${esc(t)}</option>`).join('')}</select></label>
  <label>SOURCE <select id="fSrc"><option value="ALL">ALL SOURCES</option>${Object.keys(SRC_LONG).map(k=>`<option value="${k}"${F.src===k?' selected':''}>${SRC_LONG[k]}</option>`).join('')}</select></label></div>${body}</div>`}
function bindFeed(rerender){$$('[data-sec]').forEach(b=>b.onclick=()=>{F.sec=b.dataset.sec;rerender()});const t=$('#fTown'),s=$('#fSrc');t&&(t.onchange=()=>{F.town=t.value;rerender()});s&&(s.onchange=()=>{F.src=s.value;rerender()})}
/* ---------- cart / Island Music 2.0 reservations (reserve now, pay at pickup) ---------- */
// Reservation cart lives in localStorage. Store items carry a product id (validated again on the server, which sets prices).
const RESERVE_URL=(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?(window.MVWAV_API||'http://127.0.0.1:4188'):'https://realseanmcmahon.com')+'/api/mvwav/reserve';
const PICKUP_LIST=(window.PICKUPS||[]).map((p,i)=>typeof p==='string'?{id:'spot-'+i,name:p}:p);
const isStoreId=id=>PRODUCTS.some(p=>p.id===id);
// SAMPLE store items/pickup spots are placeholders: reservations for them can't be submitted (button shows COMING SOON). Set sample:false in data.js when real.
const isUnreservable=id=>{const p=PRODUCTS.find(x=>x.id===id);return !p||p.offer||p.price==null||p.sample===true};
const isSamplePickup=l=>!!l&&l.sample!==false&&(l.sample===true||/sample/i.test(l.name||''));
const reserveBlocked=()=>storeItems().some(i=>isUnreservable(i.id))||(PICKUP_LIST.length>0&&PICKUP_LIST.every(isSamplePickup));
let CART=(()=>{try{const a=JSON.parse(localStorage.getItem('mvwav-reserve-cart')||sessionStorage.getItem('mvwav-cart')||'[]');return Array.isArray(a)?a.filter(i=>i&&typeof i==='object').map(i=>{if(!i.id){const p=PRODUCTS.find(x=>x.name===i.name);if(p)i.id=p.id}i.q=Math.max(1,Math.min(20,parseInt(i.q,10)||1));return i}).filter(i=>{const p=i.id&&PRODUCTS.find(x=>x.id===i.id);return p&&!p.offer&&p.price!=null}).map(i=>{i.q=Math.min(i.q,(PRODUCTS.find(x=>x.id===i.id)||{}).qty||20);return i}):[]}catch{return[]}})();
const saveCart=()=>{try{localStorage.setItem('mvwav-reserve-cart',JSON.stringify(CART))}catch{}$('#cartN').textContent=CART.reduce((n,i)=>n+i.q,0)};
function addCart(item){const k=item.id?'id:'+item.id:item.name+'|'+(item.loc||'');const ex=CART.find(i=>i.k===k);ex?ex.q=Math.min(20,ex.q+1):CART.push({...item,k,q:1});saveCart();toast((item.id?'ADDED TO YOUR RESERVATION: ':'ADDED TO CART: ')+item.name.toUpperCase())}
const num=p=>parseFloat(String(p).replace(/[^0-9.]/g,''))||0;
const money=c=>'$'+(c/100).toFixed(2);
let RES_FORM={loc:'',name:'',phone:'',email:'',note:''},RES_DONE=null,RES_ERR='',RES_BUSY=false;
const storeItems=()=>CART.filter(i=>i.id&&isStoreId(i.id)), otherItems=()=>CART.filter(i=>!(i.id&&isStoreId(i.id)));
function renderCart(){const d=$('#drawer .drawer-p');
  if(RES_DONE){const r=RES_DONE;d.innerHTML=`<div class="sec-h"><h2 class="prompt">RESERVED!</h2><button class="btn compact" data-close>CLOSE</button></div>
    <div class="box hl"><p class="muted">YOUR RESERVATION CODE</p><p style="font-size:32px;line-height:40px;margin:0"><b>${esc(r.code)}</b></p></div>
    <p class="sec">Show this code when you pick up.</p>
    <p><span class="k muted">PICKUP:</span> ${esc(r.location.name)} ${r.location.sample?'<span class="tag sample">SAMPLE</span>':''}</p>
    <div>${r.items.map(i=>`<div class="item"><div>${esc(i.name)}</div><div class="qty">&times; ${i.qty} &nbsp; ${money(i.line_cents)}</div></div>`).join('')}</div>
    <p class="sec">TOTAL DUE AT PICKUP: <b>${money(r.total_cents)}</b></p>
    <p class="box"><b>Reserve now, pay at pickup (cash, Venmo or card).</b> Nothing was charged online.</p>
    <p class="muted">The seller will be in touch to arrange pickup. Please keep this code.</p>
    <button class="btn solid" data-close>[ DONE ]</button>`;return}
  const S=storeItems(),O=otherItems();const tot=S.reduce((n,i)=>n+Math.round(num(i.price)*100)*i.q,0);
  const row=(i,x)=>`<div class="item"><div>${esc(i.name)}<div class="muted">${i.id&&isStoreId(i.id)?'':esc(i.note||i.loc||'')}</div><div>${esc(i.price)}</div></div><div class="qty"><button class="btn sm" data-q="${x}" data-d="-1" aria-label="Less">-</button>${i.q}<button class="btn sm" data-q="${x}" data-d="1" aria-label="More">+</button></div></div>`;
  const idx=i=>CART.indexOf(i);
  d.innerHTML=`<div class="sec-h"><h2 class="prompt">YOUR RESERVATION</h2><button class="btn compact" data-close>CLOSE</button></div>
  ${S.length?S.map(i=>row(i,idx(i))).join('')+`<p class="sec">TOTAL: <b>${money(tot)}</b></p>`:(CART.length?'':'<p class="muted sec">&gt; YOUR RESERVATION IS EMPTY. <span class="cur"></span></p><a class="btn" href="#/island-music" data-close>[ BROWSE ISLAND MUSIC 2.0 ]</a>')}
  ${O.length?`<p class="muted sec">OTHER ITEMS (NOT PART OF ISLAND MUSIC 2.0 RESERVATIONS):</p>${O.map(i=>row(i,idx(i))).join('')}`:''}
  ${S.length?`<form id="resForm" class="sec" novalidate>
    <p class="box hl"><b>Reserve now, pay at pickup (cash, Venmo or card).</b></p>
    <fieldset class="field" style="border:0;padding:0"><legend class="lbl" style="color:var(--muted);margin-bottom:6px">PICKUP LOCATION</legend>
      ${PICKUP_LIST.map(l=>`<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="radio" name="res-loc" value="${esc(l.id)}"${(RES_FORM.loc===l.id||PICKUP_LIST.length===1)?' checked':''}${PICKUP_LIST.length===1?' hidden':''}> <span>${esc(l.name)}${isSamplePickup(l)?' <span class="tag sample">SAMPLE</span>':''}</span></label>`).join('')}</fieldset>
    <div class="field"><label for="res-name">YOUR NAME</label><input id="res-name" type="text" maxlength="80" autocomplete="name" value="${esc(RES_FORM.name)}"></div>
    <div class="field"><label for="res-phone">PHONE</label><input id="res-phone" type="text" inputmode="tel" maxlength="30" autocomplete="tel" value="${esc(RES_FORM.phone)}"></div>
    <div class="field"><label for="res-email">EMAIL</label><input id="res-email" type="email" maxlength="254" autocomplete="email" value="${esc(RES_FORM.email)}"></div>
    <p class="muted" style="margin-top:-8px">Phone or email: at least one, so we can reach you.</p>
    <div class="field"><label for="res-note">NOTE (OPTIONAL)</label><textarea id="res-note" maxlength="500" rows="3">${esc(RES_FORM.note)}</textarea></div>
    <div aria-hidden="true" style="position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden"><label for="res-company">Company</label><input id="res-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
    ${RES_ERR?`<p class="err" role="alert" style="color:var(--acc)">${esc(RES_ERR)}</p>`:''}
    ${reserveBlocked()?`<button class="btn solid" type="button" id="resGo" disabled aria-disabled="true">[ COMING SOON ]</button><p class="muted sec">Online reservations open soon.</p>`:`<button class="btn solid" type="submit" id="resGo"${RES_BUSY?' disabled':''}>${RES_BUSY?'[ SENDING… ]':'[ RESERVE NOW ]'}</button>`}
    <p class="muted sec">No payment is taken online. Your name and contact are only used to hold your reservation.</p>
  </form>`:''}`;
  $$('[data-q]',d).forEach(b=>b.onclick=()=>{const i=CART[+b.dataset.q];i.q+=+b.dataset.d;if(i.q<1)CART.splice(+b.dataset.q,1);else{const mx=Math.min(20,((PRODUCTS.find(x=>x.id===i.id)||{}).qty)||20);if(i.q>mx){i.q=mx;toast('ONLY '+mx+' AVAILABLE')}};saveCart();renderCart()});
  const f=$('#resForm',d);if(f){const keep=()=>{RES_FORM={loc:(f.querySelector('[name=res-loc]:checked')||{}).value||'',name:$('#res-name').value,phone:$('#res-phone').value,email:$('#res-email').value,note:$('#res-note').value}};
    f.addEventListener('input',keep);f.addEventListener('change',keep);f.onsubmit=e=>{e.preventDefault();keep();submitReservation($('#res-company').value)}}
}
async function submitReservation(hp){
  const S=storeItems();RES_ERR='';
  if(reserveBlocked())return renderCart();
  if(!S.length){RES_ERR='Your reservation is empty.';return renderCart()}
  if(!RES_FORM.loc&&PICKUP_LIST.length===1)RES_FORM.loc=PICKUP_LIST[0].id;
  if(!RES_FORM.loc){RES_ERR='Please choose a pickup location.';return renderCart()}
  if(!RES_FORM.name.trim()){RES_ERR='Please enter your name.';return renderCart()}
  if(!RES_FORM.phone.trim()&&!RES_FORM.email.trim()){RES_ERR='Please enter a phone number or an email.';return renderCart()}
  RES_BUSY=true;renderCart();
  try{
    const r=await fetch(RESERVE_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:S.map(i=>({id:i.id,qty:i.q})),location:RES_FORM.loc,name:RES_FORM.name,phone:RES_FORM.phone,email:RES_FORM.email,note:RES_FORM.note,company:hp||''})});
    let j={};try{j=await r.json()}catch{}
    if(!r.ok||!j.ok||!j.code){RES_ERR=j.error||(r.status===429?'Too many reservations from here. Please wait a bit.':'Sorry, that did not go through. Please try again.')}
    else{RES_DONE=j;const ids=new Set(S.map(i=>i.id));CART=CART.filter(i=>!ids.has(i.id));saveCart();RES_FORM={loc:'',name:'',phone:'',email:'',note:''}}
  }catch{RES_ERR='Could not reach the server. Please check your connection and try again.'}
  RES_BUSY=false;renderCart();
}
function openCart(){renderCart();$('#drawer').hidden=false}
function closeCart(){$('#drawer').hidden=true;if(RES_DONE){RES_DONE=null;renderCart()}}
$('#drawer').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeCart()});
$('#cartBtn').onclick=openCart;saveCart();
/* ---------- player ---------- */
const aud=$('#aud');let queue=[],qi=-1;
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function reshuffle(first){queue=shuffle(TRACKS.map(t=>t.id));if(first){const i=queue.indexOf(first);if(i>=0){queue.splice(i,1);queue.unshift(first)}}qi=queue.length?0:-1}
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function load(i,play){if(!queue.length){noTracks();return}qi=(i+queue.length)%queue.length;let t=TRACKS.find(x=>x.id===queue[qi]);if(!t){reshuffle();qi=0;t=TRACKS.find(x=>x.id===queue[0])}if(!t){noTracks();return}aud.src=t.src;aud.load();showTrack(t);if(play)aud.play().catch(()=>{})}
function noTracks(){queue=[];qi=-1;$('#plTitle').textContent='> NO TRACKS YET';const l=$('#plArtist');l.textContent='Island musicians: join at #/join';l.href='#/join';$('#plTip').hidden=true}
function showTrack(t){if(!t){noTracks();return}const a=A(t.artist)||{id:'',name:''};$('#plTitle').innerHTML=esc(t.title)+(t.real?'':' <span class="tag sample">SAMPLE</span>');const l=$('#plArtist');l.textContent=a.name;l.href='#/artists/'+a.id;const tip=$('#plTip');tip.href='#/artists/'+a.id+'?tip';tip.setAttribute('aria-label','Tip '+a.name);tip.hidden=!(a.id&&(a.tips||[]).length);paintLike()}
function playById(id){reshuffle(id);load(0,true)}
$('#plPlay').onclick=()=>{if(!TRACKS.length){noTracks();return}if(!aud.src||!queue.length){reshuffle();load(0,true)}else aud.paused?aud.play().catch(()=>{}):aud.pause()};
aud.addEventListener('ended',()=>load(qi+1,true));
const setPlayIcon=p=>{const b=$('#plPlay');b.innerHTML=ico(p?'pause':'play',22);b.setAttribute('aria-label',p?'Pause':'Play')};
aud.addEventListener('play',()=>setPlayIcon(true));aud.addEventListener('pause',()=>setPlayIcon(false));
{const disc=$('#plDisc'),spin=on=>disc&&disc.classList.toggle('on',on);['play','playing'].forEach(n=>aud.addEventListener(n,()=>spin(true)));['pause','ended','waiting'].forEach(n=>aud.addEventListener(n,()=>spin(false)))}
aud.addEventListener('timeupdate',()=>{const p=aud.duration?aud.currentTime/aud.duration*100:0;$('#plFill').style.width=p+'%';$('#plBar').setAttribute('aria-valuenow',Math.round(p));$('#plTime').textContent=fmt(aud.currentTime)+' / '+fmt(aud.duration)});
aud.addEventListener('loadedmetadata',()=>{$('#plTime').textContent='0:00 / '+fmt(aud.duration)});
const vol=$('#plVol');let lastVol=80;
try{const v=localStorage.getItem('mvwav-vol');if(v!==null)vol.value=v}catch(e){}
aud.volume=+vol.value/100;aud.muted=false;
vol.oninput=()=>{aud.volume=+vol.value/100;try{localStorage.setItem('mvwav-vol',vol.value)}catch(e){}};
/* iOS (incl. iPadOS) ignores audio.volume: hide the slider there */
if(/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))document.documentElement.classList.add('ios');
/* Like button (replaces MUTE): per-track liked state kept in localStorage on this device (UI only).
   A like is counted once per device per track (mvwav-liked-sent), so re-tapping can't inflate the numbers. */
const LIKE_ON='mvwav-liked',LIKE_SENT='mvwav-liked-sent';
const lsGet=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const curTrack=()=>queue.length&&qi>=0?TRACKS.find(x=>x.id===queue[qi]):null;
function paintLike(){const b=$('#plLike');if(!b)return;const t=curTrack();const on=!!t&&lsGet(LIKE_ON).includes(t.id);b.setAttribute('aria-pressed',on?'true':'false');b.classList.toggle('liked',on)}
{const b=$('#plLike');if(b)b.onclick=()=>{const t=curTrack();if(!t)return;
  const on=lsGet(LIKE_ON);const liked=on.includes(t.id);
  if(liked){lsSet(LIKE_ON,on.filter(x=>x!==t.id));paintLike();return}
  lsSet(LIKE_ON,on.concat(t.id));paintLike();
  const sent=lsGet(LIKE_SENT);
  if(!sent.includes(t.id)){lsSet(LIKE_SENT,sent.concat(t.id));document.dispatchEvent(new CustomEvent('mvwav-like',{detail:{track:t.id,title:t.title,artist:t.artist}}))}
  discToTip();
}}
/* Disc throw: when Like becomes liked, the disc is launched like a ball toward TIP ARTIST (a few hops with arcs,
   rolling as it travels). When it gets there, TIP gets a knock and blinks for ~5s; then the disc rolls back to rest
   beside the Like button. .discwrap moves and .discroll rolls, so the spin on the inner image is untouched. */
let discToTip=()=>{};
(function(){
  const wrap=$('#plDiscWrap'),roll=$('#plDiscRoll'),tip=$('#plTip');if(!wrap||!roll||!tip)return;
  const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  let anims=[],blinkT=0;
  const stop=()=>{anims.forEach(a=>{try{a.cancel()}catch(e){}});anims=[]};
  function blink(){tip.classList.remove('tipblink');void tip.offsetWidth;tip.classList.add('tipblink');clearTimeout(blinkT);
    const done=()=>{tip.classList.remove('tipblink');tip.removeEventListener('animationend',done)};
    tip.addEventListener('animationend',done);blinkT=setTimeout(done,5200)}
  function vector(){
    const d=wrap.getBoundingClientRect();if(!d.width)return null;
    const t=tip.getBoundingClientRect(),R=d.width/2;
    const cx=d.left+R,cy=d.top+R;
    // aim at the nearest point of the Tip button, stopping when the disc touches its edge
    const nx=Math.max(t.left,Math.min(cx,t.right)),ny=Math.max(t.top,Math.min(cy,t.bottom));
    let vx=nx-cx,vy=ny-cy;const len=Math.hypot(vx,vy);
    if(len<R+2)return {dx:0,dy:0,R};
    const k=(len-R-3)/len;vx*=k;vy*=k;
    // keep the whole disc inside the player and the viewport
    const pl=$('#player').getBoundingClientRect();
    if(cx+vx+R>innerWidth-2)vx=innerWidth-2-R-cx;
    if(cy+vy-R<pl.top+2)vy=pl.top+2+R-cy;
    return {dx:vx,dy:vy,R};
  }
  function throwDisc(){
    if(reduce()||!wrap.animate){blink();return;}

    stop();
    const v=vector();if(!v)return;
    const dist=Math.hypot(v.dx,v.dy);
    // unit vectors along the path and perpendicular (pointing up) for the hop arcs
    let ux=1,uy=0;if(dist>=1){ux=v.dx/dist;uy=v.dy/dist}
    let px=-uy,py=ux;if(py>0){px=-px;py=-py}
    // hop height: limited by the room above the disc inside the player
    const d=wrap.getBoundingClientRect(),pl=$('#player').getBoundingClientRect();
    const room=Math.max(0,d.top-pl.top-3);
    const hop=Math.min(18,Math.max(5,dist*0.18),room||5);
    const rot=(dist>=6?Math.min(720,Math.round(dist/v.R/Math.PI*180*1.5)):180)*(v.dx>=0?1:-1);
    // Timeline (ms): out with hops -> hit Tip at 1800 -> stay there while Tip blinks (5s) -> roll back, done at 8200.
    const T=8200,hit=1800/T,leave=6900/T;
    const o1=f=>+(hit*f).toFixed(4), o2=f=>+(leave+(1-leave)*f).toFixed(4);
    // [offset, along-path fraction, hop fraction, roll fraction]
    const pts=[
      [0,0,0,0],[o1(.15),.14,1,.10],[o1(.28),.27,0,.20],[o1(.40),.39,.7,.30],[o1(.53),.50,0,.40],[o1(.64),.60,.45,.50],[o1(.74),.70,0,.58],[o1(.83),.79,.25,.66],[o1(.91),.88,.1,.73],[hit,1,0,.8],
      [leave,1,0,.8],
      [o2(.18),.86,.3,.62],[o2(.36),.68,0,.45],[o2(.55),.46,.18,.28],[o2(.77),.22,0,.12],[1,0,0,0]];
    const f=n=>+n.toFixed(1);
    const move=pts.map(([o,a,h])=>({offset:o,transform:`translate(${f(v.dx*a+px*hop*h)}px,${f(v.dy*a+py*hop*h)}px)`}));
    const spin=pts.map(([o,,,r])=>({offset:o,transform:`rotate(${Math.round(rot*r)}deg)`}));
    anims=[wrap.animate(move,{duration:T,easing:'linear'}),roll.animate(spin,{duration:T,easing:'linear'})];
    anims.forEach(a=>{a.onfinish=()=>{if(anims.every(x=>x.playState==='finished'))anims=[]}});
    setTimeout(()=>{knock();blink()},1800);
  }
  function knock(){if(reduce()||!tip.animate)return;tip.animate([{transform:'translate(0,0)'},{transform:'translate(4px,-2px)'},{transform:'translate(-3px,2px)'},{transform:'translate(2px,0)'},{transform:'translate(0,0)'}],{duration:320,easing:'ease-out'})}
  discToTip=throwDisc;
  window.addEventListener('resize',stop);
})();

reshuffle();{const t=TRACKS.find(x=>x.id===queue[0]);if(t){showTrack(t);aud.src=t.src}else noTracks();aud.preload='none'}
document.addEventListener('click',e=>{
  const d=e.target.closest('[data-demo]');if(d){e.preventDefault();toast('COMING SOON: '+d.dataset.demo.toUpperCase())}});
/* ---------- nav / mode ---------- */
const NAV=[['#/','HOME'],['#/artists','MV ARTISTS'],['#/island-music','ISLAND MUSIC 2.0'],['#/green-room','GREEN ROOM','lock']];
const routeRoot=h=>{const p=(h||'#/').replace(/^#/,'').split('/').filter(Boolean);return p[0]||''};
function drawNav(){const r=routeRoot(location.hash);const on=['','artists','island-music','green-room'];const cur={'':'#/',shows:'#/',join:'#/artists',sell:'#/island-music',artists:'#/artists','island-music':'#/island-music','green-room':'#/green-room','artist-admin':'#/green-room'}[r];
  $('#nav').innerHTML=NAV.map(([h,l,i])=>`<a href="${h}"${h===cur?' class="on" aria-current="page"':''}>${i?`<span class="ico" data-ico="${i}" data-s="16"></span>`:''}${l}</a>`).join('');paintIcons($('#nav'))}
$('#menuBtn').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o);$('#menuBtn').textContent=o?'CLOSE':'MENU'};
function setMode(m){document.documentElement.dataset.mode=m;$('#modeBtn').textContent=m==='dark'?'LIGHT':'DARK';try{localStorage.setItem('mvwav-mode',m)}catch(e){}}
$('#modeBtn').onclick=()=>setMode(document.documentElement.dataset.mode==='light'?'dark':'light');
let sm='dark';try{sm=localStorage.getItem('mvwav-mode')||'dark'}catch(e){}setMode(sm);
/* ---------- pages ---------- */
const linkBtn=(l,u,cls='')=>`<a class="btn ${cls}" data-trk="merch" href="${esc(u)}" target="_blank" rel="noopener">[ ${esc(l)} ]</a>`;
const demoBtn=(l,cls='')=>`<a class="btn ${cls}" href="#" data-demo="${esc(l)}">[ ${esc(l)} ]</a>`;
function pageHome(){
  return `<section class="hero"><img class="hero-logo" src="assets/logo-circle.png" alt="mv.wav logo: a seagull over a red sun"><div><p class="muted">mv.wav</p><h1>THE MARTHA'S VINEYARD MUSIC HUB<span class="cur"></span></h1>
  <p class="lead prompt">One hub for Vineyard music, shows, and gear. Island artists, every live show in one list, and a shop for strings, picks, and sticks, now that the island's only music store has closed.</p>
  <div class="cta"><a class="btn solid" href="#feed" data-jump="feed">[ WHAT'S ON TONIGHT ]</a></div></div></section>
  <section class="sec" id="shows-home">${feedHTML({limitUpcoming:6})}<p class="muted sec">SEÁN McMAHON'S ROWS ARE HIS REAL BANDSINTOWN LISTINGS. SHOWS ADDED BY APPROVED ISLAND ARTISTS APPEAR HERE TOO.</p></section>
  <hr class="rule">
  <section class="two"><div class="box hl"><h2 class="prompt">ARE YOU AN ISLAND ARTIST?</h2><p>Make a free profile: music links, merch, tip jar, and shows. Your Bandsintown dates flow into the island list automatically, or add them by hand.</p><a class="btn solid" href="#/join">[ SIGN UP AS AN ARTIST ]</a></div>
  <div class="box"><h2 class="prompt">ISLAND MUSIC 2.0</h2><p>Guitar strings, picks, drumsticks, drum heads. Local stock, reserve online, pick up at a nearby spot.</p><a class="btn" href="#/island-music">[ SHOP LOCAL STOCK ]</a></div></section>`}
function artistCard(a){return `<a class="card" href="#/artists/${a.id}" style="text-decoration:none">${photo(a)}<h3>${esc(a.name)}</h3><div class="muted">${esc(a.genre)}</div><div class="muted">${esc(a.town)}</div><span class="corner tag ${a.real?'acc':'sample'}">${a.real?'REAL':'SAMPLE'}</span></a>`}
function pageShows(){return `<h1 class="prompt">ALL ISLAND SHOWS</h1><p class="muted">One list, every artist, sorted by date and time.</p><div class="sec" id="shows-page">${feedHTML({})}</div>`}
function pageArtists(){return `<h1 class="prompt">MV ARTISTS</h1><p>Every island artist in one place. Profiles, music, merch, tips, and shows.</p>
  <div class="box hl"><b>ARE YOU AN ISLAND MUSICIAN?</b> <a class="btn solid" href="#/join" style="margin-left:8px">[ SIGN UP AS AN ARTIST ]</a></div><div class="grid sec">${ARTISTS.length?ARTISTS.map(artistCard).join(''):`<div class="empty">&gt; NO ARTISTS YET. ISLAND MUSICIANS: <a href="#/join">JOIN AT #/join</a></div>`}</div>`}
function tipBtns(a){if(a.real&&!(a.tips||[]).length)return '<p class="muted">NO TIP LINKS YET.</p>';const t=a.real?a.tips:[['VENMO',null],['CASH APP',null],['PAYPAL',null],['X MONEY',null]];const id={'VENMO':'venmo','CASH APP':'cashapp','PAYPAL':'paypal','X MONEY':'xmoney'};
  return tiles(t.map(([l,u])=>[lab(l),u,'brand',id[l]]),'tip')}
function pageArtist(id){const a=A(id);if(!a)return `<h1>NOT FOUND</h1><a class="btn" href="#/artists">[ BACK TO MV ARTISTS ]</a>`;
  const shows=SHOWS.filter(s=>s.artist===a.id);const trs=TRACKS.filter(t=>t.artist===a.id);
  const SOC_IC={SUBSTACK:'substack',INSTAGRAM:'instagram',YOUTUBE:'youtube',X:'x'};const linkItems=a.real?[...(a.website?[['Website',a.website,'social','website']]:[]),...a.social.map(([l,u])=>[lab(l),u,'social',SOC_IC[l]||'website'])]:null;
  const links=a.real&&!linkItems.length?'<p class="muted">NO LINKS YET.</p>':tiles(a.real?linkItems:[['Website',null,'social','website'],['Instagram',null,'social','instagram'],['YouTube',null,'social','youtube'],['X',null,'social','x']],'link');
  const platIds={BANDCAMP:'bandcamp',SPOTIFY:'spotify','APPLE MUSIC':'apple',TIDAL:'tidal','AMAZON MUSIC':'amazon',DEEZER:'deezer',YOUTUBE:'youtube'};
  const plat=a.real&&!a.platforms.length?'<p class="muted">NO STREAMING LINKS YET.</p>':tiles(a.real?a.platforms.map(([l,u])=>[lab(l),u,'brand',platIds[l]]):[['Bandcamp',null,'brand','bandcamp'],['Spotify',null,'brand','spotify'],['Apple Music',null,'brand','apple']],'platform');
  const SC=a.showcase?{music:Array.isArray(a.showcase.music)?a.showcase.music:[],merch:Array.isArray(a.showcase.merch)?a.showcase.merch:[],merchLink:/^https?:\/\//i.test(a.showcase.merchLink||'')?a.showcase.merchLink:''}:null;
  const shop=SC&&SC.music.length+SC.merch.length?`<div class="grid">${SC.music.map(m=>`<div class="card"><img class="ph" src="${m.cover}" alt="Cover: ${esc(m.t)}"><h3>${esc(m.t)}</h3><span class="tag">${m.k} · DIGITAL</span>${linkBtn('LISTEN / BUY',m.url)}</div>`).join('')}${SC.merch.map(m=>`<div class="card"><img class="ph" src="${m.img}" alt="${esc(m.t)}"><h3>${esc(m.t)}</h3><span class="price">${m.price}</span><span class="tag">${m.k} · PHYSICAL</span>${linkBtn('BUY',m.url)}</div>`).join('')}</div><div class="links sec">${tiles([["Seán's Full Merch Store",SC.merchLink,'social','shop']],'merch')}</div>`:a.live?((a.merch||[]).length?`<div class="links">${tiles(a.merch.map(([l,u])=>[l,u,'social','shop']),'merch')}</div>`:'<p class="muted">NO MERCH LINKS YET.</p>'):'<p class="muted">NO MUSIC OR MERCH LINKS YET.</p>';
  return `<p class="crumb"><a class="btn sm" href="#/artists">[ BACK TO MV ARTISTS ]</a></p><div class="two side"><div>${photo(a)}<p class="sec"><span class="tag ${a.real?'acc':'sample'}">${a.real?'REAL ARTIST':'ARTIST'}</span></p><div class="tipsec" id="tips"><h3>TIP / DONATE</h3>${tipBtns(a)}</div></div>
  <div><h1>${esc(a.name)}</h1><p class="muted">${esc([a.genre,a.town].filter(Boolean).join(' · '))}</p><p style="white-space:pre-line">${esc(a.bio||'')}</p><h3>LINKS</h3>${links}<h3 class="sec">LISTEN ON</h3>${plat}</div></div>
  <section class="sec"><h2 class="prompt">SONGS</h2>${trs.length?trs.map(t=>`<div class="item"><div>${esc(t.title)}</div><span class="muted">&gt; IN ISLAND SHUFFLE ROTATION</span></div>`).join(''):'<p class="muted">NO TRACKS YET.</p>'}</section>
  <section class="sec"><h2 class="prompt">UPCOMING SHOWS</h2>${(a.live&&a.id!=='sean')?(a.bandsintown?`<p class="muted"><a href="${esc(a.bandsintown)}" target="_blank" rel="noopener">FOLLOW ON BANDSINTOWN</a></p>`:''):a.real?`<p class="muted">LIVE FROM BANDSINTOWN. <a href="${esc(a.bandsintown)}" target="_blank" rel="noopener">FOLLOW ON BANDSINTOWN</a></p>`:''}<div class="feed">${shows.length?groupByDay(shows,true):`<div class="empty">${a.real?'NO SHOWS LISTED YET.':'NO SHOWS LISTED. (SAMPLE)'}</div>`}</div></section>
  <section class="sec"><h2 class="prompt">SHOP · MUSIC &amp; MERCH</h2>${shop}</section>`}
/* ---------- artist accounts (signup -> Seán approves -> artist admin). API on realseanmcmahon.com, bearer token, no cookies ---------- */
const API=(()=>{try{const o=localStorage.getItem('mvwav-api')||'';if(/^http:\/\/(localhost|127\.0\.0\.1):\d{2,5}$/.test(o))return o}catch(e){}return 'https://realseanmcmahon.com'})();
const TOK_KEY='mvwav-artist-token',MAX_SONGS=3,meMax=()=>ME&&Number.isInteger(ME.maxSongs)&&ME.maxSongs>0?ME.maxSongs:MAX_SONGS,MAX_MP3=20*1048576,MAX_PHOTO=8*1048576;
let TOKEN=(()=>{try{return localStorage.getItem(TOK_KEY)||''}catch(e){return ''}})(),ME=null;
let SELL_ACCT=null; // seller account for this login (seller-only session, or an artist who also sells), else null
const signed=()=>!!(TOKEN&&(ME||SELL_ACCT));
function setToken(t){TOKEN=t||'';try{t?localStorage.setItem(TOK_KEY,t):localStorage.removeItem(TOK_KEY)}catch(e){}}
async function api(path,o={}){const h={};if(TOKEN)h.Authorization='Bearer '+TOKEN;let body=o.body;if(o.json!==undefined){h['Content-Type']='application/json';body=JSON.stringify(o.json)}
  let r;try{r=await fetch(API+path,{method:o.method||'GET',headers:h,body,credentials:'omit',cache:'no-store'})}catch(e){return {ok:false,status:0,j:{error:'Could not reach the server. Check your connection and try again.'}}}
  let j={};try{j=await r.json()}catch(e){}
  if(r.status===401&&TOKEN&&path!=='/api/mvwav/login'){setToken('');ME=null;SELL_ACCT=null}
  return {ok:r.ok,status:r.status,j}}
function xhrUpload(method,path,fd,onProg){return new Promise(res=>{const x=new XMLHttpRequest();x.open(method,API+path);if(TOKEN)x.setRequestHeader('Authorization','Bearer '+TOKEN);
  x.upload.onprogress=e=>{if(e.lengthComputable&&onProg)onProg(Math.round(e.loaded/e.total*100))};
  x.onload=()=>{let j={};try{j=JSON.parse(x.responseText)}catch(e){}if(x.status===401&&TOKEN){setToken('');ME=null;SELL_ACCT=null}res({ok:x.status>=200&&x.status<300,status:x.status,j})};
  x.onerror=()=>res({ok:false,status:0,j:{error:'Upload failed. Check your connection and try again.'}});x.send(fd)})}
async function loadSellAcct(){if(!TOKEN||!ME)return;const r=await api('/api/mvwav/seller/me');SELL_ACCT=r.ok?r.j.seller:null}
async function checkSession(){if(!TOKEN)return;const r=await api('/api/mvwav/me');if(r.ok){ME=r.j.artist||null;SELL_ACCT=r.j.seller||null;if(ME)await loadSellAcct()}}
async function logout(){if(TOKEN)await api('/api/mvwav/logout',{method:'POST'});setToken('');ME=null;SELL_ACCT=null}
const LIVE_ID=/^[a-z0-9][a-z0-9-]{0,39}$/;
async function loadLive(){let list;try{const c=new AbortController();const tm=setTimeout(()=>c.abort(),6000);const r=await fetch(API+'/api/mvwav/artists',{cache:'no-store',credentials:'omit',signal:c.signal});clearTimeout(tm);if(!r.ok)return;list=(await r.json()).artists}catch(e){return}
  if(!Array.isArray(list))return;
  for(let i=ARTISTS.length-1;i>=0;i--)if(ARTISTS[i].live)ARTISTS.splice(i,1);
  for(let i=TRACKS.length-1;i>=0;i--)if(TRACKS[i].live)TRACKS.splice(i,1);
  const up=u=>typeof u==='string'&&u.startsWith('/api/mvwav/')?API+u:null;
  const pairs=x=>Array.isArray(x)?x.filter(p=>Array.isArray(p)&&typeof p[1]==='string'&&/^https?:\/\//i.test(p[1])).map(p=>[String(p[0]),p[1]]):[];
  const live=list.filter(a=>a&&LIVE_ID.test(a.id)&&!A(a.id)).map(a=>({id:a.id,real:true,live:true,name:String(a.name||''),genre:String(a.genre||''),town:String(a.town||''),bio:String(a.bio||''),photo:up(a.photo),
    website:/^https?:\/\//i.test(a.website||'')?a.website:'',social:pairs(a.social),platforms:pairs(a.platforms),merch:pairs(a.merch),tips:pairs(a.tips),bandsintown:/^https?:\/\//i.test(a.bandsintown||'')?a.bandsintown:'',shows:Array.isArray(a.shows)?a.shows:[],songs:Array.isArray(a.songs)?a.songs:[],showcase:a.showcase&&typeof a.showcase==='object'?a.showcase:null}));
  live.sort((x,y)=>(y.id==='sean')-(x.id==='sean'));
  ARTISTS.splice(0,0,...live);
  live.forEach(a=>a.songs.forEach(s=>{const src=up(s.src);if(src&&/^m\d+$/.test(s.id))TRACKS.push({id:s.id,title:String(s.title||''),artist:a.id,src,real:true,live:true})}))}
function queueIfIdle(){if(!aud.paused||aud.currentTime>0)return;reshuffle();const t=TRACKS.find(x=>x.id===queue[0]);if(!t){noTracks();return}showTrack(t);aud.src=t.src;aud.preload='none'}
async function refreshLive(){await loadLive();buildShows()}
const fmtSize=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
const isMp3=f=>/\.mp3$/i.test(f.name)&&(!f.type||/audio\/(mpeg|mp3|x-mpeg|mpeg3)/.test(f.type));
const isPhoto=f=>/^image\/(jpeg|png)$/.test(f.type)||/\.(jpe?g|png)$/i.test(f.name);
const TOWNS=['Vineyard Haven (Tisbury)','Oak Bluffs','Edgartown','West Tisbury','Chilmark','Aquinnah','Other / visiting'];
const fld=(n,label,val='',type='text',ph='',max=300,pre='j')=>`<div class="field"><label for="${pre}-${n}">${label}</label><input id="${pre}-${n}" name="${n}" type="${type}" maxlength="${max}" value="${esc(val||'')}" placeholder="${esc(ph)}"${type==='email'?' autocomplete="email"':''}></div>`;
function profileFields(a,pre){a=a||{};const L=a.links||{},P=a.platformLinks||{},T=a.tipLinks||{},M=a.merchLinks||[],D=a.directory||{};const f=(n,l,v,t,ph,m)=>fld(n,l,v,t,ph,m,pre);
  return `<fieldset><legend>THE BASICS</legend><div class="two-f">${f('name','ARTIST / BAND NAME *',a.name,'text','Your name',80)}<div class="field"><label for="${pre}-town">HOME TOWN ON THE ISLAND</label><input id="${pre}-town" name="town" list="${pre}-towns" maxlength="60" value="${esc(a.town||'')}" placeholder="e.g. Oak Bluffs"><datalist id="${pre}-towns">${TOWNS.map(t=>`<option value="${esc(t)}">`).join('')}</datalist></div>${f('genre','GENRE',a.genre,'text','e.g. Folk, Reggae, Jazz',60)}</div>
  <div class="field"><label for="${pre}-bio">SHORT BIO</label><textarea id="${pre}-bio" name="bio" maxlength="600" placeholder="Two or three lines about you.">${esc(a.bio||'')}</textarea><div class="help"><span id="${pre}-cnt">${(a.bio||'').length}</span>/600</div></div></fieldset>
  <fieldset><legend>LINKS</legend><div class="two-f">${f('link_website','WEBSITE',L.website,'url','https://')}${f('link_instagram','INSTAGRAM',L.instagram,'text','@handle or link')}${f('link_x','X',L.x,'text','@handle or link')}${f('link_youtube','YOUTUBE',L.youtube,'url','https://')}${f('link_substack','SUBSTACK',L.substack,'url','https://')}${f('link_other','OTHER LINK',L.other,'url','https://')}</div></fieldset>
  <fieldset><legend>LISTEN ON (STREAMING)</legend><div class="two-f">${f('plat_bandcamp','BANDCAMP',P.bandcamp,'url','https://')}${f('plat_spotify','SPOTIFY',P.spotify,'url','https://')}${f('plat_apple','APPLE MUSIC',P.apple,'url','https://')}${f('plat_tidal','TIDAL',P.tidal,'url','https://')}${f('plat_amazon','AMAZON MUSIC',P.amazon,'url','https://')}${f('plat_deezer','DEEZER',P.deezer,'url','https://')}${f('plat_youtube','YOUTUBE (MUSIC)',P.youtube,'url','https://')}</div></fieldset>
  <fieldset><legend>MERCH LINKS</legend>${[0,1,2].map(i=>`<div class="two-f">${f('merch_label_'+i,'MERCH '+(i+1)+' NAME',(M[i]||{}).label,'text','e.g. T-shirts',40)}${f('merch_url_'+i,'MERCH '+(i+1)+' LINK',(M[i]||{}).url,'url','https://')}</div>`).join('')}</fieldset>
  <fieldset><legend>TIP / DONATION LINKS</legend><div class="two-f">${f('tip_venmo','VENMO',T.venmo,'text','@handle or link')}${f('tip_cashapp','CASH APP',T.cashapp,'text','$cashtag or link')}${f('tip_paypal','PAYPAL',T.paypal,'text','paypal.me name or link')}${f('tip_xmoney','X MONEY',T.xmoney,'text','@handle or link')}</div></fieldset>
  <fieldset><legend>SHOWS FROM BANDSINTOWN (OPTIONAL)</legend>${f('bandsintown','BANDSINTOWN PAGE',a.bandsintown,'url','https://www.bandsintown.com/a/...')}</fieldset>
  <fieldset><legend>GREEN ROOM DIRECTORY (OPTIONAL)</legend><p class="muted">Private. Visible only to signed-in Green Room members, never on your public page.</p>
  <label class="radio"><input type="checkbox" name="dir_listed" value="1" id="${pre}-dir"${D.listed?' checked':''}> <span>LIST ME IN THE GREEN ROOM DIRECTORY</span></label>
  <div id="${pre}-dirf" class="two-f"${D.listed?'':' hidden'}>${f('dir_email','EMAIL <span class="tag">PRIVATE</span>',D.email,'email','you@example.com',254)}${f('dir_phone','PHONE <span class="tag">PRIVATE</span>',D.phone,'tel','phone number',30)}</div></fieldset>`}
function bindProfileFields(pre){const b=$(`#${pre}-bio`);b&&(b.oninput=()=>$(`#${pre}-cnt`).textContent=b.value.length);const d=$(`#${pre}-dir`);d&&(d.onchange=()=>{$(`#${pre}-dirf`).hidden=!d.checked})}
let JOIN_DONE=false;
function pageJoin(){
  if(JOIN_DONE)return `<h1 class="prompt">SIGNUP RECEIVED</h1><div class="box hl"><b>STATUS: AWAITING APPROVAL.</b> Seán reviews every new island artist. Once you're approved, your profile and songs go live on MV ARTISTS and Island Shuffle, and you can log in to your artist admin and the Green Room.</div><p class="sec"><a class="btn solid" href="#/artist-admin">[ ARTIST LOGIN ]</a> <a class="btn" href="#/artists">[ MV ARTISTS ]</a></p>`;
  return `<p class="crumb"><a class="btn sm" href="#/artists">[ BACK TO MV ARTISTS ]</a></p><h1 class="prompt">ARTIST SIGNUP</h1><p>Build your mv.wav profile. Link everything once and islanders and visitors can find you, hear you, tip you, and see your shows. New profiles go live after Seán approves them.</p><div class="box hl grnote"><b><span class="ico" data-ico="lock" data-s="16"></span> APPROVED ARTISTS GET ACCESS TO THE GREEN ROOM.</b> Share new music and works in progress, find a sub for gigs, and talk with other island musicians.</div><p>Already signed up? <a href="#/artist-admin"><b>Log in</b></a>.</p>
  <form id="join" novalidate>
  <fieldset><legend>YOUR ACCOUNT</legend><div class="two-f">${fld('email','EMAIL (FOR LOGGING IN) *','','email','you@example.com',254)}<div></div><div class="field"><label for="j-password">PASSWORD * <span class="muted">(8+ CHARACTERS)</span></label><input id="j-password" name="password" type="password" minlength="8" maxlength="200" autocomplete="new-password"></div><div class="field"><label for="j-password2">CONFIRM PASSWORD *</label><input id="j-password2" type="password" maxlength="200" autocomplete="new-password"></div></div><p class="muted">Your login email is private. It is never shown on the site.</p></fieldset>
  ${profileFields({},'j')}
  <fieldset><legend>PHOTO (OPTIONAL)</legend><div class="field"><label for="j-photo">JPEG OR PNG, UP TO 8 MB</label><input id="j-photo" name="photo" type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" style="width:100%;font:inherit"><div id="j-prev" class="help"></div></div></fieldset>
  <fieldset><legend>FIRST SHOW (OPTIONAL)</legend><p class="muted">Add more shows any time from your artist admin.</p><div class="two-f">${fld('show_date','DATE','','date')}${fld('show_time','TIME','','time')}${fld('show_venue','VENUE','','text','Venue name',80)}${fld('show_town','TOWN','','text','Town',60)}</div></fieldset>
  <fieldset><legend>YOUR MUSIC FOR ISLAND SHUFFLE</legend>
  <p>Upload up to <b>3 songs as MP3</b> (up to 20 MB each). Once you're approved they play in the <b>ISLAND SHUFFLE</b> player.</p>
  <div class="song-top"><span class="song-count" id="j-scount" aria-live="polite">0 / 3 SONGS</span><span class="muted">MP3 ONLY · UP TO 3 SONGS</span></div>
  <div id="j-slots" class="slots"></div>
  <button type="button" class="btn" id="j-addsong">[ + ADD ANOTHER SONG ]</button>
  <p class="muted song-msg" id="j-smsg" role="status"></p>
  <label class="radio sec"><input type="checkbox" id="j-rights"> <span>I OWN THE RIGHTS TO THESE TRACKS (OR HAVE PERMISSION) AND ALLOW mv.wav TO STREAM THEM IN THE ISLAND SHUFFLE PLAYER.</span></label></fieldset>
  <div aria-hidden="true" style="position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden"><label for="j-company">Company</label><input id="j-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
  <p class="formerr" id="j-err" role="alert"></p><p class="muted" id="j-prog" role="status"></p>
  <button type="submit" class="btn solid sec" id="j-go">[ SUBMIT FOR APPROVAL ]</button></form>`}
function bindJoin(){const f=$('#join');if(!f)return;bindProfileFields('j');
  let SLOTS=[{title:'',file:null}];
  const box=$('#j-slots'),cnt=$('#j-scount'),addb=$('#j-addsong'),smsg=$('#j-smsg');
  function drawSlots(focus){const n=SLOTS.length,full=n>=MAX_SONGS;
    cnt.textContent=`${n} / ${MAX_SONGS} SONGS`;
    box.innerHTML=SLOTS.map((x,i)=>`<div class="slot"><div class="slot-h"><b>SONG ${i+1}</b>${n>1?`<button type="button" class="btn sm" data-srm="${i}" aria-label="Remove song ${i+1}">[ REMOVE ]</button>`:''}</div>
      <div class="slot-b"><div class="field"><label for="st-${i}">SONG TITLE</label><input id="st-${i}" type="text" maxlength="80" value="${esc(x.title)}" data-st="${i}" placeholder="Song title"></div>
      <div class="field"><span class="lbl" id="sf-l-${i}">FILE (MP3)</span><label class="btn upbtn" for="sf-${i}">${x.file?'[ CHANGE FILE ]':'[ CHOOSE MP3 ]'}</label><input id="sf-${i}" class="srfile" type="file" accept=".mp3,audio/mpeg" data-sf="${i}" aria-labelledby="sf-l-${i}">
      <div class="slot-f muted">${x.file?`${esc(x.file.name)} · ${fmtSize(x.file.size)}`:'&gt; NO FILE CHOSEN'}</div></div></div></div>`).join('');
    addb.disabled=full;addb.textContent=full?'[ 3 SONG LIMIT REACHED ]':'[ + ADD ANOTHER SONG ]';
    $$('[data-st]',box).forEach(x=>x.oninput=()=>{SLOTS[+x.dataset.st].title=x.value});
    $$('[data-sf]',box).forEach(x=>x.onchange=e=>{const fl=e.target.files[0];if(!fl)return;
      if(!isMp3(fl)){toast('MP3 FILES ONLY');e.target.value='';return}
      if(fl.size>MAX_MP3){toast('THAT FILE IS OVER 20 MB');e.target.value='';return}
      const s=SLOTS[+x.dataset.sf];s.file=fl;if(!s.title.trim())s.title=fl.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').slice(0,80);drawSlots()});
    $$('[data-srm]',box).forEach(b=>b.onclick=()=>{SLOTS.splice(+b.dataset.srm,1);smsg.textContent='';drawSlots()});
    if(focus){const t=$(`#st-${SLOTS.length-1}`);t&&t.focus()}}
  addb.onclick=()=>{if(SLOTS.length>=MAX_SONGS){smsg.textContent='> YOU CAN ADD UP TO 3 SONGS.';return}SLOTS.push({title:'',file:null});smsg.textContent='';drawSlots(true)};
  drawSlots();
  $('#j-photo').onchange=e=>{const fl=e.target.files[0];if(fl&&(!isPhoto(fl)||fl.size>MAX_PHOTO)){toast(fl.size>MAX_PHOTO?'PHOTO IS OVER 8 MB':'PHOTO MUST BE JPEG OR PNG');e.target.value='';$('#j-prev').innerHTML='';return}
    $('#j-prev').innerHTML=fl?`<img src="${URL.createObjectURL(fl)}" alt="Photo preview" width="96" height="96" style="object-fit:cover;border:2px solid var(--fg);margin-top:6px">`:''};
  let busy=false;
  f.onsubmit=async e=>{e.preventDefault();if(busy)return;const err=$('#j-err'),prog=$('#j-prog');err.textContent='';
    const bad=(m,id)=>{err.textContent='> '+m;const el=id&&$('#'+id);el&&el.focus()};
    const v=id=>$('#'+id).value.trim();
    if(!v('j-email')||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('j-email')))return bad('ENTER A VALID EMAIL.','j-email');
    if($('#j-password').value.length<8)return bad('PASSWORD MUST BE AT LEAST 8 CHARACTERS.','j-password');
    if($('#j-password').value!==$('#j-password2').value)return bad('PASSWORDS DO NOT MATCH.','j-password2');
    if(!v('j-name'))return bad('ENTER YOUR ARTIST OR BAND NAME.','j-name');
    if((v('j-show_venue')||v('j-show_date'))&&!(v('j-show_venue')&&v('j-show_date')))return bad('FOR A SHOW, ENTER BOTH THE DATE AND THE VENUE.',v('j-show_date')?'j-show_venue':'j-show_date');
    const songs=SLOTS.filter(x=>x.file);
    if(songs.length>MAX_SONGS)return bad('UP TO 3 SONGS.');
    if(songs.length&&!$('#j-rights').checked)return bad('PLEASE TICK THE BOX CONFIRMING YOU OWN THE RIGHTS TO YOUR SONGS.','j-rights');
    const fd=new FormData(f);if(!$('#j-photo').files.length)fd.delete('photo');
    if(songs.length)fd.set('rights','1');
    songs.forEach((x,i)=>{fd.append('song_title_'+i,x.title.trim());fd.append('song_'+i,x.file,x.file.name)});
    busy=true;$('#j-go').disabled=true;prog.textContent='> SENDING…';
    const r=await xhrUpload('POST','/api/mvwav/signup',fd,pc=>{prog.textContent=`> UPLOADING… ${pc}%`});
    busy=false;$('#j-go').disabled=false;prog.textContent='';
    if(r.ok){JOIN_DONE=true;render();scrollTo(0,0);return}
    const fieldMap={email:'j-email',password:'j-password',name:'j-name',rights:'j-rights',photo:'j-photo',date:'j-show_date',time:'j-show_time',venue:'j-show_venue',dir_email:'j-dir_email',dir_phone:'j-dir_phone'};
    bad(String(r.j.error||(r.status===429?'Too many signups from here. Please wait a bit.':'Sorry, that did not go through. Please try again.')).toUpperCase(),fieldMap[r.j.field])}}
/* login (shared by Green Room and artist admin) */
const GR_INTRO='The Green Room is for approved mv.wav artists and gear sellers: a place to grow together as island musicians. Share new music and works in progress and get feedback from other artists, find a sub for your gig, and talk shop.';
function loginView(where){const gr=where==='green-room';
  return `<div class="lockbox box"><span class="ico" data-ico="lock" data-s="48"></span><h1 class="prompt">${gr?'GREEN ROOM':'ARTIST &amp; SELLER LOGIN'}</h1><p>${gr?GR_INTRO:'Approved mv.wav artists: log in to edit your profile, photo, links, tips, shows and songs. Approved gear sellers: log in to see your listings and the Green Room.'}</p>
  <form id="lg-form" style="max-width:360px;margin:16px auto;text-align:left" novalidate><div class="field"><label for="lg-e">EMAIL</label><input id="lg-e" type="email" autocomplete="username" maxlength="254"></div><div class="field"><label for="lg-p">PASSWORD</label><input id="lg-p" type="password" autocomplete="current-password" maxlength="200"></div><p class="formerr" id="lg-err" role="alert"></p><button class="btn solid" type="submit" style="width:100%">[ LOG IN ]</button></form>
  <p><a href="#/forgot"><b>Forgot password?</b></a></p>
  <p>Not a member? <a href="#/join"><b>Artist sign up</b></a> or <a href="#/sell"><b>sell your gear</b></a>. Approved artists and sellers get access to the Green Room.</p></div>`}
function bindLogin(after){const f=$('#lg-form');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const b=$('button',f),er=$('#lg-err');er.textContent='';
  const email=$('#lg-e').value.trim(),password=$('#lg-p').value;if(!email||!password){er.textContent='> ENTER YOUR EMAIL AND PASSWORD.';return}
  b.disabled=true;const r=await api('/api/mvwav/login',{method:'POST',json:{email,password}});b.disabled=false;
  if(r.ok&&r.j.token){setToken(r.j.token);ME=r.j.artist||null;SELL_ACCT=r.j.seller||null;if(ME)await loadSellAcct();$('#lg-p').value='';await refreshLive();after();return}
  er.textContent=r.status===403&&r.j.code==='pending'?'> YOUR SIGN-UP IS AWAITING APPROVAL. YOU CAN LOG IN ONCE SEÁN APPROVES IT.':'> '+String(r.j.error||'Could not log in.').toUpperCase()}}
/* forgot / reset password */
let FORGOT_SENT=false,RESET_DONE=false;
function pageForgot(){if(FORGOT_SENT)return `<div class="lockbox box"><span class="ico" data-ico="lock" data-s="48"></span><h1 class="prompt">CHECK YOUR EMAIL</h1><p>If that email belongs to an mv.wav artist or seller, a reset link is on its way. It works once and expires in 60 minutes.</p><p class="muted">Nothing yet? Check your spam folder, or try again in a few minutes.</p><p class="sec"><a class="btn solid" href="#/artist-admin">[ BACK TO LOGIN ]</a></p></div>`;
  return `<div class="lockbox box"><span class="ico" data-ico="lock" data-s="48"></span><h1 class="prompt">FORGOT PASSWORD</h1><p>Enter the email you signed up with and we'll send you a link to pick a new password.</p>
  <form id="fg-form" style="max-width:360px;margin:16px auto;text-align:left" novalidate><div class="field"><label for="fg-e">EMAIL</label><input id="fg-e" type="email" autocomplete="username" maxlength="254"></div><p class="formerr" id="fg-err" role="alert"></p><button class="btn solid" type="submit" style="width:100%">[ SEND RESET LINK ]</button></form>
  <p><a href="#/artist-admin">Back to login</a></p></div>`}
function bindForgot(){const f=$('#fg-form');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const b=$('button',f),er=$('#fg-err');er.textContent='';
  const email=$('#fg-e').value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){er.textContent='> ENTER A VALID EMAIL.';return}
  b.disabled=true;const r=await api('/api/mvwav/forgot',{method:'POST',json:{email}});b.disabled=false;
  if(r.ok){FORGOT_SENT=true;render();scrollTo(0,0);return}
  er.textContent='> '+String(r.j.error||'Could not send that. Please try again.').toUpperCase()}}
function pageReset(tok){if(RESET_DONE)return `<div class="lockbox box"><span class="ico" data-ico="lock" data-s="48"></span><h1 class="prompt">PASSWORD UPDATED</h1><p>You're all set. Log in with your new password.</p><p class="sec"><a class="btn solid" href="#/artist-admin">[ LOG IN ]</a></p></div>`;
  return `<div class="lockbox box"><span class="ico" data-ico="lock" data-s="48"></span><h1 class="prompt">NEW PASSWORD</h1><p>Pick a new password for your mv.wav login (8 characters or more).</p>
  <form id="rs-form" style="max-width:360px;margin:16px auto;text-align:left" novalidate><div class="field"><label for="rs-p">NEW PASSWORD</label><input id="rs-p" type="password" autocomplete="new-password" maxlength="200"></div><div class="field"><label for="rs-p2">CONFIRM NEW PASSWORD</label><input id="rs-p2" type="password" autocomplete="new-password" maxlength="200"></div><p class="formerr" id="rs-err" role="alert"></p><button class="btn solid" type="submit" style="width:100%">[ SET NEW PASSWORD ]</button></form>
  <p><a href="#/forgot">Need a new link?</a></p></div>`}
function bindReset(tok){const f=$('#rs-form');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const b=$('button',f),er=$('#rs-err');er.textContent='';
  const p1=$('#rs-p').value,p2=$('#rs-p2').value;
  if(p1.length<8){er.textContent='> PASSWORD MUST BE AT LEAST 8 CHARACTERS.';return}
  if(p1!==p2){er.textContent='> PASSWORDS DO NOT MATCH.';return}
  b.disabled=true;const r=await api('/api/mvwav/reset',{method:'POST',json:{token:tok,password:p1}});b.disabled=false;
  if(r.ok){RESET_DONE=true;$('#rs-p').value=$('#rs-p2').value='';render();scrollTo(0,0);return}
  er.textContent='> '+String(r.j.error||'Could not reset your password. Please try again.').toUpperCase()}}
/* artist admin */
function pageAdmin(){if(!signed())return loginView('admin');if(!ME)return pageSellerHome('SELLER PAGE');const a=ME;const n=a.songs.length;
  const showRowF=(s,i)=>`<form class="slot" data-show="${s?s.id:'new'}" novalidate><div class="slot-h"><b>${s?'SHOW':'ADD A SHOW'}</b>${s?`<button type="button" class="btn sm" data-showdel="${s.id}">[ DELETE ]</button>`:''}</div><div class="slot-b showf">${fld('date','DATE',s&&s.date,'date','',10,'sh'+i)}${fld('time','TIME',s&&s.time,'time','',5,'sh'+i)}${fld('venue','VENUE *',s&&s.venue,'text','Venue name',80,'sh'+i)}${fld('town','TOWN',s&&s.town,'text','Town',60,'sh'+i)}${fld('note','NOTE',s&&s.note,'text','e.g. with special guests',80,'sh'+i)}<div class="field"><span class="lbl">&nbsp;</span><button class="btn solid" type="submit">${s?'[ SAVE SHOW ]':'[ ADD SHOW ]'}</button></div></div></form>`;
  return `<div class="sec-h"><h1 class="prompt">ARTIST ADMIN</h1><span><a class="btn sm" href="#/artists/${esc(a.id)}">[ MY PUBLIC PAGE ]</a> <a class="btn sm" href="#/green-room">[ GREEN ROOM ]</a> <button class="btn sm" id="ad-out">[ SIGN OUT ]</button></span></div>
  <p>Signed in as <b>${esc(a.name)}</b>. Changes go live on your public MV ARTISTS page right away.</p>
  <p class="formerr" id="ad-err" role="alert"></p><p class="muted" id="ad-prog" role="status"></p>
  <section class="sec"><h2 class="prompt">SONGS</h2><div class="song-top"><span class="song-count" id="ad-scount">${n} / ${meMax()} LIVE SONGS</span><span class="muted">MP3 ONLY · UP TO 20 MB EACH · LIMIT OF ${meMax()}</span></div>
  <label class="radio"><input type="checkbox" id="ad-rights"> <span>I OWN THE RIGHTS TO SONGS I UPLOAD (OR HAVE PERMISSION) AND ALLOW mv.wav TO STREAM THEM.</span></label>
  <div class="slots sec">${a.songs.map((s,i)=>`<div class="slot"><div class="slot-h"><b>SONG ${i+1}</b><button type="button" class="btn sm" data-songdel="${s.id}" data-t="${esc(s.title)}">[ REMOVE ]</button></div><div class="slot-b"><div class="field"><label for="sg-${s.id}">SONG TITLE</label><input id="sg-${s.id}" type="text" maxlength="80" value="${esc(s.title)}"><button type="button" class="btn sm" data-songtitle="${s.id}" style="margin-top:6px">[ SAVE TITLE ]</button></div>
    <div class="field"><span class="lbl">LISTEN · ${fmtSize(s.size)}</span><audio controls preload="none" src="${esc(API+s.src)}" style="width:100%"></audio><label class="btn upbtn" for="sw-${s.id}" style="margin-top:6px">[ SWAP FILE ]</label><input id="sw-${s.id}" class="srfile" type="file" accept=".mp3,audio/mpeg" data-swap="${s.id}" aria-label="Swap the MP3 for ${esc(s.title)}"></div></div></div>`).join('')}</div>
  ${n<meMax()?`<form id="ad-add" class="slot" novalidate><div class="slot-h"><b>ADD A SONG</b><span>${meMax()-n} LEFT</span></div><div class="slot-b"><div class="field"><label for="ad-ntitle">SONG TITLE</label><input id="ad-ntitle" type="text" maxlength="80" placeholder="Song title"></div><div class="field"><span class="lbl" id="ad-nfl">FILE (MP3)</span><label class="btn upbtn" for="ad-nfile">[ CHOOSE MP3 ]</label><input id="ad-nfile" class="srfile" type="file" accept=".mp3,audio/mpeg" aria-labelledby="ad-nfl"><div class="slot-f muted" id="ad-nname">&gt; NO FILE CHOSEN</div><button class="btn solid" type="submit" style="margin-top:6px">[ UPLOAD SONG ]</button></div></div></form>`:`<p class="box hl">3 SONG LIMIT REACHED. REMOVE A SONG OR SWAP ITS FILE TO CHANGE YOUR LINEUP.</p>`}</section>
  <section class="sec"><h2 class="prompt">PHOTO</h2><div class="two side"><div>${photo({...a,photo:a.photo?API+a.photo:null})}</div><div><div class="field"><label for="ad-photo">NEW PHOTO (JPEG OR PNG, UP TO 8 MB)</label><input id="ad-photo" type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" style="width:100%;font:inherit"></div>${a.photo?'<button class="btn sm" id="ad-photodel" type="button">[ REMOVE PHOTO ]</button>':''}</div></div></section>
  <section class="sec"><h2 class="prompt">PROFILE</h2><form id="ad-prof" novalidate>${profileFields(a,'ad')}<button class="btn solid" type="submit">[ SAVE PROFILE ]</button></form></section>
  <section class="sec"><h2 class="prompt">UPCOMING SHOWS</h2><div class="slots">${a.shows.map((s,i)=>showRowF(s,i)).join('')}${showRowF(null,'n')}</div></section>
  <section class="sec"><h2 class="prompt">PASSWORD</h2><form id="ad-pw" class="two-f" novalidate><div class="field"><label for="ad-cur">CURRENT PASSWORD</label><input id="ad-cur" type="password" autocomplete="current-password" maxlength="200"></div><div class="field"><label for="ad-new">NEW PASSWORD (8+)</label><input id="ad-new" type="password" autocomplete="new-password" maxlength="200"></div><div><button class="btn" type="submit">[ CHANGE PASSWORD ]</button></div></form></section>`}
function bindAdmin(){const rr=()=>{const y=scrollY;render();scrollTo(0,y)};
  if(!signed()){bindLogin(rr);return}
  if(!ME){bindSellerHome(rr);return}
  bindProfileFields('ad');
  const err=m=>{$('#ad-err').textContent=m?'> '+String(m).toUpperCase():'';if(m)$('#ad-err').scrollIntoView({block:'center'})};
  const prog=m=>{$('#ad-prog').textContent=m||''};
  const done=async(r,msg)=>{prog('');if(r.status===401){toast('PLEASE LOG IN AGAIN');rr();return false}if(!r.ok){err(r.j.error||'Something went wrong. Please try again.');return false}
    ME=r.j.artist||ME;await refreshLive();rr();toast(msg);return true};
  const rights=()=>{if($('#ad-rights').checked)return true;err('Please tick the box confirming you own the rights to the song.');$('#ad-rights').focus();return false};
  $('#ad-out').onclick=()=>logout().then(rr);
  $('#ad-prof').onsubmit=async e=>{e.preventDefault();err('');const fd=new FormData(e.target);const o={};fd.forEach((v,k)=>{o[k]=String(v)});if(!o.name.trim())return err('Enter your artist or band name.');
    prog('> SAVING…');done(await api('/api/mvwav/me',{method:'PUT',json:o}),'PROFILE SAVED · LIVE NOW')};
  const ph=$('#ad-photo');ph.onchange=async()=>{const fl=ph.files[0];if(!fl)return;err('');if(!isPhoto(fl))return err('Photo must be a JPEG or PNG.');if(fl.size>MAX_PHOTO)return err('Photo is over 8 MB.');
    const fd=new FormData();fd.append('photo',fl,fl.name);done(await xhrUpload('POST','/api/mvwav/me/photo',fd,p=>prog(`> UPLOADING PHOTO… ${p}%`)),'PHOTO UPDATED')};
  const pd=$('#ad-photodel');pd&&(pd.onclick=async()=>{if(!confirm('Remove your photo?'))return;done(await api('/api/mvwav/me/photo',{method:'DELETE'}),'PHOTO REMOVED')});
  $$('[data-songdel]').forEach(b=>b.onclick=async()=>{if(!confirm(`Remove "${b.dataset.t}"? It comes off the site and the file is deleted.`))return;err('');done(await api('/api/mvwav/me/songs/'+b.dataset.songdel,{method:'DELETE'}),'SONG REMOVED')});
  $$('[data-songtitle]').forEach(b=>b.onclick=async()=>{const t=$('#sg-'+b.dataset.songtitle).value.trim();if(!t)return err('Enter a song title.');err('');done(await api('/api/mvwav/me/songs/'+b.dataset.songtitle,{method:'PUT',json:{title:t}}),'TITLE SAVED')});
  $$('[data-swap]').forEach(x=>x.onchange=async()=>{const fl=x.files[0];if(!fl)return;err('');if(!isMp3(fl)){x.value='';return err('MP3 files only.')}if(fl.size>MAX_MP3){x.value='';return err('That file is over 20 MB.')}if(!rights()){x.value='';return}
    const fd=new FormData();fd.append('rights','1');fd.append('title',$('#sg-'+x.dataset.swap).value.trim());fd.append('song',fl,fl.name);done(await xhrUpload('PUT','/api/mvwav/me/songs/'+x.dataset.swap,fd,p=>prog(`> UPLOADING… ${p}%`)),'SONG FILE SWAPPED')});
  const add=$('#ad-add');if(add){const nf=$('#ad-nfile');nf.onchange=()=>{const fl=nf.files[0];if(fl&&!isMp3(fl)){nf.value='';toast('MP3 FILES ONLY')}else if(fl&&fl.size>MAX_MP3){nf.value='';toast('THAT FILE IS OVER 20 MB')}const g=nf.files[0];$('#ad-nname').textContent=g?g.name+' · '+fmtSize(g.size):'> NO FILE CHOSEN';if(g&&!$('#ad-ntitle').value.trim())$('#ad-ntitle').value=g.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').slice(0,80)};
    add.onsubmit=async e=>{e.preventDefault();err('');const fl=nf.files[0];if(!fl)return err('Choose an MP3 file.');if(!rights())return;
      const fd=new FormData();fd.append('rights','1');fd.append('title',$('#ad-ntitle').value.trim());fd.append('song',fl,fl.name);done(await xhrUpload('POST','/api/mvwav/me/songs',fd,p=>prog(`> UPLOADING… ${p}%`)),'SONG ADDED · LIVE NOW')}}
  $$('form[data-show]').forEach(fm=>fm.onsubmit=async e=>{e.preventDefault();err('');const o={};new FormData(fm).forEach((v,k)=>{o[k]=String(v).trim()});if(!o.date)return err('Pick a date for the show.');if(!o.venue)return err('Enter the venue.');
    const id=fm.dataset.show;done(await api('/api/mvwav/me/shows'+(id==='new'?'':'/'+id),{method:id==='new'?'POST':'PUT',json:o}),id==='new'?'SHOW ADDED':'SHOW SAVED')});
  $$('[data-showdel]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this show?'))return;err('');done(await api('/api/mvwav/me/shows/'+b.dataset.showdel,{method:'DELETE'}),'SHOW DELETED')});
  $('#ad-pw').onsubmit=async e=>{e.preventDefault();err('');const cur=$('#ad-cur').value,nw=$('#ad-new').value;if(nw.length<8)return err('New password must be at least 8 characters.');
    const r=await api('/api/mvwav/me/password',{method:'POST',json:{current:cur,password:nw}});if(!r.ok)return err(r.j.error||'Could not change the password.');$('#ad-cur').value='';$('#ad-new').value='';toast('PASSWORD CHANGED')}}
const STORE_API=RESERVE_URL.replace(/\/api\/mvwav\/reserve$/,'');
const STORE_CATS=window.STORE_CATS||['STRINGS','GUITARS','KEYBOARDS','RECORDING','PA & SPEAKERS','OTHER'];
function priceHTML(p){return p.offer?'<div class="price">MAKE AN OFFER</div>':p.price?`<div class="price">${esc(p.price)}${p.priceNote?` <span class="muted">${esc(p.priceNote)}</span>`:''}</div>`:'<div class="price">PRICE COMING SOON</div>'}
function productCard(p){const art=((window.ART||{})[p.art]||[]).join('\n');
  const btn=p.offer?`<button class="btn solid" data-offer="${esc(p.id)}">[ MAKE AN OFFER ]</button>`:p.price?`<button class="btn solid" data-res="${esc(p.id)}">[ ADD TO RESERVATION ]</button>`:`<button class="btn solid" type="button" disabled aria-disabled="true">[ COMING SOON ]</button>`;
  return `<div class="card prod"><pre class="ascii" aria-hidden="true">${esc(art)}</pre><div class="muted note-i">ILLUSTRATION, NOT A PHOTO</div><div><span class="tag${p.condition==='USED'?' acc':''}">${esc(p.condition)}</span> <span class="tag">${esc(p.cat)}</span></div><h3>${esc(p.name)}</h3><p class="desc">${esc(p.desc)}</p><div class="muted">QTY ${p.qty} · SELLER: ${esc(String(p.seller).toUpperCase())}</div>${priceHTML(p)}${btn}</div>`}
function pageShop(){
  const c=SHOPCAT;const cats=['ALL',...STORE_CATS];const n=k=>k==='ALL'?PRODUCTS.length:PRODUCTS.filter(p=>p.cat===k).length;
  const list=PRODUCTS.filter(p=>c==='ALL'||p.cat===c);
  return `<h1 class="prompt">ISLAND MUSIC 2.0</h1><p class="lead">The island's music store closed. This is its replacement: an online store of local gear and stock. Reserve strings and pick them up nearby, or make an offer on used gear.</p>
  <div class="box hl sellbox"><h2 class="prompt">HAVE MUSIC GEAR YOU WANT TO SELL? SIGN UP HERE</h2><p>List your gear on Island Music 2.0. Seán reviews every listing.</p><a class="btn solid" href="#/sell">[ SELL YOUR GEAR ]</a></div>
  <p class="box"><b>Reserve now, pay at pickup (cash, Venmo or card).</b> Pickup on Martha's Vineyard, arranged after you reserve. Used gear is sold by offer: send an offer and the seller will email you.</p>
  <div class="tabs">${cats.map(k=>`<button class="btn sm${c===k?' sel':''}" data-cat="${esc(k)}">${esc(k)} (${n(k)})</button>`).join('')}<button class="btn sm" id="shopCart" style="margin-left:auto"><span class="ico" data-ico="cart" data-s="16"></span> VIEW CART</button></div>
  ${list.length?`<div class="grid">${list.map(productCard).join('')}</div>`:`<div class="empty box">&gt; NOTHING HERE YET — HAVE SOME TO SELL? <a href="#/sell"><b>SIGN UP</b></a></div>`}`}
/* MAKE AN OFFER (used gear): emailed by the server to the item's seller; the buyer gets no automatic email */
function openOffer(id){const p=PRODUCTS.find(x=>x.id===id);if(!p||!p.offer)return;
  modal(`<h2 class="prompt">MAKE AN OFFER</h2><p><b>${esc(p.name)}</b> <span class="tag">${esc(p.condition)}</span></p><p class="muted">Your email is private. It goes only to the seller, who will email you about pickup.</p>
  <form id="offerForm" novalidate>
  <div class="field"><label for="of-name">YOUR NAME</label><input id="of-name" type="text" maxlength="80" autocomplete="name"></div>
  <div class="field"><label for="of-email">YOUR EMAIL (PRIVATE)</label><input id="of-email" type="email" maxlength="254" autocomplete="email"></div>
  <div class="field"><label for="of-amt">YOUR OFFER ($)</label><input id="of-amt" type="text" inputmode="decimal" maxlength="10" placeholder="e.g. 150"></div>
  <div class="field"><label for="of-msg">MESSAGE (OPTIONAL)</label><textarea id="of-msg" maxlength="500" rows="3"></textarea></div>
  <div aria-hidden="true" style="position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden"><label for="of-company">Company</label><input id="of-company" type="text" tabindex="-1" autocomplete="off"></div>
  <p class="formerr" id="of-err" role="alert"></p>
  <button class="btn solid" type="submit" id="of-go">[ SEND OFFER ]</button> <button class="btn" type="button" data-x>[ CANCEL ]</button></form>`);
  const f=$('#offerForm'),er=$('#of-err'),go=$('#of-go');
  f.onsubmit=async e=>{e.preventDefault();er.textContent='';
    const name=$('#of-name').value.trim(),email=$('#of-email').value.trim(),amount=$('#of-amt').value.trim(),message=$('#of-msg').value.trim();
    if(!name){er.textContent='> ENTER YOUR NAME.';return}
    if(!/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/.test(email)){er.textContent='> ENTER A VALID EMAIL.';return}
    if(!/^\$?\s*\d{1,6}(\.\d{1,2})?$/.test(amount.replace(/,/g,''))){er.textContent='> ENTER YOUR OFFER AS A DOLLAR AMOUNT, LIKE 150.';return}
    go.disabled=true;let r,j={};
    try{r=await fetch(STORE_API+'/api/mvwav/offers',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({item:p.id,name,email,amount,message,company:$('#of-company').value})});try{j=await r.json()}catch{}}
    catch{go.disabled=false;er.textContent='> COULD NOT REACH THE SERVER. TRY AGAIN.';return}
    if(!r.ok||!j.ok){go.disabled=false;er.textContent='> '+String(j.error||'Could not send your offer. Please try again.').toUpperCase();return}
    modal(`<h2 class="prompt">OFFER SENT</h2><div class="box hl"><b>OFFER SENT — THE SELLER WILL EMAIL YOU ABOUT PICKUP.</b></div><p><button class="btn solid" data-x>[ OK ]</button></p>`)}}
/* SELL YOUR GEAR: seller sign-up, stored as pending; Seán reviews every listing */
let SELL_DONE=false;
async function loadSellAcct2(){if(ME)await loadSellAcct();else if(TOKEN){const r=await api('/api/mvwav/me');if(r.ok)SELL_ACCT=r.j.seller||SELL_ACCT}}
/* Seller photos: shrunk on the phone/computer to max 1600px JPEG before upload (canvas re-encode drops EXIF/GPS).
   If the browser can't open a file (some HEIC), the original goes up if it's 10 MB or less and the server converts it. */
const SELL_MAX_PHOTOS=3,SELL_MAX_BYTES=10*1024*1024;
let SELL_PHOTOS=[]; // {blob,url,name}
function sellThumbs(){const box=$('#sl-thumbs'),cnt=$('#sl-photo-count'),btn=$('#sl-photo-btn');if(!box)return;
  box.innerHTML=SELL_PHOTOS.map((p,i)=>`<div class="thumb"><img src="${p.url}" alt="Photo ${i+1}"><button type="button" class="btn sm" data-rmphoto="${i}" aria-label="Remove photo ${i+1}">[ REMOVE ]</button></div>`).join('');
  if(cnt)cnt.textContent=SELL_PHOTOS.length?`${SELL_PHOTOS.length} OF ${SELL_MAX_PHOTOS} PHOTOS`:'';
  if(btn){btn.disabled=SELL_PHOTOS.length>=SELL_MAX_PHOTOS;btn.textContent=SELL_PHOTOS.length?'[ ADD ANOTHER PHOTO ]':'[ UPLOAD A PHOTO ]'}
  $$('[data-rmphoto]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.rmphoto;const [p]=SELL_PHOTOS.splice(i,1);if(p)URL.revokeObjectURL(p.url);sellThumbs()})}
async function shrinkPhoto(file){
  const load=async()=>{
    if(window.createImageBitmap){try{return await createImageBitmap(file,{imageOrientation:'from-image'})}catch{}}
    const u=URL.createObjectURL(file);
    try{return await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('decode'));im.src=u})}finally{setTimeout(()=>URL.revokeObjectURL(u),10000)}};
  let img;try{img=await load()}catch{img=null}
  const w=img&&(img.width||img.naturalWidth),h=img&&(img.height||img.naturalHeight);
  if(img&&w&&h){
    const k=Math.min(1,1600/Math.max(w,h));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
    const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);if(img.close)img.close();
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',0.85));
    if(blob&&blob.size<=SELL_MAX_BYTES)return blob}
  if(file.size>SELL_MAX_BYTES)throw new Error('too big');
  return file}
function bindSellPhotos(){const inp=$('#sl-photos'),btn=$('#sl-photo-btn'),er=$('#sl-err');if(!inp||!btn)return;
  btn.onclick=()=>inp.click();
  inp.onchange=async()=>{const files=[...inp.files];inp.value='';er.textContent='';
    for(const f of files){
      if(SELL_PHOTOS.length>=SELL_MAX_PHOTOS){er.textContent='> UP TO '+SELL_MAX_PHOTOS+' PHOTOS.';break}
      if(f.type&&!/^image\//.test(f.type)&&!/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name||'')){er.textContent='> THAT FILE IS NOT A PHOTO.';continue}
      btn.disabled=true;btn.textContent='[ PREPARING PHOTO… ]';
      try{const blob=await shrinkPhoto(f);SELL_PHOTOS.push({blob,url:URL.createObjectURL(blob),name:'photo-'+(SELL_PHOTOS.length+1)+'.jpg'})}
      catch{er.textContent='> THAT PHOTO IS TOO BIG (MAX 10 MB) OR COULD NOT BE READ.'}
      sellThumbs()}}}
function pageSell(){
  if(SELL_DONE)return `<h1 class="prompt">RECEIVED — SEÁN REVIEWS EVERY LISTING</h1><div class="box hl"><b>THANKS! YOUR SUBMISSION IS IN.</b> Seán looks at every listing before anything goes up. Once he approves it you can log in with your email and password to reach the Green Room and see your listings. <a href="#/artist-admin"><b>Log in</b></a></div><p class="sec"><a class="btn solid" href="#/island-music">[ BACK TO ISLAND MUSIC 2.0 ]</a></p>`;
  const F=(n,l,t,ph,m)=>fld(n,l,'',t,ph,m,'sl');
  const li=signed(); // signed-in artists/sellers add items under their own login: no email or password to type
  const pwBox=li?`<p class="box hl">SIGNED IN. THIS ITEM GOES UNDER YOUR LOGIN.</p>`:`<div class="two-f"><div class="field"><label for="sl-password">PASSWORD * (8+ CHARACTERS)</label><input id="sl-password" name="password" type="password" autocomplete="new-password" maxlength="200"></div><div class="field"><label for="sl-password2">CONFIRM PASSWORD *</label><input id="sl-password2" name="password2" type="password" autocomplete="new-password" maxlength="200"></div></div><p class="muted" style="margin:0 0 8px">Your email is your login. Once Seán approves you, log in with it to use the Green Room. Already have an mv.wav login? Use the same password.</p>`;
  return `<p class="crumb"><a class="btn sm" href="#/island-music">[ BACK TO ISLAND MUSIC 2.0 ]</a></p><h1 class="prompt">SELL YOUR GEAR</h1><p>Have music gear you want to sell? Tell us about it. Seán reviews every listing before anything goes up. Your email is private.</p>
  <form id="sellForm" novalidate>
  <fieldset><legend>ABOUT YOU</legend><div class="two-f">${F('name','YOUR NAME *','text','Your name',80)}${li?'':F('email','EMAIL (PRIVATE, YOUR LOGIN) *','email','you@example.com',254)}
  <div class="field"><label for="sl-town">TOWN ON MARTHA'S VINEYARD</label><select id="sl-town" name="town" style="width:100%"><option value="">CHOOSE…</option>${TOWNS.map(t=>`<option>${esc(t)}</option>`).join('')}</select></div></div>${pwBox}</fieldset>
  <fieldset><legend>THE GEAR</legend>
  <div class="two-f"><div class="field"><label for="sl-category">CATEGORY *</label><select id="sl-category" name="category" style="width:100%"><option value="">CHOOSE…</option>${STORE_CATS.map(k=>`<option>${esc(k)}</option>`).join('')}</select></div>
  <div class="field"><label for="sl-condition">CONDITION *</label><select id="sl-condition" name="condition" style="width:100%"><option value="">CHOOSE…</option>${['NEW','LIKE NEW','USED - GOOD','USED - FAIR','FOR PARTS / NOT WORKING'].map(k=>`<option>${k}</option>`).join('')}</select></div></div>
  <div class="field"><label for="sl-items">WHAT ARE YOU SELLING? *</label><textarea id="sl-items" name="items" maxlength="1000" rows="4" placeholder="Brand, model, and anything worth knowing. One item per line."></textarea></div>
  <div class="two-f">${F('asking_price','ASKING PRICE *','text','e.g. $120, or make an offer',80)}</div>
  <div class="field"><label id="sl-photos-lbl">PHOTOS OF THE GEAR (OPTIONAL, UP TO 3)</label>
    <input type="file" id="sl-photos" accept="image/*" multiple hidden>
    <p style="margin:6px 0"><button type="button" class="btn" id="sl-photo-btn" aria-describedby="sl-photos-lbl">[ UPLOAD A PHOTO ]</button> <span class="muted" id="sl-photo-count"></span></p>
    <p class="muted" style="margin:0 0 6px">Take a photo with your camera or choose one from your photo library.</p>
    <div class="thumbs" id="sl-thumbs" aria-live="polite"></div></div>
  <div class="field"><label for="sl-notes">NOTES (OPTIONAL)</label><textarea id="sl-notes" name="notes" maxlength="1000" rows="3"></textarea></div></fieldset>
  <div aria-hidden="true" style="position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden"><label for="sl-company">Company</label><input id="sl-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>
  <p class="formerr" id="sl-err" role="alert"></p>
  <button type="submit" class="btn solid sec" id="sl-go">[ SEND FOR REVIEW ]</button></form>`}
function bindSell(){const f=$('#sellForm');if(!f)return;const er=$('#sl-err'),go=$('#sl-go');
  bindSellPhotos();sellThumbs();
  f.onsubmit=async e=>{e.preventDefault();er.textContent='';
    const v=n=>(f.elements[n]?f.elements[n].value:'').trim();
    const li=signed();const body={name:v('name'),email:li?'':v('email'),password:li?'':(f.elements.password?f.elements.password.value:''),password2:li?'':(f.elements.password2?f.elements.password2.value:''),town:v('town'),category:v('category'),condition:v('condition'),items:v('items'),asking_price:v('asking_price'),notes:v('notes'),company:v('company')};
    if(!body.name){er.textContent='> ENTER YOUR NAME.';return}
    if(!li&&!/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/.test(body.email)){er.textContent='> ENTER A VALID EMAIL.';return}
    if(!li&&body.password.length<8){er.textContent='> PASSWORD MUST BE AT LEAST 8 CHARACTERS.';return}
    if(!li&&body.password!==body.password2){er.textContent='> THE TWO PASSWORDS DO NOT MATCH.';return}
    if(!body.category){er.textContent='> CHOOSE A CATEGORY.';return}
    if(!body.condition){er.textContent='> CHOOSE THE CONDITION.';return}
    if(body.items.length<3){er.textContent='> TELL US WHAT YOU WANT TO SELL.';return}
    if(!body.asking_price){er.textContent='> ENTER YOUR ASKING PRICE (OR "MAKE AN OFFER").';return}
    const fd=new FormData();Object.entries(body).forEach(([k,v])=>fd.append(k,v));SELL_PHOTOS.forEach((p,i)=>fd.append('photos',p.blob,p.name||('photo-'+(i+1)+'.jpg')));
    go.disabled=true;let r,j={};
    try{r=await fetch(STORE_API+'/api/mvwav/sellers',{method:'POST',headers:li&&TOKEN?{Authorization:'Bearer '+TOKEN}:{},body:fd});try{j=await r.json()}catch{}}
    catch{go.disabled=false;er.textContent='> COULD NOT REACH THE SERVER. TRY AGAIN.';return}
    if(!r.ok||!j.ok){go.disabled=false;er.textContent='> '+String(j.error||'Could not send that. Please try again.').toUpperCase();return}
    SELL_PHOTOS.forEach(p=>URL.revokeObjectURL(p.url));SELL_PHOTOS=[];
    if(li)await loadSellAcct2();
    SELL_DONE=true;render();scrollTo(0,0)}}
let SHOPCAT='ALL';
/* seller page: a seller's submissions and their status (sellers have no artist profile, uploads or artist admin) */
function pageSellerHome(title){
  if(!signed())return loginView('admin');
  const s=SELL_ACCT,who=(ME||s||{}).name||'',fmt=t=>new Date(t).toLocaleDateString('en-US',{timeZone:'America/New_York',month:'short',day:'numeric',year:'numeric'});
  const subs=s?s.submissions:[],col=k=>k==='approved'?'tag acc':'tag';
  return `<div class="sec-h"><h1 class="prompt">${esc(title)}</h1><span><a class="btn sm" href="#/green-room">[ GREEN ROOM ]</a> <button class="btn sm" id="sl-out">[ SIGN OUT ]</button></span></div>
  <p>Signed in as <b>${esc(who)}</b> ${ME?'':'<span class="tag acc">SELLER</span>'}. Seán reviews every listing. Approved sellers get the Green Room.</p>
  <p><a class="btn solid" href="#/sell">[ SELL ANOTHER ITEM ]</a></p>
  <section class="sec"><h2 class="prompt">YOUR SUBMISSIONS</h2>${subs.length?subs.map(x=>`<div class="card" style="margin-bottom:12px"><div><span class="${col(x.status)}">${esc(x.status.toUpperCase())}</span> <span class="tag">${esc(x.category)}</span> <span class="muted">${esc(fmt(x.created_at))}</span></div><p style="white-space:pre-wrap;margin:6px 0"><b>${esc(x.items)}</b></p><div class="muted">${esc(x.condition)} · ASKING ${esc(x.asking_price)}${x.photos?` · ${x.photos} PHOTO${x.photos>1?'S':''}`:''}</div>${x.status==='pending'?'<div class="muted">AWAITING SEÁN\'S REVIEW.</div>':x.status==='declined'?'<div class="muted">NOT LISTED.</div>':'<div class="muted">APPROVED. SEÁN WILL BE IN TOUCH ABOUT LISTING IT.</div>'}</div>`).join(''):'<div class="empty">&gt; NO SUBMISSIONS YET.</div>'}</section>
  ${ME?'':`<section class="sec"><h2 class="prompt">PASSWORD</h2><form id="sl-pw" class="two-f" novalidate><div class="field"><label for="sl-cur">CURRENT PASSWORD</label><input id="sl-cur" type="password" autocomplete="current-password" maxlength="200"></div><div class="field"><label for="sl-new">NEW PASSWORD (8+)</label><input id="sl-new" type="password" autocomplete="new-password" maxlength="200"></div><p class="formerr" id="sl-pwerr" role="alert"></p><div><button class="btn" type="submit">[ CHANGE PASSWORD ]</button></div></form></section>`}`}
function bindSellerHome(rr){
  const o=$('#sl-out');o&&(o.onclick=()=>logout().then(()=>{location.hash='#/artist-admin';rr()}));
  const f=$('#sl-pw');f&&(f.onsubmit=async e=>{e.preventDefault();const er=$('#sl-pwerr');er.textContent='';const cur=$('#sl-cur').value,nw=$('#sl-new').value;
    if(nw.length<8){er.textContent='> NEW PASSWORD MUST BE AT LEAST 8 CHARACTERS.';return}
    const r=await api('/api/mvwav/me/password',{method:'POST',json:{current:cur,password:nw}});if(!r.ok){er.textContent='> '+String(r.j.error||'Could not change the password.').toUpperCase();return}
    $('#sl-cur').value=$('#sl-new').value='';toast('PASSWORD CHANGED')})}
/* Green Room */
let GRTAB='subs';
const SUBS=[]; // no seeded sub posts
const THREADS=[{n:'Sample Venue A (booker)',m:[['them','SAMPLE: We have a Thursday open in August.']]}];
let TH=0;
function pageGreen(){
  if(!signed())return loginView('green-room');
  const tab=(k,l)=>`<button class="btn${GRTAB===k?' sel':''}" data-gr="${k}">[ ${l} ]</button>`;
  const who=ME||SELL_ACCT,tags=(ME?'<span class="tag acc">ARTIST</span> ':'')+(SELL_ACCT?'<span class="tag acc">SELLER</span> ':'');
  return `<div class="sec-h"><h1 class="prompt">GREEN ROOM</h1><span>${ME?'<a class="btn sm" href="#/artist-admin">[ MY ARTIST ADMIN ]</a> ':''}${SELL_ACCT?`<a class="btn sm" href="${ME?'#/my-gear':'#/artist-admin'}">[ MY SELLER PAGE ]</a> `:''}<button class="btn sm" id="gr-out">[ SIGN OUT ]</button></span></div>
  <p>${GR_INTRO}</p><p class="muted">${tags}SIGNED IN AS ${esc(who.name).toUpperCase()}.</p>
  <div class="tabs">${tab('subs','FIND A SUB')}${tab('wip','NEW MUSIC / WORKS IN PROGRESS')}${tab('msg','MESSAGE BOARD / DMs')}${tab('dir','DIRECTORY')}</div>${GRTAB==='subs'?subsView():GRTAB==='wip'?wipView():GRTAB==='msg'?msgView():dirView()}`}
/* NEW MUSIC / WORKS IN PROGRESS: artist-to-artist demos + feedback. SAMPLE mockup, no storage yet (separate from the 3 public songs). */
const WIPS=[]; // no seeded demos
function wipView(){return `<div class="two"><div><h2 class="prompt">NEW MUSIC / WORKS IN PROGRESS</h2><p class="muted">Demos and new tracks shared only with other Green Room artists, for listening and feedback. Separate from your 3 public Island Shuffle songs.</p>
  ${WIPS.length?WIPS.map((w,i)=>`<div class="card wip" style="margin-bottom:12px"><div><span class="tag sample">SAMPLE</span> <span class="tag">${esc(w.kind)}</span></div><h3 style="margin:6px 0 2px">${esc(w.title)}</h3><div class="muted">${esc(w.who)} · ${esc(w.when)}</div>${w.note?`<p>${esc(w.note)}</p>`:''}
   ${w.src?`<audio controls preload="none" src="${esc(w.src)}" style="width:100%"></audio>`:'<p class="muted">&gt; NO AUDIO ATTACHED.</p>'}
   <div class="wip-c">${w.c.map(([n,t])=>`<div class="bub"><b>${esc(n)}:</b> ${esc(t)}</div>`).join('')||'<p class="muted">NO COMMENTS YET.</p>'}</div>
   <form class="chat-in" data-wipc="${i}"><input type="text" maxlength="300" placeholder="Leave feedback" aria-label="Comment on ${esc(w.title)}"><button class="btn sm" type="submit">[ COMMENT ]</button></form></div>`).join(''):`<div class="empty">&gt; NO DEMOS SHARED YET. BE THE FIRST TO SHARE NEW MUSIC.</div>`}</div>
  <form id="wip-new" class="box"><h2 class="prompt">SHARE NEW MUSIC</h2><p class="muted">Post a demo or new track for other artists to hear and comment on.</p>
   <div class="field"><label for="wip-t">TITLE</label><input id="wip-t" type="text" maxlength="80" placeholder="Song title"></div>
   <div class="field"><label for="wip-k">WHAT IS IT?</label><select id="wip-k" style="width:100%"><option>DEMO</option><option>WORK IN PROGRESS</option><option>NEW TRACK</option></select></div>
   <div class="field"><label for="wip-n">WHAT FEEDBACK DO YOU WANT?</label><textarea id="wip-n" maxlength="300" placeholder="e.g. Does the bridge work?"></textarea></div>
   <div class="field"><label for="wip-f">AUDIO (MP3)</label><input id="wip-f" type="file" accept=".mp3,audio/mpeg" style="width:100%;font:inherit"></div>
   <button class="btn solid" type="submit">[ POST TO THE GREEN ROOM ]</button><p class="muted">COMING SOON.</p></form></div>`}
function bindWip(rr){
  $$('[data-wipc]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const v=$('input',f).value.trim();if(!v)return;WIPS[+f.dataset.wipc].c.push(['You (sample)',v]);rr()});
  const n=$('#wip-new');n&&(n.onsubmit=e=>{e.preventDefault();const t=$('#wip-t').value.trim();if(!t){toast('ADD A TITLE');return}
    WIPS.unshift({who:(ME&&ME.name?ME.name:'You')+' (sample)',kind:$('#wip-k').value,title:t,note:$('#wip-n').value.trim(),when:'JUST NOW',src:'',c:[]});rr();toast('COMING SOON · NOT POSTED')})}
let POSTS=[...SUBS];
function subsView(){return `<div class="two"><div><h2 class="prompt">GIGS NEEDING A SUB</h2>${POSTS.length?POSTS.map((p,i)=>`<div class="card" style="margin-bottom:12px"><div><span class="tag sample">SAMPLE</span> <b>${esc(p[0]).toUpperCase()} WANTED</b></div><div>${esc(p[1])}</div><div class="muted">${esc(p[2])} · ${esc(p[3])} · POSTED BY ${esc(p[4])}</div><button class="btn sm" data-sub="${i}">[ I CAN SUB ]</button></div>`).join(''):`<div class="empty">&gt; NO GIGS NEEDING A SUB RIGHT NOW.</div>`}</div>
  <form id="sub-new" class="box"><h2 class="prompt">NEED A SUB?</h2><div class="field"><label>INSTRUMENT</label><input name="i" type="text" placeholder="e.g. Bass"></div><div class="field"><label>VENUE / TOWN</label><input name="v" type="text" placeholder="Venue, town"></div><div class="field"><label>DATE &amp; TIME</label><input name="d" type="text" placeholder="e.g. Fri 7:30 PM"></div><div class="field"><label>PAY</label><input name="p" type="text" placeholder="$"></div><button class="btn solid" type="submit">[ POST TO GREEN ROOM ]</button></form></div>`}
const DIR=[
  {n:'Seán McMahon',r:'Vocals, guitar',t:"Martha's Vineyard",real:true,e:null,p:null},
];
let DQ='';
function dirView(){const q=DQ.trim().toLowerCase();const list=DIR.filter(d=>!q||[d.n,d.r,d.t].join(' ').toLowerCase().includes(q));
  return `<div class="box hl sec-h" style="margin-top:0"><span><span class="ico" data-ico="lock" data-s="16"></span> <b>PRIVATE · MEMBERS ONLY.</b> Listing is voluntary and visible only to signed-in Green Room members. Contact details are never shown on public artist pages.</span></div>
  <div class="filters" style="border:2px solid var(--fg);margin-top:12px;background:var(--panel)"><label style="flex:1">SEARCH <input type="text" id="dq" value="${esc(DQ)}" placeholder="Name, instrument, or town" style="flex:1;min-width:160px"></label><span class="muted">${list.length} LISTED</span></div>
  <div class="grid sec">${list.map(d=>`<div class="card"><div><span class="tag ${d.real?'acc':'sample'}">${d.real?'REAL':'SAMPLE'}</span> <b>${esc(d.n)}</b></div><div class="muted">${esc(d.r)} · ${esc(d.t)}</div>${d.real?'<div class="priv">CONTACT HIDDEN</div>':`<div class="priv"><span class="muted">EMAIL</span> ${d.e?`<a href="#" data-demo="email ${esc(d.n)}">${esc(d.e)}</a>`:'<span class="muted">not listed</span>'}</div><div class="priv"><span class="muted">PHONE</span> ${d.p?`<a href="#" data-demo="call ${esc(d.n)}">${esc(d.p)}</a>`:'<span class="muted">not listed</span>'}</div>`}</div>`).join('')||'<div class="empty">NO MATCHES.</div>'}</div>
  <p class="muted sec">${ME?'Your own listing is set in your <a href="#/artist-admin">artist admin</a>.':'Seller accounts are not listed in the artist directory.'}</p>`}
function msgView(){const t=THREADS[TH];if(!t)return `<div class="empty">&gt; NO MESSAGES YET.</div>`;return `<div class="msgs"><div class="threads">${THREADS.map((x,i)=>`<button class="th${i===TH?' on':''}" data-th="${i}">${esc(x.n)}</button>`).join('')}</div><div class="chat"><div class="chat-log" id="clog">${t.m.map(([w,s])=>`<div class="bub${w==='me'?' me':''}">${esc(s)}</div>`).join('')}</div><form class="chat-in" id="cform"><input type="text" id="cmsg" placeholder="Type a message" aria-label="Message"><button class="btn solid" type="submit">[ SEND ]</button></form></div></div>`}
/* ---------- router ---------- */
function render(){
  const h=location.hash||'#/';const [hpath,hquery='']=h.split('?');const p=hpath.replace(/^#\/?/,'').split('/').filter(Boolean);const app=$('#app');let html='',after=()=>{};
  const rr=()=>{const y=scrollY;render();scrollTo(0,y)};
  if(p[0]!=='sell')SELL_DONE=false;
  if(p[0]!=='forgot')FORGOT_SENT=false;if(p[0]!=='reset')RESET_DONE=false;
  if(!p.length||p[0]==='home'){html=pageHome();after=()=>{bindFeed(rr)}}
  else if(p[0]==='shows'){html=pageShows();after=()=>bindFeed(rr)}
  else if(p[0]==='artists'){html=p[1]?pageArtist(p[1]):pageArtists()}
  else if(p[0]==='join'){html=pageJoin();after=bindJoin}
  else if(p[0]==='island-music'){html=pageShop();after=()=>{$$('[data-cat]').forEach(b=>b.onclick=()=>{SHOPCAT=b.dataset.cat;rr()});$('#shopCart').onclick=openCart;$$('[data-offer]').forEach(b=>b.onclick=()=>openOffer(b.dataset.offer));$$('[data-res]').forEach(b=>b.onclick=()=>{const pr=PRODUCTS.find(x=>x.id===b.dataset.res);const inCart=(CART.find(i=>i.id===pr.id)||{}).q||0;if(inCart>=pr.qty){toast('ONLY '+pr.qty+' AVAILABLE');return}addCart({id:pr.id,name:pr.name,price:pr.price})})}}
  else if(p[0]==='sell'){html=pageSell();after=bindSell}
  else if(p[0]==='artist-admin'){html=pageAdmin();after=bindAdmin}
  else if(p[0]==='my-gear'){html=pageSellerHome('MY GEAR LISTINGS');after=()=>signed()?bindSellerHome(rr):bindLogin(rr)}
  else if(p[0]==='forgot'){html=pageForgot();after=bindForgot}
  else if(p[0]==='reset'){html=pageReset(p[1]||'');after=()=>bindReset(p[1]||'')}
  else if(p[0]==='green-room'){html=pageGreen();after=bindGreen}
  else html=`<h1>NOT FOUND</h1><a class="btn" href="#/">[ BACK HOME ]</a>`;
  app.innerHTML=html;paintIcons(app);drawNav();$$('[data-add]',app).forEach(b=>b.onclick=()=>{const[n,pr]=b.dataset.add.split('|');addCart({name:n,price:pr,note:'SAMPLE · ships or island pickup'})});
  $$('[data-jump]',app).forEach(a=>a.onclick=e=>{e.preventDefault();$('#'+a.dataset.jump).scrollIntoView({behavior:'smooth'})});
  after();$('#nav').classList.remove('open');$('#menuBtn').textContent='MENU';document.title='mv.wav — the Martha\'s Vineyard music hub'}
function bindGreen(){const rr=()=>{render()};bindLogin(rr);bindWip(rr);
  const o=$('#gr-out');o&&(o.onclick=()=>{logout().then(rr)});$$('[data-gr]').forEach(b=>b.onclick=()=>{GRTAB=b.dataset.gr;rr()});
  $$('[data-sub]').forEach(b=>b.onclick=()=>demoModal('Your offer to sub would be sent to the poster.'));
  const sn=$('#sub-new');sn&&(sn.onsubmit=e=>{e.preventDefault();const d=new FormData(sn);POSTS.unshift([d.get('i')||'Musician',d.get('v')||'Venue TBD',d.get('d')||'TBD',d.get('p')||'TBD','You (sample)']);rr();toast('COMING SOON · NOT POSTED')});
  const dq=$('#dq');if(dq){dq.oninput=()=>{DQ=dq.value;const pos=dq.selectionStart;const y=scrollY;render();scrollTo(0,y);const n=$('#dq');if(n){n.focus();n.setSelectionRange(pos,pos)}};}
  $$('[data-th]').forEach(b=>b.onclick=()=>{TH=+b.dataset.th;rr()});
  const cf=$('#cform');cf&&(cf.onsubmit=e=>{e.preventDefault();const v=$('#cmsg').value.trim();if(!v)return;THREADS[TH].m.push(['me',v]);rr();const l=$('#clog');l.scrollTop=l.scrollHeight})}
window.addEventListener('hashchange',()=>{render();if(!/^#feed/.test(location.hash))scrollTo(0,0);tipJump()});
window.tipJump=tipJump;function tipJump(){const h=location.hash;if(!/^#\/artists\/[^?]+\?tip/.test(h))return;const t=$('#tips');if(!t)return;t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash');const y=t.getBoundingClientRect().top+scrollY-Math.max(0,(innerHeight-t.offsetHeight)/2);window.scrollTo({top:Math.max(0,y),behavior:'smooth'});setTimeout(()=>{const r=t.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)window.scrollTo(0,Math.max(0,r.top+scrollY-80))},700);setTimeout(()=>t.classList.remove('flash'),3000)}
async function init(){const live=loadLive(),sess=checkSession();try{const r=await fetch('data/sean-events.json',{cache:'no-cache'});const j=await r.json();window.__seanEvents=j.events||[]}catch(e){window.__seanEvents=[]}
  await live;await sess;buildShows();paintIcons();render();queueIfIdle()}
init();
})();

/* mv.wav analytics: privacy-friendly counts only (no cookies; the server never stores IPs or user agents).
   Registered before the Venmo capture handler below so Venmo taps are still counted. */
(function(){
  const STATS_URL='https://realseanmcmahon.com/api/mvwav/hit';
  const TEST=(()=>{try{return localStorage.getItem('mvwav-test')==='1'}catch(e){return false}})();
  const host=location.hostname;
  if(!TEST&&(host==='localhost'||host==='127.0.0.1'||host==='[::1]'||host==='::1'||host.endsWith('.localhost')))return;
  if(!TEST&&(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl===true))return;
  function send(o){
    if(TEST)o.t=1;
    const body=JSON.stringify(o);
    try{if(navigator.sendBeacon&&navigator.sendBeacon(STATS_URL,new Blob([body],{type:'text/plain;charset=UTF-8'})))return}catch(e){}
    try{fetch(STATS_URL,{method:'POST',body,headers:{'Content-Type':'text/plain;charset=UTF-8'},keepalive:true,mode:'cors',credentials:'omit'}).catch(()=>{})}catch(e){}
  }
  const route=()=>{const r=(location.hash||'#/').split('?')[0].toLowerCase().replace(/\/+$/,'').replace(/^#\/reset\/.*/,'#/reset');return r&&r!=='#'?r:'#/'};
  const artistId=()=>{const m=/^#\/artists\/([a-z0-9-]+)/.exec(location.hash.toLowerCase());return m?m[1]:''};
  let lastRoute='',first=true;
  function pv(){const r=route();if(r===lastRoute)return;lastRoute=r;send({e:'pageview',p:r,f:first?1:0});first=false}
  pv();window.addEventListener('hashchange',pv);
  document.addEventListener('mvwav-like',e=>{const d=e.detail||{};send({e:'like',k:String(d.track||''),n:String(d.title||'').slice(0,80),a:String(d.artist||'')})});
  const TIPM={venmo:'Venmo','cash app':'Cash App',cashapp:'Cash App',paypal:'PayPal','x money':'X Money',xmoney:'X Money'};
  document.addEventListener('click',e=>{
    const t=e.target;if(!t||!t.closest)return;
    const tip=t.closest('#plTip');
    if(tip){const m=/#\/artists\/([a-z0-9-]+)/.exec((tip.getAttribute('href')||'').toLowerCase());if(m)send({e:'tip_button',a:m[1]});return}
    const play=t.closest('#plPlay,[data-play]');
    if(play){if(play.id!=='plPlay'||document.getElementById('aud').paused)send({e:'play'});return}
    const a=t.closest('a[target="_blank"],a.tile,a[data-trk]');if(!a)return;
    const id=artistId();if(!id)return;
    const box=a.closest('.tiles');const cat=box?box.dataset.cat:(a.dataset.trk||'');
    const label=((a.querySelector('.lbl')||a).textContent||'').replace(/[\[\]]/g,'').trim().slice(0,40);
    if(cat==='tip'){const m=TIPM[label.toLowerCase()];if(m)send({e:'tip_click',a:id,m})}
    else if(cat==='link'||cat==='platform'||cat==='merch')send({e:'artist_link',a:id,l:box?label:('Merch: '+(((a.closest('.card')||{}).querySelector&&(a.closest('.card').querySelector('h3')||{}).textContent)||label)).slice(0,40)});
  },true);
})();

/* Venmo: on phones open the Venmo app (same as realseanmcmahon.com), fall back to the web profile. */
(function(){
  const VENMO_APP={'https://account.venmo.com/u/realseanmcmahon':'venmo://users/1596542490247168550'};
  const mobile=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href]');if(!a||!mobile)return;
    const web=a.getAttribute('href');const app=VENMO_APP[web];if(!app)return;
    e.preventDefault();e.stopPropagation();
    const t0=Date.now();
    const timer=setTimeout(()=>{if(document.hidden||Date.now()-t0<400)return;location.href=web},1400);
    const cancel=()=>clearTimeout(timer);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()},{once:true});
    window.addEventListener('pagehide',cancel,{once:true});window.addEventListener('blur',cancel,{once:true});
    location.href=app;
  },true);
})();

/* Tip Artist: re-jump to tips even when the URL is already the tip link. */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#plTip');if(!t)return;
  e.preventDefault();const h=t.getAttribute('href');if(decodeURIComponent(location.hash)!==decodeURIComponent(h))location.hash=h;else window.tipJump()});
