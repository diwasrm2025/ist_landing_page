import test from 'node:test';
import assert from 'node:assert/strict';
import catalogue from '../src/data/istCatalogue.json' with {type:'json'};
import provenance from '../../workflow/ist-catalogue-provenance.json' with {type:'json'};
import { filterIstCourses, groupIstCourses, publishedValue } from '../src/utils/istCatalogue.js';

test('IST catalogue imports all visible official records and excludes hidden/network institutions',()=>{
  assert.equal(catalogue.programmes.length,78);
  assert.equal(new Set(catalogue.programmes.map(p=>p.id)).size,78);
  assert.equal(catalogue.faculties.length,7);
  assert.equal(provenance.excluded.length,5);
  for(const course of catalogue.programmes){
    assert.ok(catalogue.faculties.some(f=>f.id===course.facultyId));
    assert.ok(!provenance.excluded.some(p=>p.id===course.id));
    assert.match(course.sourceApi,/^https:\/\/srv1079154\.hstgr\.cloud\/api\//);
    assert.match(course.sourceUrl,/^https:\/\/srmtrichy\.edu\.in\//);
    assert.ok(!/TRP|Easwari|Prime Hospital|Nightingale/.test(course.faculty));
    if(course.schoolId)assert.equal(catalogue.schools.find(s=>s.id===course.schoolId).facultyId,course.facultyId);
    if(course.divisionId)assert.equal(catalogue.divisions.find(d=>d.id===course.divisionId).schoolId,course.schoolId);
  }
});

test('combined faculty, school, division, degree and keyword filters select exact official courses',()=>{
  const faculty=catalogue.faculties.find(f=>f.name==='Faculty of Engineering & Technology');
  const school=catalogue.schools.find(s=>s.name==='School of Computing');
  const division=catalogue.divisions.find(d=>d.name==='Department of Artificial Intelligence and Machine Learning');
  const options={faculty:faculty.id,school:school.id,division:division.id};
  assert.equal(filterIstCourses(catalogue.programmes,options).length,2);
  assert.equal(filterIstCourses(catalogue.programmes,{...options,level:'pg'}).length,1);
  assert.equal(filterIstCourses(catalogue.programmes,{...options,query:'M.Tech'}).length,1);
  assert.equal(filterIstCourses(catalogue.programmes,{...options,query:'physiotherapy'}).length,0);
  assert.equal(filterIstCourses(catalogue.programmes,{query:'M.C.A.'}).length,2);
  assert.equal(filterIstCourses(catalogue.programmes,{level:'diploma'}).length,1);
  assert.equal(filterIstCourses(catalogue.programmes,{level:'other'}).length,5);
  const physio=catalogue.faculties.find(f=>f.name==='College of Physiotherapy');
  assert.equal(filterIstCourses(catalogue.programmes,{faculty:physio.id}).length,8);
});

test('faculty/division presentation retains every course once',()=>{
  const groups=groupIstCourses(catalogue.programmes);
  assert.equal(groups.length,7);
  const flattened=groups.flatMap(f=>f.units.flatMap(unit=>unit.programmes));
  assert.deepEqual(flattened.map(p=>p.id).sort(),catalogue.programmes.map(p=>p.id).sort());
  assert.ok(groups.every(f=>f.units.every(unit=>unit.programmes.every(p=>p.facultyId===f.id))));
});

test('official eligibility and duration replace samples; unprovided syllabus years are not fabricated',()=>{
  const bsc=catalogue.programmes.find(p=>p.name==='B.Sc Computer Science');
  assert.equal(bsc.duration,'3 Years');
  assert.match(bsc.eligibility,/50%/);
  assert.equal(publishedValue('-'),null);
  for(const p of catalogue.programmes){
    assert.equal(p.academicYear,null);
    assert.equal(p.curriculumUrl,null);
    assert.equal(p.syllabusUrl,null);
    assert.ok(!('core' in p));
    assert.ok(!('careerPath' in p));
  }
});
