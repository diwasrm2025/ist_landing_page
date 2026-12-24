import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser} from '../../workflow/tools/browser.mjs';
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4181,strictPort:true}});
let browser; const results=[];
try {
 browser=await openBrowser();
 await mkdir('react-site/validation/explorer-flow',{recursive:true});
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390,320]) {
  await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
  for(const route of ['/national','/international','/trichy','/chennai']) {
   await browser.navigate('http://127.0.0.1:4181'+route);
   await browser.evaluate('document.fonts.ready');
   if(route==='/national'||route==='/international') {
    assert.equal(await browser.evaluate('document.querySelectorAll(".college-accordion").length'),7);
    assert.equal(await browser.evaluate('document.querySelectorAll(".department-courses .programme-result").length'),78);
    await browser.evaluate('document.querySelector(".college-accordion > summary").click(); document.querySelector(".department-accordion > summary").click()');
    assert.equal(await browser.evaluate('document.querySelector(".college-accordion").open && document.querySelector(".department-accordion").open'),true);
    assert.equal(await browser.evaluate('document.querySelectorAll(".programme-result > p").length'),0);
    assert.equal(await browser.evaluate('[...document.querySelectorAll(".course-row-actions a")].every(a=>a.href==="https://registration.srmtrichy.edu.in/")'),true);
    await browser.evaluate('document.querySelector(".course-row-actions button").click()');
    assert.equal(await browser.evaluate('!!document.querySelector("dialog[open]")'),true);
    assert.equal(await browser.evaluate('[...document.querySelectorAll("dialog [role=tab]")].some(t=>t.textContent==="Overview")'),false);
    await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
    await browser.evaluate('document.querySelector(".college-accordion").scrollIntoView({behavior:"instant",block:"center"})');
   } else {
    assert.equal(await browser.evaluate('[...document.querySelectorAll(".institution-card")].every(c=>c.querySelectorAll(".institution-actions a").length===2)'),true);
    await browser.evaluate('document.querySelector(".institution-card").scrollIntoView({behavior:"instant",block:"center"})');
   }
   assert.equal(await browser.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true,route+' '+width);
   if(width!==320) {const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(`react-site/validation/explorer-flow/${route.slice(1)}-${width}.png`,Buffer.from(shot.data,'base64'));}
   results.push({route,width,passed:true});
  }
 }
 await writeFile('react-site/validation/explorer-flow/results.json',JSON.stringify(results,null,2));
 console.log(JSON.stringify(results));
} finally {await browser?.close(); await server.httpServer.close();}
