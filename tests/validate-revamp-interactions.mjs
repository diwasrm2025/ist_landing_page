import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
const output='react-site/validation/homepage-revamp';await mkdir(output,{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4188,strictPort:true}});let browser;const results=[];
try{
 browser=await openBrowser();const evaluate=browser.evaluate;const tick=()=>evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
 const click=async selector=>{await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);await tick();};
 const nav=async path=>{await browser.navigate('http://127.0.0.1:4188'+path);await until(()=>evaluate('!document.querySelector(".section-loading")'),'lazy content');};
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390]){
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1100,deviceScaleFactor:1,mobile:width<500});
 for(const path of ['/national','/international']){
 await nav(path);await click('.college-accordion summary');await click('.department-accordion summary');await click('.course-row-actions button');
 assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),true);
 await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab'});assert.equal(await evaluate('document.querySelector("dialog").contains(document.activeElement)'),true);
 await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),false);
 for(let i=0;i<6;i++){await click('#application-step-'+i);const href=await evaluate(`document.querySelector('#application-panel-${i} .application-action').getAttribute('href')`);if(href.startsWith('#'))assert.equal(await evaluate(`!!document.querySelector('${href}')`),true);}
 const thirdHref=await evaluate('document.querySelector("#application-panel-2 .application-action").getAttribute("href")');assert.equal(thirdHref,path==='/international'?'#programmes':'#who');
 await click('.document-items input');assert.equal(await evaluate('document.querySelector(".document-checklist progress").value'),1);
 await click('.destination-card');assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),true);await click('.dialog-close');
 await click('.gallery-controls button:last-child');await click('.campus-photo');assert.equal(await evaluate('!!document.querySelector("dialog[open]")'),true);await click('.dialog-close');
 await click('.map-city-controls button:last-child');assert.equal(await evaluate('document.querySelectorAll(".map-institution-card").length'),8);assert.equal(await evaluate('document.querySelectorAll(".map-institution-card img").length'),0);
 assert.equal(await evaluate('getComputedStyle(document.querySelector(".hero-single-photo img")).animationName'),'none');
 assert.equal(await evaluate('[...document.querySelectorAll(".experience-card")].every(c=>getComputedStyle(c).transitionDuration==="0s")'),true);
 results.push({path,width,courseEligibility:true,applicationSteps:true,checklist:true,modals:true,gallery:true,cities:true,reducedMotion:true});
 }
 await nav('/');if(width===390){await click('.burger');assert.equal(await evaluate('document.querySelector(".burger").getAttribute("aria-expanded")'),'true');await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate('document.querySelector(".burger").getAttribute("aria-expanded")'),'false');}
 await evaluate('document.querySelector(".home-benefit-card").focus()');assert.equal(await evaluate('document.activeElement.classList.contains("home-benefit-card")'),true);
 }
 await browser.send('Emulation.setDeviceMetricsOverride',{width:1440,height:1100,deviceScaleFactor:1,mobile:false});
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});await nav('/national');
 assert.equal(await evaluate('getComputedStyle(document.querySelector(".hero-single-photo img")).animationName'),'revamp-photo-enter');
 await evaluate('document.querySelector(".experience-cards").scrollIntoView({behavior:"instant"})');await until(()=>evaluate('document.querySelector(".experience-card").classList.contains("in")'),'card reveal');
 assert.equal(await evaluate('getComputedStyle(document.querySelector(".experience-card img")).animationName'),'revamp-photo-enter');
 await evaluate('document.activeElement.blur();document.getElementById("process").scrollIntoView({behavior:"instant"})');await browser.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:1,y:1});await tick();
 const step=await evaluate('document.querySelector(".application-step-list [aria-selected=true]").id');await evaluate('new Promise(r=>setTimeout(r,8350))');assert.notEqual(await evaluate('document.querySelector(".application-step-list [aria-selected=true]").id'),step);
 await click('.application-autoplay-controls button');assert.equal(await evaluate('document.querySelector(".application-autoplay-controls button").getAttribute("aria-pressed")'),'false');
 await click('.shared-header .institution-trigger');assert.equal(await evaluate('getComputedStyle(document.querySelector(".institution-links:not([hidden])")).animationName'),'revamp-menu-enter');
 await browser.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
 await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await tick();assert.equal(await evaluate('getComputedStyle(document.querySelector(".hero-single-photo img")).animationName'),'none');
 const errors=browser.events.filter(e=>e.method==='Runtime.exceptionThrown').map(e=>e.params);assert.deepEqual(errors,[]);
 await writeFile(output+'/interaction-results.json',JSON.stringify({results,normalMotion:true,autoplay:true,dropdownAnimation:true,liveReducedMotion:true,runtimeErrors:errors},null,2));console.log('Interactions, modal focus, links, application timer, scroll/hero/menu animations, mobile menu and reduced motion pass.');
}finally{await browser?.close();await server.httpServer.close();}
