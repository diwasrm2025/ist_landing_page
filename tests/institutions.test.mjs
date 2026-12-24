import test from 'node:test';
import assert from 'node:assert/strict';
import directory from '../src/data/institutions.json' with {type:'json'};
import pages from '../src/data/referencePages.json' with {type:'json'};
import {institutionsFromSection} from '../src/utils/referenceContent.js';
import {institutions,institutionLocations,institutionsForCity,applicationLink} from '../src/utils/institutions.js';

test('common institution JSON preserves source entries, locations and asset metadata',()=>{
 const original=institutionsFromSection(pages['/trichy'].find(node=>node.attrs?.class==='light list'));
 assert.deepEqual(institutionLocations.map(location=>[location.id,location.institutions.length]),[['ramapuram',6],['trichy',7],['mambalam',2]]);
 assert.equal(new Set(institutions.map(item=>item.id)).size,15);
 for(const location of original)for(const source of location.institutions){const record=institutions.find(item=>item.locationId===location.id&&item.name===source.name);assert.ok(record);assert.equal(record.image,source.image);assert.equal(record.logo,source.logo);assert.equal(record.website,source.website);assert.equal(record.note,source.note);}
});
test('general portal and complete city galleries are derived from the JSON',()=>{
 assert.equal(applicationLink,'https://registration.srmtrichy.edu.in/');
 assert.equal(directory.applyNowLink,applicationLink);
 assert.equal(institutions.every(item=>item.applyUrl===item.applyNowLink&&/^https:\/\//.test(item.website)&&/^https:\/\//.test(item.applyNowLink)),true);
 assert.equal(institutionsForCity('trichy').length,7);
 assert.equal(institutionsForCity('chennai').length,8);
 assert.equal(institutionsForCity('trichy').every(item=>item.locationId==='trichy'),true);
 assert.deepEqual(institutionsForCity('missing'),[]);
});

test('institution-specific Apply Now destinations are explicit in each JSON record',()=>{
 const expected=new Map([["SRM Nightingale Higher Secondary School","https://srmnightingaleschool.edu.in/admission/"],["SRM TRP Engineering College","https://apply.trp.srmtrichy.edu.in/"],["SRM Trichy Arts and Science College","https://apply.asc.srmtrichy.edu.in/"],["SRM Trichy College of Nursing","https://apply.nc.srmtrichy.edu.in/"],["Trichy SRM Medical College Hospital and Research Centre","https://apply.mchrc.srmtrichy.edu.in/"],["Trichy SRM Medical College Hospital and Research Centre - Allied Health Sciences","https://apply.mchrc.srmtrichy.edu.in/"]]);
 assert.equal(directory.institutions.length,15);
 for(const institution of directory.institutions){
  assert.ok(Object.hasOwn(institution,'applyNowLink'));
  assert.equal(institution.applyNowLink,expected.get(institution.name)||directory.applyNowLink,institution.name);
 }
 assert.equal(directory.institutions.filter(item=>item.applyNowLink!==directory.applyNowLink).length,6);
});
