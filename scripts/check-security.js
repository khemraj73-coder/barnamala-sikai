// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
import {readFile,readdir} from "node:fs/promises";
import {join} from "node:path";
const roots=["src","content"];
const files=[];
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await walk(p);else if(/\.(js|css|json|html)$/.test(e.name))files.push(p);}}
for(const root of roots)await walk(root);
files.push("index.html","service-worker.js");
const problems=[];
for(const file of files){const s=await readFile(file,"utf8");if(/https?:\/\//i.test(s.replaceAll("https://api.github.com","").replaceAll("https://github.com/khemraj73-coder/barnamala-sikai",""))&&!file.endsWith("meta.js"))problems.push(file+": external URL found; manually justify or remove");if(/\beval\s*\(|new Function\s*\(/.test(s))problems.push(file+": dynamic code execution found");if(/\b(localStorage|sessionStorage)\b/.test(s)&&!file.endsWith("storage.js"))problems.push(file+": direct browser storage access bypasses storage abstraction");}
if(problems.length){console.error(problems.join("\n"));process.exitCode=1;}else console.log("Security source scan passed; manual network and browser audits remain required.");