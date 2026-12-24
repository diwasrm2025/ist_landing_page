import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
const output='react-site/validation/reference-flow';await mkdir(output,{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4186,strictPort:true}});let browser;const results=[];
try{
 browser=await openBrowser();await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,860,390,320]){
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
 for(const route of ['/','/national','/international','/trichy','/chennai']){
 await browser.navigate('http://127.0.0.1:4186'+route);await until(()=>browser.evaluate('!document.querySelector(".section-loading")'),'lazy content');await browser.evaluate('document.fonts.ready');
 await browser.evaluate('Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode().catch(()=>null)}))');
 const state=await browser.evaluate(`(()=>{const media=document.querySelector('[data-hero-images]'),word=media.querySelector('.hero-outline'),m=media.getBoundingClientRect(),w=word.getBoundingClientRect();return {images:media.querySelectorAll('.hero-photo img').length,solid:media.querySelectorAll('.hero-letter--solid').length,filledLetter:media.querySelector('.hero-letter--solid').textContent,wordDirection:getComputedStyle(word).writingMode,outlineInside:w.left>=m.left-1&&w.right<=m.right+1&&w.top>=m.top-1&&w.bottom<=m.bottom+1,fontSize:parseFloat(getComputedStyle(document.querySelector('main h1')).fontSize),bodySize:parseFloat(getComputedStyle(document.body).fontSize),overflow:document.documentElement.scrollWidth>innerWidth+1,brokenImages:[...document.images].filter(i=>!i.naturalWidth).length,missingHashes:[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(h.slice(1)))}})()`);
 assert.equal(state.images,['/international','/chennai'].includes(route)?2:3);assert.equal(state.solid,1);assert.equal(state.wordDirection,'vertical-rl');assert.equal(state.outlineInside,true,route+' '+width);assert.equal(state.overflow,false);assert.equal(state.brokenImages,0);assert.deepEqual(state.missingHashes,[]);
 if(route==='/')assert.equal(await browser.evaluate('document.querySelector(".marquee").previousElementSibling.classList.contains("hero")'),true);
 results.push({width,route,...state});
 if([1440,390].includes(width)){const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+(route.slice(1)||'home')+'-'+width+'.png',Buffer.from(shot.data,'base64'));}
 if(route==='/'&&width===1440){await browser.evaluate('document.getElementById("numbers").scrollIntoView({behavior:"instant"})');const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/home-flow-1440.png',Buffer.from(shot.data,'base64'));}
 }
 assert.equal(new Set(results.filter(r=>r.width===width).map(r=>r.fontSize)).size,1,'Heading sizes match across all five pages');
 }
 assert.equal(browser.events.filter(e=>e.method==='Runtime.exceptionThrown').length,0);
 await writeFile(output+'/results.json',JSON.stringify(results,null,2));console.log('20 route/viewport checks pass: image counts, one solid letter, contained vertical overlays, matching H1 scale, assets, anchors, home flow and overflow.');
}finally{await browser?.close();await server.httpServer.close();}
