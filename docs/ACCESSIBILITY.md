# Accessibility implementation and audit

## Current implementation
- Semantic headings, main/navigation/footer landmarks and native form controls.
- Visible focus ring and skip-to-content link.
- Buttons use large touch targets and responsive layouts.
- Activity feedback uses polite live regions.
- Reduced-motion preference is respected.
- High-contrast and dark themes are available.
- Tracing supports pointer events, including touch input.

## Required manual validation
- Complete every flow using keyboard only.
- Check focus order and focus visibility after navigation.
- Test with VoiceOver on iOS/macOS and TalkBack on Android.
- Confirm Nepali glyph shaping and screen-reader pronunciation with native speakers.
- Test 200% zoom, landscape, high contrast and reduced motion.
- Review contrast ratios for every theme and state.
- Confirm canvas tracing has an equivalent non-canvas activity before claiming full accessibility conformance.

This document records implemented basics, not a claim of WCAG conformance.