---
name: substack-post
description: Post a Markdown article (tables, LaTeX equations, Mermaid charts) to Substack with playwright-cli. Use when the user asks to publish/post a .md report to Substack.
---

# Posting a Markdown article to Substack

Worked example: `deep_research_report/investing/CoreWeave (CRWV) Options and Credit...md`,
published to `hevangel.substack.com` (single publication, user is admin).
Helper scripts from that run are in `scripts/` (paths inside are hard-coded to that run; adapt `src`, scratchpad paths).

## Browser fallback

Use an available Substack integration or supported browser tool when it can perform the required steps. If the browser service is unavailable or cannot complete the workflow, use `playwright-cli` as the backup where permitted by the active environment and user instructions. The CLI-specific steps below describe that path; keep the same draft review, publication, and email-confirmation requirements regardless of tool.

On Windows, start with `playwright-cli open https://substack.com/sign-in --headed --persistent`. If its daemon cannot write to the existing Playwright profile because of sandbox permissions, request the appropriate execution approval and retry; do not copy credentials or bypass the sandbox. An existing persistent session may already be signed in. If login or verification is needed, have the user complete it.

## What Substack can and can't render
| Markdown feature | Substack | What to do |
|---|---|---|
| Headings, bold/italic, lists, links | OK via HTML paste | Convert MD -> HTML (`marked`), paste |
| **Tables** | **No native table block; pasted `<table>` is flattened to plain text** | Render each table to a PNG, insert as an image |
| **Display equations** | **LaTeX block** (More menu -> LaTeX) renders properly | One LaTeX block per `\[...\]` |
| Inline equations | **Supported, but only as a document node**: `{type:'inline_latex', attrs:{persistentExpression:'<TeX>', id:'<10 random A-Z>'}}`. The `$x$` / `$$x$$` typing shortcuts and a "LaTeX Inline" menu item are feature-gated off and do nothing; there is no toolbar button | Write the node via the draft API (see "Editing via the draft API"). Do not fall back to Unicode text |
| Mermaid | Not rendered | Re-plot with Chart.js from the same data, insert as PNG |
| ChatGPT `cite…turn…` tokens | Junk | Strip: `/\ue200cite(?:\ue202[^\ue201\ue202]*)+\ue201/g` |

Drop the `# H1` from the body; it becomes the post title.

## Workflow
1. **Login**: `playwright-cli open https://substack.com/sign-in --headed --persistent`, then ask the user to log in and wait. Never type credentials.
2. Find the publication: in-page `fetch('/api/v1/user/profile/self')` -> `publicationUsers[].publication.subdomain`.
3. Build (`scripts/build.mjs`, `charts.mjs`, `seg.mjs`): MD -> HTML; tables/charts/display-eqs become paragraph tokens `@@IMGt0@@`, `@@IMGc0@@`, `@@DEQ3@@`. Render tables and charts to PNG in a **separate** session (`playwright-cli -s=render ...`, screenshot `#t0`, `#c0` selectors). Serve the render page from a local node http server because `file:` URLs are blocked. Check the PNGs visually; Mermaid `xychart-beta` came out clipped with near-invisible lines, so use Chart.js (line `order:1`, bar `order:2` so lines draw on top).
4. New post: `goto https://<pub>.substack.com/publish/post?type=newsletter` (redirects to `/publish/post/<id>`, a draft).
5. Paste text (`scripts/drive2.mjs`): per chunk (<= ~9 KB; Windows cmdline limit), press `Control+End`, `Enter`, then dispatch a synthetic `paste` ClipboardEvent with `text/html` on `.ProseMirror`. A single chunk or Enter-before-paste avoids merged paragraphs at chunk seams.
6. Replace tokens in place (`scripts/finish.mjs`): select the token's paragraph via DOM Range, then press a **real** `Backspace` (this syncs ProseMirror's selection), then insert at the cursor:
   - Image: click `getByRole('button',{name:'Insert image'})` -> `getByRole('menuitem',{name:'Image',exact:true})` -> `playwright-cli upload <absolute windows path>` -> sleep ~6 s.
   - LaTeX: click `getByRole('button',{name:'More'})` -> `getByRole('menuitem',{name:/LaTeX/})` -> **click** `getByText('Edit & enter LaTeX expressions here')` to open the dialog -> click `getByRole('dialog').getByRole('textbox')` -> `type` the TeX -> click dialog `Save`.
7. Title/subtitle: type into `getByPlaceholder('Title',{exact:true})` and `getByPlaceholder('Add a subtitle…')` (post header). Then verify the post structure.
8. Publish: `Continue` -> dialog "Publish" -> audience radio **click the label text** `getByRole('dialog').getByText('Everyone',{exact:true}).first()` (clicking the radio role does nothing; default is "Paid subscribers only") -> `Send to everyone now`.
9. Verify: `fetch('/api/v1/posts/by-id/<id>')` -> `is_published`, `audience`, `canonical_url`.

