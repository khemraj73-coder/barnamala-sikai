// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// Progressive key groups for the MPP/LTK Romanized QWERTY practice.
export const ROMANIZED_LESSONS=Object.freeze([
  Object.freeze({id:"home",titleNe:"पाठ १: मध्य पङ्क्ति",titleEn:"Lesson 1: Home row",keys:"asdfghjkl;'",hintNe:"मध्य पङ्क्तिका कुञ्जी अभ्यास गर्नुहोस्।",hintEn:"Practise the home-row keys."}),
  Object.freeze({id:"top",titleNe:"पाठ २: माथिल्लो पङ्क्ति",titleEn:"Lesson 2: Top row",keys:"qwertyuiop[]\\",hintNe:"माथिल्लो अक्षर पङ्क्ति अभ्यास गर्नुहोस्।",hintEn:"Practise the top letter row."}),
  Object.freeze({id:"bottom",titleNe:"पाठ ३: तल्लो पङ्क्ति",titleEn:"Lesson 3: Bottom row",keys:"zxcvbnm,./",hintNe:"तल्लो अक्षर पङ्क्ति अभ्यास गर्नुहोस्।",hintEn:"Practise the bottom letter row."}),
  Object.freeze({id:"digits",titleNe:"पाठ ४: अंक पङ्क्ति",titleEn:"Lesson 4: Number row",keys:"0123456789",hintNe:"नेपाली अंक टाइप गर्ने कुञ्जी अभ्यास गर्नुहोस्।",hintEn:"Practise the number-row keys."})
]);
export function unlockedLessons(progress={}){let count=1;for(let i=0;i<ROMANIZED_LESSONS.length-1;i++){if(progress[ROMANIZED_LESSONS[i].id])count++;else break;}return ROMANIZED_LESSONS.slice(0,count);}
export function lessonMatches(lesson,typed=""){return String(typed)===lesson.keys;}
