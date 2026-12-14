import test from 'node:test';
import assert from 'node:assert/strict';
import {calculatorUrl,documentaryLink,channelSearch} from '../src/links.js';
test('share URL is official and contains no birth date or tracking parameters',()=>{const u=new URL(calculatorUrl);assert.equal(u.href,'https://ankahee-originals.github.io/nine-star-ki-calculator/');assert.equal(u.search,'');assert.equal(u.hash,'');});
test('chapter URL preserves video ID and converts chapter timestamp',()=>{const u=new URL(documentaryLink('5:18','https://www.youtube.com/watch?v=abcdefghijk'));assert.equal(u.searchParams.get('v'),'abcdefghijk');assert.equal(u.searchParams.get('t'),'318s');});
test('no video configured returns no fake chapter link',()=>{assert.equal(documentaryLink('5:18',''),'');assert.match(channelSearch,/ankaheeoriginals\/search/);});
