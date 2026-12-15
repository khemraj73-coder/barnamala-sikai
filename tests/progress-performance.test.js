// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import test from "node:test";
import assert from "node:assert/strict";
import { summarizeProgress } from "../src/core/progress.js";

test("counts duplicate daily sessions and computes streak from unique active days", () => {
  const report = summarizeProgress({
    completed: 4,
    sessions: [
      { date: "2026-12-14" },
      { date: "2026-12-14" },
      { date: "2026-12-15" },
      { date: "2026-12-16" },
    ],
  }, new Date("2026-12-16T12:00:00"));
  assert.equal(report.todayCount, 1);
  assert.equal(report.streak, 3);
  assert.equal(report.daily.find(day => day.date === "2026-12-14").count, 2);
});

test("keeps the existing grace for a day with no session today", () => {
  const report = summarizeProgress({
    sessions: [{ date: "2026-12-14" }, { date: "2026-12-15" }],
  }, new Date("2026-12-16T12:00:00"));
  assert.equal(report.streak, 2);
});

test("ignores malformed session entries safely", () => {
  const report = summarizeProgress({ sessions: [null, {}, { date: 123 }] }, new Date("2026-12-16T12:00:00"));
  assert.equal(report.streak, 0);
  assert.equal(report.todayCount, 0);
});
