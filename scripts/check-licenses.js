// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
import {readFile,stat} from "node:fs/promises";
const p=JSON.parse(await readFile(new URL("../package.json",import.meta.url),"utf8"));
if(p.license!=="SEE LICENSE IN LICENSE")throw Error("package.json licence must point to the proprietary LICENSE file");
const lic=await readFile(new URL("../LICENSE",import.meta.url),"utf8");
if(!lic.includes("Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.")||!lic.includes("unauthorized copying, modification, redistribution, sublicensing and commercial exploitation are prohibited"))throw Error("LICENSE text is missing the required proprietary notice");
// These are build-time-only tools; neither is shipped as an app runtime dependency.
const approvedBuildTools=new Map([["electron","35.7.5"],["electron-builder","26.0.12"]]);
if(Object.keys(p.dependencies??{}).length)throw Error("Runtime dependencies require an explicit privacy and licence review");
for(const [name,version] of Object.entries(p.devDependencies??{})){
  if(!approvedBuildTools.has(name)||approvedBuildTools.get(name)!==version)throw Error("Dependency needs licence and privacy audit: "+name+"@"+version);
}
for(const section of ["optionalDependencies"])for(const name of Object.keys(p[section]??{})){throw Error("Optional dependency needs audit: "+name);}
const font="../src/assets/fonts/NotoSansDevanagari[wdth,wght].ttf";
const licence="../src/assets/fonts/OFL.txt";
const [fontInfo,licenceText]=await Promise.all([stat(new URL(font,import.meta.url)),readFile(new URL(licence,import.meta.url),"utf8")]);
if(fontInfo.size<100000)throw Error("Bundled Devanagari font is missing or unexpectedly small");
if(!licenceText.includes("SIL OPEN FONT LICENSE Version 1.1"))throw Error("Bundled font OFL 1.1 licence is missing");
console.log("Source-available proprietary application code, audited Electron/Electron Builder build tools, no runtime dependencies, and bundled Noto Sans Devanagari OFL 1.1 asset verified.");
