// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// "Letter of the day": a deterministic pick from reviewed items, based only on
// the device-local calendar date. Nothing is stored or sent anywhere.
export function localDayNumber(date=new Date()){
  return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
}
export function itemOfDay(items=[],date=new Date()){
  const list=Array.isArray(items)?items.filter(x=>x!==null&&x!==undefined):[];
  if(!list.length)return null;
  const n=localDayNumber(date);
  return list[((n%list.length)+list.length)%list.length];
}
