# GitHub Pages setup

The Pages workflow and static artifact are configured. Latest Pages workflow run #69 built and uploaded the artifact successfully, but deploy-pages returned HTTP 404 because GitHub Pages is not enabled for this repository.

1. Open the repository.
2. Go to Settings → Pages.
3. Under Build and deployment, choose GitHub Actions as the source.
4. Save.
5. Open Actions and rerun the latest Deploy to GitHub Pages workflow, or push a new commit to main.
6. Confirm the deploy job succeeds and verify the published HTTPS URL.

The workflow already requests pages:write and id-token:write. The static artifact now includes index.html, privacy.html, manifest, service worker, app source, content, icon and local font. Do not claim the site is live until the deploy job succeeds and the URL is opened.

Tracking issue: https://github.com/khemraj73-coder/barnamala-sikai/issues/2