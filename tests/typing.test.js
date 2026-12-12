// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {ROMANIZED_BASE,ROMANIZED_ROWS,convertRomanized,mappedKey} from "../src/typing/romanized.js";

test("published Romanized base-layer reference examples match",()=>{
  assert.deepEqual(["a","s","d","f","g","h"].map(mappedKey),["आ","श","ध","ऊ","घ","अ"]);
});
test("Romanized QWERTY rows are complete and unique",()=>{
  const keys=ROMANIZED_ROWS.join("");
  assert.equal(new Set(keys).size,keys.length);
  for(const key of keys)assert.ok(ROMANIZED_BASE[key],`missing mapping for ${key}`);
});
test("conversion is deterministic and preserves unmapped punctuation",()=>{
  assert.equal(convertRomanized("asdfgh"),"आशधऊघअ");
  assert.equal(convertRomanized("qwerty"),"टऔऐऋतय");
  assert.equal(convertRomanized("a!"),"आ!");
  assert.equal(convertRomanized("ASDFGH"),"आशधऊघअ");
});
test("mapping remains an explicit reference-only base layer",()=>{
  assert.equal(Object.isFrozen(ROMANIZED_BASE),true);
  assert.equal(Object.keys(ROMANIZED_BASE).length,30);
});
