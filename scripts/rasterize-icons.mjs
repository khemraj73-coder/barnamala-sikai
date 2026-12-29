// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// Rasterize the icon SVGs to 1024px PNG masters with Chromium (dev-only tool;
// Playwright is never shipped in the app). Usage: node scripts/rasterize-icons.mjs
import {chromium} from "@playwright/test";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import path from "node:path";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const jobs=[
  ["src/assets/svg/icon.svg","build/master-icon.png"],
  ["src/assets/svg/icon-maskable.svg","build/master-maskable.png"],
  ["build/icon-foreground.svg","build/master-foreground.png"]
];
await mkdir(path.join(root,"build"),{recursive:true});
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1024,height:1024},deviceScaleFactor:1});
for(const [src,out] of jobs){
  const svg=await readFile(path.join(root,src),"utf8");
  await page.setContent(`<!doctype html><style>html,body{margin:0;background:transparent}svg{display:block;width:1024px;height:1024px}</style>${svg}`);
  const png=await page.screenshot({omitBackground:true,clip:{x:0,y:0,width:1024,height:1024}});
  await writeFile(path.join(root,out),png);
  console.log("wrote",out);
}
await browser.close();
