document.querySelector('main').insertAdjacentHTML('beforeend',`<section><h2>Weekly report</h2><div id="week"></div></section>
<section><h2>Study group</h2><p class="mut">Joining shares only your name, streak, lectures and hours this week with people who have the same code.</p>
<p><input id="gc" placeholder="Group code" aria-label="Group code"> <button id="gj" class="go">Join</button> <button id="gn">New code</button> <button id="gl">Leave</button> <button id="gr">Refresh</button></p><div id="gs"></div></section>`);
document.body.insertAdjacentHTML('beforeend',`<dialog id="nd" style="width:min(680px,95vw);background:var(--card);color:var(--ink)">
<h2 id="nt"></h2><select id="np" aria-label="Problem"></select> <select id="nf" aria-label="Difficulty"><option value="">No difficulty</option><option>Easy</option><option>Medium</option><option>Hard</option></select>
<p>Approach<textarea id="na"></textarea></p><p>My code<textarea id="nc" style="min-height:140px;font-family:monospace"></textarea></p>
<details><summary>Show solution</summary><pre id="ns" style="overflow:auto"></pre></details><button id="nx" class="go">Close</button></dialog>`);
let cur;
const key=()=>$('np').value;
function load(){const n=(S.qn||{})[key()]||{};$('nf').value=n.d||'';$('na').value=n.a||'';$('nc').value=n.c||'';$('ns').textContent=SOL[key()]||'No ready solution yet. Save your own in “My code”.'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;
cur=all.find(l=>l.i===b.dataset.n);$('nt').textContent=cur.t;
$('np').innerHTML=(cur.s.length?cur.s:['L'+cur.i]).map(s=>`<option value="${s}">${s.replace(/-/g,' ')}</option>`).join('');
load();const d=$('nd');d.showModal?d.showModal():d.open=true});
$('np').onchange=load;
['nf','na','nc'].forEach(id=>$(id).oninput=()=>{S.qn={...S.qn,[key()]:{d:$('nf').value,a:$('na').value,c:$('nc').value}};save()});
const closed=()=>render();
$('nx').onclick=()=>{const d=$('nd');d.close?d.close():d.open=false;closed()};$('nd').oncancel=()=>setTimeout(closed);
const iso=d=>d.toLocaleDateString('sv-SE');
function week(back){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7-7*back);
const days=[...Array(7)].map((_,k)=>{const x=new Date(d);x.setDate(x.getDate()+k);return iso(x)});
const done=Object.entries(S.done).filter(([,v])=>days.includes(v));
const mins=days.reduce((a,x)=>a+((S.hrs||{})[x]?.d||0),0);
return{from:days[0],n:done.length,mins,active:new Set(done.map(x=>x[1])).size}}
function streak(){const s=new Set(Object.values(S.done)),d=new Date();let n=0;if(!s.has(iso(d)))d.setDate(d.getDate()-1);while(s.has(iso(d))){n++;d.setDate(d.getDate()-1)}return n}
function report(){const line=(t,w)=>`<p><b>${t}</b> (from ${w.from}): ${w.n} lectures, ${hm(w.mins)} studied, ${w.active} of 7 days active</p>`;
const a=week(0),b=week(1),c={};Object.values(S.qn||{}).forEach(q=>q.d&&(c[q.d]=(c[q.d]||0)+1));
$('week').innerHTML=line('Last week',b)+line('This week so far',a)+`<p class="mut">Tagged problems: Easy ${c.Easy||0}, Medium ${c.Medium||0}, Hard ${c.Hard||0}</p>`}
let gt,code='';
async function share(){if(!code||!user)return;const w=week(0);
const{error}=await sb.from('group_stats').upsert({user_id:user.id,group_code:code,name:(user.user_metadata.name||'Student').slice(0,40),streak:streak(),week_done:w.n,week_mins:w.mins,day:iso(new Date())});
if(error)$('gs').textContent=error.message}
async function board(){if(!user)return;
const me=await sb.from('group_stats').select('group_code').eq('user_id',user.id).maybeSingle();
if(me.error){$('gs').textContent=me.error.message;return}
code=me.data?.group_code||'';$('gc').value=code||$('gc').value;
if(!code){$('gs').textContent='You are not in a group.';return}
await share();const{data,error}=await sb.from('group_stats').select('*').eq('group_code',code);
if(error){$('gs').textContent=error.message;return}
const mon=week(0).from,y=new Date();y.setDate(y.getDate()-1);
$('gs').innerHTML=data.map(r=>({...r,n:r.day>=mon?r.week_done:0,m:r.day>=mon?r.week_mins:0,s:r.day>=iso(y)?r.streak:0})).sort((a,b)=>b.n-a.n||b.s-a.s)
.map((r,k)=>`<div class="row">${k+1}. ${esc(r.name)}: ${r.n} lectures, ${hm(r.m)}, streak ${r.s}</div>`).join('')}
$('gj').onclick=async()=>{const c=$('gc').value.trim();if(c.length<8)return $('gs').textContent='A code needs at least 8 characters.';code=c;await share();board()};
$('gn').onclick=()=>{$('gc').value=crypto.randomUUID().slice(0,13);$('gs').textContent='Press Join, then send this code to your friends.'};
$('gl').onclick=async()=>{const{error}=await sb.from('group_stats').delete().eq('user_id',user.id);if(!error){code='';$('gc').value=''}$('gs').textContent=error?error.message:'You left the group. Your shared numbers are deleted.'};
$('gr').onclick=board;
const baseRender=render,baseSave=save,baseEnter=enter;
render=function(){baseRender();report()};
save=function(){baseSave();clearTimeout(gt);gt=setTimeout(share,1500)};
enter=async function(){await baseEnter();await board()};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
