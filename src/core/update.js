// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
// Pure update-check logic (no DOM, no network) so it can be unit tested.
export function parseVersion(v){
  const m=/^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/.exec(String(v||"").trim());
  return m?{n:[+m[1],+m[2],+m[3]],pre:m[4]||""}:null;
}
export function compareVersions(a,b){
  const x=parseVersion(a),y=parseVersion(b);
  if(!x||!y)return 0;
  for(let i=0;i<3;i++)if(x.n[i]!==y.n[i])return x.n[i]>y.n[i]?1:-1;
  if(x.pre===y.pre)return 0;
  if(!x.pre)return 1;
  if(!y.pre)return -1;
  return x.pre>y.pre?1:-1;
}
export function detectPlatform(nav=globalThis.navigator||{}){
  const ua=String(nav.userAgent||"");
  if(/Android/i.test(ua))return "android";
  if(/iPhone|iPad|iPod/i.test(ua))return "ios";
  if(/Windows/i.test(ua))return "windows";
  if(/Mac OS X|Macintosh/i.test(ua))return "mac";
  if(/Linux|X11/i.test(ua))return "linux";
  return "web";
}
const RULES={
  windows:[/-Setup-.*\.exe$/i],
  mac:[/-mac-arm64\.dmg$/i,/-mac-x64\.dmg$/i,/\.dmg$/i],
  linux:[/\.AppImage$/i,/\.deb$/i],
  android:[/-android\.apk$/i,/\.apk$/i],
  ios:[/\.ipa$/i]
};
// Direct installer for this platform, never a zip. Web has none (use Reload).
export function pickAsset(platform,assets=[]){
  for(const rule of RULES[platform]||[]){
    const hit=assets.find(a=>rule.test(a.name||"")&&!/\.zip$/i.test(a.name||""));
    if(hit)return hit;
  }
  return null;
}
export function evaluateRelease(release,{current,skipped="",platform="web"}={}){
  if(!release||release.draft||release.prerelease)return {status:"none"};
  const tag=String(release.tag_name||"");
  if(!parseVersion(tag))return {status:"none"};
  if(compareVersions(tag,current)<=0)return {status:"current"};
  const version=tag.replace(/^v/,"");
  if(skipped&&skipped===version)return {status:"skipped",version};
  const asset=pickAsset(platform,release.assets||[]);
  return {status:"available",version,notes:String(release.body||"").slice(0,1200),page:release.html_url||"",asset:asset?{name:asset.name,url:asset.browser_download_url,size:asset.size||0}:null};
}
// Quiet retry schedule: 1 min, 2, 4 … capped at 30 min. Offline never errors.
export function backoffDelay(attempt){return Math.min(30*60000,60000*2**Math.max(0,attempt));}
export function dueForCheck(lastMs,nowMs,everyMs=6*3600000){return !lastMs||nowMs-lastMs>=everyMs||nowMs<lastMs;}
