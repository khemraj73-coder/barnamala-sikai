# Architecture

Static root entry index.html; metadata src/meta.js. Vanilla ES modules; no bundler/framework. src/core provides storage and content validation; src/i18n provides ne/en packs; src/ui provides themes/styles; content/{lang} contains verified/reviewer metadata; layouts holds future offline keyboard JSON; assets holds local media/fonts; tests use Node built-in runner. GitHub Pages serves relative paths from repository root. Future service worker may cache same-origin app assets only.
