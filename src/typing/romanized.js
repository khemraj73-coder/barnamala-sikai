// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// Reference-derived base layer only; source image is linked in docs/KEYBOARD_LAYOUTS.md.
export const ROMANIZED_BASE=Object.freeze({
  q:"ट",w:"औ",e:"ऐ",r:"ऋ",t:"त",y:"य",u:"उ",i:"इ",o:"ओ",p:"फ","[":"ई","]":"ए",
  a:"आ",s:"श",d:"ध",f:"ऊ",g:"घ",h:"अ",j:"झ",k:"ख",l:"ल",
  z:"ष",x:"ठ",c:"ज्ञ",v:"ँ",b:"भ",n:"ण",m:"ं",",":"ङ",".":"।"
});
export const ROMANIZED_ROWS=Object.freeze(["qwertyuiop[]","asdfghjkl","zxcvbnm,."]);
export function convertRomanized(input=""){return Array.from(String(input),ch=>ROMANIZED_BASE[ch.toLowerCase()]??ch).join("");}
export function mappedKey(key){return ROMANIZED_BASE[String(key).toLowerCase()]??String(key);}
