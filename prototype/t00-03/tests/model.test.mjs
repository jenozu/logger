import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,addContext,transition,switchContext,addEntry,totals,normalizeSC,snapshot,markdown,csv} from '../model.js';
test('SC normalization preserves leading zeros pending policy',()=>{assert.equal(normalizeSC('sc-1748'),'SC 1748');assert.equal(normalizeSC('001'),'SC 001');assert.equal(normalizeSC('SC bad'),null);});
test('explicit travel, pause, resume and context switch do not overlap',()=>{
 const s=fresh(),c=addContext(s,'service','SC 1748',0);transition(s,c.id,'outbound',0);transition(s,c.id,'onsite',1000);transition(s,c.id,'paused',3000,'Waiting for parts');
 addEntry(s,{contextId:c.id,kind:'note',text:'Synthetic note',start:3500});assert.equal(s.active.type,'paused');transition(s,c.id,'onsite',5000);const d=addContext(s,'service','SC 1749',6000);switchContext(s,'service',d.id,6000);transition(s,d.id,'return',6000);
 assert.deepEqual(totals(s,c.id,7000),{outbound:1000,return:0,onsite:3000,shop:0,work:0,paused:2000,unknown:0});assert.equal(s.active.contextId,d.id);
 assert.ok(s.intervals.every((i,n)=>n===0||i.start>=s.intervals[n-1].end));
});
test('same call, distinct sessions; complete is explicit',()=>{const s=fresh(),a=addContext(s,'service','SC 1748',0);transition(s,a.id,'onsite',0);const first=a.sessionId;transition(s,a.id,'end',10);const b=addContext(s,'service','SC 1748',20);assert.equal(a.id,b.id);transition(s,b.id,'onsite',20);assert.notEqual(first,b.sessionId);transition(s,b.id,'complete',30);assert.throws(()=>transition(s,b.id,'onsite',40));});
test('notes do not create labor duration and export flags audio',()=>{const s=fresh(),c=addContext(s,'daily','Shift',0);addEntry(s,{contextId:c.id,kind:'voice',blob:new Blob(['synthetic'],{type:'audio/webm'}),start:100,end:500});addEntry(s,{contextId:c.id,kind:'note',text:'=formula',start:900});const r=snapshot(s,c.id,1000);assert.equal(r.totalsMs.work,0);assert.equal(r.totalsMs.unknown,1000);assert.equal(r.entries[0].attachment.bytes,9);assert.ok(!('blob'in r.entries[0]));assert.match(markdown(r),/transcription not configured/);assert.match(csv(r),/'=formula/);});
test('invalid media and backward clock rejected',()=>{const s=fresh(),c=addContext(s,'daily','Shift',0);transition(s,c.id,'work',10);assert.throws(()=>transition(s,c.id,'paused',9));assert.throws(()=>addEntry(s,{contextId:c.id,kind:'voice',blob:new Blob([])}));});
test('back at shop ends travel and keeps timing until stopped',()=>{const s=fresh(),c=addContext(s,'service','SC 1748',0);transition(s,c.id,'return',0);transition(s,c.id,'shop',1000);assert.equal(s.active.type,'shop');transition(s,c.id,'end',4000);const t=totals(s,c.id,9000);assert.equal(t.return,1000);assert.equal(t.shop,3000);assert.equal(c.completedAt,null);});
