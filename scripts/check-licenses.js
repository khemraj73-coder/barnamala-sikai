// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import {readFile,stat} from "node:fs/promises";
const p=JSON.parse(await readFile(new URL("../package.json",import.meta.url),"utf8"));
if(p.license!=="MIT")throw Error("Code licence must be MIT");
for(const section of ["dependencies","devDependencies","optionalDependencies"])for(const name of Object.keys(p[section]??{})){console.error("Dependency needs licence audit: "+name);process.exitCode=1;}
const font="../src/assets/fonts/NotoSansDevanagari[wdth,wght].ttf";
const licence="../src/assets/fonts/OFL.txt";
const [fontInfo,licenceText]=await Promise.all([stat(new URL(font,import.meta.url)),readFile(new URL(licence,import.meta.url),"utf8")]);
if(fontInfo.size<100000)throw Error("Bundled Devanagari font is missing or unexpectedly small");
if(!licenceText.includes("SIL OPEN FONT LICENSE Version 1.1"))throw Error("Bundled font OFL 1.1 licence is missing");
console.log("MIT application code, no runtime dependencies, and bundled Noto Sans Devanagari OFL 1.1 asset verified.");
