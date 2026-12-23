{
const local=(()=>{const K='family-party-app',urls={},subs=[];let d,idb;
 try{d=JSON.parse(localStorage.getItem(K))}catch{}
 if(!d){d={'party/main':{name:'Family New Year party',date:'2027-01-01',place:'Kondrupadu konda',share:2000,cc:'91'}};['Chicken biryani','Mutton curry','Chicken fry (BBQ grilled)','Raita','Gongura','Khatta','Sweet','Ice cream','Cool drinks','Tent and chairs','Water bottles'].forEach((name,i)=>d['menu/f'+i]={name,pic:i<9?'food':'tent',createdAt:i})}
 const save=n=>{try{localStorage.setItem(K,JSON.stringify(n))}catch{throw{code:'quota_exceeded'}}d=n;subs.forEach(f=>f())},uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),
 tx=(m,f)=>new Promise((y,n)=>{const q=f(idb.transaction('img',m).objectStore('img'));q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error)}),
 doc=p=>({set:async v=>save({...d,[p]:v}),update:async v=>{if(!d[p])throw{};save({...d,[p]:{...d[p],...v}})},delete:async()=>{const n={...d};delete n[p];save(n)},onSnapshot:f=>{const g=()=>f({data:()=>d[p]});subs.push(g);g()}});
 return{url:id=>urls[id]||'',
 open:()=>new Promise(y=>{const q=indexedDB.open(K,1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onerror=()=>y();q.onsuccess=async()=>{idb=q.result;const ks=await tx('readonly',s=>s.getAllKeys()),vs=await tx('readonly',s=>s.getAll());ks.forEach((k,i)=>urls[k]=URL.createObjectURL(vs[i]));navigator.storage?.persist?.();y()}}),
 db:{doc,collection:c=>({add:v=>doc(c+'/'+uid()).set(v),onSnapshot:f=>{const g=()=>f({docs:Object.keys(d).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.slice(c.length+1),data:()=>d[k]}))});subs.push(g);g()}})},
 assets:{upload:async b=>{const id=uid();await tx('readwrite',s=>s.put(b,id));urls[id]=URL.createObjectURL(b);return{id}},delete:async id=>{await tx('readwrite',s=>s.delete(id));delete urls[id]}},
 backup:async()=>{const img={};for(const k in urls){const b=await tx('readonly',s=>s.get(k));img[k]=await new Promise(y=>{const f=new FileReader;f.onload=()=>y(f.result);f.readAsDataURL(b)})}return JSON.stringify({app:K,d,img})},
 restore:async t=>{const o=JSON.parse(t);if(o.app!==K||!o.d)throw 0;for(const k in o.img){const b=await(await fetch(o.img[k])).blob();await tx('readwrite',s=>s.put(b,k));urls[k]=URL.createObjectURL(b)}save(o.d)}}})();
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
 rs=n=>'₹'+Math.round(n).toLocaleString('en-IN'),day=d=>{const x=new Date(d+'T00:00');return d&&!isNaN(x)?x.toLocaleDateString('en-IN',{day:'numeric',month:'short',weekday:'short'}):''};
let db,assets,ready=false,party={},mem=[],places=[],jobs=[],menu=[],fdFor=null,tab='money',filter='all',cur=null,file=null,hash='',queue=[],qi=0,tone='Sweet',mode='rem',tt,imgUrl='';
const cols=['#F3BF4C'];
const credits=[['Chicken biryani','Chicken_Hyderabadi_Biryani.JPG','Dheerajk88','CC BY-SA 4.0'],['Mutton curry','Odia_Mutton_Curry_(Mansha_Tarkari).jpg','Satwik Cuttack','CC BY-SA 4.0'],['Chicken fry (BBQ grilled)','Tandoori_chicken_grill.jpg','Nitinshrinivas','CC BY-SA 4.0'],['Raita','Boondi_Raita.jpg','Ravi Dwivedi','CC BY-SA 4.0'],['Gongura','Gongura_Pickle.jpg','Chandu100','CC BY-SA 4.0'],['Khatta','Baigan_Ka_Salan.JPG','Preeti gupte rajesh','CC BY-SA 4.0'],['Sweet','Bowl_of_Gulab_Jamun.JPG','Ali A. Fazal','CC BY-SA 3.0'],['Ice cream','Strawberry-Vanilla_mix_Ice_Cream.jpg','Doggo19292','CC BY-SA 4.0'],['Cool drinks','Tumbler_of_cola_with_ice.jpg','Simon Cousins','CC BY 2.0'],['Tent and chairs','Party_Tent.JPG','Don Williams','CC BY 3.0'],['Water bottles','Bottle_of_Water.jpg','Jiafei Slay Queen','CC0']];
const heads=m=>Math.max(1,+m.heads||1),own=m=>m.amount!=null&&m.amount!=='',due=m=>own(m)?+m.amount||0:heads(m)*(+party.share||0),
 st=m=>own(m)&&!+m.amount?'yes':!m.paidAt?'no':(+m.received||0)<due(m)?'part':'yes',left=m=>Math.max(0,due(m)-(m.paidAt?+m.received||0:0));
