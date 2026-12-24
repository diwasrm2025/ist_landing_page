import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
import directory from '../src/data/institutions.json' with {type:'json'};
const output='react-site/validation/institution-links';await mkdir(output,{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4191,strictPort:true}});let browser;const results=[];
try{
 browser=await openBrowser();await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 const read=browser.evaluate;
 const verify=(items,kind)=>{for(const item of items){const record=item.id?directory.institutions.find(entry=>entry.id===item.id):directory.institutions.find(entry=>entry.name===item.name);assert.ok(record,item.name);assert.equal(item.href,record.applyNowLink,kind+': '+record.name);}return items.length;};
 for(const route of ['/','/national','/international','/trichy','/chennai']){
 await browser.navigate('http://127.0.0.1:4191'+route);await until(()=>read('!document.querySelector(".section-loading")'),'lazy content');
 const summary={route};
 if(['/', '/national','/international'].includes(route)){
 for(const city of ['Trichy','Chennai']){await read(`document.querySelectorAll('.map-city-controls button')[${city==='Trichy'?0:1}].click()`);summary['map'+city]=verify(await read('[...document.querySelectorAll(".map-institution-card")].map(card=>({name:card.querySelector("h4").textContent,href:card.querySelector(".map-institution-actions a:last-child").href}))'),'map');}
 }
 if(['/trichy','/chennai'].includes(route)){
 let count=0;
 for(const location of directory.locations){await read(`document.getElementById('institutions-tab-${location.id}').click()`);count+=verify(await read('[...document.querySelectorAll(".institution-card")].map(card=>({name:card.querySelector("h3").textContent,href:card.querySelector(".institution-actions a:last-child").href}))'),'directory');}
 summary.directoryEntries=count;
 }
 if(route!=='/'){
 summary.gallery=verify(await read('[...document.querySelectorAll(".campus-institution-slide")].map(card=>({id:card.dataset.institutionId,href:card.querySelector(".campus-gallery-actions a:last-child").href}))'),'gallery');
 for(const selector of ['.swiper-slide:first-child .campus-photo','.swiper-slide:last-child .campus-photo']){
 await read(`document.querySelector(${JSON.stringify(selector)}).click()`);
 const dialog=await read('({name:document.querySelector("dialog h2").textContent,href:document.querySelector("dialog .campus-gallery-actions a:last-child").href})');verify([dialog],'dialog');await read('document.querySelector(".dialog-close").click()');
 }
 }
 assert.equal(await read('document.querySelector(".shared-header .cta > a").href'),directory.applyNowLink,'general portal retained');
 results.push(summary);
 }
 const errors=browser.events.filter(event=>event.method==='Runtime.exceptionThrown').map(event=>event.params);assert.deepEqual(errors,[]);
 await writeFile(output+'/results.json',JSON.stringify({results,runtimeErrors:errors},null,2));console.log(JSON.stringify(results));
}finally{await browser?.close();await server.httpServer.close();}
