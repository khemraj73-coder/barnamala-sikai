// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
import ne from "./locales/ne.js";import en from "./locales/en.js";const packs={ne,en};export const supportedLanguages=()=>Object.keys(packs);export const getLocale=(l="ne")=>packs[l]??packs.ne;