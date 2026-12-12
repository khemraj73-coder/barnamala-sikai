// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {validatePack,childVisibleItems} from "../src/core/content.js";
import {readFile} from "node:fs/promises";

test("reviewed seed content validates and is available to child activities",async()=>{
 const p=JSON.parse(await readFile(new URL("../content/ne/starter.json",import.meta.url),"utf8"));
 assert.deepEqual(validatePack(p),[]);
 assert.equal(p.letters.length,49);assert.equal(p.numbers.length,10);assert.equal(p.words.length,30);
 assert.ok(p.numbers.every(x=>x.nameNe&&x.meaningEn));
 assert.equal(p.review.status,"human-reviewed");
 assert.equal(p.review.reviewer,"Khemraj Bhattarai");
 assert.equal(childVisibleItems(p.letters).length,49);
 assert.equal(childVisibleItems(p.numbers).length,10);
 assert.equal(childVisibleItems(p.words).length,30);
 assert.ok([...p.letters,...p.numbers,...p.words].every(x=>x.verified===true&&x.reviewer===p.review.reviewer));
});
test("only Khemraj Bhattarai can approve child-facing content",()=>{
 const pack={schemaVersion:1,language:"ne",letters:[{id:"a",value:"अ",verified:true,reviewer:"Another Reviewer"}],numbers:[],words:[]};
 assert.ok(validatePack(pack).some(x=>x.includes("must be reviewed by Khemraj Bhattarai")));
 assert.equal(childVisibleItems(pack.letters).length,0);
});
test("verified content requires a reviewer",()=>{
 assert.ok(validatePack({schemaVersion:1,language:"ne",letters:[{id:"a",value:"अ",verified:true,reviewer:null}],numbers:[],words:[]}).some(x=>x.includes("requires reviewer")));
});
test("duplicate IDs are rejected",()=>{
 assert.ok(validatePack({schemaVersion:1,language:"ne",letters:[{id:"a",value:"अ",verified:false,reviewer:null},{id:"a",value:"आ",verified:false,reviewer:null}],numbers:[],words:[]}).some(x=>x.includes("unique")));
});
test("starter vocabulary categories are coherent and all entries carry review approval",async()=>{
 const p=JSON.parse(await readFile(new URL("../content/ne/starter.json",import.meta.url),"utf8"));
 const expected={family:["आमा","बुबा"],home:["घर"],nature:["पानी","फूल","रुख","घाम"],food:["फल","स्याउ","केरा","आँप"],animals:["कुकुर","बिरालो","गाई","घोडा","हात्ती","माछा","चरा"],sky:["चन्द्रमा","तारा"],school:["किताब","कलम","विद्यालय","झोला"],body:["आँखा","कान","नाक","हात","खुट्टा"],play:["बल"]};
 for(const [category,values] of Object.entries(expected))for(const value of values)assert.ok(p.words.some(x=>x.value===value&&x.category===category),`missing ${value} in ${category}`);
 assert.ok([...p.letters,...p.numbers,...p.words].every(x=>x.verified===true&&x.reviewer==="Khemraj Bhattarai"));
});
