import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});
let browser;
try {
  for(let i=0;i<50;i++){
    try{if((await fetch('http://127.0.0.1:8765')).ok)break}catch{}
    if(i===49)throw Error('Static preview did not start');
    await new Promise(r=>setTimeout(r,100));
  }
  browser=await chromium.launch({headless:true});
  for(const width of [1440,768,375,320]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:8765');
    await page.waitForFunction(()=>document.querySelectorAll('.project').length===3&&!document.querySelector('#noise').disabled);
    const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,portrait:document.querySelector('.photo img').naturalWidth}));
    assert.ok(layout.scroll<=layout.width, 'Horizontal overflow at '+width);
    assert.ok(layout.portrait>0,'Portrait failed to load');
    assert.match(await page.locator('#engine-status').textContent(),/Rust \/ WebAssembly/);
    const before=await page.locator('#slope').textContent();
    await page.locator('#outlier').check();
    assert.equal(await page.locator('#count').textContent(),'25');
    assert.notEqual(await page.locator('#slope').textContent(),before);
    await page.locator('#reset').click();
    assert.equal(await page.locator('#count').textContent(),'24');
    assert.equal(await page.locator('#slope').textContent(),before);
    assert.deepEqual(errors,[]);
    await page.close();
  }
  const fallback=await browser.newPage();
  await fallback.route('**/engine.wasm',r=>r.abort());
  await fallback.goto('http://127.0.0.1:8765');
  await fallback.waitForFunction(()=>!document.querySelector('#noise').disabled);
  assert.match(await fallback.locator('#engine-status').textContent(),/JavaScript fallback/);
  assert.equal(await fallback.locator('#count').textContent(),'24');
  await fallback.close();
  console.log('Browser smoke tests passed: 4 viewport widths, compiled WASM, outlier/reset, and fallback.');
} finally {await browser?.close();server.kill()}
