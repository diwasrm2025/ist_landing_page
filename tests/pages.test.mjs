import test from 'node:test';
import assert from 'node:assert/strict';
import pages from '../src/data/referencePages.json' with {type:'json'};
function all(nodes){return nodes.flatMap(n=>typeof n==='string'?[]:[n,...all(n.children)]);}
test('all source pages retain their section and native disclosure inventories',()=>{
 const expected={'/':[8,0],'/national':[11,29],'/international':[13,28],'/trichy':[3,0],'/chennai':[3,0]};
 for(const [path,[sections,details]] of Object.entries(expected)) {const nodes=all(pages[path]);assert.equal(nodes.filter(n=>n.tag==='section').length,sections,path);assert.equal(nodes.filter(n=>n.tag==='details').length,details,path);assert.equal(nodes.filter(n=>n.tag==='script').length,0);}
});
test('each tab controls an existing panel and each page has one selected tab',()=>{
 for(const [path,tree] of Object.entries(pages)){const nodes=all(tree),tabs=nodes.filter(n=>n.attrs['data-tab']);if(!tabs.length)continue;assert.equal(tabs.filter(n=>n.attrs['aria-selected']==='true').length,1,path);for(const tab of tabs)assert.ok(nodes.some(n=>n.attrs.role==='tabpanel'&&n.attrs.id===tab.attrs['data-tab']),path);}
});

test('Home benefits retain the three source reasons and application destination',()=>{
 const usp=pages['/'].find(node=>node.attrs?.class==='usp');
 const cards=all([usp]).filter(node=>node.attrs?.class==='u');
 assert.equal(cards.length,3);
 assert.deepEqual(cards.map(card=>all([card]).find(node=>node.tag==='h3')?.children.join('')),[
  'NAAC A++ accredited','Global semester abroad','Industry built programmes'
 ]);
 assert.ok(cards.every(card=>card.attrs.href==='https://registration.srmtrichy.edu.in/'));
});