const say=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,3500)};
const run=async f=>{if(!db||!ready){say('Saved list is not ready yet. Try again in a moment.');return false}try{await f();return true}catch(e){say(e?.code==='quota_exceeded'?'Phone storage for this app is full.':'Could not save. Try again.');return false}};
const num=p=>{let d=String(p||'').replace(/[^\d+]/g,'');if(d[0]==='+')return d.slice(1);d=d.replace(/^00/,'+');if(d[0]==='+')return d.slice(1);d=d.replace(/^0+/,'');return d.length<=10&&d?(party.cc||'91')+d:d};
const okNum=p=>/^\d{8,15}$/.test(num(p)),wa=(p,t)=>'https://wa.me/'+(p?num(p):'')+'?text='+encodeURIComponent(t);
function lights(){const s=$('lights'),W=s.clientWidth||360,per=W<560?5:W<760?8:10,n=mem.length||per,rows=Math.ceil(n/per),H=92;let h='';
 s.setAttribute('height',rows*H+16);
 for(let r=0;r<rows;r++){const k=mem.length?Math.min(per,n-r*per):per,y0=8+r*H;h+=`<path d="M-4 ${y0} Q${W/2} ${y0+36} ${W+4} ${y0}" fill="none" stroke="#1d1a20" stroke-width="3"/>`;
  for(let i=0;i<k;i++){const t=(i+.5)/k,x=t*W,y=y0+72*t*(1-t),m=mem[r*per+i],on=m&&st(m)==='yes',pt=m&&st(m)==='part',c=cols[0];
   h+=`<g ${m?`data-id="${esc(m.id)}"`:''} class="${on?'lit':''}" transform="translate(${x} ${y})">${on?`<circle class="halo" cy="26" r="30" fill="${c}" opacity=".3"/>`:''}<rect x="-6" y="-2" width="12" height="11" rx="2" fill="#1d1a20"/><path d="M-6 9C-8 16-14 19-14 28a14 14 0 0 0 28 0C14 19 8 16 6 9Z" fill="${on?c:pt?c+'66':'#ffffff12'}" stroke="${on?'#fff8':'#d8cbe3'}" stroke-width="1.5" ${pt?'stroke-dasharray="3 3"':''}/>${on?'<path d="M-8 27q1-7 5-9" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>':'<path d="M-4 30l2-9 2 5 2-5 2 9" stroke="#d8cbe3" fill="none"/>'}${m?`<text y="61">${esc([...m.name.split(' ')[0]].slice(0,9).join(''))}</text>`:''}</g>`}}
 s.innerHTML=h}
