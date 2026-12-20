# GitHub Pages setup

GitHub Pages is enabled with GitHub Actions as the source. The site is live at https://khemraj73-coder.github.io/barnamala-sikai/ and the latest Pages workflow run (#111, 2026-12-18) built and deployed successfully.

If Pages is ever disabled or the deployment breaks, recover it with:

1. Open the repository.
2. Go to Settings → Pages.
3. Under Build and deployment, choose GitHub Actions as the source.
4. Save.
5. Open Actions and rerun the latest Deploy to GitHub Pages workflow, or push a new commit to main.
6. Confirm the deploy job succeeds and verify the published HTTPS URL.

The workflow already requests pages:write and id-token:write. The static artifact now includes index.html, privacy.html, manifest, service worker, app source, content, icon and local font. Do not claim the site is live until the deploy job succeeds and the URL is opened.

Tracking issue: https://github.com/khemraj73-coder/barnamala-sikai/issues/2