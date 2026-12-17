# Work

## Now

Reader is live at `https://reader.murraysbennett.com` and linked from the main site's Tools page. Repository, package, CLI and storage keys retain the paragraph-reader name.
The homepage release is deployed (`e99657d`, followed by `a7e5dd6`): nine prose edits, a smaller heading, and the approved ten-second actual-interface demo beneath the introduction. Native controls provide playback and replay without autoplay; existing colours remain. All six examples are displayed together without a dropdown, as requested.
Release checks passed: 40 JavaScript tests, three Python tests and all 53 Playwright tests in local Chromium. Targeted Chromium checks passed for desktop/mobile layouts, textarea resizing, playback/replay, offline seeking and byte-range responses, and playback in the self-contained HTML. Independent code review has no remaining findings; corpus review passed the added caption, label and description.
Publication authorised and completed on 2026-12-16. GitHub run 49705784333 passed build, all three desktop-copy jobs and deployment. Live Chromium verified six visible examples in one grid, no dropdown, exact media assets, ten-second playback, no autoplay, desktop/mobile layout and no page errors. No further release work remains. Preview screenshots are in `~/.agents/previews/reader-homepage/` and the recording is also in `media/`.
Accessibility tranche 2 still needs Murray's visual decision; tranche 3 remains deferred. The November theme and first accessibility releases are deployed.
The fixed Markdown notes download remains the complete export feature; the proposed export dialog was dropped and text-to-speech remains shelved. PDF-layout recovery remains reverted as documented below. Domain verification and exporting wanted notes from the old github.io origin remain outstanding; localStorage is separate for each origin.

### Reverted: PDF paragraph recovery, 2026-11-16

The concurrent session's PDF layout work (`src/pdf-layout.js`, `src/pdf.js`,
`bin/paragraph-reader`, `tests/pdf-layout.test.js`, `tests/test_cli.py`) was committed in
`0381484` on Murray's clearance and **reverted** in the commit below, because it broke three
Playwright specs: `examples.spec.js:21`, `local-copy.spec.js:23` and `offline.spec.js:3` all
assert that importing `samples/dutch-auctions.pdf` renders its title and instead received the
running header — `runningHeads()` in `src/pdf-layout.js` does not recognise
`Bennett et al. Cogn. Research (2020) 5:62`. `pages.yml` skips `deploy` when `build` fails,
so the failure blocked every release, not just that feature.

Nothing is lost: `0381484` is in history and the work can be re-landed with a fix.

**The lesson worth keeping.** That session verified `npm test` 36/36 and
`python3 -m unittest` 5/5 and was right about both — but neither runs the Playwright specs,
and Playwright cannot launch on this machine at all (chromium and firefox both fail
`browserType.launch`; `vendor/pdf.mjs` also cannot run under node 22 or 24). **A green local
run here does not mean green.** CI is the only gate for anything touching PDF import,
rendering, or the offline package; push to a branch and read the run before believing it.

## writing

- [x] 2026-12-16 — Revised nine homepage text nodes/attributes in `index.html` using `murray-writing:my-writing-style`, two authored PDF voice samples, and independent `corpus-style-review`. Headings are Reading and notes, Example documents, and Offline copies. Murray subsequently authorised publication on 2026-12-16.
- [ ] next — Clarify the unchanged Dutch-auctions caption, “A published research article with page structure.” Its referent could be the PDF pagination or preserved Reader layout; a style-only pass cannot choose that meaning.
- [ ] next — The installation-success message in `src/app.js` still says “Your notes remain in this browser; keep a backup when switching copies.” The independent review proposes a full stop and “Keep”; not applied because scripts are excluded from this pass.

## build

- [x] 2026-12-17 — Added a Gestetner light theme on Murray's request: spirit-duplicator aniline violet (`--fg:#43286b`) printed on yellowed duplicator stock (`--bg:#e9e2d2`), the only light palette whose body text is the ink colour rather than near-black. Placed after Lavender; menu-order assertion updated. All contrast bars clear with headroom (fg 9.3–10.4:1, muted 5.7:1, accent 7.3:1 both ways); 40/40 tests pass; rendered in headless Firefox at `/tmp/gestetner-setup.png`. Uncommitted pending Murray's look.

- [x] 2026-12-16 — Merged Dutch auctions and the GRIN guide into the main Example documents grid. Removed the More examples dropdown and its unused styles; updated existing browser tests to open the examples directly. Desktop/mobile visibility and playback checks passed. Of 12 affected browser tests, 11 passed initially; the local PDF example hit the 30-second suite timeout after loading and passed unchanged in a one-worker rerun (20.5 seconds). All CI gates subsequently passed and the live page was verified after deployment (`a7e5dd6`, run 49705784333).

