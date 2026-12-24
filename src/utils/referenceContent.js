import directory from '../data/institutions.json' with {type:'json'};
export function textContent(node) {
  return typeof node === 'string' ? node : (node?.children || []).map(textContent).join('');
}

export function descendants(node, predicate) {
  if (!node || typeof node === 'string') return [];
  return [...(predicate(node) ? [node] : []), ...node.children.flatMap(child => descendants(child, predicate))];
}

export function first(node, tag) {
  return descendants(node, child => child.tag === tag)[0];
}

export function programmesFromSection(section) {
  return descendants(section, n => n.attrs.role === 'tabpanel').flatMap(panel => {
    const schools = descendants(panel, n => n.attrs.class === 'schools')[0]?.children.filter(n => typeof n !== 'string' && n.tag === 'div') || [];
    return schools.flatMap(school => descendants(school, n => n.tag === 'details').map((detail, index) => {
      const name = textContent(first(detail, 'summary'));
      const paragraphs = detail.children.filter(n => n.tag === 'p').map(textContent);
      const list = prefix => paragraphs.find(p => p.startsWith(prefix))?.slice(prefix.length).trim().split(/,\s*/) || [];
      return {
        id: `${panel.attrs.id}-${textContent(first(school, 'h3')).replace(/\W/g, '').toLowerCase()}-${index}`,
        name, level: panel.attrs.id, school: textContent(first(school, 'h3')),
        qualification: name.match(/^(B\.Tech\.|M\.Tech|MCA|Ph\.D\.)/)?.[0] || 'Confirm with admissions',
        core: [...list('Core subjects:'), ...list('Subjects include:')], electives: list('Electives:'),
        notes: paragraphs.filter(p => !/^(Core subjects:|Subjects include:|Electives:|Apply Now)/.test(p)),
      };
    }));
  });
}

export function institutionsFromSection(section) {
  return descendants(section, n => n.attrs.role === 'tabpanel').map(panel => ({
    id: panel.attrs.id,
    label: { ramapuram: 'Chennai Ramapuram', trichy: 'Tiruchirappalli', mambalam: 'Chennai West Mambalam' }[panel.attrs.id],
    institutions: descendants(panel, n => n.tag === 'tr' && n.children.some(c => c.tag === 'td')).map(row => {
      const cell = className => row.children.find(n => n.attrs?.class === className);
      return {
        name: textContent(first(cell('nm'), 'b')),
        website: directory.institutions.find(item=>item.name===textContent(first(cell('nm'), 'b')))?.websiteLink,
        applyUrl: first(cell('act'), 'a')?.attrs.href,
        image: first(cell('ph'), 'img')?.attrs.src,
        logo: first(cell('nm'), 'img')?.attrs.src,
        note: textContent(first(cell('nm'), 'small')),
      };
    }),
  }));
}

export function filterProgrammes(programmes, { query = '', level = 'all', school = 'all' }) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return programmes.filter(p => (level === 'all' || p.level === level) && (school === 'all' || p.school === school)
    && terms.every(term => `${p.name} ${p.school} ${p.core.join(' ')} ${p.electives.join(' ')}`.toLowerCase().includes(term)));
}

export function institutionDiscipline(name) {
  if (/medical|health|nursing|dental|hospital/i.test(name)) return 'health';
  if (/engineering|technology|architecture/i.test(name)) return 'engineering';
  if (/arts|science|hotel/i.test(name)) return 'arts';
  return 'other';
}
