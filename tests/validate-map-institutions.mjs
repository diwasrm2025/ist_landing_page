import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser} from '../../workflow/tools/browser.mjs';
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4183,strictPort:true}});let browser;const results=[];
try {
 browser=await openBrowser();await mkdir('react-site/validation/map-institutions',{recursive:true});
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390,320]) {
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
 for(const route of ['/','/national','/international']) {
 await browser.navigate('http://127.0.0.1:4183'+route);await browser.evaluate('document.fonts.ready');
 const check=expression=>browser.evaluate(expression);
 assert.equal(await check('document.querySelectorAll(".map-institution-card").length'),7);
 assert.equal(await check('document.querySelector(".india").textContent.toLowerCase().includes("airport")'),false);
 assert.equal(await check('[...document.querySelectorAll(".india a")].some(a=>a.href.includes("maps/dir"))'),false);
 await check('document.querySelector(".map-city-controls button:last-child").click()');
 assert.equal(await check('document.querySelectorAll(".map-institution-card").length'),8);
 assert.equal(await check('document.querySelector(".map-city-controls button:last-child").getAttribute("aria-pressed")'),'true');
 await check('document.querySelector(".india .zoom").click()');
 assert.equal(await check('document.querySelector(".india").classList.contains("zoomed")'),true);
 await check('document.querySelector(".india .pins g[aria-label=Trichy]").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))');
 assert.equal(await check('document.querySelectorAll(".map-institution-card").length'),7);
 assert.equal(await check('[...document.querySelectorAll(".map-institution-card")].every(c=>c.querySelectorAll("a").length===2 && c.getBoundingClientRect().height<240)'),true);
 assert.equal(await check('document.documentElement.scrollWidth<=innerWidth+1'),true);
 if(width===1440)assert.equal(await check('document.querySelector(".map-institutions").getBoundingClientRect().left>document.querySelector(".india > div:first-child").getBoundingClientRect().left'),true);
 await check('document.querySelector(".india").scrollIntoView({block:"center",behavior:"instant"})');
 await check('Promise.all([...document.querySelectorAll(".map-institution-card img")].map(img=>{img.loading="eager";return img.decode();}))');
 if(route==='/national'&&width!==320){const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(`react-site/validation/map-institutions/map-${width}.png`,Buffer.from(shot.data,'base64'));}
 results.push({route,width,passed:true});
 }
 }
 assert.equal(browser.events.filter(e=>e.method==='Runtime.exceptionThrown').length,0);
 await writeFile('react-site/validation/map-institutions/results.json',JSON.stringify(results,null,2));console.log('9 route/viewport checks pass; city switching, zoom, keyboard pins, links, image decoding, no airport directions and no horizontal overflow.');
} finally {await browser?.close();await server.httpServer.close();}
