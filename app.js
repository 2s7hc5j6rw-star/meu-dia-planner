const $=s=>document.querySelector(s);
const dayNames=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
let selected=new Date(); selected.setHours(0,0,0,0);
let tasks=JSON.parse(localStorage.getItem('meudia.tasks')||'null');
if(!tasks){tasks=[
['07:00','Acordar e tomar café','Pessoal',true,false],
['08:00','Academia','Treino',true,true],
['09:30','Gravar vídeos para TikTok','Trabalho',false,true],
['12:00','Almoço','Pessoal',true,false],
['14:00','Editar e postar conteúdos','Trabalho',false,true],
['18:00','Organizar o dia seguinte','Rotina',true,false]
].map((x,i)=>({id:Date.now()+i,name:x[1],time:x[0],category:x[2],recurring:x[3],reminder:x[4],done:false,date:dateKey(selected)}));save();}
let editId=null,reminderTimers=[];
function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function fromKey(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)}
function save(){localStorage.setItem('meudia.tasks',JSON.stringify(tasks))}
function weekStart(d){let x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function weekDates(){let s=weekStart(selected);return Array.from({length:7},(_,i)=>{let d=new Date(s);d.setDate(s.getDate()+i);return d})}
function tasksFor(d){const key=dateKey(d),dow=d.getDay();return tasks.filter(t=>t.date===key || (t.recurring && fromKey(t.date).getDay()===dow)).sort((a,b)=>a.time.localeCompare(b.time))}
function render(){
 const dates=weekDates(),month=dates[3].toLocaleDateString('pt-BR',{month:'long',year:'numeric'});$('#monthLabel').textContent=month.toUpperCase();
 $('#days').innerHTML=dates.map(d=>{let active=dateKey(d)===dateKey(selected);return `<button class="day ${active?'active':''}" data-date="${dateKey(d)}"><span>${dayNames[d.getDay()]}</span><strong>${d.getDate()}</strong>${tasksFor(d).length?'<i class="dot"></i>':'<i style="height:5px"></i>'}</button>`}).join('');
 $('#days').querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=fromKey(b.dataset.date);render()});
 let list=tasksFor(selected),done=list.filter(t=>t.done).length,pct=list.length?Math.round(done/list.length*100):0;
 $('#dayTitle').textContent=selected.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase());
 $('#taskCount').textContent=`${list.length} atividades planejadas`;$('#percent').textContent=pct+'%';$('#progressFill').style.width=pct+'%';$('#progressText').textContent=`${done} de ${list.length} tarefas concluídas ♡`;
 $('#timeline').innerHTML=list.length?list.map(t=>`<div class="timeline"><div class="time">${t.time}</div><div class="task ${t.done?'done':''}"><div class="taskline"><input type="checkbox" data-done="${t.id}" ${t.done?'checked':''} aria-label="Concluir tarefa"><span class="taskname">${esc(t.name)}</span><button class="iconbtn" data-edit="${t.id}" aria-label="Editar">✎</button><button class="iconbtn" data-delete="${t.id}" aria-label="Excluir">×</button></div><div class="meta"><span class="tag">${esc(t.category)}</span>${t.recurring?'<span class="tag">↻ Semanal</span>':''}${t.reminder?'<span class="tag">♧ Lembrete</span>':''}</div></div></div>`).join(''):'<div class="panel empty">♡<b>Dia livre por enquanto!</b>Adicione uma atividade para começar.</div>';
 $('#timeline').querySelectorAll('[data-done]').forEach(el=>el.onchange=()=>{let t=tasks.find(x=>x.id==el.dataset.done);if(t)t.done=el.checked;save();render()});
 $('#timeline').querySelectorAll('[data-delete]').forEach(el=>el.onclick=()=>{tasks=tasks.filter(t=>t.id!=el.dataset.delete);save();render()});
 $('#timeline').querySelectorAll('[data-edit]').forEach(el=>el.onclick=()=>openForm(tasks.find(t=>t.id==el.dataset.edit)));
 $('#weekSummary').innerHTML=dates.map(d=>{let l=tasksFor(d),n=l.filter(t=>t.done).length,p=l.length?Math.round(n/l.length*100):0;return `<div class="weekrow" data-week="${dateKey(d)}"><div class="weekrowtop"><b>${dayNames[d.getDay()]}, ${d.getDate()}/${d.getMonth()+1}</b><span class="muted">${n}/${l.length} concluídas</span></div><div class="weekbar"><span style="width:${p}%"></span></div></div>`}).join('');
 $('#weekSummary').querySelectorAll('[data-week]').forEach(el=>el.onclick=()=>{selected=fromKey(el.dataset.week);setTab('day');render()});
 const recurring=tasks.filter(t=>t.recurring);$('#habitList').innerHTML=recurring.length?recurring.map(t=>`<div class="weekrow"><div class="weekrowtop"><span>${esc(t.name)}</span><span class="muted">${t.time} · ${t.category}</span></div></div>`).join(''):'<div class="muted" style="padding-top:12px">Nenhum hábito recorrente cadastrado ainda.</div>';
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setTab(tab){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));$('#dayView').hidden=tab!=='day';$('#weekView').hidden=tab!=='week'}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
function openForm(t=null){editId=t?.id??null;$('#formTitle').textContent=t?'Editar atividade':'Nova atividade';$('#taskName').value=t?.name||'';$('#taskTime').value=t?.time||'10:00';$('#taskCategory').value=t?.category||'Trabalho';$('#taskRecurring').checked=!!t?.recurring;$('#taskReminder').checked=!!t?.reminder;$('#taskDay').innerHTML=weekDates().map(d=>`<option value="${dateKey(d)}">${d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'short'})}</option>`).join('');$('#taskDay').value=t?.date||dateKey(selected);$('#modal').classList.add('open');$('#taskName').focus()}
function closeForm(){$('#modal').classList.remove('open')}
$('#addBtn').onclick=()=>openForm();$('#closeModal').onclick=closeForm;$('#modal').onclick=e=>{if(e.target===$('#modal'))closeForm()};
$('#taskForm').onsubmit=e=>{e.preventDefault();let data={name:$('#taskName').value.trim(),time:$('#taskTime').value,category:$('#taskCategory').value,recurring:$('#taskRecurring').checked,reminder:$('#taskReminder').checked,date:$('#taskDay').value};if(editId){let old=tasks.find(t=>t.id===editId);Object.assign(old,data)}else{tasks.push({id:Date.now(),...data,done:false})}selected=fromKey(data.date);save();closeForm();render();if(data.reminder)requestReminderPermission()};
async function requestReminderPermission(){if(!('Notification'in window)){alert('Este navegador não oferece notificações.');return}if(Notification.permission==='default'){let p=await Notification.requestPermission();if(p==='granted')alert('Permissão ativada! Para notificações confiáveis com o app fechado, será necessário configurar push.')}else if(Notification.permission==='denied'){alert('Notificações bloqueadas nas configurações do navegador.')} }
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
if('serviceWorker'in navigator && 'Notification'in window && Notification.permission==='granted'){
 // Local reminder timers run only while this page remains active.
 function schedule(){reminderTimers.forEach(clearTimeout);reminderTimers=[];tasks.filter(t=>t.reminder&&!t.done).forEach(t=>{if(t.date!==dateKey(new Date()))return;let [h,m]=t.time.split(':').map(Number),when=new Date();when.setHours(h,m,0,0);let delay=when-Date.now();if(delay>0&&delay<86400000)reminderTimers.push(setTimeout(()=>new Notification('Meu Dia ♡',{body:t.name}),delay))})}schedule();
}
render();
