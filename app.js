{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const some=(a,n)=>shuf(a).slice(0,n);
const Y=y=>y<0?`mil. avv. ${-y}-yil`:`${y}-yil`;
const L='abcdefgh',U='ABCDEF';
let VL={},T=[],by={},ses=null,view='reja',arg='',day=0,tab='kun',tick=null;
let P={f:{},t:{},x:[],y:{}},seen=null,BK=[],LS=[],dbDoc=null,dirty=false;
try{P=Object.assign(P,JSON.parse(localStorage.tarix5||'{}'))}catch(e){}

/* progress: local copy plus a private per-person copy that follows them between devices */
const merge=(a,b)=>{const o={f:{...a.f},t:{...a.t},x:[...a.x],y:{...a.y},r:{...b.r,...a.r},v:{...a.v},w:{...a.w}};for(const k in b.w||{})if(!o.w[k]||b.w[k].at>o.w[k].at)o.w[k]=b.w[k];for(const k in b.v||{})if(!o.v[k]||b.v[k][1]>o.v[k][1])o.v[k]=b.v[k];for(const k in b.y||{})if(!o.y[k]||b.y[k][0]>o.y[k][0])o.y[k]=b.y[k];
 for(const k in b.f||{})if(!o.f[k]||b.f[k][2]>o.f[k][2])o.f[k]=b.f[k];
 for(const k in b.t||{}){const p=o.t[k]||{b:0,n:0};o.t[k]={b:Math.max(p.b,b.t[k].b||0),n:Math.max(p.n,b.t[k].n||0)}}
 for(const x of b.x||[])if(!o.x.some(y=>y.at===x.at))o.x.push(x);
 o.x.sort((p,q)=>p.at-q.at);const p=a.pos,q=b.pos;o.pos=!p||q&&q.at>p.at?q:p;return o};
let saving=false,timer=null;
const push=async fast=>{if(!dbDoc||saving||!dirty)return;saving=true;dirty=false;clearTimeout(timer);try{if(HOME){const s=await dbDoc.get();if(s.exists&&!(s.metadata&&s.metadata.fromCache)){const j=s.data().json;if(j)P=merge(P,JSON.parse(j))}}const put=()=>dbDoc.set({json:JSON.stringify(P),...(HOME?{}:{fast})});try{await put()}catch(e){if(e.code!==409)throw e;const s=await dbDoc.get();if(s.exists)P=merge(P,JSON.parse(s.data().json));await put()}}catch(e){dirty=true}last=Date.now();saving=false;stat();if(dirty)later()};
/* exact place: open page, running test or cards; newest device wins */
const pack=()=>({at:Date.now(),v:view,a:arg,day,tab,ses:view==='test'&&ses?{...ses,left:ses.exam?Math.max(0,ses.until-Date.now()):0}:null,yo:view==='yod'&&yo?{...yo,ls:yo.ls.map(l=>l.id),c:yo.c.map(([l,i])=>[l.id,i]),q:yo.q&&yo.q.map(([l,i])=>[l.id,i])}:null});
const note=()=>{P.pos=JSON.parse(JSON.stringify(pack()));save()};
const resume=()=>{const p=P.pos;if(!p||!T.length)return false;clearInterval(tick);day=p.day||0;tab=p.tab||'kun';const back=c=>c.filter(x=>by[x[0]]).map(([l,i])=>[by[l],i]);
 if(p.v==='test'&&p.ses&&p.ses.q.every(q=>by[q.t])){ses=JSON.parse(JSON.stringify(p.ses));if(ses.exam)ses.until=Date.now()+ses.left;go('test');if(ses.exam&&!ses.end)clock()}
 else if(p.v==='yod'&&p.yo&&p.yo.ls.every(l=>by[l])){yo=JSON.parse(JSON.stringify(p.yo));yo.ls=yo.ls.map(l=>by[l]);yo.c=back(yo.c);yo.q=yo.q&&back(yo.q);go('yod')}
 else{ses=null;go(V[p.v]&&!['test','yod'].includes(p.v)?p.v:'reja',p.a)}return true};
const say=t=>{const d=document.createElement('div');d.className='say';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),4500)};
let seenAt=0;const pull=async()=>{if(!dbDoc||saving||!HOME&&Date.now()-seenAt<8000)return;seenAt=Date.now();try{const s=await dbDoc.get();if(!s.exists||s.metadata&&s.metadata.fromCache)return;const j=JSON.parse(s.data().json||'{}'),old=P.pos?P.pos.at:0;P=merge(P,j);try{localStorage.tarix5=JSON.stringify(P)}catch(e){}if(P.pos&&P.pos.at>old&&resume())say('Boshqa qurilmada to‘xtagan joyingizdan davom etyapsiz')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)push(1);else pull()});addEventListener('focus',()=>pull());addEventListener('pagehide',()=>push(1));
const later=()=>{clearTimeout(timer);timer=setTimeout(()=>push(),HOME?2500:Math.max(4000,last+60000-Date.now()))};
const save=()=>{try{const o=localStorage.tarix5;if(o)P=merge(P,JSON.parse(o))}catch(e){}try{localStorage.tarix5=JSON.stringify(P)}catch(e){}dirty=true;stat();later()};
const link=async d=>{const s=await d.get(),was=P.pos?P.pos.at:0;
 if(s.exists){const r=s.data();if(r&&r.json){P=merge(P,JSON.parse(r.json));try{localStorage.tarix5=JSON.stringify(P)}catch(e){}}}
 dbDoc=d;if(!s.exists||JSON.stringify(P)!==s.data().json){dirty=true;later()}if(T.length){if(P.pos&&P.pos.at>was){if(resume())say('To‘xtagan joyingizdan davom etyapsiz')}else if(view!=='test'&&view!=='yod')draw()}};
/* the site keeps progress in its own Vercel store, through /api/progress */
const HOME=typeof claude!=='undefined'&&!!window.claude;let pw='',sha='',lock=false,svt=0,no=0,yangi=false,last=0;try{pw=localStorage.tarix5pw||''}catch(e){}
const api=async(m,b)=>{const t=b&&JSON.stringify(b),r=await fetch('api/progress',{method:m,cache:'no-store',keepalive:!!t&&new Blob([t]).size<6e4,headers:{'x-parol':encodeURIComponent(pw),...(t?{'Content-Type':'application/json'}:{})},body:t});if(!r.ok){const e=Error(r.status);e.code=r.status;throw e}return r.json()};
const omb={get:async()=>{const j=await api('GET');sha=j.sha||'';return{exists:!!j.data,data:()=>({json:JSON.stringify(j.data)}),metadata:{}}},set:async v=>{sha=(await api('PUT',{data:JSON.parse(v.json),sha,muhim:v.fast?1:0})).sha;svt=Date.now();stat()}};
const stat=()=>{const e=$('#sv');if(e)e.innerHTML=HOME?'':no?'Natija hozircha faqat shu qurilmada saqlanyapti: Vercel ombori ulanmagan.':lock?'Natija faqat shu qurilmada saqlanyapti. <button class="ln" data-pw>Parolni kiritish</button>':dbDoc?(saving?'Saqlanmoqda…':dirty?'O‘zgarishlar bir daqiqa ichida saqlanadi':`Hammasi saqlangan${svt?', '+new Date(svt).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}):''}`):''};
const ask=x=>{const d=$('#pw')||document.body.appendChild(Object.assign(document.createElement('form'),{id:'pw'}));d.innerHTML=`<label for="pi"><b>${x||'Natijangiz hamma qurilmada davom etsin'}</b></label><span>${yangi?'Kamida 4 ta belgi. Boshqa qurilmalarda shu parol bilan kirasiz, eslab qoling.':'Parolni shu qurilmada faqat bir marta kiritasiz.'}</span><input type="password" id="pi" name="password" autocomplete="${yangi?'new':'current'}-password"><span class="row"><button class="go">Kirish</button><button type="button" data-pwx>Keyinroq</button></span>`;return d};
const enter=async()=>{try{if(yangi&&pw)await api('POST',{});await link(omb);lock=yangi=false;no=0;try{localStorage.tarix5pw=pw}catch(e){}const f=$('#pw');f&&f.remove();stat();return 1}catch(e){no=e.code===503?1:0;if(e.code===428){lock=yangi=true;ask('Yangi parol o‘ylab toping')}else if(e.code===400)ask('Parol kamida 4 ta belgi bo‘lsin');else if(e.code===401){lock=true;yangi=false;ask(pw?'Parol noto‘g‘ri, qayta kiriting':'')}else if($('#pw')&&pw)say('Saqlash joyiga ulanib bo‘lmadi. Birozdan keyin urinib ko‘ring');stat();return 0}};
if(!HOME){enter();addEventListener('online',()=>{dbDoc?push():enter()})}
/* carry progress to another place inside a link: nothing is sent to a server */
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},num=x=>typeof x==='number'&&isFinite(x);
const safe=j=>{j=obj(j);const o={f:{},t:{},y:{},x:[]};for(const [k,v] of Object.entries(obj(j.f)))if(/^[\w-]+:\w:\d+$/.test(k)&&Array.isArray(v)&&v.length===3&&v.every(num))o.f[k]=v;
 for(const [k,v] of Object.entries(obj(j.t)))if(/^\w+$/.test(k)&&num(obj(v).b)&&num(v.n))o.t[k]={b:v.b,n:v.n};
 for(const [k,v] of Object.entries(obj(j.y)))if(/^[\w-]+$/.test(k)&&Array.isArray(v)&&num(v[0])&&/^[0-2]+$/.test(v[1])&&num(v[2]))o.y[k]=[v[0],v[1],v[2]];
 for(const v of Array.isArray(j.x)?j.x:[])if(['at','r','n','p'].every(k=>num(obj(v)[k])))o.x.push({at:v.at,r:v.r,n:v.n,p:v.p});return o};
