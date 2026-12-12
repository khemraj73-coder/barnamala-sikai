// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {ROMANIZED_BASE,ROMANIZED_SHIFT,ROMANIZED_ROWS,convertRomanized,mappedKey} from "../src/typing/romanized.js";

test("published Romanized shift-layer home-row examples match LTK",()=>{
  assert.deepEqual(["a","s","d","f","g","h"].map(k=>mappedKey(k,{shift:true})),["आ","श","ध","ऊ","घ","अ"]);
});
test("base and shift layers cover the same QWERTY keys",()=>{
  const keys=ROMANIZED_ROWS.join("");
  assert.equal(new Set(keys).size,keys.length);
  assert.equal(keys.length,34);
  assert.deepEqual(Object.keys(ROMANIZED_BASE).sort(),Object.keys(ROMANIZED_SHIFT).sort());
  for(const key of keys){assert.ok(ROMANIZED_BASE[key],`missing base mapping for ${key}`);assert.ok(ROMANIZED_SHIFT[key],`missing shift mapping for ${key}`);}
});
test("conversion supports base and shift layers and preserves unmapped characters",()=>{
  assert.equal(convertRomanized("asdfgh"),"ासदउगह");
  assert.equal(convertRomanized("asdfgh",{shift:true}),"आशधऊघअ");
  assert.equal(convertRomanized("qwerty",{shift:true}),"ठऔैृथज");
  assert.equal(convertRomanized("a!"),"ा!");
});
test("mapping tables are immutable reference data",()=>{
  assert.equal(Object.isFrozen(ROMANIZED_BASE),true);
  assert.equal(Object.isFrozen(ROMANIZED_SHIFT),true);
  assert.equal(Object.keys(ROMANIZED_BASE).length,34);
});
