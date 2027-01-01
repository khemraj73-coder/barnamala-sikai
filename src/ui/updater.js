// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
// Optional, account-free update check against the public GitHub Releases API.
// It sends no personal data, never blocks start-up, and stays silent offline.
import {meta} from "../meta.js";
import {evaluateRelease,detectPlatform,backoffDelay,dueForCheck} from "../core/update.js";
const TEXT={
 ne:{title:"नयाँ संस्करण उपलब्ध छ",ver:"संस्करण",whatsNew:"के नयाँ छ",now:"अहिले अपडेट गर्नुहोस्",later:"पछि",skip:"यो संस्करण छोड्नुहोस्",reload:"रिलोड गर्नुहोस्",page:"रिलिज पेज",offline:"इन्टरनेट छैन — जोडिएपछि आफैं हुन्छ",online:"इन्टरनेट फेरि जोडियो",none:"तपाईंसँग पछिल्लो संस्करण छ",checking:"जाँच्दै…",installHint:"डाउनलोड भएपछि फाइल खोलेर स्थापना गर्नुहोस् (अनसाइन्ड, सुरक्षित रूपमा जाँच्न SHA256SUMS प्रयोग गर्नुहोस्)।",swReady:"नयाँ संस्करण तयार छ — रिलोड गर्नुहोस्"},
 en:{title:"A new version is available",ver:"Version",whatsNew:"What's new",now:"Update now",later:"Later",skip:"Skip this version",reload:"Reload",page:"Release page",offline:"No internet — it will happen automatically when connected",online:"Back online",none:"You have the latest version",checking:"Checking…",installHint:"Open the downloaded file to install (unsigned; verify it with SHA256SUMS).",swReady:"A new version is ready — reload"}
};
export function createUpdater({store,getLang=()=>"ne",doc=document,win=window,fetchFn=win.fetch?.bind(win)}={}){
 const platform=detectPlatform(win.navigator);
 let attempt=0,timer=0,busy=false,shown=null,last=null;
 const tx=()=>TEXT[getLang()]||TEXT.ne;
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 function toast(msg){
  let el=doc.getElementById("net-toast");
  if(!el){el=doc.createElement("div");el.id="net-toast";el.className="net-toast";el.setAttribute("role","status");doc.body.appendChild(el);}
  el.textContent=msg;el.classList.add("show");win.clearTimeout(el._t);el._t=win.setTimeout(()=>el.classList.remove("show"),3200);
 }
 async function fetchLatest(){
  const ctl=new AbortController(),to=win.setTimeout(()=>ctl.abort(),8000);
  try{
   const res=await fetchFn(meta.releasesApi,{signal:ctl.signal,headers:{Accept:"application/vnd.github+json"},cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});
   if(!res.ok)throw new Error("status "+res.status);
   return await res.json();
  }finally{win.clearTimeout(to);}
 }
 function close(){doc.getElementById("update-dialog")?.remove();shown=null;}
 function show(info){
  close();shown=info;const t=tx();
  const wrap=doc.createElement("div");wrap.id="update-dialog";wrap.className="update-backdrop";
  const notes=info.notes?'<h3>'+t.whatsNew+'</h3><pre class="update-notes">'+esc(info.notes)+'</pre>':"";
  const primary=info.asset?'<a class="primary update-now" id="update-now" href="'+esc(info.asset.url)+'" target="_blank" rel="noopener noreferrer">'+t.now+'</a>':'<a class="primary update-now" id="update-now" href="'+esc(info.page||meta.releasesPage)+'" target="_blank" rel="noopener noreferrer">'+t.page+'</a>';
  wrap.innerHTML='<div class="update-card" role="alertdialog" aria-modal="true" aria-labelledby="update-title"><div class="update-badge">KRB</div><h2 id="update-title">'+t.title+'</h2><p class="update-ver">'+t.ver+' <b>'+esc(meta.version)+'</b> → <b>'+esc(info.version)+'</b></p>'+notes+(info.asset?'<p class="small-note">'+t.installHint+'</p>':'')+'<div class="update-actions">'+primary+'<button class="secondary" id="update-later">'+t.later+'</button><button class="quiet" id="update-skip">'+t.skip+'</button></div></div>';
  doc.body.appendChild(wrap);
  wrap.querySelector("#update-later").onclick=close;
  wrap.querySelector("#update-skip").onclick=()=>{store.set("skipUpdate",info.version);close();};
  wrap.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  wrap.querySelector("#update-now").focus();
 }
 async function check({manual=false}={}){
  if(busy||!fetchFn)return last;
  if(!manual&&!dueForCheck(Number(store.get("updateChecked",0)),Date.now()))return last;
  if(win.navigator.onLine===false){if(manual)toast(tx().offline);schedule();return {status:"offline"};}
  busy=true;
  try{
   const release=await fetchLatest();
   store.set("updateChecked",Date.now());attempt=0;
   last=evaluateRelease(release,{current:meta.version,skipped:manual?"":store.get("skipUpdate",""),platform});
   if(last.status==="available"&&(platform!=="web"||manual))show(last);
   else if(last.status==="current"&&manual)toast(tx().none);
  }catch{
   last={status:"offline"};if(manual)toast(tx().offline);
   attempt++;schedule();
  }finally{busy=false;}
  return last;
 }
 function schedule(){win.clearTimeout(timer);timer=win.setTimeout(()=>check(),backoffDelay(attempt));}
 function start(){
  // Never on the critical path: wait until the app is idle, then check.
  const idle=win.requestIdleCallback||(fn=>win.setTimeout(fn,2500));
  idle(()=>check(),{timeout:6000});
  win.setInterval(()=>check(),3*3600000);
  win.addEventListener("online",()=>{toast(tx().online);attempt=0;check();});
  win.addEventListener("offline",()=>toast(tx().offline));
 }
 function offerReload(){
  const t=tx();let el=doc.getElementById("sw-toast");el?.remove();
  el=doc.createElement("div");el.id="sw-toast";el.className="net-toast show sw-toast";el.setAttribute("role","status");
  el.innerHTML='<span>'+t.swReady+'</span> <button class="primary" id="sw-reload">'+t.reload+'</button>';
  doc.body.appendChild(el);el.querySelector("#sw-reload").onclick=()=>win.location.reload();
 }
 return {start,check,show,close,toast,offerReload,get current(){return shown;}};
}
