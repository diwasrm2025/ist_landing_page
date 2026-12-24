import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
import directory from '../src/data/institutions.json' with {type:'json'};
const output='react-site/validation/shared-institutions';await mkdir(output,{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4189,strictPort:true}});let browser;const results=[];
try{
 browser=await openBrowser();await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390,320,860,1080,1920,2560,3840]){
 const height=width>=2560?2160:width>=1440?1100:1000;
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});
 const directories=[];
 for(const route of ['/','/national','/international','/trichy','/chennai']){
 await browser.navigate('http://127.0.0.1:4189'+route);await until(()=>browser.evaluate('!document.querySelector(".section-loading")'),'lazy content');await browser.evaluate('document.fonts.ready');
 await browser.evaluate('Promise.all([...document.images].map(image=>{image.loading="eager";return image.decode().catch(()=>null)}))');
 const state=await browser.evaluate(`(()=>{const svg=document.querySelector('.map-stage > svg'),panel=document.querySelector('.map-institutions');const stages=svg?{svgHeight:svg.getBoundingClientRect().height,panelHeight:panel.getBoundingClientRect().height}:null;return {h1:document.querySelectorAll('main h1').length,heroImages:document.querySelectorAll('[data-hero-layout] img').length,overflow:document.documentElement.scrollWidth>innerWidth+1,brokenImages:[...document.images].filter(i=>!i.naturalWidth).length,missingHashes:[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(h.slice(1))),map:stages,courseDescriptions:document.querySelectorAll('.programme-result > p,.programme-result .programme-meta').length,who:!!document.getElementById('who'),galleryIds:[...document.querySelectorAll('.campus-institution-slide')].map(c=>c.dataset.institutionId),galleryApplications:[...document.querySelectorAll('.campus-gallery-actions a')].filter(a=>a.textContent.includes('Apply')).map(a=>a.href),bodySize:parseFloat(getComputedStyle(document.body).fontSize)}})()`);
 assert.equal(state.h1,1);assert.equal(state.heroImages,1);assert.equal(state.overflow,false,route+' '+width);assert.equal(state.brokenImages,0);assert.deepEqual(state.missingHashes,[]);assert.equal(state.who,false);assert.equal(state.courseDescriptions,0);
 if(state.map){assert.equal(await browser.evaluate('document.querySelectorAll(".map-institution-card img").length'),0);if(width>860)assert.ok(Math.abs(state.map.svgHeight-state.map.panelHeight)<1,JSON.stringify({route,width,map:state.map}));}
 if(route!=='/'){
 const city=route==='/chennai'?'chennai':'trichy';const locationIds=directory.locations.filter(l=>l.city===city).map(l=>l.id);const expected=directory.institutions.filter(i=>locationIds.includes(i.locationId)).map(i=>i.id);
 assert.deepEqual(state.galleryIds,expected);assert.deepEqual(state.galleryApplications,expected.map(id=>directory.institutions.find(institution=>institution.id===id).applyNowLink));
 assert.equal(await browser.evaluate('[...document.querySelectorAll(".campus-institution-slide")].every(c=>c.querySelectorAll(".campus-gallery-actions a").length===2 && c.querySelector(".campus-gallery-actions").getBoundingClientRect().top-c.querySelector(".campus-photo").getBoundingClientRect().bottom<4)'),true);
 }
 if(['/trichy','/chennai'].includes(route)){
 const layout=await browser.evaluate(`(()=>{const part=document.querySelector('.advantage--directory'),feature=part.querySelector('.advantage-feature'),card=part.querySelector('.advantage-story');return {columns:getComputedStyle(part.querySelector('.advantage-composition')).gridTemplateColumns,radius:getComputedStyle(feature).borderRadius,imageWidth:card.querySelector('img').getBoundingClientRect().width};})()`);directories.push(layout);
 }
 if(route==='/international'){assert.equal(await browser.evaluate('document.querySelectorAll("#travel .travel-icon svg").length'),3);assert.equal(await browser.evaluate('document.querySelectorAll("#travel .illustration-fallback").length'),0);}
 if([1440,390].includes(width)){
 const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+(route.slice(1)||'home')+'-hero-'+width+'.png',Buffer.from(shot.data,'base64'));
 const selectors=route==='/'?[['.india','home-map']]:route==='/international'?[['.india','international-map'],['#travel','travel']]:route==='/trichy'?[['#advantages','trichy-design'],['#campus-life','trichy-campuses']]:route==='/chennai'?[['#campus-life','chennai-campuses']]:[['#programmes','programme-rows']];
 for(const [selector,name] of selectors){await browser.evaluate(`document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'center'})`);const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+name+'-'+width+'.png',Buffer.from(shot.data,'base64'));}
 }
 results.push({route,width,height,...state});console.log(route,width,'pass');
 }
 assert.equal(directories.length,2);assert.deepEqual(directories[0],directories[1],'Trichy and Chennai share the same directory geometry');
 }
 const errors=browser.events.filter(event=>event.method==='Runtime.exceptionThrown').map(event=>event.params);assert.deepEqual(errors,[]);
 await writeFile(output+'/layout-results.json',JSON.stringify({results,runtimeErrors:errors},null,2));console.log('40 route/viewport combinations pass: actual SVG/panel height, common JSON galleries and links, no Who/description, matching city designs, travel icons, images and overflow.');
}finally{await browser?.close();await server.httpServer.close();}