function draw(){
 const paid=mem.filter(m=>st(m)==='yes'),un=mem.filter(m=>st(m)!=='yes'),got=mem.reduce((a,m)=>a+(m.paidAt?+m.received||0:0),0),tar=mem.reduce((a,m)=>a+due(m),0);
 $('pname').textContent=party.name||'Family party';
 $('pmeta').textContent=[day(party.date),party.place,party.share?rs(party.share)+' per person':''].filter(Boolean).join(' · ')||'Set the date, share and UPI ID';
 $('got').textContent=rs(got);$('target').textContent=tar?'collected of '+rs(tar):'collected';$('cnt').textContent=paid.length+' / '+mem.length;lights();
 $('remAll').hidden=!un.length;$('remAll').textContent=`Remind ${un.length} not paid on WhatsApp`;
 $('filters').hidden=$('group').hidden=!mem.length;$('find').hidden=mem.length<8;
 document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filter));
 const q=$('find').value.toLowerCase(),show=mem.filter(m=>(filter==='all'||(filter==='yes')===(st(m)==='yes'))&&m.name.toLowerCase().includes(q));
 $('list').innerHTML=!mem.length?`<div class="empty"><h3>Hang the first light</h3><p>Add each family with their WhatsApp number. Every bulb above lights up when that family pays.</p><button class="main" data-a="add">Add family</button></div>`:
 show.map(m=>{const s=st(m),i=esc(m.id);return `<article class="m"><button class="who" data-a="edit" data-id="${i}"><h3>${esc(m.name)}</h3><span class="soft">${heads(m)} ${heads(m)>1?'people':'person'}${due(m)?' · '+rs(due(m)):''}${m.remindedAt&&s!=='yes'?'<br>Last reminder opened '+esc(new Date(m.remindedAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'})):''}${!okNum(m.phone)?'<br>WhatsApp number missing or wrong':''}</span></button><span class="tag ${s==='yes'?'paid':s==='part'?'part':''}">${s==='yes'?(m.paidAt?'Paid':'Free'):s==='part'?rs(left(m))+' left':'Not paid'}</span><div class="row">${s==='yes'?`<button data-a="edit" data-id="${i}">${m.proof?'View screenshot or edit':'Edit'}</button>`:`<button class="main" data-a="shot" data-id="${i}">Add screenshot</button><button data-a="rem" data-id="${i}">Remind</button><button data-a="edit" data-id="${i}">Edit</button>`}</div></article>`}).join('')||'<p class="soft">Nobody in this view.</p>';
 const max=Math.max(1,mem.length);$('poll').hidden=!places.length;
 const opened=[...document.querySelectorAll('#places details[open]')].map(d=>d.dataset.id);
 $('places').innerHTML=places.map(p=>{const v=mem.filter(m=>m.vote===p.id).length,i=esc(p.id),w=party.placeId===p.id;return `<div class="p"><div class="hd"><div><h3>${esc(p.name)}</h3><p class="soft">${esc([p.cost?rs(p.cost)+' per person':'',p.note].filter(Boolean).join(' · '))}</p></div><span class="tag ${w?'paid':''}">${w?'Chosen':v+(v===1?' vote':' votes')}</span></div><div class="bar"><i style="width:${v/max*100}%"></i></div>${mem.length?`<details data-id="${i}" ${opened.includes(p.id)?'open':''}><summary>Mark who wants this</summary><div class="chips">${mem.map(m=>`<button data-a="vote" data-id="${esc(m.id)}" data-p="${i}" aria-pressed="${m.vote===p.id}">${esc(m.name)}</button>`).join('')}</div></details>`:''}<div class="row">${w?'':`<button data-a="choose" data-id="${i}">Choose this place</button>`}<button class="text" data-a="delp" data-id="${i}">Remove</button></div></div>`}).join('');
 const ph=x=>{const c=credits.find(c=>c[0].toLowerCase()===String(x.name).trim().toLowerCase()),u=x.photo?local.url(x.photo):c?'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(c[1])+'?width=500':'';return u?`<img src="${u}" alt="" loading="lazy">`:`<i>${esc([...x.name][0]||'')}</i>`};
 const other=['tent','water'],li=a=>'<ul class="food">'+a.map(x=>`<li>${ph(x)}<b>${esc(x.name)}</b><button class="text" data-a="phf" data-id="${esc(x.id)}" aria-label="Change photo of ${esc(x.name)}">Change photo</button><button class="text" data-a="delf" data-id="${esc(x.id)}" aria-label="Remove ${esc(x.name)}">Remove</button></li>`).join('')+'</ul>',fa=menu.filter(x=>!other.includes(x.pic)),fb=menu.filter(x=>other.includes(x.pic));
 $('menuShare').hidden=!menu.length;$('food').innerHTML=(fa.length?li(fa):'<p class="soft">No food added yet.</p>')+(fb.length?'<h2 style="margin-bottom:12px">Also arranged</h2>'+li(fb):'');
 const cost=jobs.reduce((a,j)=>a+(+j.cost||0),0);$('b1').textContent=rs(got);$('b2').textContent=rs(cost);$('b3').textContent=rs(Math.abs(got-cost));$('b3l').textContent=got<cost?'short':'left over';
 $('usual').hidden=jobs.length>0;
 $('jobs').innerHTML=jobs.map(j=>`<div class="j ${j.done?'done':''}"><label><input type="checkbox" id="j-${esc(j.id)}" data-a="job" data-id="${esc(j.id)}" ${j.done?'checked':''}><span>${esc(j.text)}<br><small class="soft">${esc([j.who,j.cost?rs(j.cost):''].filter(Boolean).join(' · '))}</small></span></label><button class="text" data-a="delj" data-id="${esc(j.id)}" aria-label="Remove ${esc(j.text)}">Remove</button></div>`).join('')||'<p class="soft">No jobs yet.</p>'}
