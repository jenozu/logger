export const reasons = ['Lunch / personal break','Waiting for parts','Waiting for customer','Another service call','Technical support','End of day','Other'];
export const timezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
export const uid = () => crypto.randomUUID();
export const normalizeSC = value => {const m=String(value).trim().match(/^(?:SC[\s-]*)?(\d{1,16})$/i);return m?'SC '+m[1]:null;};
export function fresh(){return {version:0,contexts:[],selected:{daily:null,service:null},mode:'daily',active:null,entries:[],intervals:[]};}
export function context(s,mode=s.mode){return s.contexts.find(c=>c.id===s.selected[mode]);}
export function addContext(s,mode,title,now=Date.now()){
 const existing=mode==='service'&&s.contexts.find(c=>c.mode===mode&&c.title===title);
 if(existing){s.selected[mode]=existing.id;return existing;}
 const c={id:uid(),mode,title,createdAt:now,completedAt:null,sessionId:null};s.contexts.push(c);s.selected[mode]=c.id;return c;
}
export function transition(s,id,type,now=Date.now(),reason=null){
 const c=s.contexts.find(c=>c.id===id);if(!c||c.completedAt!==null)throw Error('Select an open context.');
 if((type==='end'||type==='complete')&&s.active&&s.active.contextId!==id)throw Error('Switch to the active context before closing it.');
 if(s.active){if(now<s.active.start)throw Error('Device clock moved backwards.');s.intervals.push({...s.active,end:now});s.active=null;}
 if(type==='end'){c.sessionId=null;return;}
 if(type==='complete'){c.sessionId=null;c.completedAt=now;return;}
 if(!c.sessionId)c.sessionId=uid();
 s.active={id:uid(),contextId:id,sessionId:c.sessionId,type,reason,start:now,timezone:timezone()};
}
export function switchContext(s,mode,id,now=Date.now()){
 const next=id??s.selected[mode];if(s.active&&s.active.contextId!==next)transition(s,s.active.contextId,'end',now);
 s.mode=mode;if(id)s.selected[mode]=id;
}
export function addEntry(s,{contextId,kind,text='',blob=null,start=Date.now(),end=start,incomplete=false,filename=null}){
 const c=s.contexts.find(c=>c.id===contextId);if(!c||c.completedAt!==null)throw Error('Context is closed.');
 if(blob&&(!blob.size||blob.size>20*1024*1024))throw Error('Media is empty or exceeds 20 MiB.');
 if(!c.sessionId)c.sessionId=uid();
 const e={id:uid(),contextId,sessionId:c.sessionId,kind,text,blob,filename,mime:blob?.type??null,bytes:blob?.size??0,start,end,timezone:timezone(),incomplete,transcription:kind==='voice'?'not configured':null};s.entries.push(e);return e;
}
export function totals(s,id,now=Date.now()){
 const c=s.contexts.find(c=>c.id===id);const out={outbound:0,return:0,onsite:0,shop:0,work:0,paused:0,unknown:0};const intervals=[...s.intervals,...(s.active?[{...s.active,end:now}]:[])].filter(i=>i.contextId===id);
 for(const i of intervals)out[i.type]=(out[i.type]??0)+Math.max(0,i.end-i.start);
 // Daily elapsed includes gaps, but timestamp-only notes never manufacture durations.
 if(c?.mode==='daily'){const start=c.createdAt;const end=c.completedAt??now;out.unknown=Math.max(0,end-start-Object.values(out).reduce((a,b)=>a+b,0));}
 return out;
}
export const clock=ms=>{const v=Math.floor(Math.max(0,ms)/1000);return [Math.floor(v/3600),Math.floor(v/60)%60,v%60].map(n=>String(n).padStart(2,'0')).join(':');};
export function snapshot(s,id,now=Date.now()){
 const c=s.contexts.find(c=>c.id===id);if(!c)throw Error('No context selected.');
 const entries=s.entries.filter(e=>e.contextId===id).sort((a,b)=>a.start-b.start).map(({blob,...e})=>({...e,attachment:blob?{filename:attachmentName(e),mime:e.mime,bytes:e.bytes}:null}));
 return {schema:'worklog-spike/1',synthetic:true,reviewStatus:'draft',exportedAt:new Date(now).toISOString(),context:c,entries,intervals:[...s.intervals,...(s.active?[{...s.active,end:now,openAtExport:true}]:[])].filter(i=>i.contextId===id),totalsMs:totals(s,id,now),warnings:['Prototype only; attachments downloaded separately. No cloud sync.',...(entries.some(e=>e.kind==='voice')?['Voice transcription not configured; original audio retained locally.']:[])]};
}
export function attachmentName(e){const originalExt=e.filename?.match(/\.([a-zA-Z0-9]{1,10})$/)?.[1];const ext=originalExt|| (e.mime?.startsWith('video/mp4')?'mp4':e.mime?.includes('mp4')?'m4a':e.mime?.includes('webm')?'webm':e.mime?.includes('ogg')?'ogg':e.mime?.includes('png')?'png':e.mime?.includes('jpeg')?'jpg':e.mime?.includes('heic')?'heic':'bin');return e.id+'.'+ext;}
export function markdown(r){return ['# '+r.context.title+' — draft','Synthetic prototype · '+r.exportedAt,...r.warnings.map(w=>'- '+w),'','## Measured intervals',...Object.entries(r.totalsMs).map(([k,v])=>'- '+k+': '+clock(v)),'','## Timeline',...r.entries.map(e=>'- '+new Date(e.start).toISOString()+' ('+e.timezone+') · '+e.kind+' · '+(e.text||'No transcript')+(e.attachment?' · '+e.attachment.filename:'')+(e.incomplete?' · incomplete':''))].join('\n');}
export function csv(r){const quote=v=>{let x=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(x))x="'"+x;return '"'+x.replaceAll('"','""')+'"';};return [['id','context_id','session_id','start_utc','end_utc','timezone','kind','text','attachment','transcription'],...r.entries.map(e=>[e.id,e.contextId,e.sessionId,new Date(e.start).toISOString(),new Date(e.end).toISOString(),e.timezone,e.kind,e.text,e.attachment?.filename,e.transcription])].map(row=>row.map(quote).join(',')).join('\r\n');}