const unwrap=async s=>{const b=atob(s.slice(1).replace(/-/g,'+').replace(/_/g,'/')),u=Uint8Array.from(b,c=>c.charCodeAt(0));return safe(JSON.parse(new TextDecoder().decode(s[0]==='1'?await via(u,DecompressionStream):u)))};
const olib=async()=>{const m=location.hash.match(/^#olib=([\w-]+)/);if(!m)return false;history.replaceState(null,'','#mavzular');try{const j=await unwrap(m[1]);P=merge(P,j);delete P.pos;save();ses=null;yo=null;go('mavzular');note();say(`Natijangiz ko‘chirildi: ${Object.keys(j.t).length} ta mavzu, ${Object.values(j.f).filter(v=>v[0]>0).length} ta xato`);return true}catch(e){go('mavzular');say('Havola buzilgan. Uni qaytadan oling');return true}};
(async()=>{try{const db=await claude.use('db'),us=await claude.use('user');if(!db||!us)return;const id=await us.id();if(!id)return;
 const d=db.doc('data/users/'+id+'/progress'),s=await d.get(),was=P.pos?P.pos.at:0;
 if(s.exists){const r=s.data();if(r&&r.json){P=merge(P,JSON.parse(r.json));try{localStorage.tarix5=JSON.stringify(P)}catch(e){}}}
 else if(s.metadata&&s.metadata.fromCache)return;
 dbDoc=d;if(dirty)later();if(T.length){if(P.pos&&P.pos.at>was){if(resume())say('To‘xtagan joyingizdan davom etyapsiz')}else if(view!=='test'&&view!=='yod')draw()}}catch(e){}})();

/* facts */
const fact=k=>{const [id,c,i]=k.split(':'),t=by[id];return t&&t[c]&&t[c][i]?{t,c,i:+i,v:t[c][i]}:null};
const tell=k=>{const x=fact(k);if(!x)return'';return x.c==='b'?x.v[0]:x.c==='e'?`${Y(x.v[0])} − ${x.v[1]}`:x.c==='q'?x.v[5]:x.c==='o'?`${x.v[0]} − ${x.v[1].split(';')[0]}`:`${x.v[0]} − ${x.v[1]}`};
const mark=(ks,ok)=>{for(const k of ks){const p=P.f[k]||[0,0,0];if(ok){if(p[0])P.f[k]=[p[1]+1>=2?0:p[0],p[1]+1>=2?0:p[1]+1,Date.now()]}else P.f[k]=[p[0]+1,0,Date.now()]}save()};
const wrongs=()=>Object.keys(P.f).filter(k=>P.f[k][0]>0&&fact(k)).sort((a,b)=>P.f[b][0]-P.f[a][0]);

/* question makers */
const idx=(t,c)=>t[c].map((_,i)=>i);
const near=(t,c)=>{const o=[];for(const x of T)if(x.h===t.h&&x!==t&&Math.abs(x.d-t.d)<=1)x[c].forEach(v=>o.push(v));return o};
const mk=(k,t,keys,stem,opts,right,ex={})=>{const o=shuf([...new Set([right,...opts])]);return{k,t:t.id,keys,stem,opts:o,a:o.indexOf(right),...ex}};
const code=(m)=>m.map((x,i)=>`${i+1}-${L[x]}`).join(', ');
const M={
 yr(t,i){i??=pick(idx(t,'e'));const [y,s]=t.e[i],bad=new Set();const pool=shuf(t.e.map(e=>e[0]).filter(v=>v!==y&&Math.abs(v-y)<60));
  for(const v of pool)if(bad.size<2)bad.add(v);while(bad.size<3){const v=y+(R(2)?1:-1)*(1+R(9));if(v!==y&&v!==0)bad.add(v)}
  return mk('yr',t,[`${t.id}:e:${i}`],`${s}. Bu voqea qaysi yilda yuz bergan?`,[...bad].map(Y),Y(y))},
 mis(t){const ii=some(idx(t,'e'),4),b=R(4),i=ii[b];let y;const all=t.e.map(e=>e[0]);do{y=R(2)?pick(all):t.e[i][0]+(R(2)?1:-1)*(1+R(8))}while(y===t.e[i][0]||y===0);
  const o=ii.map((x,n)=>`${t.e[x][1]} − ${Y(n===b?y:t.e[x][0])}`);
  return mk('mis',t,[`${t.id}:e:${i}`],`${t.t}. “Voqea − yil” juftliklaridan qaysi birida nomuvofiqlik mavjud?`,o,o[b],{more:ii.map(x=>`${t.id}:e:${x}`)})},
 chr(t){const n=Math.min(t.e.length,4+R(2)),ii=some(idx(t,'e'),n),so=ii.map((x,p)=>[t.e[x][0],p+1]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
  const o=new Set();const r=so.join(', ');let g=0;while(o.size<3&&g++<200){const c=[...so],a=R(n-1),d=R(3)?a+1:R(n);[c[a],c[d]]=[c[d],c[a]];const s=c.join(', ');if(s!==r)o.add(s)}
  const keys=ii.map(x=>`${t.id}:e:${x}`);return mk('chr',t,keys,'Voqealarni to‘g‘ri xronologik ketma-ketlikda joylashtiring.',[...o],r,{list:ii.map((x,p)=>`${p+1}) ${t.e[x][1]}`),sort:1})},
 one(t,c,i,st){i??=pick(idx(t,c));const v=t[c][i];let pool=shuf(t[c].filter(x=>x!==v).map(x=>x[0]));if(pool.length<3)pool=pool.concat(shuf(near(t,c).map(x=>x[0])));
  return mk(c,t,[`${t.id}:${c}:${i}`],`${st}\n“${v[1]}”`,pool.slice(0,3),v[0])},
 per(t,i){return M.one(t,'p',i,'Ma’lumotni tahlil qilib, tarixiy shaxsni aniqlang.')},
 trm(t,i){return M.one(t,'w',i,'Izohga mos atama yoki nomni aniqlang.')},
 mat(t,c){c??=pick(['p','w','e']);if(t[c].length<4)c='p';if(t[c].length<4)c='e';const ii=some(idx(t,c),4),nm=x=>c==='e'?x[1]:x[0],ds=x=>c==='e'?Y(x[0]):x[1];
  const ex=[...some(t[c].filter((_,i)=>!ii.includes(i)),2)];if(ex.length<2&&c!=='e')ex.push(...some(near(t,c),2-ex.length));
  const D=shuf([...ii.map(i=>t[c][i]),...ex]),r=ii.map(i=>D.indexOf(t[c][i])),o=new Set();let g=0;
  while(o.size<3&&g++<200){const z=[...r],a=R(4);if(R(2)){let b=R(4);if(a===b)continue;[z[a],z[b]]=[z[b],z[a]]}else{const v=R(D.length);if(z.includes(v))continue;z[a]=v}if(code(z)!==code(r))o.add(code(z))}
  return mk('mat',t,ii.map(i=>`${t.id}:${c}:${i}`),(c==='p'?'Shaxslarni ularga oid ma’lumotlar bilan':c==='w'?'Atamalarni ularning izohi bilan':'Voqealarni yillari bilan')+' moslashtiring (ortiqcha ma’lumotlar mavjud).',[...o],code(r),{list:ii.map((i,n)=>`${n+1}) ${nm(t[c][i])}`),list2:D.map((x,n)=>`${L[n]}) ${ds(x)}`)})},
 six(t){const ii=some(idx(t,'p'),Math.min(6,t.p.length)),n=ii.length;if(n<6)return M.mis(t);const bad=some([0,1,2,3,4,5],2),a=ii[bad[0]],b=ii[bad[1]];
  const ls=ii.map((x,i)=>{const d=i===bad[0]?t.p[b][1]:i===bad[1]?t.p[a][1]:t.p[x][1];return`${i+1}) ${t.p[x][0]} − ${d}`});
  const ok=[1,2,3,4,5,6].filter(x=>!bad.includes(x-1)),r=ok.join(', '),o=new Set();let g=0;while(o.size<3&&g++<200){const s=some([1,2,3,4,5,6],4).sort().join(', ');if(s!==r)o.add(s)}
  return mk('six',t,[`${t.id}:p:${a}`,`${t.id}:p:${b}`],`${t.t}. To‘g‘ri berilgan ma’lumotlarni belgilang.`,[...o],r,{list:ls})},
 neg(t){const ii=some(idx(t,'p'),4),b=R(4),oth=pick(t.p.filter((_,i)=>!ii.includes(i))||[])||t.p[ii[(b+1)%4]];const o=ii.map((x,n)=>`${t.p[x][0]} − ${n===b?oth[1]:t.p[x][1]}`);
  return mk('neg',t,[`${t.id}:p:${ii[b]}`],'O‘zaro muvofiqlik SAQLANMAGAN javobni aniqlang.',o,o[b],{more:[`${t.id}:p:${t.p.indexOf(oth)}`]})},
 q(t,i){i??=pick(idx(t,'q'));const v=t.q[i];return mk('q',t,[`${t.id}:q:${i}`],v[0],v.slice(2,5),v[1],{why:v[5]})},
 o(t,i){i??=pick(idx(t,'o'));const v=t.o[i];return{k:'o',t:t.id,keys:[`${t.id}:o:${i}`],stem:v[0],ans:v[1].split(';')}}
};
const direct=k=>{const x=fact(k);return x&&({e:()=>M.yr(x.t,x.i),p:()=>M.per(x.t,x.i),w:()=>M.trm(x.t,x.i),q:()=>M.q(x.t,x.i),o:()=>M.o(x.t,x.i),b:()=>clz(x.t,x.i)})[x.c]()};
/* fill-the-gap questions from the textbook lessons */
const RM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
const clz=(l,i)=>{const [tx,a,b,k]=l.b[i],r=tx.slice(a,b),rest=tx.slice(0,a)+'_____'+tx.slice(b),o=new Set();let g=0;
 const add=v=>{if(v&&v!==r&&!rest.includes(v)&&!r.includes(v)&&!v.includes(r))o.add(v)};
 if('ycb'.includes(k)){while(o.size<3&&g++<300){const s=(R(2)?1:-1)*(1+R(k==='y'?9:14)),v=r.replace(/\d+/g,x=>+x+s);if(!(v.match(/\d+/g)||[]).some(x=>+x>2026&&k==='y'&&!/20[3-9]/.test(r)))o.add(v)}o.delete(r)}
 else if(k==='d'&&r.includes('/')){for(const v of shuf(['1/2','1/3','1/4','1/5','1/6','1/10','2/3','2/5','3/4']))if(o.size<3)add(v)}
 else if(k==='d'&&/[–-]/.test(r)){while(o.size<3&&g++<300){const m=pick([.5,.7,1.3,1.6,2]),v0=r.replace(/\d+/g,x=>+x<30?Math.max(1,+x+Math.round((m-1.1)*5)):Math.round(x*m/10)*10),z=v0.split(/[–-]/);if(+z[0]<+z[1])add(v0)}while(o.size<3){const v=`${2+R(9)}–${12+R(20)}`;if(v!==r)o.add(v)}}
 else if(k==='d'){while(o.size<3&&g++<300){const n=+r.replace(/\s/g,'').replace(',','.').match(/^[\d.]+/)[0],s=n<12?(R(2)?1:-1)*(1+R(3)):Math.round(n*pick([.5,.7,1.3,1.5,2])/10)*10-n;const v=r.replace(/\d+/g,(x,p)=>p===0||/[–-]/.test(r)?String(Math.max(1,+x+Math.round(s))):x);add(v)}while(o.size<3){const v=String(2+R(90));if(v!==r)o.add(v)}}
 else if(k==='a'){while(o.size<3&&g++<300){const s=(R(2)?1:-1)*(1+R(3));const v=r.replace(/[IVX]+/g,x=>RM[RM.indexOf(x)+s]||'');if(v&&v!==r&&!/^[–-]|[–-]$/.test(v)&&v.length)o.add(v)}}
 else{const src=[l,...LS.filter(x=>x.bk===l.bk&&Math.abs(x.n-l.n)<5),...LS.filter(x=>x.bk.h===l.bk.h)];for(const x of src){for(const f of shuf(x.b))if(f[3]===k&&o.size<3){const v=f[0].slice(f[1],f[2]);if(k==='q'||!/.{4}(da|ni|ning|dan|dagi|ga|ka)$/.test(v))add(v)};if(o.size>2)break}}
 return mk('cl',l,[`${l.id}:b:${i}`],`Nuqtalar o‘rnini to‘ldiring.\n${rest}`,[...o].slice(0,3),r,{why:tx})};
const can=l=>l.b.map((f,i)=>f[3]?i:-1).filter(i=>i>=0);
const lesSet=(l,n=10)=>some(can(l),n).map(i=>clz(l,i));
const dayL=d=>LS.filter(l=>l.bk.d===d);
const lp=l=>{const y=P.y[l.id];return y?Math.round(100*[...y[1]].filter(c=>c>'0').length/l.b.length):0};
const HR=36e5,due=()=>LS.filter(l=>{const y=P.y[l.id];return y&&y[2]>0&&Date.now()-y[0]>[10,24,48][Math.min(y[2],3)-1]*HR}).sort((a,b)=>P.y[a.id][0]-P.y[b.id][0]);
const nextL=a=>a.find(l=>l.top&&lp(l)<100)||a.find(l=>lp(l)<100);
const topicSet=t=>[M.per(t),M.trm(t),M.yr(t),M.q(t,0),M.mis(t),M.mat(t,'p'),M.chr(t),...some(idx(t,'o'),2).map(i=>M.o(t,i)),M.six(t),M.mat(t,'w'),M.neg(t)];
const mixSet=(ts,n)=>{const ks=['yr','per','trm','mis','mat','chr','q','six','o','neg'],o=[];let b=[];while(o.length<n){if(!b.length)b=shuf(ts);o.push(M[ks[o.length%ks.length]](b.pop()))}return shuf(o)};
const examSet=()=>{const a=shuf(T);let n=0;const nx=()=>a[n++%a.length];
 const pl=['mis','mat','per','chr','mw','mw','per','trm','mat','q','mat','q','six','chr','q','six','chr','neg','per','trm','q','q','q','yr','yr','six','neg','q','q','me','mw','q'];
 const o=pl.map(k=>k==='mw'?M.mat(nx(),'w'):k==='me'?M.mat(nx(),'e'):M[k](nx()));
 const g=pick(T.filter(t=>t.e.length>5)),ii=some(idx(g,'e'),6),op=ii.map(i=>g.e[i][0]).sort((x,y)=>x-y).map(Y);
 for(const i of ii.slice(0,3))o.push({k:'grp',t:g.id,keys:[`${g.id}:e:${i}`],stem:`33−35-topshiriqlar uchun umumiy javoblar.\n${g.e[i][1]}. Yilni aniqlang.`,opts:op,a:op.indexOf(Y(g.e[i][0]))});
 for(const t of some(T.filter(t=>t.o.length>1),10)){const [x,y]=some(idx(t,'o'),2);const A=M.o(t,x),B=M.o(t,y);o.push({k:'ab',t:t.id,keys:[...A.keys,...B.keys],stem:t.t,parts:[A,B]})}
 return o};

/* checking typed answers */
const norm=s=>s.toLowerCase().replace(/[‘’'`ʻʼ“”".,()−-]/g,' ').replace(/\b(yil|yilda|ta|km|kun|shahri|asr)\b/g,' ').replace(/\s+/g,'').replace(/x/g,'h');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const good=(s,ans)=>{const v=norm(s||'');return!!v&&ans.some(a=>{const w=norm(a);if(v===w)return true;if(/\d/.test(w))return false;return lev(v,w)<=(w.length>9?2:w.length>5?1:0)})};
const right=(q,g)=>q.k==='ab'?q.parts.map((p,i)=>good((g||[])[i],p.ans)):q.ans?good(g,q.ans):g===q.a;

/* views */
const nav=()=>{const w=wrongs().length,it=[['reja','Reja'],['variantlar','Variantlar'],['kitoblar','Kitoblar'],['mavzular','Mavzular'],['xatolar',`Xatolarim${w?' ('+w+')':''}`],['imtihon','Sinov imtihoni'],['qidir','Qidiruv'],['usullar','Yodlash usullari']];
 $('#nav').innerHTML=it.map(([k,n])=>`<button data-go="${k}" ${view===k||(view==='mavzu'&&k==='mavzular')||('kitob dars yod'.includes(view)&&k==='kitoblar')?'aria-current="page"':''}>${n}</button>`).join('')};
const pct=t=>P.t[t.id]?P.t[t.id].b:0,done=t=>pct(t)>=70;
const dayP=d=>{const a=T.filter(t=>t.d===d);return Math.round(100*a.filter(done).length/a.length)};
const tb=a=>`<div class="top">${a.map(t=>`<button data-topic="${t.id}"><span>${esc(t.t)}</span><b>${P.t[t.id]?pct(t)+'%':rd(t.id)}</b><small>${t.h==='U'?'O‘zbekiston tarixi':'Jahon tarixi'}, ${t.g}-sinf</small></button>`).join('')}</div>`;
const heroArt=`<svg viewBox="0 0 1200 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#122a78"/><stop offset="1" stop-color="#3f7fd6"/></linearGradient><linearGradient id="dm" x1="0" x2="1"><stop offset="0" stop-color="#5fe0da"/><stop offset=".55" stop-color="#1fa9ac"/><stop offset="1" stop-color="#0d6f7c"/></linearGradient><linearGradient id="br" x1="0" x2="1"><stop offset="0" stop-color="#f0cf94"/><stop offset="1" stop-color="#c99a58"/></linearGradient></defs><rect width="1200" height="420" fill="url(#sk)"/><circle cx="1090" cy="80" r="34" fill="#fff3cf"/><path d="M0 420V330q120-60 260-30t260-10 300 10 380-30v150z" fill="#2a5cb4" opacity=".7"/>
<g><rect x="655" y="150" width="34" height="270" fill="url(#br)"/><path d="M649 150h46l-6-18h-34z" fill="#1fa9ac"/><path d="M655 132q17-34 34 0z" fill="#5fe0da"/><path d="M655 190h34v16h-34zM655 240h34v16h-34zM655 290h34v16h-34zM655 340h34v16h-34z" fill="#17358f"/></g>
<g><path d="M838 262C800 150 880 96 940 52c60 44 140 98 102 210z" fill="url(#dm)"/><g fill="none" stroke="#0d6f7c" stroke-width="4" opacity=".65"><path d="M940 56C880 110 838 170 862 262M940 56c-34 60-54 120-48 206M940 56v206M940 56c34 60 54 120 48 206M940 56c60 54 102 114 78 206"/></g><path d="M937 24h6v32h-6z" fill="#f0cf94"/><rect x="836" y="262" width="208" height="54" fill="url(#br)"/><path d="M836 272h208v12H836z" fill="#17358f"/><path d="M848 296l10-8 10 8-10 8zM888 296l10-8 10 8-10 8zM928 296l10-8 10 8-10 8zM968 296l10-8 10 8-10 8zM1008 296l10-8 10 8-10 8z" fill="#1fa9ac"/></g>
<g><path d="M760 420V300h360v120z" fill="url(#br)"/><path d="M850 420V282h180v138z" fill="#dcb274"/><path d="M850 282h180v14H850z" fill="#1fa9ac"/><path d="M878 420v-62q0-32 62-52 62 20 62 52v62z" fill="#17358f"/><path d="M898 420v-52q0-22 42-38 42 16 42 38v52z" fill="#0e2263"/><path d="M782 420v-60q0-18 24-28 24 10 24 28v60zM1050 420v-60q0-18 24-28 24 10 24 28v60z" fill="#1f56b0"/></g>
<g><rect x="1140" y="180" width="30" height="240" fill="url(#br)"/><path d="M1134 180h42l-6-16h-30z" fill="#1fa9ac"/><path d="M1140 164q15-30 30 0z" fill="#5fe0da"/><path d="M1140 220h30v14h-30zM1140 270h30v14h-30zM1140 320h30v14h-30z" fill="#17358f"/></g></svg>`;
const hn={U:'O‘zbekiston tarixi',J:'Jahon tarixi',A:'Jahon va O‘zbekiston tarixi'},cut=s=>s.length>36?s.slice(0,34).trim()+'…':s;
const bl=a=>`<div class="top">${a.map(b=>{const L=LS.filter(l=>l.bk===b),n=L.filter(l=>lp(l)===100).length;return`<button data-kitob="${b.id}"><span>${esc(b.n)}</span><b>${n} / ${L.length}</b><small>${b.g}-sinf, ${hn[b.h]}${b.d?'':'. Qolganlarini takrorlaydi, vaqt qolsa'}</small><i class="bar" style="grid-column:1/-1;color:var(--tur)"><i style="width:${100*n/L.length}%"></i></i></button>`}).join('')}</div>`;
const key=(f,o,c)=>f[3]?esc(f[0].slice(0,f[1]))+o+esc(f[0].slice(f[1],f[2]))+c+esc(f[0].slice(f[2])):esc(f[0]);
/* learn by heart: read five, close, recall each until it sticks */
let yo=null;
const AN=[[-776,'ilk Olimpiya o‘yinlari'],[-330,'Aleksandr Eronni yengdi'],[476,'G‘arbiy Rim quladi'],[622,'hijrat'],[712,'arablar Samarqandda'],[999,'Somoniylar tugadi'],[1220,'mo‘g‘ullar Buxoroda'],[1336,'Temur tug‘ildi'],[1370,'Temur hukmdor bo‘ldi'],[1405,'Temur vafot etdi'],[1453,'Konstantinopol quladi'],[1492,'Kolumb Amerikada'],[1526,'Bobur Panipatda'],[1601,'ashtarxoniylar boshlandi'],[1649,'Karl I qatl etildi'],[1709,'Qo‘qon xonligi tuzildi'],[1789,'Fransuz inqilobi'],[1868,'Buxoro protektorat bo‘ldi'],[1917,'Rossiyada inqilob'],[1945,'urush tugadi'],[1991,'mustaqillik']];
const anch=f=>{if(!'ycb'.includes(f[3])||!f[3])return'';const s=f[0].slice(f[1],f[2]);if(!/^\d+$/.test(s))return'';const y=f[3]==='b'?-s:+s;let a=AN[0];for(const x of AN)if(Math.abs(x[0]-y)<Math.abs(a[0]-y))a=x;const d=y-a[0];return!d||Math.abs(d)>60?'':`Langar: ${a[1]} (${a[0]<0?'mil. avv. '+-a[0]:a[0]}). Bundan ${Math.abs(d)} yil ${d>0?'keyin':'oldin'}.`};
const yodS=(ls,rep)=>{const c=[];ls.forEach(l=>l.b.forEach((_,i)=>c.push([l,i])));yo={ls,rep,c,p:0,q:null,sh:0,miss:{},ok:0};if(rep)yo.q=shuf(c);go('yod')};
const batch=()=>yo.c.slice(yo.p,yo.p+5);
const gap=f=>{if(f[3])return esc(f[0].slice(0,f[1]))+'<span class="gap" aria-label="yashirilgan"></span>'+esc(f[0].slice(f[2]));const w=f[0].split(' '),n=Math.max(1,Math.floor(w.length*.45));return esc(w.slice(0,n).join(' '))+' <span class="gap wide" aria-label="davomini ayting"></span>'};
const yodV=()=>{const N=yo.c.length,hd=t=>`<div class="end soft"><span>${esc(yo.rep?'Takror':cut(yo.ls[0].t))}</span><span>${t}</span></div><span class="bar" style="color:var(--tur)"><i style="width:${100*yo.ok/N}%"></i></span>`;
 if(yo.end)return`<div class="w sec"><div class="q"><h2>${yo.rep?'Takror tugadi':'Dars yodlandi'}</h2><p>${N} ta fakt. Birinchi urinishda bildingiz: ${N-Object.keys(yo.miss).length} ta.${Object.keys(yo.miss).length?' Quyidagilar qiynadi, ular Xatolar daftariga ham yozildi:':' Bittasi ham qiynamadi, zo‘r!'}</p>${Object.keys(yo.miss).length?`<ul class="fx">${Object.keys(yo.miss).map(k=>`<li>${key(fact(k).v,'<b class="k">','</b>')}</li>`).join('')}</ul>`:''}<p class="soft">${yo.rep?'':'Miya unutishni boshlashidan oldin, taxminan 10 soatdan keyin Reja bu darsni o‘zi qayta so‘raydi.'}</p><div class="row">${(()=>{if(yo.rep)return'';const l=yo.ls[0],n=nextL(dayL(l.bk.d));return`<button class="go" data-lq="${l.id}">Test bilan mustahkamlash</button>${n?`<button data-yod="${n.id}">Keyingi: ${esc(cut(n.t))}</button>`:''}`})()}<button data-go="reja">Reja</button></div></div></div>`;
 if(!yo.q)return`<div class="w sec"><div class="q">${hd(`${yo.p+1}−${Math.min(N,yo.p+5)} / ${N}`)}<h2>Shu ${batch().length} tasini ovoz chiqarib o‘qing</h2><ul class="fx">${batch().map(([l,i])=>`<li>${key(l.b[i],'<b class="k">','</b>')}</li>`).join('')}</ul><div class="row"><button class="go" data-ask5>O‘qidim, endi so‘rang</button><button data-quit>Chiqish</button></div></div></div>`;
 const [l,i]=yo.q[0],f=l.b[i];
 return`<div class="w sec"><div class="q">${hd(`${yo.ok} / ${N} yodlandi`)}<div class="card">${yo.rep?`<p class="soft">${esc(l.t)}</p>`:''}<p class="stem">${yo.sh?key(f,'<b class="k">','</b>'):gap(f)}</p>${yo.sh&&anch(f)?`<p class="soft">${anch(f)}</p>`:''}</div>
 ${yo.sh?`<div class="yn"><button data-kn="0">Bilmadim</button><button class="go" data-kn="1">Bildim</button></div>`:`<div class="yn"><button class="go" data-show>Ichingizda ayting, keyin bosing</button></div>`}<button data-quit style="justify-self:start">Chiqish</button></div></div>`};
const kn=v=>{const x=yo.q.shift(),k=`${x[0].id}:b:${x[1]}`;yo.sh=0;const mk1=v=>{if(x[0].b[x[1]][3])mark([k],v)};if(v){yo.ok++;mk1(1)}else{if(!yo.miss[k]){yo.miss[k]=1;mk1(0)}yo.q.splice(Math.min(2,yo.q.length),0,x)}
 if(v){const l=x[0],y=P.y[l.id]||[0,'0'.repeat(l.b.length),0],s=[...y[1].padEnd(l.b.length,'0')].slice(0,l.b.length);s[x[1]]=yo.miss[k]?'1':'2';P.y[l.id]=[yo.rep?y[0]:Date.now(),s.join(''),y[2]];save()}
 if(!yo.q.length){yo.p+=5;if(!yo.rep&&yo.p<yo.c.length)yo.q=null;else{yo.end=1;for(const l of yo.ls){const y=P.y[l.id];P.y[l.id]=[Date.now(),y[1],y[2]+1]}save()}scrollTo(0,0)}draw()};
let sq='';const nq=s=>s.toLowerCase().replace(/[‘’'`ʻʼ]/g,'');
const found=()=>{const w=nq(sq).split(/\s+/).filter(Boolean);if(!w.length||nq(sq).trim().length<2)return'<p class="soft">Kamida 2 ta belgi yozing: yil, ism yoki atama.</p>';const o=[];for(const l of LS){l.b.forEach(f=>{const s=nq(f[0]);if(w.every(x=>s.includes(x)))o.push([l.id,f[0],`${l.bk.g}-sinf, ${l.t}`])})}for(const t of T)for(const c of ['e','p','w'])t[c].forEach((_,i)=>{const s=tell(`${t.id}:${c}:${i}`);if(w.every(x=>nq(s).includes(x)))o.push([t.id,s,t.t])});
 return`<p class="soft">${o.length} ta natija${o.length>80?', birinchi 80 tasi':''}</p><div class="top one">${o.slice(0,80).map(x=>`<button data-topic="${x[0]}"><span>${esc(x[1])}</span><b></b><small>${esc(x[2])}</small></button>`).join('')}</div>`};
/* video lessons: slides drawn here, in step with the recorded voice (or the device's own Uzbek voice) */
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const vcard=t=>{if(!VL[t.id])return'';const w=(P.v||{})[t.id];return`<button class="vc" data-vid="${t.id}"><span class="pb" aria-hidden="true">${ic.play}</span><span><b>Video dars</b><small>${mmss(VL[t.id][0])} daqiqa, ${VL[t.id][1]?'erkak ovozi bilan':uv?'qurilma ovozi bilan':'hozircha ovozsiz'}${w?w[2]?', ko‘rilgan':', to‘xtagan joyidan davom etadi':''}</small></span></button>`};
const vday=a=>{const b=a.filter(t=>VL[t.id]);if(!b.length)return'';const n=b.find(t=>!((P.v||{})[t.id]||[])[2])||b[0];return`<button data-vid="${n.id}" data-seq>Ketma-ket ko‘rish</button>`};
const ic={play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M5 5h2.6v14H5zM19.5 5v14L9 12z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M16.4 5H19v14h-2.6zM4.5 5v14L15 12z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M5.6 4.2 12 10.6l6.4-6.4 1.4 1.4L13.4 12l6.4 6.4-1.4 1.4L12 13.4l-6.4 6.4-1.4-1.4 6.4-6.4-6.4-6.4z"/></svg>'};
const au=new Audio();au.preload='auto';let vd=null,uv=null,wl=null;
const HN=['Muhim yillar','Shaxslar','Atama va tushunchalar','O‘zingizni sinang'],SP=[1,1.25,1.5,.8];
const sec=k=>({i:'Xulosa',s:'Xulosa',e:'Yillar',p:'Shaxslar',w:'Atamalar',m:'Eslatma',q:'Savollar',a:'Savollar'})[k];
const uzv=()=>{try{const a=speechSynthesis.getVoices().filter(v=>/^uz/i.test(v.lang));uv=a.find(v=>/natural|neural/i.test(v.name))||a[0]||null}catch(e){uv=null}};
try{uzv();speechSynthesis.addEventListener('voiceschanged',()=>{uzv();vd&&vbar()})}catch(e){}
const star='<svg class="gs" viewBox="-50 -50 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M-34-34h68v68h-68z"/><path d="M-34-34h68v68h-68z" transform="rotate(45)"/><circle r="26"/><circle r="47"/></g></svg>';
/* words light up as they are spoken; digits take longer to say than letters */
const lit=s=>esc(s).split(/(\s+)/).map(w=>/\S/.test(w)?`<i class="lw">${w}</i>`:w).join('');
const vsl=m=>{const t=vd.t,[k,i,,,raw]=m;
 if(k==='i')return`<div class="vi">${star}<p>${t.h==='U'?'O‘zbekiston':'Jahon'} tarixi, ${t.g}-sinf</p><h2>${lit(t.t)}</h2></div>`;
 if(k==='s')return`<p class="vs">${lit(raw).replace(/<i class="lw">([^<]*\d[^<]*)<\/i>/g,'<i class="lw n">$1</i>')}</p>`;
 if(k==='h')return`<div class="vi">${star}<h2>${lit(HN[i])}</h2>${i===3?'<p>Savoldan keyin to‘rt soniya bor. Javobni ovoz chiqarib ayting.</p>':`<p>${[t.e,t.p,t.w][i].length} ta</p>`}</div>`;
 if(k==='e'){const[y,x]=t.e[i],a=t.e.map(e=>e[0]),lo=Math.min(...a),hi=Math.max(...a),at=v=>hi===lo?50:4+92*(v-lo)/(hi-lo);return`<div class="ve"><b class="yr">${y<0?'<small>mil. avv.</small>':''}${Math.abs(y)}</b><p>${lit(x)}</p><div class="ax" aria-hidden="true">${a.map((v,j)=>`<i class="${j<i?'was':j===i?'now':''}" style="left:${at(v)}%"></i>`).join('')}</div></div>`}
 if(k==='p'||k==='w'){const[a,b]=t[k][i];return`<div class="vp"><h3>${lit(a)}</h3><p>${lit(b)}</p></div>`}
 if(k==='m')return`<div class="vm"><b>Yodda qoldirish uchun</b><p>${lit(t.m)}</p></div>`;
 const[q,a]=t.o[i];return`<div class="vq"><p>${k==='q'?lit(q):esc(q)}</p>${k==='q'?'<div class="cd"><span></span></div>':`<b class="an">${esc(a.split(';')[0])}</b>`}</div>`};
const vend=i=>i+1<vd.m.length?vd.m[i+1][2]:vd.d;
const vshow=i=>{const m=vd.m[i];vd.i=i;const s=$('#vs');s.className='st k-'+m[0];s.innerHTML=`<div class="sl">${vsl(m)}</div>`;vd.w=[...s.querySelectorAll('.lw')];let n=0;vd.c=vd.w.map(w=>n+=[...w.textContent].reduce((a,c)=>a+(/\d/.test(c)?5:1),1.5));vd.n=n||1;
 const c=sec(m[0]==='h'?'epwq'[m[1]]:m[0]);document.querySelectorAll('#vd [data-p=sec]').forEach(b=>b.setAttribute('aria-current',b.textContent===c));const x=$('#vd [aria-current=true]');if(x)x.parentNode.scrollLeft=x.offsetLeft-60};
const vlight=f=>{for(let j=0;j<vd.w.length;j++)vd.w[j].classList.toggle('on',(j?vd.c[j-1]:0)/vd.n<=f)};
const vpos=()=>vd.dev?vd.m[vd.i][2]:au.currentTime;
const vtick=()=>{if(!vd)return;vd.raf=requestAnimationFrame(vtick);if(vd.over||!vd.m)return;const now=vpos();
 if(!vd.dev){let i=vd.i;if(now<vd.m[i][2]-.05||now>=vend(i)){i=vd.m.findIndex((m,j)=>now<vend(j));if(i<0)i=vd.m.length-1;if(i!==vd.i)vshow(i)}
  const a=vd.m[vd.i][2],e=vend(vd.i),q=vd.m[vd.i][0]==='q',s=e-(q?4.5:vd.m[vd.i][0]==='i'?.8:.6);vlight((now-a)/Math.max(.3,s-a));if(q){const c=$('#vs .cd');if(c){c.classList.toggle('on',now>s);c.firstChild.style.width=`${Math.max(0,Math.min(100,100*(e-now)/4.5))}%`}}}
 $('#vf').style.width=100*now/vd.d+'%';const c=mmss(now)+' / '+mmss(vd.d);if($('#vt').textContent!==c){$('#vt').textContent=c;$('#vr').setAttribute('aria-valuenow',Math.round(now));$('#vr').setAttribute('aria-valuetext',c)}};
const vsave=done=>{if(!vd||!vd.m)return;P.v={...P.v,[vd.t.id]:[done?0:Math.round(vpos()),Date.now(),done||(((P.v||{})[vd.t.id]||[])[2])?1:0]};save()};
/* device voice: one utterance per slide; without a voice the slides run by themselves */
const vnx=()=>{if(vd.i+1<vd.m.length){vshow(vd.i+1);vsay()}else vfin()};
const vsay=()=>{const g=++vd.g,m=vd.m[vd.i];clearInterval(vd.li);vlight(0);if(!uv){const q=m[0]==='q',t0=Date.now(),L=Math.max(1,vend(vd.i)-m[2]-(q?4.5:.6))*1000/vd.sp;let cd=0;vd.li=setInterval(()=>{if(!vd||vd.g!==g)return;const t=Date.now()-t0;vlight(t/L);if(q&&t>L&&!cd){cd=1;const c=$('#vs .cd');if(c)c.classList.add('on','run')}if(t>L+(q?4500:500)){clearInterval(vd.li);vnx()}},100);return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(m[3]);u.voice=uv;u.lang=uv.lang;u.rate=vd.sp;let ok=0;const t0=Date.now(),len=Math.max(.6,vend(vd.i)-m[2]-(m[0]==='q'?4.5:.6))*1000/vd.sp;
 clearInterval(vd.li);vd.li=setInterval(()=>{if(!vd||vd.g!==g)return;if(ok)vlight((Date.now()-ok)/len);else if(Date.now()-t0>6000)bad()},120);
 const bad=()=>{if(!vd||vd.g!==g)return;vd.g++;clearInterval(vd.li);speechSynthesis.cancel();say('Qurilma ovozi ishlamadi');vd.want=false;uv=null;vload(vd.t,true,VL[vd.t.id][1]?0:m[2])};
 u.onstart=()=>{ok=Date.now()};u.onerror=e=>{if(!/interrupted|canceled/.test(e.error))bad()};
 u.onend=()=>{if(!vd||vd.g!==g||!vd.on)return;clearInterval(vd.li);vlight(1);const q=m[0]==='q',c=q&&$('#vs .cd');if(c)c.classList.add('on','run');setTimeout(()=>{if(!vd||vd.g!==g||!vd.on)return;vnx()},q?4500:500)};
 speechSynthesis.speak(u)};
const vgo=on=>{if(!vd||!vd.m)return;if(vd.over&&on){vd.over=false;$('#vd').classList.remove('over');vseek(0)}vd.on=on;
 if(vd.dev){au.pause();if(on)vsay();else{vd.g++;clearInterval(vd.li);try{speechSynthesis.cancel()}catch(e){}}}
 else if(on){au.playbackRate=vd.sp;const p=au.play();p&&p.catch(e=>{if(e.name==='AbortError'||!vd)return;vd.on=false;vbar();if(e.name!=='NotAllowedError')say('Ovoz yuklanmadi. Internetni tekshiring')})}else au.pause();
 if(!on)vsave();lockon(on);vbar()};
const lockon=async on=>{try{if(on&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null)}else if(!on&&wl){const w=wl;wl=null;w.release()}}catch(e){wl=null}};
const vseek=s=>{s=Math.max(0,Math.min(vd.d-.2,s));if(vd.over){vd.over=false;$('#vd').classList.remove('over')}let i=vd.m.findIndex((m,j)=>s<vend(j));if(i<0)i=0;if(!vd.dev)au.currentTime=s;vshow(i);if(vd.dev&&vd.on)vsay()};
const vstep=n=>{if(vd.over)return vseek(vd.m[vd.m.length-1][2]);let i=vd.i+n;if(n<0&&!vd.dev&&au.currentTime-vd.m[vd.i][2]>2.5)i=vd.i;i=Math.max(0,Math.min(vd.m.length-1,i));vseek(vd.m[i][2]+.01)};
const vfin=()=>{vsave(1);const t=vd.t,n=T.slice(T.indexOf(t)+1).find(x=>VL[x.id]);if(vd.seq&&n)return vload(n,true,0);vd.on=false;vd.over=true;lockon(false);$('#vd').classList.add('over');$('#vs').className='st k-i';$('#vs').innerHTML=`<div class="sl vx"><h2>Dars tugadi</h2><p>${esc(t.t)}. Endi testda sinab ko‘ring: ko‘rilgan narsa shunda mustahkam qoladi.${VL[t.id][1]&&!vd.dev?'<br><small>Ovoz: ElevenLabs</small>':''}</p><div class="row"><button class="go" data-p="quiz">Testni boshlash</button>${n?`<button data-p="nx">Keyingi: ${esc(n.t)}</button>`:''}<button data-p="again">Qayta ko‘rish</button></div></div>`;vbar()};
const vbar=()=>{const b=$('#vd [data-p=play]');if(!b)return;b.innerHTML=vd.on?ic.pause:ic.play;b.setAttribute('aria-label',vd.on?'To‘xtatib turish':'Davom ettirish');$('#vd [data-p=sp]').textContent=String(vd.sp).replace('.',',')+'×';const v=$('#vd [data-p=vo]');const f=VL[vd.t.id][1];v.hidden=!uv&&!!f;v.disabled=!uv||!f;v.textContent=vd.dev?(uv?'Ovoz: qurilma':'Ovozsiz'):'Ovoz: sayt';const q=$('#vd [data-p=seq]');q.setAttribute('aria-pressed',vd.seq);try{navigator.mediaSession.playbackState=vd.on?'playing':'paused'}catch(e){}};
const vload=async(t,on,from)=>{const g=vd.lg=(vd.lg||0)+1;if(vd.dev){vd.g++;try{speechSynthesis.cancel()}catch(e){}}vd.dev=!VL[t.id][1]||vd.want&&!!uv;vd.t=t;vd.m=null;vd.over=false;vd.on=false;$('#vd').classList.remove('over');$('#vd h1').textContent=t.t;
 if(!vd.dev)au.src=`video/${t.id}.mp3?${VL[t.id][1]}`;else{au.pause();au.removeAttribute('src')}if(on&&!vd.dev){const p=au.play();p&&p.catch(()=>{})}
 let j;try{const r=await fetch(`video/${t.id}.json`);if(!r.ok)throw 0;j=await r.json()}catch(e){if(vd&&vd.lg===g){au.pause();$('#vs').innerHTML='<div class="sl"><p class="vs on">Dars yuklanmadi. Internetni tekshirib, qayta oching.</p></div>'}return}
 if(!vd||vd.lg!==g)return;[vd.m,vd.d]=vd.dev?[j.M,j.D]:[j.m,j.d];$('#vr').setAttribute('aria-valuemax',Math.round(vd.d));
 $('#vh').innerHTML=[...new Set(vd.m.filter(m=>m[0]!=='h').map(m=>sec(m[0])))].map(x=>`<button data-p="sec">${x}</button>`).join('');
 const s=from??(((P.v||{})[t.id]||[])[0]||0);vshow(0);if(s>3){if(vd.dev||au.readyState)vseek(s);else{au.addEventListener('loadedmetadata',()=>{if(vd&&vd.lg===g)vseek(s)},{once:true});vshow(Math.max(0,vd.m.findIndex((m,k)=>s<vend(k))))}}
 try{navigator.mediaSession.metadata=new MediaMetadata({title:t.t,artist:'Tarix marafoni',album:`${t.d}-kun`})}catch(e){}
 if(on)vgo(true);else vbar()};
const vclose=()=>{if(!vd)return;const t=vd.t;if(!vd.over)vsave();cancelAnimationFrame(vd.raf);clearInterval(vd.li);vd.g++;au.pause();au.removeAttribute('src');au.load();try{speechSynthesis.cancel()}catch(e){}lockon(false);vd=null;$('#vd').remove();document.documentElement.style.overflow='';if(view!=='test')go('mavzu',t.id);const b=$('.vc');b&&b.focus({preventScroll:true})};
const vplay=(id,seq)=>{if(!by[id]||vd)return;uzv();let dv=null,sp=1;try{dv=localStorage.tarix5vo;sp=+localStorage.tarix5sp||1}catch(e){}
 vd={g:0,i:0,w:[],c:[],n:1,d:1,seq:!!seq,sp,want:dv==='q',dev:false};
 const d=document.createElement('div');d.id='vd';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Video dars');
 d.innerHTML=`<header><h1></h1><button data-p="x" aria-label="Yopish">${ic.x}</button></header><div id="vs" class="st" data-p="tap"><div class="sl"></div></div><footer><svg class="sky" viewBox="0 0 1200 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 120V84h70V60h10v24h60V70c0-26 34-30 36-52 2 22 36 26 36 52v14h50V40h12v44h120V74c0-34 48-40 52-70 4 30 52 36 52 70v10h90V52h10v32h80V72c0-22 28-26 30-44 2 18 30 22 30 44v12h70V34h12v50h110V76c0-28 40-34 43-58 3 24 43 30 43 58v8H1200v36z"/></svg><div id="vh" class="vh"></div><div id="vr" role="slider" tabindex="0" aria-label="Vaqt" aria-valuemin="0" aria-valuemax="1" aria-valuenow="0"><span><i id="vf"></i></span></div><div class="ct"><span id="vt">0:00</span><div><button data-p="prev" aria-label="Oldingi lavha">${ic.prev}</button><button data-p="play" class="pb"></button><button data-p="next" aria-label="Keyingi lavha">${ic.next}</button></div><div><button data-p="sp" aria-label="Tezlik"></button><button data-p="seq">Ketma-ket</button><button data-p="vo" hidden></button></div></div></footer>`;
 document.body.append(d);document.documentElement.style.overflow='hidden';
 const act={x:vclose,tap:()=>{if(!vd.over)vgo(!vd.on)},play:()=>vgo(!vd.on),prev:()=>vstep(-1),next:()=>vstep(1),sp:()=>{vd.sp=SP[(SP.indexOf(vd.sp)+1)%SP.length];au.playbackRate=vd.sp;try{localStorage.tarix5sp=vd.sp}catch(e){}if(vd.dev&&vd.on)vsay();vbar()},seq:()=>{vd.seq=!vd.seq;vbar();say(vd.seq?'Dars tugasa, keyingisi o‘zi boshlanadi':'Dars tugasa, to‘xtaydi')},
  vo:()=>{const on=vd.on;vgo(false);vd.want=!vd.dev;try{localStorage.tarix5vo=vd.want?'q':'s'}catch(e){}vload(vd.t,on,0)},sec:b=>{const i=vd.m.findIndex(m=>m[0]!=='h'&&sec(m[0])===b.textContent);vseek(vd.m[i][2]+.01)},
  quiz:()=>{const t=vd.t;view='test';vclose();start(t.t,topicSet(t),{topic:t.id});note()},nx:()=>vload(T.slice(T.indexOf(vd.t)+1).find(x=>VL[x.id]),true,0),again:()=>{vseek(0);vgo(true)}};
 d.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b&&(vd.m||b.dataset.p==='x'))act[b.dataset.p](b)});
 const r=$('#vr'),mv=e=>{if(vd&&vd.m){const b=r.getBoundingClientRect();vseek(vd.d*(e.clientX-b.left)/b.width)}};r.addEventListener('pointerdown',e=>{if(!vd.m)return;const on=vd.on;if(on)vgo(false);r.setPointerCapture(e.pointerId);mv(e);r.onpointermove=mv;r.onpointerup=r.onpointercancel=()=>{r.onpointermove=r.onpointerup=r.onpointercancel=null;if(vd&&on)vgo(true)}});
 const ms=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,()=>vd&&vd.m&&f())}catch(e){}};ms('play',()=>vgo(true));ms('pause',()=>vgo(false));ms('previoustrack',()=>vstep(-1));ms('nexttrack',()=>vstep(1));
 vtick();vload(by[id],true);$('#vd .pb').focus({preventScroll:true})};
au.addEventListener('ended',()=>{if(vd&&vd.m&&!vd.dev&&!vd.over)vfin()});
au.addEventListener('pause',()=>{if(vd&&vd.on&&!vd.dev&&!au.ended&&au.src){vd.on=false;vbar()}});
au.addEventListener('play',()=>{if(vd&&!vd.dev&&vd.m&&!vd.on){vd.on=true;vbar()}});
addEventListener('pagehide',()=>{if(vd&&!vd.over)vsave()},true);
document.addEventListener('visibilitychange',()=>{if(vd&&vd.on&&!document.hidden)lockon(true)});
document.addEventListener('keydown',e=>{if(!vd)return;const k=e.key;if(k==='Escape'){vclose();return}if(k==='Tab'){const f=[...document.querySelectorAll('#vd button:not([hidden]),#vr')],i=f.indexOf(document.activeElement);if(i<0||!e.shiftKey&&i===f.length-1||e.shiftKey&&!i){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}return}if(!vd.m)return;
 if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();vgo(!vd.on)}else if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();vstep(k==='ArrowRight'?1:-1)}});
