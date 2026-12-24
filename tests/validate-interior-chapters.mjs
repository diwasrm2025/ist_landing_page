import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser} from '../../workflow/tools/browser.mjs';
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4182,strictPort:true}});
let browser;const results=[];
try {
 browser=await openBrowser();await mkdir('react-site/validation/interior-chapters',{recursive:true});
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,860,390,320]) {
  await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
  for(const route of ['/national','/international','/trichy','/chennai']) {
   await browser.navigate('http://127.0.0.1:4182'+route);await browser.evaluate('document.fonts.ready');
   assert.equal(await browser.evaluate('[...document.querySelectorAll(".interior-section-nav a")].every(a=>document.querySelector(a.getAttribute("href")))'),true);
   assert.equal(await browser.evaluate('document.querySelectorAll(".interior-section-nav-shell").length'),1);
   assert.equal(await browser.evaluate('[...document.querySelectorAll(".interior-section-nav a")].every(a=>a.getBoundingClientRect().width>0&&a.getBoundingClientRect().height>0)'),true);
   const gallery=await browser.evaluate('!!document.querySelector(".experience-gallery")');
   if(gallery) {
    assert.equal(await browser.evaluate('document.querySelector(".experience-image-group").children.length'),3);
    assert.equal(await browser.evaluate('getComputedStyle(document.querySelector(".experience-track")).animationName'),'none');
    if(width===1440)assert.equal(await browser.evaluate('document.querySelector(".experience-gallery").getBoundingClientRect().left>document.querySelector(".student-experience-copy").getBoundingClientRect().left'),true);
    await browser.evaluate('document.querySelector(".experience-gallery").scrollIntoView({block:"center",behavior:"instant"})');
    await browser.evaluate('Promise.all([...document.querySelectorAll(".experience-gallery img")].map(img=>img.decode()))');
    if(route==='/national'&&[1440,390].includes(width)){const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(`react-site/validation/interior-chapters/gallery-${width}.png`,Buffer.from(shot.data,'base64'));}
   }
   assert.equal(await browser.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true,route+' '+width);
   if(route==='/national'&&[1440,390].includes(width)) {
    await browser.evaluate('document.querySelector(".interior-section-nav-shell").scrollIntoView({block:"center",behavior:"instant"})');
    const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(`react-site/validation/interior-chapters/navigation-${width}.png`,Buffer.from(shot.data,'base64'));
   }
   results.push({width,route,gallery,passed:true});
  }
 }
 await browser.navigate('http://127.0.0.1:4182/national');
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await browser.evaluate('document.querySelector(".experience-gallery").scrollIntoView({behavior:"instant"})');
 await browser.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:1,y:1});
 assert.equal(await browser.evaluate('getComputedStyle(document.querySelector(".experience-track")).animationName'),'experience-reel');
 const first=await browser.evaluate('getComputedStyle(document.querySelector(".experience-track")).transform');
 await browser.evaluate('new Promise(r=>setTimeout(r,150))');
 assert.notEqual(await browser.evaluate('getComputedStyle(document.querySelector(".experience-track")).transform'),first);
 await browser.evaluate('document.querySelector(".experience-gallery-footer button").click()');
 assert.equal(await browser.evaluate('document.querySelector(".experience-gallery-footer button").getAttribute("aria-pressed")'),'true');
 assert.equal(await browser.evaluate('getComputedStyle(document.querySelector(".experience-track")).animationPlayState'),'paused');
 await browser.evaluate('document.querySelector(".experience-gallery-footer button").click();document.activeElement.blur()');
 assert.equal(await browser.evaluate('getComputedStyle(document.querySelector(".experience-track")).animationPlayState'),'running');
 assert.equal(browser.events.filter(e=>e.method==='Runtime.exceptionThrown').length,0);
 await writeFile('react-site/validation/interior-chapters/results.json',JSON.stringify({results,motion:true,pauseResume:true,runtimeErrors:0},null,2));console.log('16 route/viewport checks pass; autoplay, pause/resume, reduced motion, image decode and runtime checks pass.');
}finally{await browser?.close();await server.httpServer.close();}
