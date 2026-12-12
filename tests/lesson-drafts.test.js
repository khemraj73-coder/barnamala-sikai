// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {childVisibleItems} from "../src/core/content.js";
test("new matra, word-building and sentence lesson outlines stay hidden until human review",async()=>{
 const pack=JSON.parse(await readFile(new URL("../content/ne/lesson-drafts.json",import.meta.url),"utf8"));
 assert.equal(pack.status,"draft-awaiting-human-review");
 assert.equal(pack.lessons.length,4);
 assert.ok(pack.lessons.every(x=>x.verified===false&&x.reviewer===null));
 assert.equal(childVisibleItems(pack.lessons).length,0);
});