const V={
 qidir(){return`<div class="w sec"><h2>Qidiruv</h2><label for="sq">Barcha kitob va mavzulardan qidiring. Masalan: Ulug‘bek, 1402, xiroj</label><input type="text" id="sq" autocomplete="off" value="${esc(sq)}"><div id="sr">${found()}</div></div>`},
 reja(){if(!day)day=[1,2,3,4,5].find(d=>dayP(d)<100)||5;const a=T.filter(t=>t.d===day),dn=T.filter(done).length,nxt=a.find(t=>!done(t))||a[0],w=wrongs().length,prev=day>1,du=due(),dl=dayL(day),tp=dl.filter(l=>l.top),nl=nextL(dl);
  const names=['Qadimgi dunyo va ilk o‘rta asrlar','XIII−XV asrlar, Amir Temur davri','XVI asrdan 1914-yilgacha','1914−1991-yillar','Mustaqillik davri va yakuniy takror'];
  return`<section class="hero">${heroArt}<div class="w"><div class="in"><h1>5 kunda tarix sertifikati</h1><p>5−11-sinf tarixi 46 ta mavzuga jamlangan: o‘qing, yodlang, test yeching. Barcha kitoblarning ${LS.length} ta darsi ham shu yerda, beshtadan faktga bo‘lingan.</p><p><b>${dn} / ${T.length}</b> mavzu, <b>${LS.filter(l=>lp(l)===100).length} / ${LS.length}</b> dars yodlandi</p><button data-topic="${nxt.id}">${P.t[nxt.id]?'Davom etish':'Boshlash'}: ${esc(nxt.t)}</button></div></div></section>
  <div class="w sec"><div class="days">${[1,2,3,4,5].map(d=>`<button data-day="${d}" aria-pressed="${d===day}">${d}-kun<span class="bar" aria-label="${dayP(d)} foiz"><i style="width:${dayP(d)}%"></i></span></button>`).join('')}</div>
  <p class="soft" id="sv" role="status"></p><h2>${day}-kun: ${names[day-1]}</h2>
  <ol class="steps">${du.length?`<li><span><b>Avval takror.</b> ${du.length} ta darsni eslab ko‘rish vaqti keldi. Unutishdan oldin ushlab qolamiz.</span><button class="go" data-rep>Takrorlash</button></li>`:''}${prev?`<li><span><b>Ertalab.</b> Kechagi kun mavzularidan 15 ta savol. Miya uxlab turib saqlaganini tekshiramiz.</span><button data-mix="${day-1}">Takror</button></li>`:''}
  <li><span><b>Kunduzi.</b> ${a.length} ta mavzu. Har biri: video darsni ko‘ring, xulosani o‘qing, yillarni yashirib o‘zingizni sinang, testni yeching. 70% va undan yuqori bo‘lsa, mavzu yopiladi.</span></li>
  <li><span><b>Keyin kitob darslari.</b> Bugun ${dl.length} ta dars. Avval “Muhim” belgili ${tp.length} tasi: ulardagi yil va ismlar siz yuborgan mocklarda ko‘p uchraydi. Yodlandi: ${tp.filter(l=>lp(l)===100).length} / ${tp.length} muhim, ${dl.filter(l=>lp(l)===100).length} / ${dl.length} jami.</span>${nl?`<button class="go" data-yod="${nl.id}">Yodlash: ${esc(cut(nl.t))}</button>`:''}</li>
  <li><span><b>Kechqurun.</b> Bugungi barcha mavzulardan 20 ta aralash savol.</span><button data-mix="${day}" data-n="20">Aralash test</button></li>
  <li><span><b>Uxlashdan oldin.</b> ${w?`Xatolar daftarida ${w} ta fakt bor.`:'Xatolar daftari hozircha bo‘sh.'}</span><button data-go="xatolar">Xatolarim</button></li>
  ${day>=3?`<li><span><b>${day===5?'Kun davomida ikki marta':'Vaqt qolsa'}.</b> 45 topshiriqli sinov imtihoni.</span><button data-go="imtihon">Imtihon</button></li>`:''}</ol>
  <div class="mn end"><span><b>Imtihon shaklidagi variantlar</b>45 topshiriq, har birining izohi bilan.</span><button class="go" data-go="variantlar">Variantlarni ochish</button></div><div class="end"><h3>Bugungi mavzular</h3>${vday(a)}</div>${tb(a)}<h3>Bugungi kitoblar</h3>${bl(BK.filter(b=>b.d===day||(day===5&&!b.d)))}</div>`},
 kitoblar(){return`<div class="w sec"><h2>Kitoblar</h2><p>5−11-sinf darsliklari darsma-dars: ${BK.length} ta kitob, ${LS.length} ta dars, ${LS.reduce((n,l)=>n+l.b.length,0)} ta qisqa fakt. Har bir fakt sodda bir gapga tushirilgan.</p><div class="row"><button data-booktest>Hamma kitobdan 20 ta savol</button>${due().length?'<button class="go" data-rep>Bugungi takror</button>':''}</div>${[5,6,7,8,9,10,11].map(g=>`<h3>${g}-sinf</h3>${bl(BK.filter(b=>b.g===g))}`).join('')}</div>`},
 kitob(){const b=BK.find(x=>x.id===arg);if(!b)return V.kitoblar();const a=LS.filter(l=>l.bk===b),n=nextL(a);
  return`<div class="w sec"><p class="soft">${b.g}-sinf, ${hn[b.h]}. ${esc(b.src)}</p><h2>${esc(b.n)}</h2><div class="row">${n?`<button class="go" data-yod="${n.id}">Yodlash: ${esc(cut(n.t))}</button>`:''}<button data-booktest="${b.id}">Shu kitobdan 20 ta savol</button></div>
  <div class="top">${a.map(l=>`<button data-dars="${l.id}"><span>${l.n+1}. ${esc(l.t)}</span><b>${lp(l)?lp(l)+'%':rd(l.id)}</b><small>${l.b.length} ta fakt${l.top?', <em>muhim</em>':''}</small></button>`).join('')}</div></div>`},
 dars(){const l=by[arg];if(!l||!l.bk)return V.kitoblar();const i=LS.indexOf(l),n=LS[i+1]&&LS[i+1].bk===l.bk?LS[i+1]:0;
  return`<div class="w sec" id="tp"><p class="soft"><button class="ln" data-kitob="${l.bk.id}">${l.bk.g}-sinf, ${esc(l.bk.n)}</button> ${l.n+1}-dars${lp(l)?`, yodlandi ${lp(l)}%`:''}</p><h2>${esc(l.t)}</h2>
  <div class="row"><button class="go" data-yod="${l.id}">Yodlashni boshlash</button><button data-lq="${l.id}">Test</button><button data-hide>Kalit so‘zlarni yashirish</button></div>
  <ul class="fx">${l.b.map((f,j)=>`<li>${key(f,`<button class="k" data-rev>`,'</button>')}</li>`).join('')}</ul>
  <div class="end"><button class="go" data-yod="${l.id}">Yodlashni boshlash</button>${n?`<button data-dars="${n.id}">Keyingi dars: ${esc(cut(n.t))}</button>`:''}</div></div>`},
 yod(){return yo?yodV():V.kitoblar()},
 mavzular(){const g={kun:'Hammasi',J:'Jahon tarixi',U:'O‘zbekiston tarixi'},a=T.filter(t=>tab==='kun'||t.h===tab);
  return`<div class="w sec"><h2>Mavzular</h2><div class="row">${Object.entries(g).map(([k,n])=>`<button data-tab="${k}" class="${tab===k?'go':''}" aria-pressed="${tab===k}">${n}</button>`).join('')}<button data-mixtab="${tab}">Shu bo‘limdan 20 ta savol</button></div>${[1,2,3,4,5].map(d=>{const b=a.filter(t=>t.d===d);return b.length?`<div class="end"><h3>${d}-kun</h3>${vday(b)}</div>${tb(b)}`:''}).join('')}</div>`},
 mavzu(){const t=by[arg];if(!t)return V.mavzular();const i=T.indexOf(t),n=T[i+1];
  return`<div class="w sec" id="tp"><p class="soft">${t.h==='U'?'O‘zbekiston tarixi':'Jahon tarixi'}, ${t.g}-sinf, ${t.d}-kun${P.t[t.id]?`, eng yaxshi natija ${pct(t)}%`:''}</p><h2>${esc(t.t)}</h2>${vcard(t)}<p class="sum">${esc(t.s)}</p>
  <div class="mn"><b>Yodda qoldirish uchun</b>${esc(t.m)}</div><div class="row"><button class="go" data-quiz="${t.id}">Testni boshlash (12 savol)</button><button data-hide>Yillarni yashirish</button></div>
  <div class="two"><section><h3>Muhim yillar</h3><ul class="ev">${t.e.map(e=>`<li><button data-rev>${Y(e[0])}</button><span>${esc(e[1])}</span></li>`).join('')}</ul></section>
  <section>${t.p.length?`<h3>Shaxslar</h3><dl>${t.p.map(p=>`<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join('')}</dl>`:''}<h3>Atama va tushunchalar</h3><dl>${t.w.map(p=>`<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join('')}</dl></section></div>
  <div class="end"><button class="go" data-quiz="${t.id}">Testni boshlash</button>${n?`<button data-topic="${n.id}">Keyingi: ${esc(n.t)}</button>`:''}</div></div>`},
 xatolar(){const w=wrongs();return`<div class="w sec"><h2>Xatolar daftari</h2>${w.length?`<p>Bu yerda siz adashgan ${w.length} ta fakt bor. Faktga ketma-ket ikki marta to‘g‘ri javob bersangiz, u ro‘yxatdan chiqadi.</p><div class="row"><button class="go" data-fix>Xatolar ustida ishlash</button></div><ul class="ev">${w.slice(0,60).map(k=>{const x=fact(k);return`<li><button data-topic="${x.t.id}">${P.f[k][0]} marta</button><span>${esc(tell(k))}</span></li>`}).join('')}</ul>${w.length>60?`<p class="soft">Eng ko‘p takrorlangan 60 tasi ko‘rsatilgan.</p>`:''}`:`<p>Hali xato yo‘q. Test yechganingizda adashgan har bir fakt shu yerga yoziladi va qayta so‘raladi.</p><div class="row"><button class="go" data-go="reja">Rejaga o‘tish</button></div>`}</div>`},
 imtihon(){const x=P.x.slice(-6).reverse();return`<div class="w sec"><h2>Sinov imtihoni</h2><p>Siz yuborgan mocklar tuzilishida: 45 topshiriq. 1−32 bitta to‘g‘ri javobli, 33−35 A−F variantli, 36−45 a) va b) qismli yozma. Har safar yangi savollar tuziladi. Javoblar oxirida ochiladi.</p><p class="soft">Vaqt 90 daqiqa. Xaritali savollar bu yerda yo‘q, ularni PDF mocklardan mashq qiling. Rasmiy imtihon balli Rash modeli bilan hisoblanadi, shuning uchun bu foiz taxminiy.</p><div class="row"><button class="go" data-exam>Imtihonni boshlash</button></div>${x.length?`<h3>Oldingi natijalar</h3><ul class="ev">${x.map(r=>`<li><b>${r.p}%</b><span>${r.r} / ${r.n} javob to‘g‘ri, ${new Date(r.at).toLocaleDateString('ru-RU')}</span></li>`).join('')}</ul>`:''}</div>`},
 usullar(){const a=[['Yopib eslash','Matnni besh marta o‘qigandan ko‘ra, bir marta o‘qib, yopib, eslashga urinish kuchliroq. Mavzu sahifasidagi “Yillarni yashirish” tugmasi shu uchun.'],['Vaqt oralatib takrorlash','Bugun o‘rgandingiz, ertaga ertalab, keyin 3-kuni yana ko‘ring. Reja buni o‘zi eslatadi.'],['Kulgili bog‘lanish','Miya zerikarli narsani tashlab yuboradi, g‘alatisini saqlaydi. “Kebek kepak emas” kabi gaplarni ovoz chiqarib ayting.'],['Langar yillar','Har davrdan bitta yilni mustahkam yodlang (476, 999, 1220, 1370, 1453, 1789, 1868, 1917, 1991) va boshqalarini “undan oldin yoki keyin” deb joylang.'],['O‘rgatib o‘rganish','Mavzuni uyda kimgadir 1 daqiqada tushuntiring. Tiqilib qolgan joyingiz − bilmagan joyingiz.'],['Tuzoqni topish','Bu imtihonda variantlar deyarli bir xil bo‘ladi. Avval variantlar orasidagi FARQNI toping (raqam, ism, “oldin/keyin”), keyin faqat shuni tekshiring.'],['Moslashtirishda tejash','To‘rttasini ham bilish shart emas. Aniq bilgan ikkitasi bilan odatda variantlarning ko‘pi o‘chadi.'],['Uyqu','Eslab qolish uyquda mustahkamlanadi. Imtihon oldidan tunab o‘qish o‘rganganingizni o‘chiradi.']];
  return`<div class="w sec"><h2>Yodlash usullari</h2><div class="two">${a.map(x=>`<section><h3>${x[0]}</h3><p style="margin-top:6px">${x[1]}</p></section>`).join('')}</div><h3>Barcha mavzular uchun eslatmalar</h3><dl>${T.map(t=>`<dt>${esc(t.t)}</dt><dd>${esc(t.m)}</dd>`).join('')}</dl></div>`},
 test(){return ses?(ses.end?fin():ses.exam?exam():learn()):V.reja()}
};
const reads=()=>{seen&&seen.disconnect();const e=(view==='mavzu'||view==='dars')&&$('#tp .end'),id=arg;if(!e||(P.r||{})[id])return;seen=new IntersectionObserver(x=>{if(x[0].isIntersecting){seen.disconnect();P.r={...P.r,[id]:Date.now()};save()}});seen.observe(e)};
const rd=id=>(P.r||{})[id]?'o‘qildi':'';
/* full exam papers: 45 tasks each, solved as an exam or one by one with the explanation */
let VI=[],VQ={},vs={},vtk=null,jf=null,JF=null;
const VN=id=>`${id.slice(1)}-variant`,PT=i=>i<35?1:2,vok=()=>P.w=P.w||{};
const flat=j=>j.flatMap(q=>q.n===33?q.q.map((x,i)=>({...q,n:33+i,q:x,a:q.a[i],g:1})):[q]);
const vget=async id=>{if(VQ[id])return VQ[id];const r=await fetch(`variant/${id}.json`);if(!r.ok)throw 0;return VQ[id]=flat(await r.json())};
const sq0=s=>String(s||'').toLowerCase().replace(/[‘’ʻʼ'`´]/g,'').replace(/x/g,'h').replace(/\([^)]*\)/g,' ').replace(/[^a-zа-я0-9]+/gi,' ').trim();
const levd=(a,b)=>{let d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=t}}return d[b.length]};
/* typed answers: spelling slips pass, a missing or different number does not */
const nearv=(g,a)=>{g=sq0(g);if(!g)return 0;const nums=s=>(s.match(/\d+/g)||[]).join();return a.split(/\s+yoki\s+|\s*\/\s*/).concat(a).some(x=>{x=sq0(x);if(!x)return 0;if(nums(x)!==nums(g))return 0;if(levd(g,x)<=Math.floor(x.length/6))return 1;const w=x.split(' '),l=w[w.length-1];return w.length>1&&l.length>4&&(g===l||levd(g,l)<=Math.floor(l.length/6))})?1:0};
const vpt=(q,g,k)=>q.n>=36?[0,1].map(i=>k&&k[i]!=null?k[i]:nearv((g||[])[i],q.a[i])):[g===q.a?1:0];
const vhas=g=>g!=null&&(!Array.isArray(g)||g.some(x=>x&&x.trim()));
const vst=id=>vok()[id];
const vput=o=>{const id=arg;P.w={...vok(),[id]:{...vok()[id],...o,at:Date.now()}};save()};
const vli=s=>esc(s).replace(/(lumotlar:)\s+(?=1\))/,'$1\n').replace(/([;,])\s+(?=(?:\d{1,2}|[a-i])\)\s)/g,'$1\n').split('\n').filter(x=>x.trim());
const vbody=(q,g,sh,id)=>{const L=q.n>=36?[esc(q.q)]:vli(q.q),R=['I','II','III','IV','V'],m=q.m,big=q.o&&q.o.every(x=>x.length<34)&&!q.g;
 return`<p class="stem">${L[0]}</p>${L.length>1?`<div class="list">${L.slice(1).map(x=>`<span>${x}</span>`).join('')}</div>`:''}
 ${q.t?`<div class="tw"><table>${q.t.map((r,i)=>`<tr>${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`:''}
 ${m?`<div class="mt"><ol>${m[0].map((x,i)=>`<li><b>${m[0].length>4?R[i]:i+1}</b>${esc(x)}</li>`).join('')}</ol><ol>${m[1].map((x,i)=>`<li><b>${'abcdefgh'[i]}</b>${esc(x)}</li>`).join('')}</ol></div>`:''}
 ${q.vn?`<div class="im"><svg viewBox="0 0 640 270" role="img" aria-label="Eyler–Venn diagrammasi: ${esc(q.vn[1])} va ${esc(q.vn[2])}" font-family="inherit" text-anchor="middle" fill="#101a3c"><g font-size="21"><text x="320" y="24" font-weight="700">${esc(q.vn[0])}</text><text x="165" y="58">${esc(q.vn[1])} (I)</text><text x="475" y="58">${esc(q.vn[2])} (II)</text></g><clipPath id="vc"><ellipse cx="225" cy="165" rx="205" ry="92"/></clipPath><ellipse cx="415" cy="165" rx="205" ry="92" fill="#d9dfee" clip-path="url(#vc)"/><g fill="none" stroke="#101a3c" stroke-width="3"><ellipse cx="225" cy="165" rx="205" ry="92"/><ellipse cx="415" cy="165" rx="205" ry="92"/></g><g font-size="34"><text x="110" y="177">I</text><text x="320" y="177" font-weight="700">III</text><text x="530" y="177">II</text></g></svg></div>`:''}
 ${q.i?`<button class="im" data-zm aria-label="Rasmni kattalashtirish"><img src="variant/img/${q.i}" width="${q.iw[0]}" height="${q.iw[1]}" alt="${/xarita/i.test(q.q)?'Raqamlar qo‘yilgan xarita':'Eyler–Venn diagrammasi'}"></button>`:''}
 ${q.o?`<div class="opts ${big?'o2':''}">${q.o.map((o,i)=>`<button data-vo="${i}" ${sh?'disabled':''} class="${sh?(i===q.a?'ok':i===g?'no':''):i===g?'sel':''}"><b>${'ABCDEF'[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>`
 :q.p.map((p,i)=>`<label for="vp${i}">${'ab'[i]}) ${esc(p)}</label><input type="text" id="vp${i}" data-vp="${i}" autocomplete="off" ${sh?'disabled':''} value="${esc((g||[])[i]||'')}">`).join('')}`};
const vwhy=(q,g,k,i)=>{const p=vpt(q,g,k),ok=p.every(Boolean),ln=q.e.split('\n').map(x=>x.trim()).filter(Boolean).filter(x=>!/^Javob:/.test(x)||q.g);let h='',u=0;
 for(const x of ln){const b=/^•/.test(x);if(b&&!u){h+='<ul>';u=1}else if(!b&&u){h+='</ul>';u=0}const t=esc(x.replace(/^•\s*/,'')).replace(/^([^:]{3,42}):(?=\s|$)/,(m,a)=>b?m:`<b>${a}:</b>`);h+=b?`<li>${t}</li>`:`<span>${t}</span>`}if(u)h+='</ul>';
 const ans=q.o?`${'ABCDEF'[q.a]}) ${q.o[q.a]}`:'';
 return`<div class="fb ${ok?'':'bad'}" role="status"><strong>${ok?'To‘g‘ri!':p.some(Boolean)?'Yarmi to‘g‘ri.':vhas(g)?'Noto‘g‘ri.':'Javobsiz qolgan.'}</strong>${q.o?ok?'':`<span>To‘g‘ri javob: <b>${esc(ans)}</b></span>`:q.a.map((a,j)=>`<span class="end"><span>${'ab'[j]}) <b>${esc(a)}</b></span>${(g||[])[j]?`<button data-vk="${i}.${j}">${p[j]?'To‘g‘ri hisoblandi':'Men to‘g‘ri yozgandim'}</button>`:''}</span>`).join('')}${h}</div>`};
const vsum=(Q,s)=>{let r=0,n=0,bad=[];(s.f||Q.map((_,i)=>i)).forEach(i=>{const p=vpt(Q[i],s.g[i],(s.k||{})[i]);n+=p.length;const a=p.reduce((x,y)=>x+y,0);r+=a;if(a<p.length)bad.push(i)});return{r,n,bad}};
const vclk=()=>{clearInterval(vtk);const s=vst(arg);if(!s||s.end||s.m!=='i')return;const t0=Date.now(),l0=s.left,id=arg;let k=0;const keep=()=>{const x=vst(id);if(x&&!x.end&&x.m==='i'){P.w={...P.w,[id]:{...x,left:vs.left(),at:Date.now()}};save()}};onpagehide=()=>{if(view==='variant'&&arg===id)keep()};vs.left=()=>Math.max(0,l0-(Date.now()-t0));const f=()=>{const c=$('#vck');if(view!=='variant'||arg!==id||!c){clearInterval(vtk);keep();return}const l=vs.left();c.textContent=`${Math.floor(l/6e4)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`;if(++k%30===0)vput({left:l});if(!l)vend1()};f();vtk=setInterval(f,1000)};
const vend1=()=>{clearInterval(vtk);const s=vst(arg),{r,n}=vsum(VQ[arg],s),p=Math.round(100*r/n);vput({end:1,r,n,...(s.f?{}:{b:Math.max(s.b||0,p)}),left:0,i:0});draw();scrollTo(0,0)};
V.variantlar=()=>{const c=id=>{const s=vst(id)||{},n=s.g?s.g.filter(vhas).length:0;return`<button data-vr="${id}"><span>${VN(id)}<br><small>${s.g&&!s.end?`${n} / ${(s.f||{length:45}).length} yechilgan, davom ettirish`:s.b!=null?'Eng yaxshi natija':'45 topshiriq'}</small></span>${s.b!=null?`<b>${s.b}%</b>`:'<b></b>'}</button>`},a=VI.filter(x=>+x.slice(1)<21),b=VI.filter(x=>+x.slice(1)>20);
 return`<div class="w sec"><h1>Variantlar</h1><p>Har variantda 45 ta topshiriq bor: 35 tasi variantli, 10 tasi yozma. Imtihondagidek vaqt bilan yeching yoki har savoldan keyin izohini o‘qib boring.</p>
 ${b.length?`<h2>Yangi variantlar</h2><p class="soft">Kitobdagi savollar shaklida, darsliklar asosida sun’iy intellekt tuzgan. Shubhali joyini darslikdan tekshiring.</p><div class="top">${b.map(c).join('')}</div>`:''}
 <h2>Kitobdagi 20 variant</h2><div class="top">${a.map(c).join('')}</div>
 <h2>Moslashtirishni yodlash</h2><p class="soft">Variantlardagi hamma juftliklar. Topa olmaganingiz yana qaytib keladi.</p><div class="top">${[['atama','Atamalar va izohlari',200],['asar','Mualliflar va asarlari',69],['ixtiro','Olimlar va ixtirolari',43]].map(([k,t,n])=>{const d=((vst('juft-'+k)||{}).ok||[]).length;return`<button data-jf="${k}"><span>${t}<br><small>${d} / ${n} yodlandi</small></span><b>${d?Math.round(100*d/n)+'%':''}</b></button>`}).join('')}</div></div>`};
V.variant=()=>{const id=arg,s=vst(id),Q=VQ[id];
 if(!Q){vget(id).then(()=>{if(view==='variant'&&arg===id)draw()}).catch(()=>{const e=$('#vl');if(e)e.textContent='Variant yuklanmadi. Internetni tekshirib, qayta oching.'});return`<div class="w sec"><h2>${esc(VN(id))}</h2><p id="vl">Yuklanmoqda</p></div>`}
 if(!s||!s.g)return`<div class="w sec"><div class="q"><h1>${VN(id)}</h1><p>45 ta topshiriq. Birinchi 35 tasida bitta to‘g‘ri javob tanlanadi, oxirgi 10 tasida a) va b) javobni yozasiz.</p>${s&&s.b!=null?`<p>Eng yaxshi natijangiz: <b>${s.b}%</b></p>`:''}<div class="row"><button class="go" data-vs="i">Imtihondagidek, 90 daqiqa</button><button data-vs="o">Izohi bilan, bittalab</button></div><button data-go="variantlar" class="ln">Hamma variantlar</button></div></div>`;
 const F=s.f||Q.map((_,i)=>i);
 if(s.end){const{bad}=vsum(Q,s),p=Math.round(100*s.r/s.n),sh=(vs||{}).all?F:bad;return`<div class="w sec"><div class="q"><h2>${VN(id)}${s.f?': xatolar ustida ish':''}</h2><div class="big">${p}%</div><p>${s.r} / ${s.n} javob to‘g‘ri. ${bad.length?`${bad.length} ta topshiriqda xato bor, izohlari pastda.`:'Birorta ham xato yo‘q!'}</p>
  <div class="row">${bad.length?'<button class="go" data-vs="x">Faqat xatolarni qayta yechish</button>':''}<button data-vs="n">Boshidan yechish</button><button data-go="variantlar">Hamma variantlar</button><button data-vall>${(vs||{}).all?'Faqat xatolarni ko‘rsatish':'Hamma savollarni ko‘rsatish'}</button></div>
  ${sh.map(i=>`<section class="vq"><b>${Q[i].n}-topshiriq</b>${vbody(Q[i],s.g[i],true,id)}${vwhy(Q[i],s.g[i],(s.k||{})[i],i)}</section>`).join('')}</div></div>`}
 const at=Math.min(s.i||0,F.length-1),i=F[at],q=Q[i],g=s.g[i],ex=s.m==='i',sh=!ex&&(s.z||[]).includes(i),left=F.filter(x=>!vhas(s.g[x])).length;if(ex)setTimeout(vclk);
 return`<div class="w sec"><div class="q"><div class="end soft"><b>${VN(id)}, ${q.n}-topshiriq</b><b id="vck">${ex?'':`${at+1} / ${F.length}`}</b></div><span class="bar" style="color:var(--tur)"><i style="width:${100*(F.length-left)/F.length}%"></i></span>${q.g?`<p class="soft">33–35-topshiriqlarda javoblar ro‘yxati umumiy (A–F).</p>`:''}${vbody(q,g,sh,id)}
 ${sh?vwhy(q,g,(s.k||{})[i],i):''}${!ex&&!sh&&q.p?'<div class="row"><button class="go" data-vch>Tekshirish</button></div>':''}${!ex&&!sh&&!q.p?'<button class="ln" data-vch>Bilmayman, javobini ko‘rsat</button>':''}
 <div class="end"><button data-vm="${at-1}" ${at?'':'disabled'}>Oldingi</button><button class="${ex||sh?'go':''}" ${at<F.length-1?`data-vm="${at+1}"`:'data-vask'}>${at<F.length-1?'Keyingi':'Yakunlash'}</button></div>
 <div class="grid">${F.map((x,j)=>{const d=vhas(s.g[x]),z=!ex&&(s.z||[]).includes(x),o=z&&vpt(Q[x],s.g[x],(s.k||{})[x]).every(Boolean);return`<button data-vm="${j}" class="${z?o?'ok':'no':d?'d':''} ${j===at?'c':''}">${Q[x].n}</button>`}).join('')}</div>
 <div class="row">${(vs||{}).ask?`<span>${left?`${left} ta topshiriq javobsiz.`:'Hammasiga javob berdingiz.'} Yakunlaysizmi?</span><button class="go" data-vfin>Ha, yakunlash</button><button data-vask>Davom etish</button>`:'<button data-vask>Yakunlash</button>'}<button data-go="variantlar">Chiqish, keyin davom etaman</button></div></div></div>`};
/* pairs: definition first, four names of the same kind */
const jnext=()=>{const k=jf.k,ok=new Set((vst('juft-'+k)||{}).ok||[]),a=JF[k].map((_,i)=>i).filter(i=>!ok.has(i));if(!a.length){jf.q=null;return}
 const due=jf.bad.filter(x=>x[1]<=jf.n&&!ok.has(x[0]))[0],rest=a.filter(i=>!jf.bad.some(x=>x[0]===i));const i=due?due[0]:rest.length?pick(rest):a[0];const[t,d]=JF[k][i];
 const o=shuf([...new Set(JF[k].filter(x=>x[0]!==t&&x[1]!==d&&!JF[k].some(y=>y[0]===x[0]&&y[1]===d)).map(x=>x[0]))]).slice(0,3);jf.q={i,d,t,o:shuf([t,...o])};jf.g=null;jf.n++};
V.juft=()=>{const k=arg;if(!JF){fetch('variant/juft.json').then(r=>r.json()).then(j=>{JF=j;if(view==='juft')draw()}).catch(()=>{const e=$('#vl');if(e)e.textContent='Yuklanmadi. Internetni tekshiring.'});return'<div class="w sec"><p id="vl">Yuklanmoqda</p></div>'}
 if(!JF[k])return V.variantlar();if(!jf||jf.k!==k){jf={k,n:0,bad:[]};jnext()}const n=JF[k].length,d=((vst('juft-'+k)||{}).ok||[]).length,q=jf.q,w={atama:'Bu qaysi atama?',asar:'Bu asar muallifi kim?',ixtiro:'Bu kimning ishi?'}[k];
 if(!q)return`<div class="w sec"><div class="q"><h2>Hammasi yodlandi</h2><p>${n} ta juftlikning barini topdingiz.</p><div class="row"><button class="go" data-jr>Boshidan takrorlash</button><button data-go="variantlar">Variantlar</button></div></div></div>`;
 return`<div class="w sec"><div class="q"><div class="end soft"><b>${w}</b><span>${d} / ${n}</span></div><span class="bar" style="color:var(--tur)"><i style="width:${100*d/n}%"></i></span><div class="card"><p class="stem">${esc(q.d)}</p></div><div class="opts">${q.o.map((x,i)=>`<button data-jo="${i}" ${jf.g!=null?'disabled':''} class="${jf.g!=null?x===q.t?'ok':i===jf.g?'no':'':''}"><b>${'ABCD'[i]}</b><span>${esc(x)}</span></button>`).join('')}</div>${jf.g!=null?'<button class="go" data-jn>Keyingisi</button>':''}<button data-go="variantlar" style="justify-self:start">Chiqish</button></div></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.vr){vs={};go('variant',d.vr)}else if(d.jf){jf=null;go('juft',d.jf)}
 else if('jo'in d){jf.g=+d.jo;const q=jf.q,k='juft-'+jf.k,ok=q.o[jf.g]===q.t;if(ok){const x=vst(k)||{};P.w={...vok(),[k]:{...x,ok:[...new Set([...(x.ok||[]),q.i])],at:Date.now()}};save();jf.bad=jf.bad.filter(y=>y[0]!==q.i)}else jf.bad=[...jf.bad.filter(y=>y[0]!==q.i),[q.i,jf.n+4]];draw();const n=$('[data-jn]');n&&n.focus({preventScroll:true});if(ok)setTimeout(()=>{if(view==='juft'&&jf&&jf.q===q&&jf.g!=null){jnext();draw()}},900)}
 else if('jn'in d){jnext();draw()}else if('jr'in d){P.w={...vok(),['juft-'+jf.k]:{ok:[],at:Date.now()}};save();jf=null;draw()}
 if(view!=='variant'||!VQ[arg])return;const s=vst(arg);
 if(d.vs){vs={};const x=d.vs;if(x==='n')vput({g:null,end:0,f:null});else if(x==='x'){const{bad}=vsum(VQ[arg],s);const g=[...s.g],k={...s.k};bad.forEach(i=>{g[i]=null;delete k[i]});vput({m:'o',f:bad,g,k,z:[],i:0,end:0})}else vput({m:x,g:Array(45).fill(null),k:{},z:[],i:0,end:0,f:null,left:90*6e4});draw();scrollTo(0,0)}
 else if('vo'in d&&s){const F=s.f||VQ[arg].map((_,i)=>i),i=F[s.i||0],g=[...s.g],ex=s.m==='i';g[i]=ex&&g[i]===+d.vo?null:+d.vo;vput({g,...(ex?{left:vs.left?vs.left():s.left}:{z:[...new Set([...(s.z||[]),i])]})});draw();if(!ex){const f=$('.fb');f&&f.scrollIntoView({block:'nearest'})}}
 else if('vch'in d){const F=s.f||VQ[arg].map((_,i)=>i);vput({z:[...new Set([...(s.z||[]),F[s.i||0]])]});draw();const f=$('.fb');f&&f.scrollIntoView({block:'nearest'})}
 else if('vm'in d){vs.ask=0;vput({i:+d.vm,...(vs.left?{left:vs.left()}:{})});draw();scrollTo(0,0)}
 else if('vask'in d){vs=vs||{};vs.ask=!vs.ask;if(vs.left)vput({left:vs.left()});draw();if(vs.ask){const f=$('[data-vfin]');f&&f.scrollIntoView({block:'nearest'})}}else if('vfin'in d){vs={};vend1()}
 else if('vall'in d){vs=vs||{};vs.all=!vs.all;draw()}
 else if(d.vk){const[i,j]=d.vk.split('.').map(Number),Q=VQ[arg],k={...s.k},p=vpt(Q[i],s.g[i],k[i]);p[j]=p[j]?0:1;k[i]=p;vput({k});if(s.end){const{r,n}=vsum(Q,vst(arg));vput({r,n,...(s.f?{}:{b:Math.round(100*r/n)})})}const y=scrollY;draw();scrollTo(0,y)}
 else if('zm'in d)b.classList.toggle('zm')});
document.addEventListener('input',e=>{const p=e.target.dataset&&e.target.dataset.vp;if(p===undefined||view!=='variant')return;const s=vst(arg),F=s.f||VQ[arg].map((_,i)=>i),i=F[s.i||0],g=[...s.g],a=[...(g[i]||['',''])];a[p]=e.target.value;g[i]=a;vput({g});const b=$('.grid .c');b&&b.classList.toggle('d',vhas(a))});
document.addEventListener('keydown',e=>{if(vd||view!=='variant'||['INPUT','BUTTON'].includes(e.target.tagName))return;const n='abcdef'.indexOf(e.key.toLowerCase());const b=n>=0&&e.key.length===1?$(`[data-vo="${n}"]:not(:disabled)`):e.key==='ArrowRight'?$('.end [data-vm]:last-child'):e.key==='ArrowLeft'?$('.end [data-vm]:first-child:not(:disabled)'):null;b&&b.click()});

const draw=()=>{nav();$('#app').innerHTML=(V[view]||V.reja)();stat();reads()};
const go=(v,a='')=>{if(v==='mavzu'&&by[a]&&by[a].bk)v='dars';view=v;arg=a;clearInterval(tick);const h=v==='mavzu'||v==='dars'?a:v==='kitob'?'k-'+a:v==='variant'?a:v==='juft'?'juft-'+a:v;if(v!=='test'&&v!=='yod'&&location.hash.slice(1)!==h)history.replaceState(null,'','#'+h);draw();scrollTo(0,0)};
const start=(title,list,o={})=>{ses={title,q:list,i:0,g:[],r:0,n:0,...o};if(o.exam){ses.until=Date.now()+90*6e4}go('test');if(o.exam)clock()};
const body=(q,g,show)=>`<p class="stem">${esc(q.stem)}</p>${q.list?`<div class="list">${q.list.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${q.list2?`<div class="list">${q.list2.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${q.opts?`<div class="opts">${q.opts.map((o,i)=>`<button data-opt="${i}" ${show?'disabled':''} class="${show?(i===q.a?'ok':i===g?'no':''):i===g?'sel':''}"><b>${U[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>`:''}`;
const why=(q,ok,g)=>{const t=by[q.t],ks=[...new Set([...(q.more||[]),...q.keys])];let fs=ks.map(k=>k);if(q.sort)fs.sort((a,b)=>fact(a).v[0]-fact(b).v[0]);
 const ans=q.opts?`${U[q.a]}) ${q.opts[q.a]}`:q.ans?q.ans[0]:q.parts.map((p,i)=>`${'ab'[i]}) ${p.ans[0]}`).join('; ');
 const ls=q.k==='q'||q.k==='cl'?[q.why]:q.ans||q.parts?[]:fs.map(tell);
 return`<div class="fb ${ok?'':'bad'}" role="status"><strong>${ok?'To‘g‘ri!':'Noto‘g‘ri.'}</strong>${ok&&!q.ans?'':`<span>To‘g‘ri javob: <b>${esc(ans)}</b></span>`}${ls.length?`<ul>${ls.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${ok||!t.m?'':`<span><b>Eslab qoling:</b> ${esc(t.m)}</span>`}</div>`};
const learn=()=>{const q=ses.q[ses.i],s=ses.g[ses.i],sh=s!=null;
 return`<div class="w sec"><div class="q"><div class="end soft"><span>${esc(ses.title)}</span><span>${ses.i+1} / ${ses.q.length}, to‘g‘ri: ${ses.r}</span></div><span class="bar" style="color:var(--tur)"><i style="width:${100*(ses.i+(sh?1:0))/ses.q.length}%"></i></span>${q.again?'<p class="soft">Boya adashgan faktingiz qaytib keldi.</p>':''}${body(q,sh?s.g:null,sh)}
 ${q.ans&&!sh?`<form id="fm" class="row"><input type="text" id="ans" autocomplete="off" placeholder="Javobni yozing" aria-label="Javob"><button class="go">Tekshirish</button><button type="button" data-skip>Bilmayman</button></form>`:''}${sh?why(q,s.ok):''}
 ${sh?`<div class="end"><button class="go" data-next>${ses.i+1<ses.q.length?'Keyingi savol':'Natijani ko‘rish'}</button>${q.ans&&!s.ok&&s.g?'<button data-mine>Men to‘g‘ri yozgandim</button>':''}</div>`:''}<button data-quit style="justify-self:start">Chiqish</button></div></div>`};
const answer=g=>{const q=ses.q[ses.i];if(ses.g[ses.i]!=null)return;const ok=right(q,g);ses.g[ses.i]={g,ok};if(!q.again)ses.n++;if(ok&&!q.again)ses.r++;mark(q.keys,ok);
 if(!ok&&!q.again){const k=pick(q.keys),d=direct(k);if(d){d.again=1;ses.q.push(d)}}
 draw();const b=$('[data-next]');b&&b.focus({preventScroll:true});const f=$('.fb');f&&f.scrollIntoView({block:'nearest'})};
const exam=()=>{const q=ses.q[ses.i],g=ses.g[ses.i],has=x=>x!=null&&x!==''&&!(Array.isArray(x)&&!x.some(Boolean));
 return`<div class="w sec"><div class="q"><div class="end"><b>${ses.i+1}-topshiriq</b><b id="clk"></b></div>${body(q,g,false)}${q.parts?q.parts.map((p,i)=>`<label for="p${i}">${'ab'[i]}) ${esc(p.stem)}</label><input type="text" id="p${i}" data-part="${i}" autocomplete="off" value="${esc((g||[])[i]||'')}">`).join(''):''}
 <div class="end"><button data-mv="-1" ${ses.i?'':'disabled'}>Oldingi</button><button class="go" data-mv="1" ${ses.i<ses.q.length-1?'':'disabled'}>Keyingi</button></div><div class="grid">${ses.q.map((_,i)=>`<button data-at="${i}" class="${has(ses.g[i])?'d':''} ${i===ses.i?'c':''}">${i+1}</button>`).join('')}</div>
 <div class="row">${ses.ask?`<span>${ses.q.filter((_,i)=>!has(ses.g[i])).length} ta savol javobsiz. Yakunlaysizmi?</span><button class="go" data-finish>Ha, yakunlash</button><button data-ask>Davom etish</button>`:'<button data-ask>Imtihonni yakunlash</button><button data-quit>Chiqish</button>'}</div></div></div>`};
const clock=()=>{const f=()=>{const l=Math.max(0,ses.until-Date.now()),c=$('#clk');if(c)c.textContent=`${Math.floor(l/6e4)}:${String(Math.floor(l/1e3)%60).padStart(2,'0')}`;if(!l&&!ses.end)finish()};clearInterval(tick);f();tick=setInterval(f,1000)};
const finish=()=>{clearInterval(tick);let r=0,n=0;ses.ok=ses.q.map((q,i)=>{const x=right(q,ses.g[i]);if(Array.isArray(x)){n+=2;x.forEach((v,j)=>{r+=v;mark([q.keys[j]],v)});return x.every(Boolean)}n++;r+=x;mark(q.keys,x);return x});ses.r=r;ses.n=n;ses.end=1;P.x.push({at:Date.now(),r,n,p:Math.round(100*r/n)});save();draw();scrollTo(0,0)};
const fin=()=>{const p=Math.round(100*ses.r/Math.max(1,ses.n)),msg=p>=90?'Zo‘r natija. Bu mavzu sizniki.':p>=70?'Yaxshi. Xatolarni bir marta takrorlab, davom eting.':p>=50?'Yarim yo‘l bosildi. Xulosani qayta o‘qib, testni yana yeching.':'Hali erta. Avval mavzuni o‘qing, yillarni yashirib yodlang, keyin qayting.';
 return`<div class="w sec"><div class="q"><h2>${esc(ses.title)}</h2><div class="big">${p}%</div><p>${ses.r} / ${ses.n} javob to‘g‘ri. ${msg}</p><div class="row">${ses.topic?`<button class="go" data-quiz="${ses.topic}">Yangi savollar bilan qayta</button><button data-topic="${ses.topic}">Mavzuni o‘qish</button>${T[T.indexOf(by[ses.topic])+1]?`<button data-topic="${T[T.indexOf(by[ses.topic])+1].id}">Keyingi mavzu</button>`:''}`:''}${ses.les?`<button class="go" data-lq="${ses.les}">Yana test</button><button data-dars="${ses.les}">Darsni ochish</button>`:''}<button data-go="xatolar">Xatolarim</button><button data-go="reja">Reja</button></div>
 ${ses.exam?`<h3>Tahlil</h3>${ses.q.map((q,i)=>`<section style="display:grid;gap:10px;border-top:1px solid var(--line);padding-top:16px"><b>${i+1}-topshiriq</b>${body(q,ses.g[i],true)}${q.parts?q.parts.map((x,j)=>`<p>${'ab'[j]}) ${esc(x.stem)}<br>Sizning javobingiz: ${esc((ses.g[i]||[])[j]||'yozilmagan')}</p>`).join(''):''}${why(q,ses.ok[i])}</section>`).join('')}`:''}</div></div>`};

document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('#pw')&&T.length)setTimeout(note)});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('go'in d){ses=ses&&ses.exam&&!ses.end?ses:null;go(d.go)}
 else if(d.vid)vplay(d.vid,'seq'in d);else if(d.topic)go('mavzu',d.topic);else if(d.kitob)go('kitob',d.kitob);else if(d.dars)go('dars',d.dars);else if(d.yod)yodS([by[d.yod]]);else if('rep'in d)yodS(due().slice(0,3),1);
 else if('pw'in d){ask().querySelector('input').focus()}else if('pwx'in d)$('#pw').remove();
 else if('ask5'in d){yo.q=shuf(batch());draw();scrollTo(0,0)}else if('show'in d){yo.sh=1;draw()}else if(d.kn)kn(+d.kn);
 else if(d.lq)start(by[d.lq].t,lesSet(by[d.lq]),{les:d.lq});else if('booktest'in d){const a=LS.filter(l=>!d.booktest||l.bk.id===d.booktest);start('Kitobdan savollar',[...Array(20)].map(()=>{const l=pick(a);return clz(l,pick(can(l)))}))}
 else if(d.day){day=+d.day;draw()}else if(d.tab){tab=d.tab;draw()}
 else if(d.mix)start(`${d.mix}-kun: aralash test`,mixSet(T.filter(t=>t.d===+d.mix),+d.n||15));
 else if(d.mixtab)start('Aralash test',mixSet(T.filter(t=>d.mixtab==='kun'||t.h===d.mixtab),20));
 else if(d.quiz)start(by[d.quiz].t,topicSet(by[d.quiz]),{topic:d.quiz});
 else if('fix'in d)start('Xatolar ustida ishlash',wrongs().slice(0,20).map(direct).filter(q=>q&&(q.ans||q.opts.length>1)));
 else if('exam'in d)start('Sinov imtihoni',examSet(),{exam:1});
 else if('hide'in d){const h=$('#tp').classList.toggle('hide');const w=view==='dars'?'Kalit so‘zlarni':'Yillarni';b.textContent=w+(h?' ko‘rsatish':' yashirish');document.querySelectorAll('.on').forEach(x=>x.classList.remove('on'))}
 else if('rev'in d)b.classList.toggle('on');
 else if(d.opt&&ses){if(ses.exam){ses.g[ses.i]=+d.opt;draw();clock()}else answer(+d.opt)}
 else if('skip'in d)answer('');
 else if('mine'in d){const s=ses.g[ses.i];s.ok=true;if(!ses.q[ses.i].again){ses.r++;if(ses.q[ses.q.length-1].again)ses.q.pop()}P.f[ses.q[ses.i].keys[0]]=[0,0,Date.now()];save();draw()}
 else if('next'in d){if(ses.i+1<ses.q.length)ses.i++;else{ses.end=1;if(ses.topic){const p=Math.round(100*ses.r/ses.n),o=P.t[ses.topic]||{b:0,n:0};P.t[ses.topic]={b:Math.max(o.b,p),n:o.n+1};save()}}draw();scrollTo(0,0)}
 else if(d.mv){ses.i+=+d.mv;draw();clock();scrollTo(0,0)}else if(d.at){ses.i=+d.at;draw();clock();scrollTo(0,0)}
 else if('ask'in d){ses.ask=!ses.ask;draw();clock()}else if('finish'in d)finish();
 else if('quit'in d){if(view==='yod'){const l=yo.ls[0];yo=null;go('dars',l.id);return}const t=ses.topic||ses.les;ses=null;t?go('mavzu',t):go('reja')}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='pw'){const v=$('#pi').value.trim();if(v){pw=v;delete P.pos;try{localStorage.tarix5=JSON.stringify(P)}catch(e){}enter().then(k=>k&&say('Tayyor. Endi hammasi saqlanadi'))}return}const v=$('#ans').value.trim();if(v){answer(v);note()}});
document.addEventListener('input',e=>{if(e.target.id==='sq'){sq=e.target.value;$('#sr').innerHTML=found();return}const p=e.target.dataset.part;if(p!==undefined&&ses){const a=ses.g[ses.i]=ses.g[ses.i]||[];a[p]=e.target.value;note()}});
document.addEventListener('keydown',e=>{if(vd)return;if(view==='yod'&&yo&&!yo.end&&yo.q&&e.target.tagName!=='BUTTON'){if(e.key===' '||e.key==='Enter'){e.preventDefault();yo.sh?kn(1):(yo.sh=1,draw());note()}else if(e.key==='0'&&yo.sh){kn(0);note()}return}if(view!=='test'||!ses||ses.end||e.target.tagName==='INPUT')return;const n='1234'.indexOf(e.key);if(n>=0&&e.key){const b=$(`[data-opt="${n}"]:not(:disabled)`);b&&b.click()}});
const route=()=>{if(location.hash.startsWith('#olib='))return olib();const h=location.hash.slice(1);if(by[h])go('mavzu',h);else if(h.startsWith('k-'))go('kitob',h.slice(2));else if(VI.includes(h)){vs={};go('variant',h)}else if(h.startsWith('juft-'))go('juft',h.slice(5));else if(V[h]&&!['variant','juft','test','mavzu','dars','kitob','yod'].includes(h))go(h);else go('reja')};
addEventListener('hashchange',()=>{if(T.length)route()});
const boot=st=>Promise.all([...['data.json','books.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()})),fetch('video/all.json').then(r=>r.ok?r.json():{}).catch(()=>({})),fetch('variant/all.json').then(r=>r.ok?r.json():[]).catch(()=>[])]).then(([j,bk,va,vi])=>{VL=va;VI=vi;T=j.sort((a,b)=>a.d-b.d);by=Object.fromEntries(T.map(t=>[t.id,t]));BK=bk;LS=[];for(const b of BK)b.L.forEach(([t,f,top],n)=>{const l={id:`${b.id}-${n+1}`,t,b:f,n,top,bk:b};LS.push(l);by[l.id]=l});if(st&&st.ses){ses=st.ses;view='test';draw();if(ses.exam&&!ses.end)clock()}else if(location.hash.startsWith('#olib='))olib();else{const p=P.pos,h=location.hash.slice(1);if(!p||h&&!['test','yod'].includes(p.v)&&h!==p.v&&h!==p.a&&h!=='k-'+p.a&&h!=='juft-'+p.a||!resume())route()}}).catch(()=>{$('#load').textContent='Savollar yuklanmadi. Internetni tekshirib, sahifani yangilang.'});
window.claude?.hot?.snapshot?.(()=>({ses:view==='test'?ses:null}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
if(location.hostname==='localhost')window.__t={clz,can,LS:()=>LS,M,examSet,topicSet,mixSet,right,T:()=>T};
}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
