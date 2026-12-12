// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import {recordSession,summarizeProgress,updateGameStats,unlockedGameLevels} from "../src/core/progress.js";
test("records local learning sessions and module totals",()=>{
 const start=new Date("2026-12-13T10:00:00.000Z");
 const p=recordSession({completed:2,byModule:{alphabet:2}},"words",start);
 assert.equal(p.completed,3);assert.equal(p.byModule.words,1);assert.equal(p.sessions[0].date,"2026-12-13");
});
test("weekly report counts sessions by day and computes a current streak",()=>{
 const now=new Date("2026-12-13T12:00:00.000Z");
 let p={completed:0,byModule:{}};
 for(const date of ["2026-12-11","2026-12-12","2026-12-13"])p=recordSession(p,"alphabet",new Date(date+"T09:00:00.000Z"));
 const report=summarizeProgress(p,now);
 assert.equal(report.todayCount,1);assert.equal(report.streak,3);assert.equal(report.daily.length,7);
});
test("game statistics track wins, mistakes and best streak",()=>{
 let s=updateGameStats({},true);s=updateGameStats(s,true);s=updateGameStats(s,false);
 assert.equal(s.correct,2);assert.equal(s.wrong,1);assert.equal(s.streak,0);assert.equal(s.bestStreak,2);
});
test("game levels unlock progressively from successful answers",()=>{
 assert.deepEqual(unlockedGameLevels(0).map(x=>x.id),["letters"]);
 assert.deepEqual(unlockedGameLevels(6).map(x=>x.id),["letters","numbers","words"]);
 assert.equal(unlockedGameLevels(10).length,4);
});
