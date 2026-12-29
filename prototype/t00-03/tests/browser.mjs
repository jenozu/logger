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
 const state=()=>page.evaluate(async()=>{const {openDB,read}=await import('./db.js');const db=await openDB();const r=await read(db);return {...r,entries:r.entries.map(e=>({...e,blob:e.blob&&{size:e.blob.size}}))};});
 await page.goto('http://127.0.0.1:8765/');await click('Service Call');await click('Enter SC number');await page.locator('#sc-input').fill('SC 1748');await click('Open service call');await click('Leave shop');await click('Arrive on site');
 await click('Record voice note');await page.getByText('Recording…',{exact:true}).waitFor();await page.waitForTimeout(1200);await click('Stop recording');await saved();
 let s=await state();assert.equal(s.entries.length,1);assert.equal(s.entries[0].kind,'voice');assert.ok(s.entries[0].blob.size>0);assert.match(s.entries[0].mime,/audio|video/);
 const audio=page.locator('audio');await audio.evaluate(async a=>{await a.play();});await page.waitForTimeout(350);assert.ok(await audio.evaluate(a=>a.currentTime>0));console.log('PASS real MediaRecorder output and playback (simulated microphone), bytes='+s.entries[0].blob.size+', MIME='+s.entries[0].mime);
 await click('Pause Job');await click('Waiting for parts');await click('Add Note');await page.locator('#note-text').fill('Synthetic test note while paused');await click('Save note');await saved();
 // Camera and file selection are separate inputs; chooser emulation only, not native camera evidence.
 const image=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jr1sAAAAASUVORK5CYII=','base64');
 const choose=async name=>{const [c]=await Promise.all([page.waitForEvent('filechooser'),click(name)]);return c;};
 const attached=()=>page.getByRole('status').getByText('Attachments saved on this device').waitFor();
 let chooser=await choose('Take Photo / Video');assert.equal(await chooser.element().getAttribute('capture'),'environment');assert.equal(await chooser.element().getAttribute('accept'),'image/*,video/*');assert.equal(chooser.isMultiple(),false);
 await chooser.setFiles({name:'synthetic.png',mimeType:'image/png',buffer:image});await attached();
 chooser=await choose('Add Files');assert.equal(await chooser.element().getAttribute('capture'),null);assert.equal(chooser.isMultiple(),true);
 await chooser.setFiles([{name:'synthetic.mp4',mimeType:'video/mp4',buffer:Buffer.from('synthetic video bytes')},{name:'synthetic.txt',mimeType:'text/plain',buffer:Buffer.from('synthetic text')}]);await page.getByText('synthetic.txt',{exact:true}).waitFor();
 s=await state();assert.equal(s.entries.length,5);assert.equal(s.active.type,'paused');assert.equal(s.entries[2].blob.size,image.length);assert.deepEqual(s.entries.slice(2).map(e=>e.kind),['photo','video','file']);
 await choose('Add Files');await page.locator('input[type=file]').dispatchEvent('cancel');await page.getByText('No files chosen · nothing added',{exact:true}).waitFor();
 chooser=await choose('Add Files');await chooser.setFiles({name:'empty.bin',mimeType:'application/octet-stream',buffer:Buffer.alloc(0)});await page.getByText('Select up to 10 nonempty files, 20 MiB each and 40 MiB total.',{exact:true}).waitFor();
 chooser=await choose('Add Files');await chooser.setFiles(Array.from({length:11},(_,i)=>({name:i+'.txt',mimeType:'text/plain',buffer:Buffer.from('x')})));await page.getByText('Select up to 10 nonempty files, 20 MiB each and 40 MiB total.',{exact:true}).waitFor();
 assert.equal((await state()).entries.length,5);
 const original=page.waitForEvent('download');await page.getByRole('link',{name:'Download original'}).first().click();assert.ok((await original).suggestedFilename().length>4);
 console.log('PASS paused note, camera/file inputs, cancel and limit errors, original download; timer unchanged');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}));});
 await ctx.setOffline(true);await page.reload();await page.getByText('SC 1748',{exact:true}).waitFor();s=await state();assert.equal(s.entries.length,5);assert.ok(s.entries[0].blob.size>0);assert.equal(s.entries[2].blob.size,image.length);await click('Add Note');await page.locator('#note-text').fill('Captured offline');await click('Save note');await saved();await page.reload();await page.getByText('Captured offline',{exact:true}).waitFor();console.log('PASS offline shell reload, IndexedDB audio/photo and new text persistence');
 await ctx.setOffline(false);await click('Resume');await click('Leave site');await click('Back at shop');await page.locator('.entry h4',{hasText:'Checkpoint'}).first().waitFor();s=await state();assert.equal(s.active.type,'shop');assert.equal(s.entries.at(-1).kind,'checkpoint');assert.equal(await page.locator('#dialog[open]').count(),0);
 console.log('PASS back at shop: checkpoint logged, clock keeps running, no popup');
 await click('Complete Job');await click('Confirm');await page.getByText('Completed',{exact:true}).waitFor();assert.equal((await state()).active,null);assert.equal(await page.locator('#complete').count(),0);
 await click('Export');await page.getByText('Export report',{exact:true}).waitFor();
 for(const [label,extension] of [['Markdown','.md'],['JSON','.json'],['CSV','.csv']]){const download=page.waitForEvent('download');await click(label);const d=await download;assert.ok(d.suggestedFilename().endsWith(extension));if(label==='JSON'){const path=await d.path();const {readFile}=await import('node:fs/promises');const r=JSON.parse(await readFile(path,'utf8'));assert.equal(r.entries.length,7);assert.equal(r.context.title,'SC 1748');assert.ok(r.warnings.some(w=>w.includes('transcription not configured')));}}
 console.log('PASS explicit completion and scoped MD/JSON/CSV downloads');
 await click('Home');await click('Daily Work');await click('Start shift');await click('Add Note');await page.locator('#note-text').fill('Synthetic daily task');await click('Save note');await saved();assert.equal((await state()).contexts.length,2);
 // A stale tab must not overwrite a newer durable save.
 const stale=await ctx.newPage();await stale.goto('http://127.0.0.1:8765/');await stale.getByText('Synthetic daily task',{exact:true}).waitFor();await click('Add Note');await page.locator('#note-text').fill('Newer tab note');await click('Save note');await saved();await stale.getByRole('button',{name:'Add Note',exact:true}).click();await stale.locator('#note-text').fill('Stale attempted note');await stale.getByRole('button',{name:'Save note',exact:true}).click();await stale.getByText('Another tab changed the log. Reload before continuing.',{exact:true}).waitFor();assert.ok((await state()).entries.some(e=>e.text==='Newer tab note'));assert.ok(!(await state()).entries.some(e=>e.text==='Stale attempted note'));console.log('PASS daily mode and stale-tab overwrite protection');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.screenshot({path:'/tmp/worklog-spike-mobile.png',fullPage:true});
 // Layout: longest SC number, every view, narrow phone to desktop.
 await click('Service Call');await page.locator('#nav-timeline').click();await click('New');assert.equal(await page.locator('#dialog button').count(),2);await click('Close');await page.locator('.job-row').filter({hasText:'SC 1748'}).click();await page.getByRole('heading',{name:'SC 1748'}).waitFor();console.log('PASS New popup has no list; tapping a row opens the call');await click('Change SC');await page.locator('#sc-input').fill('SC 1234567890123456');await click('Open service call');
 for(const width of [320,390,844,900,1366]){await page.setViewportSize({width,height:844});
  for(const view of ['home','timeline','analytics','reports']){await page.locator('#nav-'+view).click();
   const bad=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,small:[...document.querySelectorAll('button,a[download]')].filter(el=>el.offsetParent||el.closest('nav')).map(el=>[el.textContent.trim(),el.getBoundingClientRect()]).filter(([,r])=>r.width&&(r.height<44||r.width<44)).map(([t])=>t)}));
   assert.deepEqual(bad,{overflow:false,small:[]},width+'px '+view);}}
 await page.locator('#nav-home').click();await page.locator('#note').focus();await page.keyboard.press('Enter');await page.locator('#note-text').fill('Keyboard note');await click('Save note');await saved();
 await page.locator('#outbound').focus();await page.keyboard.press('Shift+Tab');assert.notEqual(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'none');
 assert.deepEqual(errors,[]);console.log('PASS 320-1366px: no horizontal overflow, 44px targets, visible focus, no uncaught page errors');
 // Explicit microphone denial in a separate isolated browser origin context.
 const denied=await browser.newContext({permissions:[]});await denied.addInitScript(()=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('Synthetic denial','NotAllowedError'));});const p=await denied.newPage();await p.goto('http://127.0.0.1:8765/');await p.getByRole('button',{name:'Start shift',exact:true}).click();await p.getByRole('button',{name:'Record voice note',exact:true}).click();await p.getByText('Microphone unavailable: Synthetic denial',{exact:true}).waitFor();await p.getByRole('button',{name:'Add Note',exact:true}).click();await p.locator('#note-text').fill('Fallback');await p.getByRole('button',{name:'Save note',exact:true}).click();await p.getByRole('status').getByText('Saved on this device · no cloud sync').waitFor();console.log('PASS simulated permission denial and typed fallback');
}finally{await browser?.close();server.kill();await once(server,'exit').catch(()=>{});}
