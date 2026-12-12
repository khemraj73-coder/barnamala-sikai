// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import {readFile} from "node:fs/promises";
import {validatePack,APPROVED_REVIEWER} from "../src/core/content.js";
const p=JSON.parse(await readFile(new URL("../content/ne/starter.json",import.meta.url),"utf8"));
const errors=validatePack(p);
const all=[...(p.letters||[]),...(p.numbers||[]),...(p.words||[])];
if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
else if(p.review?.status!=="human-reviewed"||p.review?.reviewer!==APPROVED_REVIEWER||!p.review?.reviewedOn){
  console.error("Review metadata must identify a completed review, reviewer and date.");process.exitCode=1;
}else if(all.some(x=>x.verified!==true||x.reviewer!==APPROVED_REVIEWER)){
  console.error("Every released seed item must be verified by the reviewer recorded in pack metadata.");process.exitCode=1;
}else{
  console.log(`Valid reviewed pack: ${p.letters.length} letters, ${p.numbers.length} digits, ${p.words.length} words; reviewer: ${APPROVED_REVIEWER}.`);
}
