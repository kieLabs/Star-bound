const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const js=fs.readFileSync(require('node:path').join(__dirname,'../js/game.js'),'utf8');
for(const id of ['fullscreenBtn','exitBtn','startBtn','pauseBtn','health','ammo']) assert.ok(html.includes(`id="${id}"`),`missing ${id}`);
for(const key of ['left','right','jump','fire','reload']) assert.ok(html.includes(`data-key="${key}"`),`missing touch control ${key}`);
assert.match(js,/requestFullscreen/);assert.match(js,/orientation\.lock\('landscape'\)/);assert.match(js,/pointerdown/);assert.match(js,/preventDefault\(\)/);
assert.doesNotMatch(html,/<input\b[^>]*type=["']file/i,'game UI must not open a file picker');
console.log('PASS: fullscreen/exit, landscape request, touch controls and no file input');
