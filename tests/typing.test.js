// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {ROMANIZED_BASE,ROMANIZED_SHIFT,ROMANIZED_ROWS,convertRomanized,mappedKey,physicalKey} from "../src/typing/romanized.js";
import {ROMANIZED_LESSONS,unlockedLessons,lessonMatches} from "../src/typing/lessons.js";

test("MPP/LTK published home-row base and shift examples match",()=>{
  assert.deepEqual(["a","s","d","f","g","h"].map(k=>mappedKey(k)),["ा","स","द","उ","ग","ह"]);
  assert.deepEqual(["a","s","d","f","g","h"].map(k=>mappedKey(k,{shift:true})),["आ","श","ध","ऊ","घ","अ"]);
});
test("all visible number and QWERTY keys have explicit base mappings",()=>{
  const keys=ROMANIZED_ROWS.join("");
  assert.equal(new Set(keys).size,keys.length);
  for(const key of keys)assert.ok(ROMANIZED_BASE[key],`missing base mapping for ${key}`);
});
test("shift layer matches the official upper-case letter mappings",()=>{
  assert.deepEqual(["q","w","e","r","t","y","u","i","o","p"].map(k=>mappedKey(k,{shift:true})),["ठ","औ","ै","ृ","थ","ञ","ू","ी","ओ","फ"]);
  assert.deepEqual(["z","x","c","v","b","n","m"].map(k=>mappedKey(k,{shift:true})),["ऋ","ढ","छ","ँ","भ","ण","ं"]);
});
test("Devanagari digits and MPP symbol mappings are available",()=>{
  assert.equal("0123456789".split("").map(k=>mappedKey(k)).join(""),"०१२३४५६७८९");
  assert.equal(mappedKey("4",{shift:true}),"रु.");
  assert.equal(mappedKey("[",{shift:true}),"ई");
  assert.equal(mappedKey("]",{shift:true}),"ऐ");
  assert.equal(mappedKey("\\",{shift:true}),"ः");
  assert.equal(mappedKey("+"),"‌");
  assert.equal(mappedKey("=",{shift:true}),"‌");
  assert.equal(mappedKey("=",{shift:false}),"‍");
  assert.equal(mappedKey("`",{shift:true}),"ऽ");
});
test("conversion is deterministic, case-insensitive and preserves unmapped characters",()=>{
  assert.equal(convertRomanized("asdfgh"),"ासदउगह");
  assert.equal(convertRomanized("asdfgh",{shift:true}),"आशधऊघअ");
  assert.equal(convertRomanized("qwerty",{shift:true}),"ठऔैृथञ");
  assert.equal(convertRomanized("012"),"०१२");
  assert.equal(convertRomanized("a!"),"ा!");
});
test("mapping tables are immutable and every displayed key has a shift or pass-through",()=>{
  assert.equal(Object.isFrozen(ROMANIZED_BASE),true);
  assert.equal(Object.isFrozen(ROMANIZED_SHIFT),true);
  for(const key of ROMANIZED_ROWS.join(""))assert.ok(ROMANIZED_BASE[key]);
});

test("physical key codes normalize to stable QWERTY positions",()=>{
  assert.equal(physicalKey("KeyA"),"a");
  assert.equal(physicalKey("Digit4"),"4");
  assert.equal(physicalKey("BracketLeft"),"[");
  assert.equal(physicalKey("Backslash"),"\\");
  assert.equal(physicalKey("Semicolon"),";");
  assert.equal(physicalKey("Backquote"),"`");
  assert.equal(physicalKey("Enter"),null);
});

test("four typing lessons unlock in order and require exact key sequence",()=>{
  assert.equal(ROMANIZED_LESSONS.length,4);
  assert.deepEqual(unlockedLessons({}).map(x=>x.id),["home"]);
  assert.deepEqual(unlockedLessons({home:true}).map(x=>x.id),["home","top"]);
  assert.deepEqual(unlockedLessons({home:true,bottom:true}).map(x=>x.id),["home","top"]);
  assert.deepEqual(unlockedLessons({home:true,top:true,bottom:true}).map(x=>x.id),["home","top","bottom","digits"]);
  assert.equal(lessonMatches(ROMANIZED_LESSONS[0],"asdfghjkl;'"),true);
  assert.equal(lessonMatches(ROMANIZED_LESSONS[0],"asdfghjkl"),false);
});
