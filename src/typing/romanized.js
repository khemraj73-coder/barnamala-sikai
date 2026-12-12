// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// Mapping transcribed from the MPP/LTK Keyman 1.0.0 source.
// Source and MIT attribution: docs/KEYBOARD_LAYOUTS.md.
export const ROMANIZED_BASE=Object.freeze({
  "0":"०","1":"१","2":"२","3":"३","4":"४","5":"५","6":"६","7":"७","8":"८","9":"९",
  q:"ट",w:"ौ",e:"े",r:"र",t:"त",y:"य",u:"ु",i:"ि",o:"ो",p:"प","[":"इ","]":"ए","\\":"ॐ",
  a:"ा",s:"स",d:"द",f:"उ",g:"ग",h:"ह",j:"ज",k:"क",l:"ल",";":";","'":"'",
  z:"ष",x:"ड",c:"च",v:"व",b:"ब",n:"न",m:"म",",":",",".":"।","/":"्",
  "`":"़","=":"‍","-":"-","~":"ऽ","_":"_","+":"‌","!":"!","@":"@","#":"#","$":"रु.","%":"%","^":"^","&":"&","*":"*","(":"(",")":")","<":"ङ",">":".","|":"ः","{":"ई","}":"ऐ"
});
export const ROMANIZED_SHIFT=Object.freeze({
  q:"ठ",w:"औ",e:"ै",r:"ृ",t:"थ",y:"ञ",u:"ू",i:"ी",o:"ओ",p:"फ","[":"ई","]":"ऐ","\\":"ः",
  a:"आ",s:"श",d:"ध",f:"ऊ",g:"घ",h:"अ",j:"झ",k:"ख",l:"॥",";":":",'"':'"',
  z:"ऋ",x:"ढ",c:"छ",v:"ँ",b:"भ",n:"ण",m:"ं",",":"ङ",".":".","/":"?",
  "0":")","1":"!","2":"@","3":"#","4":"रु.","5":"%","6":"^","7":"&","8":"*","9":"(","=":"‌","[":"ई","]":"ऐ","\\":"ः","`":"ऽ","-":"_",";":":",",":"ङ",".":".","/":"?"
});
export const ROMANIZED_ROWS=Object.freeze(["0123456789","qwertyuiop[]\\","asdfghjkl;'","zxcvbnm,./"]);
export function mappedKey(key,{shift=false}={}){const k=String(key);return (shift?ROMANIZED_SHIFT:ROMANIZED_BASE)[k.toLowerCase()]??(shift?ROMANIZED_BASE[k]??key:ROMANIZED_BASE[k]??key);}
export function convertRomanized(input="",{shift=false}={}){const map=shift?ROMANIZED_SHIFT:ROMANIZED_BASE;return Array.from(String(input),ch=>map[ch.toLowerCase()]??map[ch]??ch).join("");}

export function physicalKey(code){
  if(String(code).startsWith("Key"))return String(code).slice(3).toLowerCase();
  if(String(code).startsWith("Digit"))return String(code).slice(5);
  return ({BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`",Equal:"=",Minus:"-"}[code]??null);
}
