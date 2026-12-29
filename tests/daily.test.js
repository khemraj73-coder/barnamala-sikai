// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {itemOfDay,localDayNumber} from "../src/core/daily.js";
import {tiltFor} from "../src/ui/tilt.js";

test("letter of the day is stable within a local day and changes the next day",()=>{
  const items=["अ","आ","इ","ई"];
  const morning=itemOfDay(items,new Date(2026,11,29,6,0));
  assert.equal(itemOfDay(items,new Date(2026,11,29,23,59)),morning);
  assert.notEqual(itemOfDay(items,new Date(2026,11,30,6,0)),morning);
});
test("consecutive days cycle through every reviewed item",()=>{
  const items=Array.from({length:49},(_,i)=>i),seen=new Set();
  for(let d=0;d<49;d++)seen.add(itemOfDay(items,new Date(2026,0,1+d)));
  assert.equal(seen.size,49);
  assert.equal(localDayNumber(new Date(2026,0,2))-localDayNumber(new Date(2026,0,1)),1);
});
test("empty or invalid lists return null",()=>{
  assert.equal(itemOfDay([]),null);assert.equal(itemOfDay(null),null);
});
test("tilt is centred at rest and bounded at the edges",()=>{
  const r={left:0,top:0,width:200,height:100};
  assert.deepEqual(tiltFor(r,100,50),{rx:0,ry:0,mx:50,my:50});
  const edge=tiltFor(r,500,-40,8);
  assert.equal(edge.ry,4);assert.equal(edge.rx,4);assert.equal(edge.mx,100);assert.equal(edge.my,0);
});
