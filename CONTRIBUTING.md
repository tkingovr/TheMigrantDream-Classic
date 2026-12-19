# Contributing to The Migrant Dream

Small fixes, story edits, balance changes and accessibility improvements are welcome. Explain the player experience you want to improve. For a larger change, open an issue first so the mechanics and story can be discussed together.

## Before opening a pull request

1. Branch from the latest default branch. Keep each change focused.
2. Use Node.js 22.14 or later and run `npm test`. The browser game needs no npm installation.
3. Start a game and continue a saved one. Check the changed screen on a narrow display. Describe the path you played and include a screenshot if it explains a visual change.
4. Preserve existing save fields or provide a tested migration. Write a regression test for changes to game rules. Avoid relying on real time or random events in tests.
5. For a new browser asset, update **scripts/build.mjs**, **sw.js** and the asset test. Increase the service worker cache version whenever a cached file changes.
6. Review `git diff --cached` before committing. Exclude generated builds, personal data, signing material, private links, credentials and real player saves. Use a GitHub no-reply address if you prefer to keep your email private.

Only contribute material you have the right to share under the [MIT license](LICENSE). Keep the satire focused on the story and its systems. Explain how choices affect the player, and flag sensitive themes in your pull request.

For security or privacy concerns, follow [SECURITY.md](SECURITY.md).
