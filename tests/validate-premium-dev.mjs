import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {openBrowser,until} from '../../workflow/tools/browser.mjs';
const output='react-site/validation/premium';await mkdir(output,{recursive:true});
const http=[];
for(const route of ['/','/national','/international','/trichy','/chennai']){const response=await fetch('http://127.0.0.1:5173'+route);assert.equal(response.status,200);http.push({route,status:response.status});}
let browser;
try{
 browser=await openBrowser();await browser.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390]){
 await browser.send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<500});
 for(const route of ['/','/national','/trichy','/chennai']){
 await browser.navigate('http://127.0.0.1:5173'+route);await until(()=>browser.evaluate('!document.querySelector(".section-loading")'),'dev lazy content');await browser.evaluate('document.fonts.ready');await browser.evaluate('Promise.all([...document.images].map(img=>{img.loading="eager";return img.decode().catch(()=>null)}))');
 assert.equal(await browser.evaluate('document.querySelectorAll("main h1").length'),1);
 if(route==='/'){const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/home-final-'+width+'.png',Buffer.from(shot.data,'base64'));await browser.evaluate('document.getElementById("numbers").scrollIntoView({behavior:"instant"})');}
 if(route==='/national')await browser.evaluate('document.getElementById("documents").scrollIntoView({behavior:"instant"})');
 if(route==='/trichy'||route==='/chennai')await browser.evaluate('document.getElementById("institutions").scrollIntoView({behavior:"instant"})');
 await browser.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');const shot=await browser.send('Page.captureScreenshot',{format:'png'});await writeFile(output+'/'+(route.slice(1)||'home')+'-final-section-'+width+'.png',Buffer.from(shot.data,'base64'));
 assert.equal(await browser.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),true);
 }
 }
 const errors=browser.events.filter(e=>e.method==='Runtime.exceptionThrown').map(e=>e.params);assert.equal(errors.length,0);
 await writeFile(output+'/dev-health.json',JSON.stringify({http,devBrowserRoutes:8,runtimeErrors:errors},null,2));console.log('Local Vite server: five HTTP 200 responses, eight desktop/mobile browser visits pass, no runtime errors.');
}finally{await browser?.close();}