const tones={
Sweet:(m,a,x)=>`Hi ${m.name}! 😊\n\n${x.p} is coming${x.w}, and it won't be the same without you.\n\nYour share is ${a}${x.h}.${x.u}${x.d}\n\nPlease send me the payment screenshot here. See you soon!${x.s}`,
Funny:(m,a,x)=>`Breaking news, ${m.name}! 💡\n\nAt ${x.p}${x.w}, every family has a party bulb. Yours is still off!\n\nThe electricity bill is ${a}${x.h}.${x.u}${x.d}\n\nSend me the screenshot here and I will switch on your light 😄${x.s}`,
'Final call':(m,a,x)=>`Hi ${m.name}, a final reminder for ${x.p}${x.w}.\n\nWe need to confirm the booking, and your share of ${a}${x.h} is still pending.${x.u}${x.d}\n\nPlease pay and send me the screenshot here. If there is any difficulty, just tell me.${x.s}`,
Hindi:(m,a,x)=>`नमस्ते ${m.name} जी! 🙏\n\n${x.p}${party.date?` (${day(party.date)})`:''} की तैयारी चल रही है।\n\nआपका हिस्सा ${a} है।${party.upi?`\nUPI ID: ${party.upi}`:''}${party.due?`\nआख़िरी तारीख: ${day(party.due)}`:''}\n\nपेमेंट के बाद स्क्रीनशॉट यहीं भेज दीजिए। जल्दी मिलते हैं!${x.s}`};
const text=m=>{const x={p:party.name||(tone==='Hindi'?'फैमिली पार्टी':'our family get-together'),w:(party.date?' on '+day(party.date):'')+(party.place?' at '+party.place:''),h:st(m)==='part'?' (the remaining balance)':heads(m)>1?` for ${heads(m)} people`:'',u:party.upi?`\nUPI ID: ${party.upi}`:'',d:party.due?`\nPlease pay by ${day(party.due)}.`:'',s:party.host?`\n\n${party.host}`:''};return tones[tone](m,left(m)?rs(left(m)):(tone==='Hindi'?'बाकी':'pending'),x)};
const link=()=>{const m=queue[qi];$('rGo').href=wa(mode==='rem'&&m?m.phone:'',$('rMsg').value)};
function remind(){const m=queue[qi];$('tones').hidden=false;$('r0').textContent='Remind '+m.name;const good=okNum(m.phone);$('rSub').textContent=(queue.length>1?`${qi+1} of ${queue.length} · `:'')+(good?'+'+num(m.phone):'Add a correct WhatsApp number first');$('rGo').hidden=!good;$('rNext').hidden=queue.length<2;$('rNext').textContent=qi+1<queue.length?'Next':'Finish';
 $('tones').innerHTML=Object.keys(tones).map(t=>`<button type="button" data-tone="${t}" aria-pressed="${t===tone}">${t}</button>`).join('');$('rMsg').value=text(m);link();if(!$('dRem').open)$('dRem').showModal()}