## Editing via the draft API (fastest; use for many equations or to repair a published post)
The editor document is ProseMirror JSON in `GET/PUT /api/v1/drafts/<id>` (`draft_body` is a JSON *string*). Node types: `paragraph`, `heading` (`attrs.level`), `text` (+`marks`), `latex_block` and `inline_latex` (`attrs.persistentExpression`, `id`), `captionedImage` > `image2`. This replaced ~250 dialog round-trips with one PUT.
1. Get the post id from `fetch('/api/v1/posts/<slug>')`, then back up `fetch('/api/v1/drafts/<id>')` to a file BEFORE changing anything.
2. Transform the doc in node (`scripts/fixpost.mjs`), then PUT (`scripts/put.mjs`): large bodies must be pushed in ~9 KB chunks into `window.__c` via repeated `eval`, then one `fetch(..., {method:'PUT', body: JSON.stringify({draft_body: window.__c})})`. Do this from a neutral page (`/publish/home`); an open editor tab autosaves stale content over your PUT.
3. Open `/publish/post/<id>`; verify counts (`.latex-block`, `.node-inline_latex`, `img`, no `mjx-merror`) and width (display equations wider than the ~728 px box clip: rewrite as `aligned` / `array`, see `scripts/patch.mjs`). Images still need the UI file chooser (step 6 above); the editor autosaves them into the draft, so later fixes can be a read-patch-PUT of the saved draft with no re-upload.
4. For an already-published post the toolbar button says **Update** -> dialog "Publish" -> **Update now** (no email is sent). Verify with `fetch('/api/v1/posts/<slug>')` and the public page (`mjx-container` count, no raw `\boxed`).

## Repairing a post that was pasted from Markdown with raw TeX
Symptoms and rules (all verified on `permissionless-chains-permissioned`):
- Display math arrives as paragraphs `[ ... ]` (`\[ \]` lost its backslashes) and inline math as `( ... )`.
- A line that is only `=` makes the line above an **H1**, and a line that is only `-` makes it an **H2**, and the `=`/`-` itself is consumed. Rejoin the fragments of one equation (from a block starting `[` to a block ending ` ]`) with ` = ` after an H1 part and ` - ` after an H2 part.
- Backslash-escaped punctuation lost its backslash: `\%`->`%` (re-escape, `%` is a TeX comment), `\$`->`$`, `\,`->`,` (restore before `dt`, `dW`, `dK`, `\frac`), `\\` row breaks -> `\` (restore inside `aligned`/`cases`/`array`), `’‘` for `''` (primes). `_..._` pairs were eaten as emphasis (`\underbrace{A}_{..}` -> `{A}{..}`).
- Multi-digit numbers like `10,000,000` need `10{,}000{,}000` in TeX. Markdown tables are flattened into one paragraph; re-create the cells by hand and insert as images.
- Inline groups: scan balanced parentheses and convert those whose content has `\cmd`, `_`/`^`, a single letter, `x=1`/`S>0`, or `f(x)`; skip when preceded by a letter (`price(s)`). Check the "skipped" list and braces balance.

## Gotchas learned
- **Git Bash path mangling**: `playwright-cli type "/"` becomes `C:/Program Files/Git/`. `export MSYS_NO_PATHCONV=1`.
- **Heredocs / sed in this tool strip backslashes**: write `.mjs` files with the Write tool, not `cat <<EOF`.
- `playwright-cli fill` often sets the DOM value without firing app state events (title "Add a title" error, LaTeX dialog saved empty). Use `click` + `type` instead.
- There are two "title" inputs: the sidebar *File Settings* one (placeholder `Add a title...`, wrong one) and the header one (placeholder `Title`).
- Fetching `http://localhost` from the Substack page hangs (Chrome local-network prompt); don't paste images from fetch. Use the file-chooser upload.
- Programmatic `selectAllChildren(...).collapseToEnd()` does not move the editor's cursor; images inserted at stale positions and arrived out of order. Always follow a DOM selection with a real key press.
- The editor's `.ProseMirror` children are inspectable; verify counts after building (`img`, `.latex-block`, leftover `@@` tokens, `turn\d{3}` cite junk).
- Empty paragraphs remain around image/LaTeX blocks; harmless.
- Long posts show an orange "may be truncated in some email clients" banner; informational only.
- Publishing also emails subscribers by default (`Send via email and the Substack app` is checked). Mention that to the user, and confirm intent before publishing.
- Long shell commands (>120 s) get backgrounded: run the long drivers with `run_in_background`.
