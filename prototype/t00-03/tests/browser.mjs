import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const root=new URL('..',import.meta.url).pathname;
const server=spawn('python',['-m','http.server','8765','--bind','127.0.0.1'],{cwd:root,stdio:'ignore'});
let browser;
try{
 for(let i=0;i<40;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 const ctx=await browser.newContext({viewport:{width:390,height:844},permissions:['microphone'],acceptDownloads:true});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const click=async name=>page.getByRole('button',{name,exact:true}).click();
 const saved=()=>page.getByRole('status').getByText('Saved on this device · no cloud sync').waitFor();
 const state=()=>page.evaluate(async()=>{const {openDB,read}=await import('./db.js');const db=await openDB();return read(db);});
 await page.goto('http://127.0.0.1:8765/');await click('Service Call');await click('Enter SC number');await page.locator('#sc-input').fill('SC 1748');await click('Open service call');await click('Leave shop');await click('Arrive on site');
 await click('Record voice note');await page.getByText('Recording…',{exact:true}).waitFor();await page.waitForTimeout(1200);await click('Stop recording');await saved();
 let s=await state();assert.equal(s.entries.length,1);assert.equal(s.entries[0].kind,'voice');assert.ok(s.entries[0].blob.size>0);assert.match(s.entries[0].mime,/audio|video/);
 const audio=page.locator('audio');await audio.evaluate(async a=>{await a.play();});await page.waitForTimeout(350);assert.ok(await audio.evaluate(a=>a.currentTime>0));console.log('PASS real MediaRecorder output and playback (simulated microphone), bytes='+s.entries[0].blob.size+', MIME='+s.entries[0].mime);
 await click('Pause Job');await click('Waiting for parts');await click('Add Note');await page.locator('#note-text').fill('Synthetic test note while paused');await click('Save note');await saved();
 await click('Add Photo');const image=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jr1sAAAAASUVORK5CYII=','base64');await page.locator('#library-file').setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:image});await page.locator('#caption').fill('Synthetic fixture');await click('Save photo');await saved();
 s=await state();assert.equal(s.entries.length,3);assert.equal(s.active.type,'paused');assert.equal(s.entries[2].blob.size,image.length);console.log('PASS paused note and photo file attachment; timer unchanged');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
 await ctx.setOffline(true);await page.reload();await page.getByText('SC 1748',{exact:true}).waitFor();s=await state();assert.equal(s.entries.length,3);assert.ok(s.entries[0].blob.size>0);assert.equal(s.entries[2].blob.size,image.length);await click('Add Note');await page.locator('#note-text').fill('Captured offline');await click('Save note');await saved();await page.reload();await page.getByText('Captured offline',{exact:true}).waitFor();console.log('PASS offline shell reload, IndexedDB audio/photo and new text persistence');
 await ctx.setOffline(false);await click('Resume');await click('Return travel');await click('Complete Job & Export');await click('Confirm');await page.getByText('Export report',{exact:true}).waitFor();
 for(const [label,extension] of [['Markdown','.md'],['JSON','.json'],['CSV','.csv']]){const download=page.waitForEvent('download');await click(label);const d=await download;assert.ok(d.suggestedFilename().endsWith(extension));if(label==='JSON'){const path=await d.path();const {readFile}=await import('node:fs/promises');const r=JSON.parse(await readFile(path,'utf8'));assert.equal(r.entries.length,4);assert.equal(r.context.title,'SC 1748');assert.ok(r.warnings.some(w=>w.includes('transcription not configured')));}}
 console.log('PASS explicit completion and scoped MD/JSON/CSV downloads');
 await click('Home');await click('Daily Work');await click('Start shift');await click('Add Note');await page.locator('#note-text').fill('Synthetic daily task');await click('Save note');await saved();assert.equal((await state()).contexts.length,2);
 // A stale tab must not overwrite a newer durable save.
 const stale=await ctx.newPage();await stale.goto('http://127.0.0.1:8765/');await stale.getByText('Synthetic daily task',{exact:true}).waitFor();await click('Add Note');await page.locator('#note-text').fill('Newer tab note');await click('Save note');await saved();await stale.getByRole('button',{name:'Add Note',exact:true}).click();await stale.locator('#note-text').fill('Stale attempted note');await stale.getByRole('button',{name:'Save note',exact:true}).click();await stale.getByText('Another tab changed the log. Reload before continuing.',{exact:true}).waitFor();assert.ok((await state()).entries.some(e=>e.text==='Newer tab note'));assert.ok(!(await state()).entries.some(e=>e.text==='Stale attempted note'));console.log('PASS daily mode and stale-tab overwrite protection');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);console.log('PASS 390px viewport, no horizontal overflow or uncaught page errors');await page.screenshot({path:'/tmp/worklog-spike-mobile.png',fullPage:true});
 // Explicit microphone denial in a separate isolated browser origin context.
 const denied=await browser.newContext({permissions:[]});await denied.addInitScript(()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('Synthetic denial','NotAllowedError'));});const p=await denied.newPage();await p.goto('http://127.0.0.1:8765/');await p.getByRole('button',{name:'Start shift',exact:true}).click();await p.getByRole('button',{name:'Record voice note',exact:true}).click();await p.getByText('Microphone unavailable: Synthetic denial',{exact:true}).waitFor();await p.getByRole('button',{name:'Add Note',exact:true}).click();await p.locator('#note-text').fill('Fallback');await p.getByRole('button',{name:'Save note',exact:true}).click();await p.getByRole('status').getByText('Saved on this device · no cloud sync').waitFor();console.log('PASS simulated permission denial and typed fallback');
}finally{await browser?.close();server.kill();await once(server,'exit').catch(()=>{});}