function shareText(title,t){mode='group';queue=[];$('tones').hidden=true;$('r0').textContent=title;$('rSub').textContent='WhatsApp will ask which chat or group to send it to.';$('rGo').hidden=false;$('rNext').hidden=true;$('rMsg').value=t;link();$('dRem').showModal()}
const start=q=>{mode='rem';queue=q;qi=0;remind()};
function pay(m){cur=m.id;$('y0').textContent=m.name+"'s payment";$('payErr').hidden=true;$('yAmt').value=due(m)||'';$('pick').textContent=file?'Change screenshot':'Choose screenshot';$('shotImg').hidden=!file;if(!$('dPay').open)$('dPay').showModal()}
const auto=()=>{const a=(+$('mHeads').value||1)*(+party.share||0);$('mAmt').placeholder=a||'';$('mAuto').textContent=(a?`Leave empty for the usual share, ${rs(a)}.`:'Type this family\'s own amount.')+' Type 0 if they do not need to pay.'};$('mHeads').oninput=auto;
function edit(m){cur=m.id;$('m0').textContent=m.name;$('mName').value=m.name;$('mPhone').value=m.phone||'';$('mHeads').value=heads(m);$('mAmt').value=own(m)?m.amount:'';auto();const p=!!m.paidAt;$('mCash').hidden=st(m)==='yes';$('mUndo').hidden=!p;$('mThanks').hidden=!m.paidAt||st(m)!=='yes'||!okNum(m.phone);$('mThanks').href=wa(m.phone,`Thank you ${m.name}! 💡 Payment received, and your party light is on. See you${party.date?' on '+day(party.date):' soon'}!${party.host?'\n\n'+party.host:''}`);
 $('mProof').hidden=!m.proof;if(m.proof)$('mProof').src=local.url(m.proof);$('mDel').textContent='Remove from list';delete $('mDel').dataset.sure;$('dMem').showModal()}
const get=i=>mem.find(m=>m.id===i),go=t=>{tab=t;['money','place','food','jobs'].forEach(x=>$('t-'+x).hidden=x!==t);document.querySelectorAll('[data-t]').forEach(b=>b.dataset.t===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'))};
function settings(){for(const [i,k] of sets)$(i).value=party[k]||'';if(!party.cc)$('sCc').value='91';$('dSet').showModal()}
const sets=[['sName','name'],['sDate','date'],['sDue','due'],['sPlace','place'],['sShare','share'],['sCc','cc'],['sUpi','upi'],['sHost','host']];
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a],[data-t],[data-f],[data-x],[data-tone],#lights g[data-id]');if(!b)return;const d=b.dataset;
 if('x' in d)return b.closest('dialog').close();if(d.t){go(d.t);return scrollTo(0,0)}if(d.f){filter=d.f;return draw()}if(d.tone){tone=d.tone;return remind()}
 if(!d.a){const m=get(d.id);return m&&edit(m)}
 const m=get(d.id);
 if(d.a==='add')$('dAdd').showModal();if(d.a==='edit'&&m)edit(m);if(d.a==='rem'&&m)start([m]);
 if(d.a==='shot'&&m){cur=m.id;file=null;$('shot').value='';$('shot').click()}
 if(d.a==='phf'){fdFor=d.id;$('fdShot').value='';$('fdShot').click()}
 if(d.a==='vote'&&m)run(()=>db.doc('members/'+m.id).update({vote:m.vote===d.p?null:d.p}));
 if(d.a==='choose'){const p=places.find(p=>p.id===d.id);if(p&&await run(()=>db.doc('party/main').set({...party,placeId:p.id,place:p.name,...(!party.share&&p.cost?{share:p.cost}:{})})))say(p.name+' is the place')}
 if(d.a==='delp'||d.a==='delj'||d.a==='delf'){if(!d.sure){d.sure=1;b.textContent='Tap again to remove';return}run(()=>db.doc(({delp:'places/',delj:'jobs/',delf:'menu/'})[d.a]+d.id).delete())}
 if(d.a==='job')run(()=>db.doc('jobs/'+d.id).update({done:b.checked}))});
