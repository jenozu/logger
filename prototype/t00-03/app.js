import {reasons,fresh,context,addContext,transition,switchContext,addEntry,totals,clock,normalizeSC,snapshot,markdown,csv,attachmentName} from './model.js';
import {openDB,read,save} from './db.js';
const $=s=>document.querySelector(s), main=$('#main'), dialog=$('#dialog'), content=$('#dialog-content'), notice=$('#notice');
// Icon paths: Lucide (ISC License, https://lucide.dev)
const icons={mic:'<path d="M12 19v3" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><rect x="9" y="2" width="6" height="13" rx="3" />',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /><circle cx="12" cy="13" r="3" />',clip:'<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />',note:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />',pause:'<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',stop:'<rect width="18" height="18" x="3" y="3" rx="2" />',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',list:'<path d="M3 5h.01" /><path d="M3 12h.01" /><path d="M3 19h.01" /><path d="M8 5h13" /><path d="M8 12h13" /><path d="M8 19h13" />',chart:'<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',file:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',doc:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" />',truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />',pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',video:'<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /><rect x="2" y="6" width="14" height="12" rx="2" />',download:'<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',check:'<path d="M20 6 9 17l-5-5" />'};
const icon=n=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(icons[n]||icons.note)+'</svg>';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(id,label,klass='',disabled=false)=>'<button type="button" id="'+id+'" class="'+klass+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
let db,state,view='home',busy=false,capture=null,pending=null,urls=[];
const announce=(msg,error=false)=>{notice.textContent=msg;notice.classList.toggle('error',error);};
const offlineNotice=()=>announce((navigator.onLine?'Local only':'Offline · local only')+' · synthetic testing only');
function reportError(e){announce(e?.message||String(e),true);}
async function commit(fn){
 if(busy)throw Error('Save in progress.');
 busy=true;const draft=structuredClone(state);
 try{fn(draft);draft.version=await save(db,draft,state.version);state=draft;if(notice.classList.contains('error'))offlineNotice();return true;}
 finally{busy=false;render();}
}
const locked=()=>busy||!!capture||!!pending;
const activeFor=c=>state.active?.contextId===c?.id?state.active:null;
function status(c){if(!c)return 'Not started';if(c.completedAt!==null)return 'Completed';const a=activeFor(c);return a?({outbound:'Outbound travel',return:'Return travel',onsite:'On site',shop:'At shop',work:'Work in progress',paused:'Paused'}[a.type]):c.mode==='daily'?'Shift open':'Session stopped';}
const statusClass=c=>activeFor(c)?.type==='paused'?'paused':activeFor(c)?'':'idle';
const bind=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=()=>Promise.resolve().then(fn).catch(reportError);};
const makeURL=blob=>{const u=URL.createObjectURL(blob);urls.push(u);return u;};
function clearURLs(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[];}
function metric(label,key,live){return '<div class="metric'+(live?' live':'')+'"><span class="label">'+label+(live?'<span class="sr-only"> (running)</span>':'')+'</span><strong data-metric="'+key+'">00:00:00</strong></div>';}
const kindLabel={voice:'Voice note',photo:'Photo',video:'Video',file:'File',note:'Text note'};
const kindIcon={voice:'mic',photo:'camera',video:'video',file:'doc',note:'note'};
const dayLabel=t=>{const d=new Date(t),today=new Date(),y=new Date();y.setDate(y.getDate()-1);return d.toDateString()===today.toDateString()?'Today':d.toDateString()===y.toDateString()?'Yesterday':d.toLocaleDateString([], {weekday:'short',month:'short',day:'numeric',year:d.getFullYear()===today.getFullYear()?undefined:'numeric'});};
function entryHTML(e){
 const url=e.blob?makeURL(e.blob):'';
 const text=e.text||(e.kind==='voice'?'Transcription not configured':e.kind==='photo'?'Photo attachment':e.kind==='video'||e.kind==='file'?e.filename||'Attachment':'');
 return '<li class="entry"><span class="entry-icon">'+icon(kindIcon[e.kind])+'</span><div class="entry-body"><div class="entry-head"><h4>'+kindLabel[e.kind]+'</h4><time datetime="'+new Date(e.start).toISOString()+'">'+esc(new Date(e.start).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}))+'</time></div>'+
 '<p class="'+(e.text?'':'placeholder')+'">'+esc(text)+'</p>'+
 (e.kind==='voice'&&url?'<audio controls preload="metadata" src="'+url+'"></audio>':'')+(e.kind==='photo'&&url?'<img alt="Saved synthetic test attachment" src="'+url+'">':'')+(e.kind==='video'&&url?'<video controls playsinline preload="metadata" src="'+url+'"></video>':'')+
 '<div class="entry-foot"><span class="saved">'+icon('check')+(e.incomplete?'Incomplete recording · ':'')+'Saved on this device</span>'+(url?'<a download="'+esc(attachmentName(e))+'" href="'+url+'">'+icon('download')+'Download original</a>':'')+'</div></div></li>';
}
function timeline(c,limit=Infinity){
 const entries=state.entries.filter(e=>e.contextId===c?.id).sort((a,b)=>b.start-a.start).slice(0,limit);
 if(!entries.length)return '<p class="empty">No activities yet. Record your first note.</p>';
 const days=[];for(const e of entries){const d=dayLabel(e.start);if(days.at(-1)?.d!==d)days.push({d,list:[]});days.at(-1).list.push(e);}
 return days.map(g=>'<h3 class="day">'+esc(g.d)+'</h3><ul class="timeline">'+g.list.map(entryHTML).join('')+'</ul>').join('');
}
function home(c){
 const a=activeFor(c), service=state.mode==='service', open=!!c&&c.completedAt===null, can=open&&!locked(), phase=capture?.phase, rec=phase==='recording', paused=a?.type==='paused';
 const action=(id,i,label,disabled)=>btn(id,icon(i)+'<span>'+label+'</span>','',disabled);
 const travel=(id,i,label,on=a?.type===id)=>'<button type="button" id="'+id+'" '+(on?'aria-current="step" ':'')+(!can||on?'disabled':'')+'>'+icon(i)+'<span>'+label+'</span></button>';
 const title=c?.title||(service?'Choose a service call':'Today’s work');
 const hint=rec||capture||pending?'':!c?(service?'Open a service call to record.':'Start your shift to record.'):!open?'Completed. This record is read only.':paused?'Notes won’t restart the timer.':'';
 // While paused, the line keeps showing the stage that was interrupted.
 const stage=a?.type==='paused'?[...state.intervals].reverse().find(i=>i.contextId===c.id&&i.type!=='paused')?.type:a?.type;
 const at=['outbound','onsite','return','shop'].indexOf(stage);
 const progress='<ol class="progress" aria-hidden="true">'+['Left shop','On site','Left site','At shop'].map((l,i)=>'<li class="'+(i<at?'done':i===at?'now':'')+'">'+l+'</li>').join('')+'</ol>';
 const job='<section class="job '+(paused?'is-paused':a?'is-running':'')+'" aria-label="'+(service?'Service call':'Daily shift')+'">'+
 '<div class="job-top"><div class="job-head"><div class="job-title"><p class="label">'+(service?'Service call':'Daily shift')+'</p><h2 class="'+(c&&service?'sc':'')+(title.length>11&&c&&service?' long':'')+'">'+esc(title)+'</h2></div>'+(service&&c?btn('choose-sc','Change SC','quiet',locked()):'')+'</div>'+
 '<div class="status-row"><p class="status '+statusClass(c)+'">'+esc(status(c))+(paused&&a.reason?' · '+esc(a.reason):'')+'</p>'+(service&&open&&a?btn('end-session','Stop timer','quiet',!can):'')+'</div></div>'+
 (service&&!c?btn('choose-sc','Enter SC number','primary wide',locked()):!service&&!open?btn('new-daily','Start shift','primary wide',locked()):'')+
 (c?'<div class="metrics'+(service?' three':'')+'">'+(service?metric('Travel','travel',a?.type==='outbound'||a?.type==='return')+metric('On site','onsite',a?.type==='onsite')+metric('At shop','shop',a?.type==='shop'):metric('Tracked work','work',a?.type==='work')+metric('Paused','paused',paused))+'</div>':'')+
 (service&&open?progress:!service&&open&&!a?btn('work','Start work timer','outline wide',!can):'')+'</section>';
 const steps=service&&open?'<div class="travel">'+travel('outbound','truck','Leave shop')+travel('onsite','pin','Arrive on site')+travel('return','truck','Leave site')+travel('shop','home','Back at shop')+'</div>':'';
 const recorder='<section class="capture'+(rec?' is-recording':'')+'" aria-label="Voice note"><button id="mic" class="mic '+(rec?'recording':'')+'" aria-label="'+(rec?'Stop recording':'Record voice note')+'" '+((!can&&!capture)||busy||pending||capture&&!rec?'disabled':'')+'>'+icon(rec?'stop':'mic')+'</button>'+
 '<h2 id="record-label">'+(rec?'Recording…':capture?'Preparing / saving…':pending?'Unsaved capture':'Tap to record')+'</h2>'+
 (rec?'<p id="record-time" class="record-time">00:00:00</p>':hint?'<p class="hint">'+hint+'</p>':'')+
 (rec?btn('cancel-record','Cancel recording','quiet danger'):pending?'<div class="rescue">'+btn('retry','Retry local save','primary')+btn('rescue','Download unsaved copy')+btn('discard','Discard unsaved media','quiet danger')+'</div>':'')+'</section>';
 const actions='<div class="actions">'+action('photo','camera','Take Photo / Video',!can)+action('files','clip','Add Files',!can)+action('note','note','Add Note',!can)+action('pause',paused?'play':'pause',paused?'Resume':service?'Pause Job':'Pause Shift',!can||!a)+'</div>';
 return '<div class="home"><div class="col-work"><div class="seg" role="group" aria-label="Work mode"><button id="daily" aria-pressed="'+!service+'" '+(locked()?'disabled':'')+'>Daily Work</button><button id="service" aria-pressed="'+service+'" '+(locked()?'disabled':'')+'>Service Call</button></div>'+job+steps+recorder+actions+'</div>'+
 '<section class="col-log" aria-label="Recent activity"><div class="section-head"><h2>Recent activity</h2>'+btn('all','View all','quiet')+'</div>'+timeline(c,3)+
 (open?btn('complete',service?'Complete Job &amp; Export':'End Shift &amp; Export','complete wide',!can):'')+'</section></div>';
}
function jobs(){const list=state.contexts.filter(c=>c.mode==='service');return '<div class="page"><div class="section-head"><h2>Service calls</h2>'+btn('choose-sc','New / select','primary',locked())+'</div>'+(list.length?'<ul class="rows">'+list.map(c=>'<li class="job-row"><div><h3 class="sc">'+esc(c.title)+'</h3><p class="status '+statusClass(c)+'">'+esc(status(c))+'</p></div><button data-job="'+c.id+'" '+(locked()?'disabled':'')+'>Open<span class="sr-only"> '+esc(c.title)+'</span></button></li>').join('')+'</ul>':'<p class="empty">No service calls yet.</p>')+'</div>';}
function analytics(c){
 if(!c)return '<div class="page"><h2>Time breakdown</h2><p class="empty">Start a shift or choose a service call first.</p></div>';
 const t=totals(state,c.id),total=Object.values(t).reduce((x,y)=>x+y,0),n=state.entries.filter(e=>e.contextId===c.id).length;
 return '<div class="page"><h2>Time breakdown</h2><p class="muted">'+esc(c.title)+' · explicitly measured timers</p><ul class="rows">'+Object.entries(t).map(([k,v])=>'<li><div class="section-head"><span>'+({outbound:'Outbound travel',return:'Return travel',onsite:'On-site active',shop:'At shop',work:'Work',paused:'Paused',unknown:'Unaccounted (shift)'}[k])+'</span><strong>'+clock(v)+'</strong></div><div class="bar '+k+'" aria-hidden="true"><span style="width:'+(total?100*v/total:0)+'%"></span></div></li>').join('')+'</ul><p class="muted">Note gaps and audio duration are not labor. Unknown service time is not inferred.</p><h2>Activities</h2><p><strong class="count">'+n+'</strong> saved '+(n===1?'entry':'entries')+'</p></div>';
}
function reports(c){
 if(!c)return '<div class="page"><h2>Reports</h2><p class="empty">Choose a context first.</p></div>';
 const r=snapshot(state,c.id);
 return '<div class="page"><h2>Export report</h2><p class="muted">'+esc(c.title)+' · Draft · synthetic data only</p><ul class="warnings">'+r.warnings.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul><div class="formats">'+btn('md','Markdown','primary')+btn('json','JSON')+btn('csv','CSV')+btn('pdf','Print / PDF')+'</div><h2>Preview</h2><pre tabindex="0" aria-label="Report preview">'+esc(markdown(r))+'</pre><h2>Original attachments</h2>'+timeline(c)+'</div>';
}
function render(){
 if(!state)return;const focused=document.activeElement?.id;clearURLs();const c=context(state);
 main.innerHTML=view==='home'?home(c):view==='timeline'?(state.mode==='service'?jobs():'<div class="page"><h2>Daily timeline</h2>'+timeline(c)+'</div>'):view==='analytics'?analytics(c):reports(c);
 main.setAttribute('aria-busy',busy?'true':'false');
 $('#nav').innerHTML=[['home','home','Home'],['timeline','list',state.mode==='service'?'Service Calls':'Timeline'],['analytics','chart','Analytics'],['reports','file','Reports']].map(([v,i,l])=>'<button id="nav-'+v+'" data-nav="'+v+'" '+(view===v?'aria-current="page"':'')+' '+(locked()?'disabled':'')+'>'+icon(i)+'<span>'+l+'</span></button>').join('');
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;if(notice.classList.contains('error'))offlineNotice();render();scrollTo(0,0);});
 bind('daily',()=>mode('daily'));bind('service',()=>mode('service'));bind('choose-sc',chooseSC);
 document.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>selectJob(b.dataset.job).catch(reportError));
 bind('new-daily',async()=>{await commit(d=>{addContext(d,'daily','Shift · '+new Date().toLocaleDateString());});});
 for(const type of ['outbound','onsite','return','work'])bind(type,()=>commit(d=>transition(d,c.id,type)));
 // Arrival is saved before asking, so closing the question never loses it.
 bind('shop',async()=>{await commit(d=>transition(d,c.id,'shop'));askAtShop(c.id);});
 bind('end-session',()=>confirmAction('Stop the timer?','The service call stays open. You can start timing it again later.',()=>commit(d=>transition(d,c.id,'end'))));
 bind('mic',()=>capture?stopCapture():startCapture(c.id));bind('cancel-record',cancelCapture);bind('retry',persistPending);bind('rescue',()=>{if(!pending)return;if(pending.blob){const u=makeURL(pending.blob);const a=document.createElement('a');a.href=u;a.download='unsaved-'+attachmentName({id:String(pending.start),mime:pending.blob.type});a.click();}else download(JSON.stringify(pending,null,2),'unsaved-note.json','application/json');});bind('discard',()=>confirmAction('Discard unsaved media?','This cannot be undone.',()=>{pending=null;render();offlineNotice();}));
 for(const [key,camera] of [['photo',true],['files',false]]){const el=document.getElementById(key);if(el)el.onclick=()=>pickFiles(c.id,camera);}bind('note',()=>noteDialog(c.id));bind('pause',()=>activeFor(c)?.type==='paused'?resume(c):pauseDialog(c));bind('all',()=>{if(state.mode==='service'){show('Activity timeline','<div>'+timeline(c)+'</div>');}else{view='timeline';render();}});bind('complete',()=>confirmAction('Complete '+c.title+'?','This closes its active timer and opens a draft export. Completed records cannot be edited in this prototype.',async()=>{await commit(d=>transition(d,c.id,'complete'));view='reports';render();}));
 for(const fmt of ['md','json','csv'])bind(fmt,()=>{const r=snapshot(state,c.id),data=fmt==='md'?markdown(r):fmt==='json'?JSON.stringify(r,null,2):csv(r);download(data,c.title.replace(/[^\w-]+/g,'-')+'.'+fmt,fmt==='json'?'application/json':'text/plain');});
 bind('pdf',()=>window.print());updateClocks();
}
function updateClocks(){if(!state)return;const c=context(state);if(c){const t=totals(state,c.id);document.querySelectorAll('[data-metric]').forEach(el=>el.textContent=clock(el.dataset.metric==='travel'?t.outbound+t.return:t[el.dataset.metric]));}if(capture?.phase==='recording'&&$('#record-time'))$('#record-time').textContent=clock(Date.now()-capture.start);}
function show(title,html){content.innerHTML='<div class="section-head"><h2 id="dialog-title">'+esc(title)+'</h2>'+btn('close-dialog','Close','quiet')+'</div>'+html;dialog.showModal();bind('close-dialog',()=>dialog.close());}
function confirmAction(title,message,action){show(title,'<p class="muted">'+esc(message)+'</p>'+btn('confirm','Confirm','primary wide'));bind('confirm',async()=>{dialog.close();await action();});}
function askAtShop(id){show('Back at the shop','<p class="muted">Your arrival is logged. Keep timing while you wrap up?</p><div class="stack">'+btn('keep-timing','Keep timing','primary')+btn('stop-timer','Stop timer')+'</div>');
 bind('keep-timing',()=>dialog.close());bind('stop-timer',async()=>{dialog.close();await commit(d=>transition(d,id,'end'));});}
