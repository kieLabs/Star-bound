const assert=require('node:assert/strict');
const {makeLevel}=require('../js/level-core.js');
const levels=Array.from({length:40},(_,i)=>makeLevel(i+1));
assert.equal(levels.length,40);
assert.equal(new Set(levels.map(x=>x.theme.id)).size,40,'all 40 levels must have distinct themes');
assert.equal(new Set(levels.map(x=>x.enemySet.join(','))).size,40,'enemy combinations must vary');
assert.equal(new Set(levels.map(x=>x.obstacles.map(o=>o.kind).join(','))).size,40,'terrain hazards must vary');
assert.equal(new Set(levels.map(x=>x.platforms.map(p=>p.y+':'+p.w).join(','))).size,40,'platform layouts must vary');
for(const [i,l] of levels.entries()){
 assert.equal(l.number,i+1); assert.ok(l.width>=2600,'levels should be long');
 assert.ok(l.theme.name && l.theme.ground && l.theme.background);
 assert.ok(l.enemies.length>=3,'each level should have enemies');
 assert.ok(l.enemies.every(e=>['zombie','turtle','spider','fangfish','brute','crawler','wraith','beetle','mutant'].includes(e.type)));
 assert.ok(l.obstacles.length>=4); assert.ok(l.goal.x<l.width);
 assert.deepEqual(l,makeLevel(i+1),'generation must be deterministic');
}
assert.equal(makeLevel(41).number,41,'post-campaign fallback remains deterministic');
console.log('PASS: 40 distinct long levels, unique themes/enemy mixes, deterministic generation');