$('find').oninput=draw;$('addBtn').onclick=()=>$('dAdd').showModal();$('setBtn').onclick=settings;
$('remAll').onclick=()=>start(mem.filter(m=>st(m)!=='yes'));
$('rMsg').oninput=link;$('rNext').onclick=()=>{if(++qi<queue.length)remind();else{$('dRem').close();say('That was everyone')}};
$('rGo').onclick=()=>{const m=queue[qi];if(mode==='rem'&&m)run(()=>db.doc('members/'+m.id).update({remindedAt:Date.now()}))};
$('rCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('rMsg').value);say('Message copied')}catch{$('rMsg').select();say('Press and hold the message to copy it')}};
$('group').onclick=()=>{const p=mem.filter(m=>st(m)==='yes');shareText('Share progress',`${party.name||'Family get-together'} 💡\n\n${p.length} of ${mem.length} party lights are on!\n\n${p.map(m=>'💡 '+m.name).join('\n')}${p.length<mem.length?`\n\n${mem.length-p.length} more to go.${party.upi?' UPI ID: '+party.upi:''}`:'\n\nEveryone has paid. See you at the party!'}`)};
$('poll').onclick=()=>shareText('Ask the family',`Where should we have ${party.name||'our family get-together'}?\n\n${places.map((p,i)=>`${i+1}. ${p.name}${p.cost?` (${rs(p.cost)} per person)`:''}${p.note?' - '+p.note:''}`).join('\n')}\n\nReply with your number!`);
$('bkSave').onclick=async()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await local.backup()],{type:'application/json'}));a.download='family-party-backup.json';a.click();say('Backup file saved. Keep it private.')}catch{say('Backup did not work. Try again.')}};
$('bkLoad').onclick=()=>{$('bkFile').value='';$('bkFile').click()};
$('bkFile').onchange=async()=>{const f=$('bkFile').files[0];if(!f)return;try{await local.restore(await f.text());$('dSet').close();say('Backup restored')}catch{say('This is not a backup from this app.')}};
$('setF').onsubmit=async e=>{e.preventDefault();const o={...party};for(const [i,k] of sets)o[k]=$(i).value.trim();o.share=+o.share||0;o.cc=o.cc.replace(/\D/g,'')||'91';if(o.place!==party.place)o.placeId=null;if(await run(()=>db.doc('party/main').set(o)))$('dSet').close()};
$('addF').onsubmit=async e=>{e.preventDefault();const bad=[],good=[];for(const l of $('bulk').value.split('\n').filter(l=>l.trim())){const a=l.match(/^\s*(.+?)[\s,;:\t-]+(\+?\d[\d\s()-]{6,}\d)(?:\s*[,;\t]\s*(\d{1,2})(?:\s*[,;\t]\s*₹?(\d+))?)?\s*$/);if(a&&okNum(a[2]))good.push({name:a[1].slice(0,60),phone:a[2].trim(),heads:+a[3]||1,amount:a[4]?+a[4]:null});else bad.push(l)}
 if(!good.length&&!bad.length)return;let n=Date.now(),saved=0;
 for(const g of good){if(mem.some(m=>num(m.phone)===num(g.phone)))continue;if(!await run(()=>db.collection('members').add({...g,createdAt:n++})))return;saved++}
 $('bulk').value=bad.join('\n');$('addErr').hidden=!bad.length;$('addErr').textContent='These lines need a name and a full number.';if(!bad.length)$('dAdd').close();say(saved+(saved===1?' family added':' families added')+(good.length>saved?', repeated numbers skipped':''))};
