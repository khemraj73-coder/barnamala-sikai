// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
function localDateKey(date){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
export function recordSession(progress,module,at=new Date()){
  const next={completed:0,byModule:{},last:"alphabet",...progress,byModule:{...(progress?.byModule||{})}};
  next.completed=(next.completed||0)+1;
  next.byModule[module]=(next.byModule[module]||0)+1;
  next.last=module;
  const date=localDateKey(at);
  next.sessions=[...(next.sessions||[]),{module,date,at:at.toISOString()}].slice(-1000);
  return next;
}
export function summarizeProgress(progress={},now=new Date()){
  const sessions=Array.isArray(progress.sessions)?progress.sessions:[];
  // Build one bounded date index instead of rescanning the session history
  // separately for each dashboard day and each streak day.
  const countsByDate=new Map();
  for(const session of sessions){
    if(typeof session?.date==="string")countsByDate.set(session.date,(countsByDate.get(session.date)||0)+1);
  }
  const days=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setDate(d.getDate()-(6-i));return localDateKey(d);});
  const daily=days.map(date=>({date,count:countsByDate.get(date)||0}));
  const byModule={...(progress.byModule||{})};
  let streak=0;
  for(let i=0;i<365;i++){const d=new Date(now);d.setDate(d.getDate()-i);const key=localDateKey(d);if(countsByDate.has(key))streak++;else if(i===0)continue;else break;}
  return {completed:progress.completed||0,byModule,daily,todayCount:daily.at(-1).count,streak};
}
export function updateGameStats(stats={},correct){
  const next={correct:0,wrong:0,streak:0,bestStreak:0,...stats};
  if(correct){next.correct++;next.streak++;next.bestStreak=Math.max(next.bestStreak,next.streak);}
  else{next.wrong++;next.streak=0;}
  return next;
}
export const GAME_LEVELS=[
  {id:"letters",titleNe:"अक्षर साथी",titleEn:"Letter Explorer",module:"letters",unlock:0,starAt:5},
  {id:"numbers",titleNe:"अंक जादुगर",titleEn:"Number Wizard",module:"numbers",unlock:3,starAt:5},
  {id:"words",titleNe:"शब्द खोजी",titleEn:"Word Detective",module:"words",unlock:6,starAt:5},
  {id:"mix",titleNe:"महाचुनौती",titleEn:"Super Challenge",module:"mix",unlock:10,starAt:8}
];
export function unlockedGameLevels(wins=0){return GAME_LEVELS.filter(level=>wins>=level.unlock);}