function mode(target){if(state.mode===target)return;const action=()=>commit(d=>switchContext(d,target));if(state.active)confirmAction('Switch work mode?','The current timed session will end. Its records are preserved.',action);else return action();}
function selectJob(id){const action=async()=>{await commit(d=>switchContext(d,'service',id));view='home';render();};if(state.active&&state.active.contextId!==id)confirmAction('Switch service call?','The previous timed session will end.',action);else return action();}
function chooseSC(){show('Select service call','<form id="sc-form"><label class="field">SC number<input id="sc-input" placeholder="SC 1748" autocomplete="off" required></label><button class="primary">Open service call</button></form><div class="stack" style="margin-top:12px">'+state.contexts.filter(c=>c.mode==='service').map(c=>'<button type="button" class="reason" data-select="'+c.id+'">'+esc(c.title)+' · '+esc(status(c))+'</button>').join('')+'</div>');
 $('#sc-form').onsubmit=e=>{e.preventDefault();const title=normalizeSC($('#sc-input').value);if(!title){reportError(Error('Enter SC followed by digits.'));return;}dialog.close();const existing=state.contexts.find(c=>c.mode==='service'&&c.title===title);if(existing){selectJob(existing.id).catch(reportError);return;}const action=async()=>{await commit(d=>{const c=addContext(d,'service',title);switchContext(d,'service',c.id);});view='home';render();};if(state.active)confirmAction('Switch context?','The previous timed session will end.',action);else action().catch(reportError);};
 content.querySelectorAll('[data-select]').forEach(b=>b.onclick=()=>{dialog.close();selectJob(b.dataset.select).catch(reportError);});}
