# GitHub Pages setup

The repository contains a Pages deployment workflow. The artifact build completed, but GitHub returned HTTP 404 during deployment because Pages is not enabled for this repository.

To enable deployment:
1. Open the repository on GitHub.
2. Go to Settings → Pages.
3. Under Build and deployment, choose GitHub Actions as the source.
4. Save the setting.
5. Open Actions and re-run the latest Deploy to GitHub Pages workflow, or push a new commit to the configured default branch.
6. Confirm that the deployment job succeeds and copy the published URL into the project release notes.

The workflow requires the Pages write and id-token write permissions already declared in the workflow file. Do not claim the site is live until the deploy job reports success and the URL has been opened and checked.