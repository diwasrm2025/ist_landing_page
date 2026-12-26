import test from 'node:test';
import assert from 'node:assert/strict';
import pages from '../src/data/referencePages.json' with { type: 'json' };
import { programmesFromSection, institutionsFromSection, filterProgrammes } from './referenceFixtures.mjs';
import { institutionDiscipline } from '../src/utils/referenceContent.js';

const programmes = path => programmesFromSection(pages[path].find(n => n.attrs?.id === 'programmes'));

test('archived HTML programme extraction retains the 26 reference records', () => {
  for (const path of ['/national', '/international']) {
    const list = programmes(path);
    assert.equal(list.length, 26);
    assert.equal(new Set(list.map(p => p.id)).size, 26);
    assert.deepEqual(['ug','pg','phd'].map(level => list.filter(p=>p.level===level).length), [20,5,1]);
    assert.deepEqual([...new Set(list.map(p=>p.school))], ['Computing', 'Electrical and Electronics', 'Biosciences and Mechanical']);
    assert.equal(list[0].name, 'B.Tech. Computer Science and Engineering');
    assert.ok(list[0].core.includes('Data Structures'));
    assert.ok(list[0].electives.includes('Cloud Computing'));
    assert.ok(!('duration' in list[0]), 'an unprovided duration must not be invented');
  }
});

test('combined search and filters respect level, school and case-insensitive terms', () => {
  const list=programmes('/national');
  assert.equal(filterProgrammes(list,{query:'MACHINE learning',level:'pg',school:'Computing'}).length,2);
  assert.equal(filterProgrammes(list,{query:'B.Tech',level:'pg'}).length,0);
  assert.equal(filterProgrammes(list,{school:'Biosciences and Mechanical'}).every(p=>p.school==='Biosciences and Mechanical'),true);
  assert.equal(filterProgrammes(list,{query:'a-programme-that-does-not-exist'}).length,0);
  assert.equal(filterProgrammes(list,{}).length,26);
});

test('institution directory preserves 6/7/2 location records, exact photographs and sample labels', () => {
  for(const path of ['/trichy','/chennai']) {
    const locations=institutionsFromSection(pages[path].find(n=>n.attrs?.class==='light list'));
    assert.deepEqual(locations.map(l=>[l.id,l.institutions.length]),[['ramapuram',6],['trichy',7],['mambalam',2]]);
    for(const location of locations) for(const institution of location.institutions){
      assert.ok(institution.name);
      assert.match(institution.website, /^https:\/\//, 'every institution has an official website');
      assert.equal(institution.applyUrl, 'https://registration.srmtrichy.edu.in/', 'preserve the source application destination');
      assert.ok(institution.image.startsWith('img/building/'));
      assert.ok(institution.logo.startsWith('img/logos/'));
      assert.ok(institution.note.startsWith('Sample:'));
    }
  }
});

test('academic-field discovery classifies institutions by their existing names', () => {
  assert.equal(institutionDiscipline('Trichy SRM Medical College Hospital and Research Centre'),'health');
  assert.equal(institutionDiscipline('SRM Trichy College of Nursing'),'health');
  assert.equal(institutionDiscipline('SRM TRP Engineering College'),'engineering');
  assert.equal(institutionDiscipline('SRM Institute of Science & Technology'),'engineering');
  assert.equal(institutionDiscipline('SRM Trichy Arts and Science College'),'arts');
  assert.equal(institutionDiscipline('SRM Nightingale Higher Secondary School'),'other');
});

