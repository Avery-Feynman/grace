---
name: verify
description: Check that Grace works, live or from this folder. Use after any change to the app, before opening a pull request or publishing, and for the weekly check.
---

# Verify Grace

- The live site: `node .claude/skills/verify/verify.cjs live`
- This folder, after a change: `node .claude/skills/verify/verify.cjs local`

It takes under a minute and prints only failures. Add `--all` to see every check. It exits 0 when everything passes, 1 when something fails, and 2 when Playwright is missing (it prints how to install it).

**This repo can be older than the live site.** Grace is published from a Cloudflare Worker and copied here. Compare the `?v=` numbers in the live `index.html` with this folder before you change anything, and never publish this folder over a newer live version.

It checks:

- The home and privacy pages at three screen sizes: content, errors, missing files, anything cut off or too wide.
- All nine language files.
- Using it on a phone: save a verse, reload, Library, Journal, Reflect. Live only: the music and the spoken recording. The audio lives on Cloudflare, not in this repo, so `local` skips it.

## When something fails

1. Run it once more. A slow connection can fail one run.
2. Open the screenshots folder it names and look.
3. Fix the cause, not the check. Change a check only when the app was meant to change.

When you add a feature, add a check for it in `verify.cjs`. `kit.cjs` is the same file in every Feynman Studio repo, so change them together. Visits made by the check are not counted.
