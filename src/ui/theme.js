// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
export const THEMES=Object.freeze(["kids","calm","dark","contrast"]);export function applyTheme(t,root=document.documentElement){const v=THEMES.includes(t)?t:"kids";root.dataset.theme=v;return v}