function noteDialog(id){show('Add note','<form id="note-form"><label class="field">Note<textarea id="note-text" required maxlength="10000" placeholder="What did you do?"></textarea></label><button class="primary">Save note</button></form>');$('#note-form').onsubmit=async e=>{e.preventDefault();const text=$('#note-text').value.trim();if(!text)return;const start=Date.now();dialog.close();pending={contextId:id,kind:'note',text,start,end:start};await persistPending().catch(reportError);};}
function pickFiles(id,camera){
 if(locked())return;
 const input=document.createElement('input');input.type='file';input.style.display='none';
 if(camera){input.accept='image/*,video/*';input.setAttribute('capture','environment');}else input.multiple=true;
 document.body.append(input);
 input.addEventListener('cancel',()=>{input.remove();announce(camera?'Camera closed · nothing added':'No files chosen · nothing added');},{once:true});
 input.onchange=async()=>{const files=Array.from(input.files||[]);input.remove();if(!files.length)return;
 if(locked()||context(state)?.id!==id){reportError(Error('Context changed. Select the files again.'));return;}
 if(files.length>10||files.some(f=>!f.size||f.size>20*1024*1024)||files.reduce((n,f)=>n+f.size,0)>40*1024*1024){reportError(Error('Select up to 10 nonempty files, 20 MiB each and 40 MiB total.'));return;}
 if(camera&&files.some(f=>! /^(image|video)\//.test(f.type))){reportError(Error('Choose a photo or video.'));return;}
 const start=Date.now();const payloads=files.map(f=>({contextId:id,kind:f.type.startsWith('image/')?'photo':f.type.startsWith('video/')?'video':'file',filename:f.name,blob:f,start,end:start}));
 try{await commit(d=>payloads.forEach(p=>addEntry(d,p)));announce('Attachments saved on this device');}catch(e){reportError(Error('Attachments not saved. Select the original files again. '+e.message));}
 };input.click();
}
function pauseDialog(c){show('Pause '+(c.mode==='service'?'job':'shift'),'<p class="muted">Choose a reason. Notes and photos remain available.</p><div class="stack">'+reasons.map((r,i)=>'<button class="reason" data-reason="'+i+'">'+r+'</button>').join('')+'</div>');content.querySelectorAll('[data-reason]').forEach(b=>b.onclick=async()=>{const r=reasons[Number(b.dataset.reason)];dialog.close();await commit(d=>transition(d,c.id,'paused',Date.now(),r)).catch(reportError);});}
function resume(c){const prev=[...state.intervals].reverse().find(i=>i.contextId===c.id&&i.type!=='paused');return commit(d=>transition(d,c.id,prev?.type||(c.mode==='service'?'onsite':'work')));}
function download(data,name,type){const u=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000);}
async function persistPending(){if(!pending)return;const payload=pending;try{await commit(d=>addEntry(d,payload));pending=null;render();announce('Saved on this device · no cloud sync');}catch(e){render();reportError(e);}}
async function startCapture(id){
 if(locked())return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('Microphone recording unavailable. Use HTTPS or localhost, or Add Note.');
 capture={phase:'permission'};render();
 let stream;try{
 if(navigator.storage?.estimate){const est=await navigator.storage.estimate();if(est.quota&&est.quota-est.usage<24*1024*1024)throw Error('Insufficient estimated storage. Free space or use a typed note.');}
 stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
 const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t));
 const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
 const cap={phase:'recording',rec,stream,chunks:[],bytes:0,start:Date.now(),contextId:id,discard:false,incomplete:false};capture=cap;
 rec.ondataavailable=e=>{if(e.data.size){cap.chunks.push(e.data);cap.bytes+=e.data.size;if(cap.bytes>=18*1024*1024&&rec.state==='recording'){announce('Media size limit reached; saving captured audio.');stopCapture();}}};
 rec.onstop=async()=>{clearTimeout(cap.limit);stream.getTracks().forEach(t=>t.stop());capture=null;if(cap.discard){render();offlineNotice();return;}const blob=new Blob(cap.chunks,{type:rec.mimeType||cap.chunks[0]?.type||'application/octet-stream'});if(!blob.size){render();reportError(Error('No audio was captured. Try again or use Add Note.'));return;}pending={contextId:id,kind:'voice',blob,start:cap.start,end:Date.now(),incomplete:cap.incomplete};render();await persistPending();};
 rec.onerror=()=>{cap.incomplete=true;announce('Recording interrupted; attempting to preserve partial audio.',true);if(rec.state!=='inactive')stopCapture();};
 stream.getAudioTracks().forEach(t=>t.onended=()=>{if(rec.state!=='inactive'){cap.incomplete=true;stopCapture();}});
 rec.start(250);cap.limit=setTimeout(()=>{announce('Two-minute limit reached; saving audio.');stopCapture();},120000);render();
 }catch(e){stream?.getTracks().forEach(t=>t.stop());capture=null;render();reportError(Error('Microphone unavailable: '+e.message));}
}
function stopCapture(){if(capture?.rec?.state==='recording'){capture.phase='saving';capture.rec.stop();render();}}
function cancelCapture(){if(capture?.rec?.state==='recording')confirmAction('Cancel recording?','Unsaved audio will be discarded.',()=>{capture.discard=true;stopCapture();});}
window.addEventListener('beforeunload',e=>{if(capture||pending||busy){e.preventDefault();e.returnValue='';}});
window.addEventListener('online',offlineNotice);window.addEventListener('offline',offlineNotice);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&capture?.phase==='recording'){capture.incomplete=true;stopCapture();}});
try{db=await openDB();state=await read(db)||fresh();render();offlineNotice();setInterval(updateClocks,500);if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(e=>announce('Offline shell unavailable: '+e.message,true));}
catch(e){main.setAttribute('aria-busy','false');main.innerHTML='<div class="card"><h2>Local storage unavailable</h2><p>Recording is disabled until durable storage is available. Reload or check browser settings.</p></div>';reportError(e);}
