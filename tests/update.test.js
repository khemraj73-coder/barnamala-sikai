// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
import test from "node:test";
import assert from "node:assert/strict";
import {parseVersion,compareVersions,pickAsset,evaluateRelease,backoffDelay,dueForCheck,detectPlatform} from "../src/core/update.js";
const assets=["Barnamala-Sikai-Setup-0.7.0-x64.exe","Barnamala-Sikai-0.7.0-mac-arm64.dmg","Barnamala-Sikai-0.7.0-mac-x64.zip","Barnamala-Sikai-0.7.0-linux-x86_64.AppImage","Barnamala-Sikai-0.7.0-android.apk","Barnamala-Sikai-0.7.0-ios-unsigned.ipa","SHA256SUMS.txt"].map(name=>({name,browser_download_url:"https://x/"+name,size:1}));
test("version parsing and comparison",()=>{
  assert.deepEqual(parseVersion("v1.2.3").n,[1,2,3]);
  assert.equal(parseVersion("banana"),null);
  assert.equal(compareVersions("0.10.0","0.9.9"),1);
  assert.equal(compareVersions("v0.6.0","0.6.0"),0);
  assert.equal(compareVersions("0.6.0-rc1","0.6.0"),-1);
});
test("platform asset choice never returns a zip",()=>{
  assert.match(pickAsset("windows",assets).name,/Setup.*\.exe$/);
  assert.match(pickAsset("mac",assets).name,/\.dmg$/);
  assert.match(pickAsset("linux",assets).name,/AppImage$/);
  assert.match(pickAsset("android",assets).name,/\.apk$/);
  assert.match(pickAsset("ios",assets).name,/\.ipa$/);
  assert.equal(pickAsset("web",assets),null);
  assert.equal(pickAsset("mac",[{name:"a-mac-x64.zip"}]),null);
});
test("release evaluation: newer, same, skipped, draft",()=>{
  const rel={tag_name:"v0.7.0",body:"notes",html_url:"https://x/r",assets};
  assert.equal(evaluateRelease(rel,{current:"0.6.0",platform:"android"}).status,"available");
  assert.equal(evaluateRelease(rel,{current:"0.7.0",platform:"android"}).status,"current");
  assert.equal(evaluateRelease(rel,{current:"0.6.0",skipped:"0.7.0"}).status,"skipped");
  assert.equal(evaluateRelease({...rel,draft:true},{current:"0.6.0"}).status,"none");
  assert.equal(evaluateRelease({tag_name:"nightly"},{current:"0.6.0"}).status,"none");
  assert.equal(evaluateRelease(null,{current:"0.6.0"}).status,"none");
});
test("backoff and check cadence",()=>{
  assert.equal(backoffDelay(0),60000);assert.equal(backoffDelay(2),240000);assert.equal(backoffDelay(20),1800000);
  assert.equal(dueForCheck(0,1000),true);assert.equal(dueForCheck(1000,2000),false);assert.equal(dueForCheck(1000,1000+7*3600000),true);
  assert.equal(dueForCheck(5000,1000),true);
});
test("platform detection",()=>{
  assert.equal(detectPlatform({userAgent:"Mozilla/5.0 (Linux; Android 14)"}),"android");
  assert.equal(detectPlatform({userAgent:"Mozilla/5.0 (Windows NT 10.0)"}),"windows");
  assert.equal(detectPlatform({userAgent:"Mozilla/5.0 (Macintosh; Intel Mac OS X)"}),"mac");
});
