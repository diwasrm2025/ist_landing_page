import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
const output='react-site/validation/premium';await mkdir(output+'/downloads',{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4185,strictPort:true}});
let browser;const results=[];
try {
 browser=await openBrowser();const evaluate=browser.evaluate;
 await browser.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:resolve(output+'/downloads')});
 const tick=()=>evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
 const click=async selector=>{await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);await tick();};
 const setValue=async(selector,value)=>{await evaluate(`(()=>{const input=document.querySelector(${JSON.stringify(selector)});const proto=input.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(input,${JSON.stringify(value)});input.dispatchEvent(new Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));})()`);await tick();};
 const navigate=async route=>{await browser.navigate('http://127.0.0.1:4185'+route);await until(()=>evaluate('!document.querySelector(".section-loading")'),'lazy content');await tick();};
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390]) {
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
 for(const route of ['/national','/international']) {
  await navigate(route);
  for(const id of ['advantages','programmes','process','documents','heritage']) {
   await evaluate(`document.getElementById('${id}').scrollIntoView({behavior:'instant'})`);await tick();
   assert.equal(await evaluate(`document.querySelector('.section-navigation-links a[aria-current]')?.getAttribute('href')`),'#'+id);
   const geometry=await evaluate(`(()=>{const nav=document.querySelector('.section-navigation').getBoundingClientRect();const title=document.querySelector('#${id} h2').getBoundingClientRect();return {top:nav.top,bottom:nav.bottom,titleTop:title.top,sticky:getComputedStyle(document.querySelector('.section-navigation')).position};})()`);
   assert.equal(geometry.sticky,'sticky');assert.ok(geometry.titleTop>=geometry.bottom-1,JSON.stringify({route,width,id,geometry}));
  }
  await click('.college-accordion > summary');await click('.department-accordion > summary');
  assert.equal(await evaluate('document.querySelector(".college-accordion").open && document.querySelector(".department-accordion").open'),true);
  await click('.course-row-actions button');assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),true);
  await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab'});
  assert.equal(await evaluate('document.querySelector("dialog").contains(document.activeElement)'),true);
  await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await tick();
  assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),false);
  await setValue('#programme-search','Physiotherapy');assert.ok(await evaluate('document.querySelectorAll(".programme-result").length')>0);
  await click('.reset-filters');assert.equal(await evaluate('document.querySelectorAll(".programme-result").length'),78);
  for(let step=0;step<6;step++) {await click('#application-step-'+step);assert.equal(await evaluate(`document.querySelector('#application-step-${step}').getAttribute('aria-selected')`),'true');const href=await evaluate(`document.querySelector('#application-panel-${step} .application-action').getAttribute('href')`);if(href.startsWith('#'))assert.equal(await evaluate(`!!document.querySelector('${href}')`),true);}
  await click('#application-step-0');await evaluate('document.getElementById("application-step-0").focus()');
  await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'End',code:'End'});await tick();assert.equal(await evaluate('document.activeElement.id'),'application-step-5');
  const max=route==='/national'?4:5;
  assert.equal(await evaluate('document.querySelectorAll(".document-items input").length'),max);
  await click('.document-items input');await click('.document-items label:nth-child(2) input');
  assert.equal(await evaluate('document.querySelector(".document-checklist progress").value'),2);
  await click('.document-checklist > button');
  const filename=route==='/national'?'srm-national-document-checklist.txt':'srm-international-document-checklist.txt';
  await until(async()=>{try{return (await readFile(output+'/downloads/'+filename,'utf8')).includes('[x]');}catch{return false;}},'checklist download');
  const download=await readFile(output+'/downloads/'+filename,'utf8');assert.equal(download.split('[x]').length-1,2);assert.ok(download.includes('Personal preparation checklist.'));
  await click('.destination-card');assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),true);await click('.dialog-close');
  await click('.admissions-faq-section details summary');assert.equal(await evaluate('document.querySelector(".admissions-faq-section details").open'),true);
  await click('.map-city-controls button:last-child');assert.equal(await evaluate('document.querySelectorAll(".map-institution-card").length'),8);
  await click('.india .zoom');await evaluate('document.querySelector(".pins g[aria-label=Trichy]").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))');await tick();assert.equal(await evaluate('document.querySelectorAll(".map-institution-card").length'),7);
  assert.equal(await evaluate('document.querySelector(".india").textContent.toLowerCase().includes("airport")'),false);
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".hero-media img")).animationName'),'none');
  assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true);
  results.push({route,width,stickyNav:true,programmeFilters:true,dialogFocus:true,steps:true,checklistDownload:true,faq:true,map:true,reducedMotion:true});
 }
 for(const route of ['/trichy','/chennai']) {
  await navigate(route);assert.equal(await evaluate('document.querySelectorAll(".institution-card").length'),route==='/trichy'?7:6);
  await setValue('#institution-search','no-such-institution');assert.equal(await evaluate('document.querySelectorAll(".institution-card").length'),0);
  await click('.empty-state button');await click('#institutions-tab-mambalam');assert.equal(await evaluate('document.querySelectorAll(".institution-card").length'),2);
  assert.equal(await evaluate('[...document.querySelectorAll(".institution-card")].every(c=>c.querySelectorAll(".institution-actions a").length===2)'),true);
  await click('.gallery-controls button:last-child');await click('.campus-photo');assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),true);await click('.dialog-close');
  results.push({route,width,institutionFilters:true,locationTabs:true,actions:true,gallery:true});
 }
 await navigate('/');
 if(width===390) {await click('.burger');assert.equal(await evaluate('document.querySelector(".burger").getAttribute("aria-expanded")'),'true');await click('#menu .institution-trigger');await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate('document.querySelector(".burger").getAttribute("aria-expanded")'),'false');}
 await navigate('/national#documents');await until(()=>evaluate('document.activeElement.id==="documents"'),'direct checklist hash');
 await navigate('/national#programmes');await until(()=>evaluate('document.activeElement.id==="programmes"'),'lazy course deep link');
 await navigate('/not-a-page');assert.equal(await evaluate('document.querySelector("h1").textContent'),'Page not found');
 results.push({width,header:true,deepLinks:true,notFound:true});
 }
 // Normal-motion entrance, photo reel and existing visible-only application timer.
 await browser.send('Emulation.setDeviceMetricsOverride',{width:1440,height:1100,deviceScaleFactor:1,mobile:false});
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await navigate('/national');
 assert.equal(await evaluate('getComputedStyle(document.querySelector(".hero-media img")).animationName'),'premium-image-in');
 assert.equal(await evaluate('getComputedStyle(document.querySelector(".experience-track")).animationName'),'experience-reel');
 await click('.experience-gallery-footer button');assert.equal(await evaluate('getComputedStyle(document.querySelector(".experience-track")).animationPlayState'),'paused');
 await click('.experience-gallery-footer button');
 await evaluate('document.activeElement.blur();document.querySelector("#process").scrollIntoView({behavior:"instant"})');
 await browser.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:1,y:1});await tick();
 const before=await evaluate('document.querySelector(".application-step-list [aria-selected=true]").id');
 await evaluate('new Promise(r=>setTimeout(r,8350))');
 assert.notEqual(await evaluate('document.querySelector(".application-step-list [aria-selected=true]").id'),before);
 await click('.application-autoplay-controls button');assert.equal(await evaluate('document.querySelector(".application-autoplay-controls button").getAttribute("aria-pressed")'),'false');
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await tick();assert.equal(await evaluate('getComputedStyle(document.querySelector(".experience-track")).animationName'),'none');
 const errors=browser.events.filter(event=>event.method==='Runtime.exceptionThrown').map(event=>event.params);
 assert.equal(errors.length,0,JSON.stringify(errors));
 const localErrors=browser.events.filter(event=>event.method==='Network.responseReceived'&&event.params.response.url.startsWith('http://127.0.0.1:4185')&&event.params.response.status>=400).map(event=>event.params.response.url);
 assert.deepEqual(localErrors,[]);
 await writeFile(output+'/interaction-results.json',JSON.stringify({results,normalMotion:true,autoplay:true,localAssetErrors:localErrors,runtimeErrors:errors},null,2));console.log('Interaction checks pass: sticky nav, filtering, modals, checklists/downloads, application steps/timer, map, galleries, menu, deep links, 404, motion and local assets.');
} finally {await browser?.close();await server.httpServer.close();}