$('memF').onsubmit=async e=>{e.preventDefault();if(await run(()=>db.doc('members/'+cur).update({name:$('mName').value.trim()||'Family',phone:$('mPhone').value.trim(),heads:+$('mHeads').value||1,amount:$('mAmt').value===''?null:+$('mAmt').value})))$('dMem').close()};
$('mCash').onclick=()=>{file=null;$('dMem').close();pay(get(cur))};
const wipe=async m=>{if(m.proof&&assets)try{await assets.delete(m.proof)}catch{}};
$('mUndo').onclick=async()=>{const m=get(cur);if(await run(()=>db.doc('members/'+cur).update({paidAt:null,received:0,proof:null,hash:null}))){wipe(m);$('dMem').close();say('Payment removed')}};
$('mDel').onclick=async()=>{const b=$('mDel'),m=get(cur);if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to remove '+m.name;return}if(await run(()=>db.doc('members/'+cur).delete())){wipe(m);$('dMem').close()}};
$('pick').onclick=()=>{$('shot').value='';$('shot').click()};
$('shot').onchange=async()=>{const f=$('shot').files[0],m=get(cur);if(!f||!m)return;file=f;hash='';if(imgUrl)URL.revokeObjectURL(imgUrl);imgUrl=URL.createObjectURL(f);$('shotImg').src=imgUrl;pay(m);
 try{hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{}
 const o=hash&&mem.find(x=>x.hash===hash&&x.id!==m.id);if(o){$('payErr').textContent=`Same screenshot was already used for ${o.name}. Please check.`;$('payErr').hidden=false}};
const shrink=async f=>{const i=new Image,u=URL.createObjectURL(f);i.src=u;try{await i.decode();const k=Math.min(1,1600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);return await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(),'image/jpeg',.85))}finally{URL.revokeObjectURL(u)}};
$('payF').onsubmit=async e=>{e.preventDefault();const id=cur,m=get(id),b=$('paySave');if(!m||b.disabled)return;b.disabled=true;b.textContent='Saving…';let proof=m.proof||null;
 try{if(file){if(!assets)throw{message:'Screenshots cannot be saved in this browser.'};let j;try{j=await shrink(file)}catch{throw{message:'This picture could not be read. Try a JPG or PNG screenshot.'}}proof=(await assets.upload(j)).id}
  if(await run(()=>db.doc('members/'+id).update({paidAt:Date.now(),received:+$('yAmt').value||0,proof,hash:file?hash:m.hash||null}))){if(file&&m.proof&&m.proof!==proof)wipe(m);const all=mem.every(x=>x.id===id||st(x)==='yes');file=null;$('dPay').close();if(+$('yAmt').value>=due(m))say(all?'Every light is on. Everyone has paid!':m.name+"'s light is on")}}
 catch(x){$('payErr').textContent=x?.message||'Upload failed. Try again.';$('payErr').hidden=false}
 b.disabled=false;b.textContent='Save as paid'};
$('placeF').onsubmit=async e=>{e.preventDefault();if(await run(()=>db.collection('places').add({name:$('plName').value.trim(),cost:+$('plCost').value||0,note:$('plNote').value.trim(),createdAt:Date.now()})))e.target.reset()};
$('jobF').onsubmit=async e=>{e.preventDefault();if(await run(()=>db.collection('jobs').add({text:$('jbText').value.trim(),who:$('jbWho').value.trim(),cost:+$('jbCost').value||0,done:false,createdAt:Date.now()})))e.target.reset()};
$('foodF').onsubmit=async e=>{e.preventDefault();if(await run(()=>db.collection('menu').add({name:$('fdName').value.trim(),pic:$('fdPic').value,createdAt:Date.now()})))e.target.reset()};
$('cred').innerHTML=credits.map(([n,f,a,l])=>`<li>${n}: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" target="_blank" rel="noopener">${a}</a>, ${l}</li>`).join('');
$('fdShot').onchange=async()=>{const f=$('fdShot').files[0],x=menu.find(y=>y.id===fdFor);if(!f||!x)return;if(!assets)return say('Photos cannot be saved in this browser.');say('Saving photo…');let j,id;try{j=await shrink(f)}catch{return say('This picture could not be read. Try a JPG or PNG.')}try{id=(await assets.upload(j)).id}catch{return say('Photo upload failed. Try again.')}
 if(await run(()=>db.doc('menu/'+x.id).update({photo:id}))){if(x.photo)try{await assets.delete(x.photo)}catch{}say(x.name+' photo changed')}};
$('menuShare').onclick=()=>shareText('Share the food menu',`${party.name||'Family get-together'} food menu 🍽️\n\n${menu.map((x,i)=>`${i+1}. ${x.name}`).join('\n')}\n\nCome hungry!`);
$('usual').onclick=async()=>{let n=Date.now();$('usual').hidden=true;await run(async()=>{for(const text of ['Book the place','Fix the food menu','Order the cake','Music and speaker','Games and small prizes','Travel for elders','Family group photo'])await db.collection('jobs').add({text,who:'',cost:0,done:false,createdAt:n++})})};
const ro=new ResizeObserver(lights);ro.observe($('lights').parentElement);draw();
const sub=(k,f)=>db.collection(k).onSnapshot(s=>{f(s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)));draw()});
(async()=>{await local.open();db=local.db;assets=local.assets;ready=true;$('note').hidden=true;
 db.doc('party/main').onSnapshot(s=>{party={...(s.data()||{})};draw()});sub('members',v=>mem=v);sub('places',v=>places=v);sub('jobs',v=>jobs=v);sub('menu',v=>menu=v)})();
}
