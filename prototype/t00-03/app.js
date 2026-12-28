import {reasons,fresh,context,addContext,transition,switchContext,addEntry,totals,clock,normalizeSC,snapshot,markdown,csv,attachmentName} from './model.js';
import {openDB,read,save} from './db.js';
const $=s=>document.querySelector(s), main=$('#main'), dialog=$('#dialog'), content=$('#dialog-content'), notice=$('#notice');
const icons={mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',camera:'<path d="M3 6h4l2-3h6l2 3h4v15H3z"/><circle cx="12" cy="13" r="4"/>',note:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',pause:'<path d="M9 4v16M15 4v16"/>',play:'<path d="m8 4 13 8-13 8z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',home:'<path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',chart:'<path d="M3 3v18h18M8 17v-5m5 5V7m5 10v-8"/>',file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8"/>',truck:'<path d="M3 5h12v12H3zM15 9h4l2 3v5h-6"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>'};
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
 try{fn(draft);draft.version=await save(db,draft,state.version);state=draft;return true;}
 finally{busy=false;render();}
}
const locked=()=>busy||!!capture||!!pending;
const activeFor=c=>state.active?.contextId===c?.id?state.active:null;
function status(c){if(!c)return 'Not started';if(c.completedAt!==null)return 'Completed';const a=activeFor(c);return a?({outbound:'Outbound travel',return:'Return travel',onsite:'On site',work:'Work in progress',paused:'Paused'}[a.type]):c.mode==='daily'?'Shift open':'Session stopped';}
const statusClass=c=>activeFor(c)?.type==='paused'?'paused':activeFor(c)?'':'idle';
const bind=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=()=>Promise.resolve().then(fn).catch(reportError);};
const makeURL=blob=>{const u=URL.createObjectURL(blob);urls.push(u);return u;};
function clearURLs(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[];}
function metric(label,key){return '<div class="metric"><small>'+label+'</small><strong data-metric="'+key+'">00:00:00</strong></div>';}
function timeline(c,limit=Infinity){
 const entries=state.entries.filter(e=>e.contextId===c?.id).sort((a,b)=>b.start-a.start).slice(0,limit);
 if(!entries.length)return '<p class="muted">No activities yet. Record your first note.</p>';
 return '<ul class="timeline">'+entries.map(e=>'<li class="entry"><span class="entry-icon">'+icon(e.kind==='voice'?'mic':e.kind==='photo'?'camera':'note')+'</span><div><div class="row"><h3>'+({voice:'Voice note',photo:'Photo',video:'Video',file:'File',note:'Text note'}[e.kind])+'</h3><small>'+esc(new Date(e.start).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}))+'</small></div><p>'+esc(e.text|| (e.kind==='voice'?'Transcription not configured':e.kind==='photo'?'Photo attachment':e.kind==='video'||e.kind==='file'?e.filename||'Attachment':''))+'</p>'+(e.incomplete?'<small>Incomplete recording · </small>':'')+'<small>Saved on this device</small>'+(e.kind==='voice'&&e.blob?'<audio controls preload="metadata" src="'+makeURL(e.blob)+'"></audio>':'')+(e.kind==='photo'&&e.blob?'<img alt="Saved synthetic test attachment" src="'+makeURL(e.blob)+'">':'')+(e.kind==='video'&&e.blob?'<video controls playsinline preload="metadata" style="max-width:100%" src="'+makeURL(e.blob)+'"></video>':'')+(e.blob?'<a download="'+esc(attachmentName(e))+'" href="'+makeURL(e.blob)+'">Download original</a>':'')+'</div></li>').join('')+'</ul>';
}
function home(c){
 const a=activeFor(c), service=state.mode==='service', can=!!c&&c.completedAt===null&&!locked(), base=''+
 '<div class="seg" aria-label="Work mode"><button id="daily" aria-pressed="'+!service+'" '+(locked()?'disabled':'')+'>Daily Work</button><button id="service" aria-pressed="'+service+'" '+(locked()?'disabled':'')+'>Service Call</button></div>'+
 '<div class="card"><div class="section-head"><div><small>'+(service?'Service call':'Daily shift')+'</small><h2>'+esc(c?.title||(service?'Choose a service call':'Today’s work'))+'</h2></div><span class="status '+statusClass(c)+'">'+esc(status(c))+'</span></div>'+
 (service?btn('choose-sc',c?'Select / change SC':'Enter SC number','wide',locked()):(!c||c.completedAt!==null?btn('new-daily','Start shift','primary wide',locked()):''))+
 (c?'<div class="metrics">'+(service?metric('Travel','travel')+metric('On-site active','onsite'):metric('Tracked work','work')+metric('Paused','paused'))+'</div>':'')+
 (service&&c?.completedAt===null?'<div class="controls">'+btn('outbound',icon('truck')+' Leave shop','',!can||a?.type==='outbound')+btn('onsite',icon('pin')+' Arrive on site','',!can||a?.type==='onsite')+btn('return',icon('truck')+' Return travel','',!can||a?.type==='return')+btn('end-session','End session','',!can||!a)+'</div>':!service&&c?.completedAt===null&&!a?btn('work','Start work timer','primary wide',!can):'')+'</div>'+
 '<div class="card"><div class="capture"><button id="mic" class="mic '+(capture?.phase==='recording'?'recording':'')+'" aria-label="'+(capture?.phase==='recording'?'Stop recording':'Record voice note')+'" '+((!can&&!capture)||busy||pending||capture&&capture.phase!=='recording'?'disabled':'')+'>'+icon(capture?.phase==='recording'?'stop':'mic')+'</button><h2 id="record-label">'+(capture?.phase==='recording'?'Recording…':capture?'Preparing / saving…':pending?'Unsaved capture':'Tap to record')+'</h2><p class="muted" id="record-time">'+(capture?.phase==='recording'?'00:00:00':'Speak naturally. Your note is timestamped.')+'</p>'+
 (capture?.phase==='recording'?btn('cancel-record','Cancel recording','danger'):pending?btn('retry','Retry local save','primary')+btn('rescue','Download unsaved copy')+btn('discard','Discard unsaved media','danger'):'')+'</div>'+
 '<div class="actions">'+btn('photo',icon('camera')+' Take Photo / Video','',!can)+btn('files',icon('file')+' Add Files','',!can)+btn('note',icon('note')+' Add Note','',!can)+btn('pause',icon(a?.type==='paused'?'play':'pause')+' '+(a?.type==='paused'?'Resume':service?'Pause Job':'Pause Shift'),'',!can||!a)+'</div></div>'+
 '<div class="card"><div class="section-head"><h2>Recent activity</h2>'+btn('all','View all')+'</div>'+timeline(c,3)+'</div>'+
 (c&&c.completedAt===null?btn('complete',service?'Complete Job & Export':'End Shift & Export','primary wide',!can):'');
 return base;
}
function jobs(){return '<div class="section-head"><h2>Service calls</h2>'+btn('choose-sc','New / select','primary',locked())+'</div><div class="stack" style="margin-top:12px">'+(state.contexts.filter(c=>c.mode==='service').map(c=>'<div class="card job"><div><h3>'+esc(c.title)+'</h3><small>'+status(c)+'</small></div><button data-job="'+c.id+'" '+(locked()?'disabled':'')+'>Open</button></div>').join('')||'<p class="muted">No service calls yet.</p>')+'</div>';}
function analytics(c){
 if(!c)return '<div class="card"><h2>Time breakdown</h2><p class="muted">Start a shift or choose a service call first.</p></div>';
 const t=totals(state,c.id),total=Object.values(t).reduce((x,y)=>x+y,0);
 return '<div class="card"><h2>Time breakdown</h2><p class="muted">'+esc(c.title)+' · explicitly measured timers</p>'+Object.entries(t).map(([k,v])=>'<div class="section-head"><span>'+({outbound:'Outbound travel',return:'Return travel',onsite:'On-site active',work:'Work',paused:'Paused',unknown:'Unaccounted (shift)'}[k])+'</span><strong>'+clock(v)+'</strong></div><div class="bar"><span style="width:'+(total?100*v/total:0)+'%"></span></div>').join('')+'<p class="muted">Note gaps and audio duration are not labor. Unknown service time is not inferred.</p></div><div class="card"><h2>Activities</h2><strong>'+state.entries.filter(e=>e.contextId===c.id).length+'</strong> saved entries</div>';
}
function reports(c){
 if(!c)return '<div class="card"><h2>Reports</h2><p class="muted">Choose a context first.</p></div>';
 const r=snapshot(state,c.id);
 return '<div class="card"><h2>Export report</h2><p class="muted">'+esc(c.title)+' · Draft · synthetic data only</p>'+r.warnings.map(w=>'<p class="muted">'+esc(w)+'</p>').join('')+'<div class="controls" style="margin-top:12px">'+btn('md','Markdown','primary')+btn('json','JSON')+btn('csv','CSV')+btn('pdf','Print / PDF')+'</div></div><div class="card"><h2>Preview</h2><pre>'+esc(markdown(r))+'</pre></div><div class="card"><h2>Original attachments</h2>'+timeline(c)+'</div>';
}
function render(){
 if(!state)return;clearURLs();const c=context(state);
 main.innerHTML=view==='home'?home(c):view==='timeline'?(state.mode==='service'?jobs():'<div class="card"><h2>Daily timeline</h2>'+timeline(c)+'</div>'):view==='analytics'?analytics(c):reports(c);
 main.setAttribute('aria-busy',busy?'true':'false');
 $('#nav').innerHTML=[['home','home','Home'],['timeline','list',state.mode==='service'?'Service Calls':'Timeline'],['analytics','chart','Analytics'],['reports','file','Reports']].map(([v,i,l])=>'<button data-nav="'+v+'" '+(view===v?'aria-current="page"':'')+' '+(locked()?'disabled':'')+'>'+icon(i)+l+'</button>').join('');
 document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;render();});
 bind('daily',()=>mode('daily'));bind('service',()=>mode('service'));bind('choose-sc',chooseSC);
 document.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>selectJob(b.dataset.job).catch(reportError));
 bind('new-daily',async()=>{await commit(d=>{addContext(d,'daily','Shift · '+new Date().toLocaleDateString());});});
 for(const type of ['outbound','onsite','return','work'])bind(type,()=>commit(d=>transition(d,c.id,type)));
 bind('end-session',()=>confirmAction('End this session?','The service call will stay open for another session.',()=>commit(d=>transition(d,c.id,'end'))));
 bind('mic',()=>capture?stopCapture():startCapture(c.id));bind('cancel-record',cancelCapture);bind('retry',persistPending);bind('rescue',()=>{if(!pending)return;if(pending.blob){const u=makeURL(pending.blob);const a=document.createElement('a');a.href=u;a.download='unsaved-'+attachmentName({id:String(pending.start),mime:pending.blob.type});a.click();}else download(JSON.stringify(pending,null,2),'unsaved-note.json','application/json');});bind('discard',()=>confirmAction('Discard unsaved media?','This cannot be undone.',()=>{pending=null;render();offlineNotice();}));
 for(const [key,camera] of [['photo',true],['files',false]]){const el=document.getElementById(key);if(el)el.onclick=()=>pickFiles(c.id,camera);}bind('note',()=>noteDialog(c.id));bind('pause',()=>activeFor(c)?.type==='paused'?resume(c):pauseDialog(c));bind('all',()=>{if(state.mode==='service'){show('Activity timeline','<div>'+timeline(c)+'</div>');}else{view='timeline';render();}});bind('complete',()=>confirmAction('Complete '+c.title+'?','This closes its active timer and opens a draft export. Completed records cannot be edited in this prototype.',async()=>{await commit(d=>transition(d,c.id,'complete'));view='reports';render();}));
 for(const fmt of ['md','json','csv'])bind(fmt,()=>{const r=snapshot(state,c.id),data=fmt==='md'?markdown(r):fmt==='json'?JSON.stringify(r,null,2):csv(r);download(data,c.title.replace(/[^\w-]+/g,'-')+'.'+fmt,fmt==='json'?'application/json':'text/plain');});
 bind('pdf',()=>window.print());updateClocks();
}
function updateClocks(){if(!state)return;const c=context(state);if(c){const t=totals(state,c.id);document.querySelectorAll('[data-metric]').forEach(el=>el.textContent=clock(el.dataset.metric==='travel'?t.outbound+t.return:t[el.dataset.metric]));}if(capture?.phase==='recording'&&$('#record-time'))$('#record-time').textContent=clock(Date.now()-capture.start);}
function show(title,html){content.innerHTML='<div class="section-head"><h2>'+esc(title)+'</h2>'+btn('close-dialog','Close')+'</div>'+html;dialog.showModal();bind('close-dialog',()=>dialog.close());}
function confirmAction(title,message,action){show(title,'<p>'+esc(message)+'</p>'+btn('confirm','Confirm','primary wide'));bind('confirm',async()=>{dialog.close();await action();});}
function mode(target){if(state.mode===target)return;const action=()=>commit(d=>switchContext(d,target));if(state.active)confirmAction('Switch work mode?','The current timed session will end. Its records are preserved.',action);else return action();}
function selectJob(id){const action=async()=>{await commit(d=>switchContext(d,'service',id));view='home';render();};if(state.active&&state.active.contextId!==id)confirmAction('Switch service call?','The previous timed session will end.',action);else return action();}
function chooseSC(){show('Select service call','<form id="sc-form"><label class="field">SC number<input id="sc-input" placeholder="SC 1748" autocomplete="off" required></label><button class="primary">Open service call</button></form><div class="stack" style="margin-top:12px">'+state.contexts.filter(c=>c.mode==='service').map(c=>'<button class="reason" data-select="'+c.id+'">'+esc(c.title)+' · '+esc(status(c))+'</button>').join('')+'</div>');
 $('#sc-form').onsubmit=e=>{e.preventDefault();const title=normalizeSC($('#sc-input').value);if(!title){reportError(Error('Enter SC followed by digits.'));return;}dialog.close();const existing=state.contexts.find(c=>c.mode==='service'&&c.title===title);if(existing){selectJob(existing.id).catch(reportError);return;}const action=async()=>{await commit(d=>{const c=addContext(d,'service',title);switchContext(d,'service',c.id);});view='home';render();};if(state.active)confirmAction('Switch context?','The previous timed session will end.',action);else action().catch(reportError);};
 content.querySelectorAll('[data-select]').forEach(b=>b.onclick=()=>{dialog.close();selectJob(b.dataset.select).catch(reportError);});}
function noteDialog(id){show('Add note','<form id="note-form"><label class="field">Note<textarea id="note-text" required maxlength="10000" placeholder="What did you do?"></textarea></label><button class="primary">Save note</button></form>');$('#note-form').onsubmit=async e=>{e.preventDefault();const text=$('#note-text').value.trim();if(!text)return;const start=Date.now();dialog.close();pending={contextId:id,kind:'note',text,start,end:start};await persistPending().catch(reportError);};}
function pickFiles(id,camera){
 if(locked())return;
 const input=document.createElement('input');input.type='file';input.style.display='none';
 if(camera){input.accept='image/*,video/*';input.setAttribute('capture','environment');}else input.multiple=true;
 document.body.append(input);
 input.addEventListener('cancel',()=>input.remove(),{once:true});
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
