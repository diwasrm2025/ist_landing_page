export const courseLevels={ug:'Undergraduate',pg:'Postgraduate',phd:'Doctoral',diploma:'Diploma',other:'Specializations'};
export const publishedValue=value=>typeof value==='string'&&value.trim()&&value.trim()!=='-'?value.trim():null;
export function filterIstCourses(programmes,{query='',level='all',faculty='all',school='all',division='all'}={}){
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return programmes.filter(p=>(level==='all'||p.level===level)&&(faculty==='all'||p.facultyId===faculty)&&(school==='all'||p.schoolId===school)&&(division==='all'||p.divisionId===division)&&terms.every(term=>[p.name,p.shortName,p.faculty,p.school,p.division,p.overview].filter(Boolean).join(' ').toLowerCase().includes(term)));
}
export function groupIstCourses(programmes){
  const groups=[];
  for(const programme of programmes){
    let faculty=groups.find(g=>g.id===programme.facultyId);
    if(!faculty){faculty={id:programme.facultyId,name:programme.faculty,units:[]};groups.push(faculty);}
    const key=[programme.schoolId,programme.divisionId].join(':');
    let unit=faculty.units.find(g=>g.id===key);
    if(!unit){unit={id:key,school:programme.school,division:programme.division,programmes:[]};faculty.units.push(unit);}
    unit.programmes.push(programme);
  }
  return groups;
}
