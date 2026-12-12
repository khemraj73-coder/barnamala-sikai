// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {ROMANIZED_LESSONS,unlockedLessons,lessonMatches} from "../src/typing/lessons.js";

test("typing lessons progress from home row through top, bottom and number rows",()=>{
  assert.deepEqual(ROMANIZED_LESSONS.map(x=>x.id),["home","top","bottom","digits"]);
  assert.equal(unlockedLessons({}).length,1);
  assert.equal(unlockedLessons({home:true}).length,2);
  assert.equal(unlockedLessons({home:true,top:true}).length,3);
  assert.equal(unlockedLessons({home:true,top:true,bottom:true}).length,4);
});
test("lesson completion requires the exact key sequence",()=>{
  const first=ROMANIZED_LESSONS[0];
  assert.equal(lessonMatches(first,first.keys),true);
  assert.equal(lessonMatches(first,first.keys.slice(1)),false);
  assert.equal(lessonMatches(first,first.keys.toUpperCase()),false);
});
test("lesson data is immutable and each key group is nonempty",()=>{
  assert.equal(Object.isFrozen(ROMANIZED_LESSONS),true);
  for(const lesson of ROMANIZED_LESSONS){assert.ok(Object.isFrozen(lesson));assert.ok(lesson.keys.length>0);}
});
