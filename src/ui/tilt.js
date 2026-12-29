// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// Gentle 3D tilt + light glare for cards and buttons. Mouse/pen only, never on
// touch, and fully disabled when the device asks for reduced motion.
export const TILT_SELECTOR=".tilt,.module-card,.learn-card,.answer,.memory-card,.daily-card,.flash-card";
export function tiltFor(rect,x,y,max=8){
  const px=Math.min(1,Math.max(0,(x-rect.left)/rect.width)),py=Math.min(1,Math.max(0,(y-rect.top)/rect.height));
  return {rx:+((0.5-py)*max).toFixed(2),ry:+((px-0.5)*max).toFixed(2),mx:Math.round(px*100),my:Math.round(py*100)};
}
export function enableTilt(doc=document,win=window){
  const reduce=win.matchMedia?.("(prefers-reduced-motion: reduce)");
  let active=null,frame=0,last=null;
  const reset=el=>{if(!el)return;el.classList.remove("is-tilting");for(const p of ["--rx","--ry","--mx","--my"])el.style.removeProperty(p);};
  const apply=()=>{frame=0;if(!active||!last)return;const v=tiltFor(active.getBoundingClientRect(),last.x,last.y,active.classList.contains("flash-card")?4:8);active.style.setProperty("--rx",v.rx+"deg");active.style.setProperty("--ry",v.ry+"deg");active.style.setProperty("--mx",v.mx+"%");active.style.setProperty("--my",v.my+"%");};
  doc.addEventListener("pointermove",e=>{
    if(e.pointerType==="touch"||reduce?.matches)return;
    const el=e.target.closest?.(TILT_SELECTOR);
    if(el!==active){reset(active);active=el;if(el)el.classList.add("is-tilting");}
    if(!el)return;last={x:e.clientX,y:e.clientY};if(!frame)frame=win.requestAnimationFrame(apply);
  },{passive:true});
  doc.addEventListener("pointerleave",()=>{reset(active);active=null;},true);
  doc.documentElement.addEventListener("mouseleave",()=>{reset(active);active=null;});
  reduce?.addEventListener?.("change",()=>{reset(active);active=null;});
}