- [x] 2026-12-16 — On Murray’s choice of an actual-interface recording, made a standalone ten-second demo preview at `~/.agents/previews/reader-homepage/reader-demo.mp4`: Open a file, Sentence, Next, type a note, Utilities → Download notes. Recorded the actual app in local Chromium, verified the downloaded Markdown contains the note, and observed no page errors. Product scripts and markup were not changed. Recording driver: `/tmp/reader-record-demo.mjs`; capture metadata and screenshots sit beside the MP4.
- [x] 2026-12-16 — Embedded the approved recording beneath the introduction with a smaller heading, native video controls, poster and accessible text description. Added media copying/inlining to the web and offline builds, precached the assets, and implemented cached video byte-range responses. Fixed the grid to allow textarea resizing. All 40 tests pass; Chromium verified 1280px/390px layouts in two themes, resizing, no autoplay, pause/replay, offline playback/seeking, and self-contained playback with no page errors. Independent code review findings resolved; publication subsequently authorised. Browser verification driver: `/tmp/check-reader-embed.mjs`.

- [x] 2026-11-17 — Group the theme menu into Light, Dark and University and add seven themes (Mist, Sage, Lavender, Gruvbox Light/Dark, Dracula, Night Owl). PR #1. `tests/themes.test.js` holds every palette to a contrast bar under `node --test`, the first real theme coverage on a machine where Playwright cannot launch; `utsa`'s 4.06:1 accent is a recorded exception, exact in both directions so it cannot rot.
- [x] 2026-11-17 — Accessibility tranche 1: ten of the fifteen audit findings, plus two layout bugs the audit missed and only CI could surface. `.read-pane` lacked `min-height:0`, so as a grid item it refused to shrink and the reading card never became a scroll container — a long chunk stretched the page and pushed the toolbar and notes off screen. The card also centred its text with `align-items:center`, which puts the opening lines above `scrollTop:0` where they cannot be reached. PR #2, `docs/accessibility-audit-2026-11-17.md`.
- [ ] next — Accessibility tranche 2, visible changes: `--line` at 3:1 across all eighteen palettes, resizer hit targets, overlays covering focusable buttons. Show Murray a render before changing any palette.
- [ ] later — Accessibility tranche 3, needs a new preference: `prefers-reduced-motion` for the word reader, and an off switch for single-character shortcuts.
- [x] 2026-11-08 — Implement the selected home/reader visual style and optional site-wide palettes, including responsive and contrast corrections.
- [x] 2026-11-16 — Name the product **Reader** and publish it at https://reader.murraysbennett.com. Public identity only: title, `.toolbar .brand`, the setup header, the sample caption, `manifest.webmanifest` `name`, `tools/build-fable.mjs`'s DOCX creator and `samples/README.md`. The offline ZIP's date was hardcoded in three places and asserted as a literal in two specs, so it could never re-date; `index.html` now carries `__ZIP_NAME__`/`__RELEASE_DATE__` placeholders, `build.mjs` derives both and clears stale `dist/*.zip`. Verified live: title, manifest name and `reader-2026-11-16.zip` all serve from the new origin.
- [x] 2026-11-07 — Widen the default reader text column while retaining edge padding and a narrower user choice.
- [x] 2026-11-07 — Add paused word-reader entry and sentence/paragraph pacing with explicit N/Next between segments; preserve selection and notes anchors.
- [x] 2026-11-07 — Build the approved six-example library and homepage entry points after verifying source rights and formats.
- [x] 2026-11-07 — Complete and verify installable offline browser access, a downloadable desktop copy, and repo guidance. Native installers remain later.
- [ ] later — Design a notes review space. The export half was considered and dropped on 2026-11-17; today's fixed Markdown download is the whole export feature.
- [x] 2026-11-07 — Implement structured passages and font families, including a dyslexia-oriented option; leave preamble grouping unchanged unless requested again.
- [x] 2026-11-07 — Implement the public reader design, verify it, and publish the static release.
- [x] 2026-11-07 — Add paragraph/sentence/page chunking and content-fingerprint storage with backup validation.
- [x] 2026-11-07 — Add top bar, optional resizable notes, keyboard focus, themes, and typography controls.
- [x] 2026-11-07 — Add selected-passage word playback, Markdown/JSON export, backup restore, and local PDF extraction.
- [x] 2026-11-07 — Build static and self-contained releases, preserve CLI entry point, and verify desktop/mobile layouts.

## infra

- [ ] later — The global project-guide checker reports unrelated pre-existing missing links and registration drift; the new paragraph-reader entry is not among its failures.
