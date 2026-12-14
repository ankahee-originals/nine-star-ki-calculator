import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const path = p => new URL('../'+p, import.meta.url);
test('header and footer use the red-arc wordmark',()=>{
 const source=readFileSync(path('src/App.jsx'),'utf8');
 assert.equal((source.match(/Ankahee_Wordmark_Red_Arc\.png/g)||[]).length,2);
 assert.ok(existsSync(path('public/brand/Ankahee_Wordmark_Red_Arc.png')));
});
test('favicon and touch icons use channel art, not the A monogram',()=>{
 const html=readFileSync(path('index.html'),'utf8');
 assert.doesNotMatch(html,/Monogram|favicon\.svg/i);
 for(const size of [32,192,180]) {const file=`brand/Ankahee_Icon_${size}.png`;assert.ok(html.includes(file));assert.ok(existsSync(path('public/'+file)));}
 assert.ok(existsSync(path('public/favicon.ico')));
});
