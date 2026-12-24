import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
const output='react-site/validation/homepage-revamp';await mkdir(output,{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4187,strictPort:true}});let browser;const results=[];
try {
 browser=await openBrowser();await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,1080,860,390,320]){
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1100,deviceScaleFactor:1,mobile:width<500});
 const innerDimensions=[];
 for(const route of ['/','/national','/international','/trichy','/chennai']){
 await browser.navigate('http://127.0.0.1:4187'+route);await until(()=>browser.evaluate('!document.querySelector(".section-loading")'),'lazy content');await browser.evaluate('document.fonts.ready');
 await browser.evaluate('Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode().catch(()=>null)}))');
 const state=await browser.evaluate(`(()=>{const hero=document.querySelector('[data-hero-layout]'),photo=hero.querySelector('.hero-single-photo'),rect=photo.getBoundingClientRect();return {images:hero.querySelectorAll('img').length,layout:hero.dataset.heroLayout,photo:{width:rect.width,height:rect.height},h1:document.querySelectorAll('main h1').length,overflow:document.documentElement.scrollWidth>innerWidth+1,brokenImages:[...document.images].filter(i=>!i.naturalWidth).length,missingHashes:[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(h.slice(1)))}})()`);
 assert.equal(state.images,1);assert.equal(state.h1,1);assert.equal(state.overflow,false,route+' '+width);assert.equal(state.brokenImages,0);assert.deepEqual(state.missingHashes,[]);
 assert.equal(state.layout,route==='/'?'cinematic':'standard');if(route!=='/')innerDimensions.push(state.photo);
 if(route==='/') {assert.equal(await browser.evaluate('document.querySelectorAll(".home-benefit-card").length'),3);assert.equal(await browser.evaluate('[...document.querySelectorAll(".home-benefit-card")].every(a=>a.href==="https://registration.srmtrichy.edu.in/")'),true);}
 if(['/national','/international'].includes(route)) {
 assert.equal(await browser.evaluate('document.querySelectorAll(".experience-card").length'),3);
 assert.equal(await browser.evaluate('[...document.querySelectorAll(".experience-card")].every(c=>c.querySelectorAll("img").length===1&&!!document.querySelector(c.getAttribute("href")))'),true);
 const columns=await browser.evaluate('getComputedStyle(document.querySelector(".experience-cards")).gridTemplateColumns.split(" ").length');assert.equal(columns,width>860?3:width>560?2:1);
 if(width>860){const heights=await browser.evaluate('[...document.querySelectorAll(".experience-card")].map(c=>c.getBoundingClientRect().height)');assert.ok(Math.max(...heights)-Math.min(...heights)<1);}
 if(route==='/international') {assert.equal(await browser.evaluate('!!document.getElementById("eligibility")'),false);assert.equal(await browser.evaluate('document.body.textContent.includes("Eligibility & Qualification Guidance")'),false);}
 await browser.evaluate('document.querySelector(".college-accordion summary").click();document.querySelector(".department-accordion summary").click();document.querySelector(".course-row-actions button").click()');
 assert.equal(await browser.evaluate('!!document.querySelector("dialog[open]")'),true);assert.equal(await browser.evaluate('document.querySelector("dialog").textContent.includes("Eligibility")'),true);await browser.evaluate('document.querySelector(".dialog-close").click()');
 }
 if(['/', '/national','/international'].includes(route)){
 assert.equal(await browser.evaluate('document.querySelectorAll(".map-institution-card img").length'),0);
 assert.equal(await browser.evaluate('[...document.querySelectorAll(".map-institution-card")].every(c=>!!c.querySelector("h4")&&c.querySelectorAll("a").length===2)'),true);
 const map=await browser.evaluate(`(()=>{const map=document.querySelector('.map-stage').getBoundingClientRect(),panel=document.querySelector('.map-institutions').getBoundingClientRect();const buttons=[...document.querySelectorAll('.map-institution-actions a')].map(a=>({w:a.getBoundingClientRect().width,h:a.getBoundingClientRect().height}));return {left:map.height,right:panel.height,mapWidth:map.width,panelWidth:panel.width,buttons};})()`);
 assert.ok(map.buttons.every(b=>Math.abs(b.h-44)<1));assert.ok(Math.max(...map.buttons.map(b=>b.w))-Math.min(...map.buttons.map(b=>b.w))<1);
 if(width>860){assert.ok(Math.abs(map.left-map.right)<1);assert.ok(map.left>=750);assert.ok(map.mapWidth>map.panelWidth);}
 await browser.evaluate('document.querySelector(".map-city-controls button:last-child").click()');assert.equal(await browser.evaluate('document.querySelectorAll(".map-institution-card").length'),8);
 await browser.evaluate('document.querySelector(".india .zoom").click();document.querySelector(".pins g[aria-label=Trichy]").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))');assert.equal(await browser.evaluate('document.querySelectorAll(".map-institution-card").length'),7);
 }
 if([1440,390].includes(width)){
 const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+(route.slice(1)||'home')+'-hero-'+width+'.png',Buffer.from(shot.data,'base64'));
 if(route==='/')for(const [selector,name] of [['.home-benefits','benefits'],['.india','map']]){await browser.evaluate(`document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'center'})`);const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+name+'-'+width+'.png',Buffer.from(shot.data,'base64'));}
 if(route==='/national'){await browser.evaluate('document.querySelector(".student-experience").scrollIntoView({behavior:"instant"})');const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/experience-'+width+'.png',Buffer.from(shot.data,'base64'));}
 }
 results.push({route,width,...state});console.log(route,width,'pass');
 }
 const heights=innerDimensions.map(p=>p.height);assert.ok(Math.max(...heights)-Math.min(...heights)<1,'Shared inner image height');
 }
 const errors=browser.events.filter(e=>e.method==='Runtime.exceptionThrown').map(e=>e.params);assert.deepEqual(errors,[]);
 await writeFile(output+'/results.json',JSON.stringify({results,runtimeErrors:errors},null,2));console.log('25 combinations pass: single/shared heroes, three cards, benefits, text-only institutions, uniform buttons, matched map heights, eligibility removal, links, assets and overflow.');
}finally{await browser?.close();await server.httpServer.close();}
