// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// LTK / MPP Nepali Unicode Romanized QWERTY mapping. See docs/KEYBOARD_LAYOUTS.md.
export const ROMANIZED_BASE=Object.freeze({
  q:"ट",w:"ौ",e:"े",r:"र",t:"त",y:"य",u:"ु",i:"ि",o:"ो",p:"प","[":"इ","]":"ए","\\":"ॐ",
  a:"ा",s:"स",d:"द",f:"उ",g:"ग",h:"ह",j:"ज",k:"क",l:"ल",";":";","'":"' ",
  z:"ष",x:"ड",c:"च",v:"व",b:"ब",n:"न",m:"म",",":",",".":"।","/":"्"
});
export const ROMANIZED_SHIFT=Object.freeze({
  q:"ठ",w:"औ",e:"ै",r:"ृ",t:"थ",y:"ज",u:"ू",i:"ी",o:"ओ",p:"फ","[":"ई","]":"ऐ","\\":"ः",
  a:"आ",s:"श",d:"ध",f:"ऊ",g:"घ",h:"अ",j:"झ",k:"ख",l:"॥",";":":",'"':'"',
  z:"ऋ",x:"ढ",c:"छ",v:"ँ",b:"भ",n:"ण",m:"ं",",":"ङ",".":"।","/":"?"
});
export const ROMANIZED_ROWS=Object.freeze(["qwertyuiop[]\\","asdfghjkl;'","zxcvbnm,./"]);
export function mappedKey(key,{shift=false}={}){const k=String(key).toLowerCase();return (shift?ROMANIZED_SHIFT:ROMANIZED_BASE)[k]??String(key);}
export function convertRomanized(input="",{shift=false}={}){const map=shift?ROMANIZED_SHIFT:ROMANIZED_BASE;return Array.from(String(input),ch=>map[ch.toLowerCase()]??ch).join("");}
