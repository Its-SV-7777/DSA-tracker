document.querySelector('main').insertAdjacentHTML('beforeend',`<section><h2>Group chat</h2>
<p class="mut">Visible to everyone with your group code, including people who join later.</p>
<div id="cm" style="max-height:320px;overflow-y:auto" aria-live="polite"></div>
<p><select id="cq" aria-label="Question" style="max-width:100%"><option value="">General</option></select></p>
<textarea id="ct" maxlength="1000" placeholder="Ask a doubt or share an approach" aria-label="Message"></textarea>
<button id="cs" class="go">Send</button> <span id="ce" role="status"></span></section>`);
$('cq').innerHTML+=all.map(l=>`<option>${esc(l.i+'. '+l.t)}</option>`).join('');
let seen;
async function chat(){
if(!user||!code){seen='';$('cm').textContent='Join a study group to chat.';return}
const want=code,{data,error}=await sb.from('group_messages').select('*').eq('group_code',want).order('id',{ascending:false}).limit(100);
if(error){$('ce').textContent=error.message;return}
const sig=want+data.map(m=>m.id).join();if(sig===seen||want!==code)return;seen=sig;
$('cm').innerHTML=data.reverse().map(m=>`<div class="row" style="display:block"><b>${esc(m.name)}</b> <small class="mut">${esc(new Date(m.created_at).toLocaleString())}${m.topic?' · '+esc(m.topic):''}</small>${m.user_id===user.id?` <button data-del="${+m.id}">Delete</button>`:''}<div style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(m.body)}</div></div>`).join('')||'No messages yet.';
$('cm').scrollTop=$('cm').scrollHeight}
$('cs').onclick=async()=>{const body=$('ct').value.trim();if(!body)return;if(!code)return $('ce').textContent='Join a group first.';
$('cs').disabled=true;const{error}=await sb.from('group_messages').insert({body,topic:$('cq').value});
$('cs').disabled=false;$('ce').textContent=error?error.message:'';if(!error){$('ct').value='';chat()}};
$('cm').onclick=async e=>{const id=e.target.dataset.del;if(!id)return;const{error}=await sb.from('group_messages').delete().eq('id',id);error?$('ce').textContent=error.message:chat()};
setInterval(()=>{if(!document.hidden)chat()},5000);
