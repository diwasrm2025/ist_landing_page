import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {preview} from '../node_modules/vite/dist/node/index.js';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
const output='react-site/validation/premium';await mkdir(output,{recursive:true});
const server=await preview({root:resolve('react-site'),preview:{host:'127.0.0.1',port:4184,strictPort:true}});
let browser;const results=[];
try {
 browser=await openBrowser(); await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390,320,860,1080,560,1920]) {
  await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
  for(const route of ['/','/national','/international','/trichy','/chennai']) {
   await browser.navigate('http://127.0.0.1:4184'+route); await browser.evaluate('document.fonts.ready');
   await until(()=>browser.evaluate("!document.querySelector('.section-loading')"),'lazy sections');
   await browser.evaluate('Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode().catch(()=>null)}))');
   const state=await browser.evaluate(`(()=>{const hero=document.querySelector('[data-hero-layout]');return {h1:document.querySelectorAll('main h1').length,layout:hero?.dataset.heroLayout,overflow:document.documentElement.scrollWidth>innerWidth+1,bodySize:parseFloat(getComputedStyle(document.body).fontSize),brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src')),missingHashes:[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1)))),overflowElements:[...document.querySelectorAll('main h1,main h2,main h3,main p,.institution-card,.advantage-story,.btn')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+2}).map(e=>({tag:e.tagName,class:e.className,text:e.textContent.slice(0,60)})).slice(0,12)}})()`);
   results.push({route,width,...state});
   if([1440,390].includes(width)) {const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+(route.slice(1)||'home')+'-hero-'+width+'.png',Buffer.from(shot.data,'base64'));}
   if(route==='/national'&&width===1440)for(const [selector,name] of [['#advantages','advantages'],['#programmes','programmes'],['#process','process'],['#documents','documents'],['#heritage','heritage']]){await browser.evaluate(`document.querySelector('${selector}').scrollIntoView({behavior:'instant'})`); const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+name+'-'+width+'.png',Buffer.from(shot.data,'base64'));}
   console.log(JSON.stringify({route,width,overflow:state.overflow,brokenImages:state.brokenImages.length,missingHashes:state.missingHashes}));
  }
 }
 await writeFile(output+'/layout-results.json',JSON.stringify({results,runtimeErrors:browser.events.filter(e=>e.method==='Runtime.exceptionThrown').map(e=>e.params)},null,2));
 assert.equal(results.every(r=>r.h1===1&&!r.overflow&&r.brokenImages.length===0&&r.missingHashes.length===0),true,'Review layout-results.json');
} finally {await browser?.close();await server.httpServer.close();}
