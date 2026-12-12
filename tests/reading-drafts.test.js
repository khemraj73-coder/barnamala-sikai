// SPDX-License-Identifier: MIT
import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const pack=JSON.parse(await readFile(new URL("../content/ne/reading-drafts.json",import.meta.url),"utf8"));
test("new stories and rhymes stay hidden until a human review",()=>{
  assert.equal(pack.status,"draft");
  assert.equal(pack.review.status,"draft-awaiting-human-review");
  assert.equal(pack.review.reviewer,null);
  assert.equal(pack.stories.length,5);
  assert.equal(pack.rhymes.length,5);
  for(const item of [...pack.stories,...pack.rhymes]){
    assert.equal(item.verified,false);
    assert.equal(item.reviewer,null);
  }
});
test("draft stories include a short reading passage and comprehension question",()=>{
  for(const story of pack.stories){
    assert.ok(story.paragraphs.length>=3);
    assert.ok(story.questions.length>=1);
    assert.ok(story.title.length>0);
  }
});
