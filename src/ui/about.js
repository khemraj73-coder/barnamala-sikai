// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
import {meta} from "../meta.js";
const T={
 ne:{title:"बारे",app:meta.displayNameNe,desc:"बालबालिकाका लागि सुरक्षित, अफलाइन, विज्ञापनरहित नेपाली वर्णमाला, अङ्क, शब्द, ट्रेसिङ र टाइपिङ सिकाइ एप।",feat:["अफलाइन पूर्ण रूपमा चल्छ","विज्ञापन, खाता र ट्र्याकिङ छैन","३D हल्का hover र tilt डिजाइन","पढिसकेका सामग्री मात्र बालबालिकालाई देखिन्छ","अभिभावक प्रगति (यन्त्रभित्र मात्र)","अपडेट सूचना (गोप्य डेटा नपठाइ)"],ver:"संस्करण",repo:"GitHub रिपोज",lic:"इजाजतपत्र",licv:"स्रोत-उपलब्ध proprietary · सर्वाधिकार सुरक्षित",upd:"अपडेट जाँच्नुहोस्",close:"बन्द",upinfo:"अपडेट जाँच वैकल्पिक छ; इन्टरनेट नभए चुपचाप छोडिन्छ।"},
 en:{title:"About",app:meta.displayName,desc:"A safe, offline, ad-free Nepali alphabet, numbers, words, tracing and typing app for children.",feat:["Works fully offline","No ads, accounts or tracking","Light 3D hover and tilt design","Only reviewed content is shown to children","Parent progress (on this device only)","Update notice (no personal data sent)"],ver:"Version",repo:"GitHub repository",lic:"Licence",licv:"Source-available proprietary · All rights reserved",upd:"Check for updates",close:"Close",upinfo:"Update checks are optional and stay silent when offline."}
};
export function openAbout({lang="ne",doc=document,onCheck}={}){
 doc.getElementById("about-dialog")?.remove();
 const t=T[lang]||T.ne;
 const wrap=doc.createElement("div");wrap.id="about-dialog";wrap.className="about-backdrop";
 wrap.innerHTML='<div class="about-card" role="dialog" aria-modal="true" aria-labelledby="about-title"><button class="about-x quiet" id="about-close" aria-label="'+t.close+'">✕</button><div class="about-hero"><img src="./src/assets/svg/icon.svg" alt="" width="84" height="84"><div><h2 id="about-title">'+t.app+'</h2><p class="about-ver">'+t.ver+' <b class="ver-anim" id="about-ver">'+meta.version+'</b></p></div></div><p>'+t.desc+'</p><ul class="about-feat">'+t.feat.map(f=>'<li>'+f+'</li>').join("")+'</ul><div class="about-dev"><strong>'+meta.author+' · KRB</strong><span>Developer • Builder • Innovator</span><em>AI-powered software builder passionate about creating innovative applications, smart solutions, and open-source projects.</em><span>🚀 Dream • Code • Build • Share.</span><span>Turning Ideas into Digital Reality.</span><a href="mailto:'+meta.email+'">'+meta.email+'</a><a href="'+meta.repoUrl+'" target="_blank" rel="noopener noreferrer">GitHub @Khemraj73-coder · '+t.repo+'</a></div><p class="small-note"><b>'+t.lic+':</b> '+t.licv+'<br>Copyright © 2026 Khemraj Bhattarai.<br>'+t.upinfo+'</p><div class="update-actions"><button class="primary" id="about-update">'+t.upd+'</button><button class="secondary" id="about-done">'+t.close+'</button></div></div>';
 doc.body.appendChild(wrap);
 const close=()=>{wrap.remove();};
 wrap.querySelector("#about-close").onclick=close;wrap.querySelector("#about-done").onclick=close;
 wrap.addEventListener("click",e=>{if(e.target===wrap)close();});
 wrap.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
 wrap.querySelector("#about-update").onclick=()=>{close();onCheck?.();};
 wrap.querySelector("#about-close").focus();
 return wrap;
}
