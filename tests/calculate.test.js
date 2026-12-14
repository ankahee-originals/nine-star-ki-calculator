import test from 'node:test';import assert from 'node:assert/strict';import {calculateNineStarKi as calc,validDate} from '../src/calculate.js';
test('documentary examples',()=>{assert.equal(calc(1975,6,15).number,7);assert.equal(calc(1990,1,15).number,2);assert.equal(calc(1990,2,4).number,1)});
test('February boundary and 10 conversion',()=>{assert.equal(calc(1990,2,3).effective,1989);assert.equal(calc(1990,2,4).effective,1990);assert.equal(calc(1990,2,4).raw,10);assert.equal(calc(1990,2,4).number,1)});
test('all nine numbers within a cycle',()=>{assert.equal(new Set(Array.from({length:9},(_,i)=>calc(1980+i,6,1).number)).size,9)});
test('invalid dates, leap years and future',()=>{assert.equal(validDate(2000,2,29),true);assert.equal(validDate(1900,2,29),false);assert.equal(validDate(2000,4,31),false);assert.equal(validDate(9999,1,1),false);assert.throws(()=>calc(2000,4,31),RangeError)});
test('multiple reductions',()=>{assert.deepEqual(calc(1999,6,1).reductions,['1 + 9 + 9 + 9 = 28','2 + 8 = 10','1 + 0 = 1'])});
