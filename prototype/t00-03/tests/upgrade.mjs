// Saves synthetic records with the previous prototype, serves this version on the same origin, and compares every byte.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {spawn,execSync} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
const {chromium}=createRequire(import.meta.url)('playwright');
const here=new URL('..',import.meta.url).pathname,base=process.env.BASE_REF||'0d65552',tmp=mkdtempSync(tmpdir()+'/worklog-old-');
execSync(`git archive ${base} prototype/t00-03 | tar x -C "${tmp}"`,{cwd:execSync('git rev-parse --show-toplevel',{cwd:here}).toString().trim()});
const serve=async cwd=>{const s=spawn('python',['-m','http.server','8766','--bind','127.0.0.1'],{cwd,stdio:'ignore'});for(let i=0;i<40;i++){try{if((await fetch('http://127.0.0.1:8766/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}return s;};
const stop=async s=>{s.kill();await once(s,'exit').catch(()=>{});};
let server=await serve(tmp+'/prototype/t00-03'),browser;
const dump=page=>page.evaluate(async()=>{const {openDB,read}=await import('./db.js');const s=await read(await openDB());for(const e of s.entries)if(e.blob)e.blob=[...new Uint8Array(await e.blob.arrayBuffer())];return s;});
try{
 browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
 const ctx=await browser.newContext({viewport:{width:390,height:844},permissions:['microphone']}),page=await ctx.newPage();
 const click=n=>page.getByRole('button',{name:n,exact:true}).click(),saved=()=>page.getByText('Saved on this device · no cloud sync',{exact:true}).waitFor();
 await page.goto('http://127.0.0.1:8766/');await page.evaluate(()=>navigator.serviceWorker.ready);
 await click('Service Call');await click('Enter SC number');await page.fill('#sc-input','SC 1748');await click('Open service call');await click('Leave shop');await click('Arrive on site');
 await click('Record voice note');await page.waitForTimeout(1200);await click('Stop recording');await saved();
 const [chooser]=await Promise.all([page.waitForEvent('filechooser'),click('Add Files')]);await chooser.setFiles({name:'fixture.txt',mimeType:'text/plain',buffer:Buffer.from('synthetic fixture')});await page.getByText('Attachments saved on this device').waitFor();
 await click('Pause Job');await click('Waiting for parts');
 const before=await dump(page);assert.equal(before.entries.length,2);assert.ok(before.entries[0].blob.length>0);
 await stop(server);server=await serve(here);
 await page.reload();await page.evaluate(async()=>(await navigator.serviceWorker.ready).update());
 let keys='';for(let i=0;i<100&&keys!=='worklog-t00-03-v6';i++){await page.waitForTimeout(100);keys=await page.evaluate(async()=>(await caches.keys()).join());}
 assert.equal(keys,'worklog-t00-03-v6');await page.reload();await page.locator('.company-logo').waitFor();
 assert.ok(await page.locator('.company-logo').evaluate(i=>i.naturalWidth===196&&i.naturalHeight===64));
 assert.deepEqual(await dump(page),before);await page.getByText('Paused · Waiting for parts',{exact:true}).waitFor();
 console.log('PASS upgrade from '+base+': same origin, state and '+before.entries.length+' blobs byte-identical, paused timer intact, only v6 cache remains');
 await ctx.setOffline(true);await page.reload();await page.locator('.company-logo').waitFor();await page.evaluate(()=>document.fonts.ready);
 assert.ok(await page.evaluate(()=>[...document.fonts].some(f=>f.family.includes('Archivo')&&f.status==='loaded')));
 await click('Add Note');await page.fill('#note-text','After upgrade, offline');await click('Save note');await saved();assert.equal((await dump(page)).entries.length,3);
 console.log('PASS offline reload with logo and local font; new note saved beside old records');
}finally{await browser?.close();await stop(server);rmSync(tmp,{recursive:true,force:true});}
