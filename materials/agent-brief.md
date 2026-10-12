# Agent brief - shared by every fan-out page of learn-stress-control-with-phoebe

Internal build document; never linked from an audience page. Filled from
`~/.claude/skills/course-builder/references/agent-brief.template.md` on 2026-10-12.

You are writing ONE static HTML session page. No servers, no npm. **If your target file already
exists on disk, do not write it; report that and stop.** Write the file, return its path and one
line of coverage. No HTML in your reply.

## Read first, in this order

1. The template page. Copy its structure, classes, SVG grammar and quiz markup EXACTLY, including
   four options per question:
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-stress-control-with-phoebe/courses/01-what-stress-is-for.html`
   For rhythm, also skim the bench page (do not copy its widget):
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-stress-control-with-phoebe/courses/04-the-sleep-bench.html`
2. The source map: every verified number, its evidence tier, per-session coverage, the seams. Use
   ONLY its numbers; never invent a statistic; if a fact is missing, teach the uncertainty.
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-stress-control-with-phoebe/materials/official-course-map.md`
   The raw research notes behind it (for wording and limits, not new numbers) are the three
   `materials/research-notes-*.md` files in the same folder.
3. The stylesheet `:root` block for the palette tokens:
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-stress-control-with-phoebe/assets/style.css`

## Page skeleton (keep every component)

toolbar (crumb EXACTLY `<a href="../index.html">learn-stress-control-with-phoebe</a> / Session N of 6`,
#toggle-all, #zoom-toggle) · masthead (eyebrow "Learn Stress Control with Phoebe · Session N of 6",
h1 with one `<span class="accent">`, .sub, .chip-row with the level chip (🟡 Core for sessions 2-3,
🟠 Deeper for sessions 5-6), two `.chip.audience`, `.chip.time` "45 min", .agenda a1-a4) ·
main.wrap · section#intro (Part 0: kicker, .lede, .legend pills, .callout.win "★ What you walk out
with tonight") · 3 Parts, each `section.section#part-N` with section-kicker (klabel "Part N · covers
...", h2, `.tag.concept "N min live"`), a `.lede`, ONE figure, `details.card` accordions (summary:
`.mode.live` or `.mode.self`, title, `.mini`, `.caret ▶`), at least one `.callout.example` with
`span.ex-pill` "Real world" on the page · section#demo-1 Build-along (kicker `.tag.demo "★ 22 min ·
everyone builds"`, .lede, ONE figure, `.steps > .step`, each with a `.prompt-box.good` carrying a
`span.label`) · section#exercise Homework (ol, 4 items) · section#quiz (3 x `.quiz-q
data-answer="0-based"`, `p.qtext`, four `button.qopt` "A · ..." to "D · ...", `p.qwhy`; one
`p.quiz-score` after the last) · section#official, h2 EXACTLY "What this session teaches, and where
it came from", `.covered > .covered-row` (pill solid ✓ / light ◐ + name + note), then the `.mono`
line EXACTLY "Every fact on this page, and its verification tier, is recorded in the course's
source map." · section.cheat#cheatsheet (h3 "Session N cheat sheet <span>· pin this</span>", .grid-2
of six .cheat-item) · `.callout.next` with `.nx-pill` "Next session" · footer.pagefoot ·
`<script src="../assets/app.js?v=1"></script>` (session 2 ALSO loads
`<script src="../assets/sc-live.js?v=1"></script>` BEFORE app.js, see its outline).

Head: the template's social meta block with this page's own title/description/url;
`<title>Session N · Title - learn stress control with phoebe</title>`;
`<link rel="stylesheet" href="../assets/style.css?v=1">`. Nothing else external.

First `details.card` in the FIRST Part is `open`; no other. Sentence case headings. Warm
practitioner voice, concrete, never dry. Inside prompt-boxes escape `&` `<` `>`. 450 to 650 lines
is guidance about depth, never a target: never collapse whitespace, dissolve a list into a
paragraph, or drop a component to fit.

## Hard rules (a violation is rework)

- NEVER an em dash or en dash, anywhere (prose, code, aria-labels, comments). Hyphen only.
- No meta text: never "this course", "in this course", "the course teaches", "banned here". State
  the professional norm directly with its reason. The two exact estate phrases above are the only
  self-references; "session 5" cross-references are fine.
- Attribution "by Phoebe Fu". Never "built with" a tool.
- Every number comes from the map or is labelled constructed. For constructed data print "your
  numbers will differ", never invented outputs as if run.
- Contested or missing evidence: teach the disagreement; never resolve what the literature has not.
- Citations in the exact form of the map's appendix; anything marked reported is said "reported"
  on the page, anything untraced is said "untraced".
- NEVER "lottery" or "lotteries"; say the mechanism. A verbatim quoted title is the only exception.
- Default to the English word. Any non-English term that is genuinely a name carries its English in
  brackets right after it, every occurrence.
- Titles, widget ids and class names must not collide with siblings. Banned: "A system you keep",
  "The one-page marketing plan", "Is it worth the time?", "Where your week actually goes", any
  title in learn-meditation, learn-yoga-theory, learn-taichi, learn-tcm, learn-time-management. Never
  use the id "pacer" (meditation uses it); the pacer mount id is `sc-pacer`.
- HEALTH: not medical advice. Never diagnose, never dose, never promise a symptom outcome. Wherever
  a page touches symptoms, name when to see a professional (map facts H1-H4, S10). Learner-entered
  data stays in the browser; say so wherever it appears.
- Quiz answers: use EXACTLY the data-answer sequence given in your outline (letters must vary
  across pages).
- Any movement shown (session 5 only, optional) is a hand-drawn stick figure labelled "a guide",
  with a safe range and a "stop if" line; never an image of a person.

## Figure grammar (hand-drawn, every figure)

Palette, ONLY these hexes (no invented greys): primary `#3C66AA`, deep `#263F6B`, mid `#31558F`,
soft `#DAE3F2`, 50-tint `#EEF3FA`, ink `#1C2433`, muted `#535D6E`, faint `#CDD4DF`, hairline
`#E4E9F0`, clay (the one thing the figure is about) `#AC4F27`, clay-ink `#843A1B`, clay tint
`#FCF0EA` · `#FFFFFF` · universal reds `#991B1B` `#FEF2F2` `#FCA5A5` only for a wrong-way panel.

- `<figure class="zoomable">` > `<svg viewBox="0 0 880 H" xmlns="http://www.w3.org/2000/svg"
  role="img" aria-label="the data, not the shape">` > `<defs>` + `<style>` + content, then
  `<figcaption>🔍 Click to zoom - takeaway</figcaption>`. Grow H, never W.
- Prefix unique per figure, used for every class and id: `s<session><letter>` (s2a, s2b, s2c, s2d;
  s3a...; s5a...; s6a...).
- `<defs>` holds with prefix P: a wobble filter `id="PSk"` (`feTurbulence type="fractalNoise"
  baseFrequency="0.02" numOctaves="2" seed="<int>"` + `feDisplacementMap scale="2.4"
  xChannelSelector="R" yChannelSelector="G"`, `x="-3%" y="-3%" width="106%" height="106%"`), a
  hachure pattern `id="PHc"` (7x7 userSpaceOnUse, rotate(-38), one `#3C66AA` line, opacity .5), an
  open arrowhead `id="PAr"` (path `M1 1 L9 5 L1 9`, fill none, `#1C2433` stroke 1.6). ALL shapes sit
  inside ONE `<g filter="url(#PSk)" fill="none" stroke="#1C2433" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round">`; rects carry a tiny rotation (-4 to 4 degrees for
  hand-placed items, under 1 for panels). Fills: white, `#EEF3FA`, the hachure for "the pile" or
  "the data", and clay ONLY for the one thing the figure is about. One doodle anchor per figure,
  simple strokes, never a mascot. Text classes: `.PH` 800 12px ink heading · `.PL` 600 12px ink
  label · `.PS` 400 11px muted · `.PB` 800 11px clay-ink · `.PV` 800 16-20px deep value · `.PW` 800
  12px white on a primary/clay fill · `.PA` 700 11px deep axis caption · `.PN` 400 12px muted note.
- ALL `<text>` OUTSIDE the filtered group, sans stack, never below 10.5px.
- Fit: max chars ≈ (box width - 20) / 7 at 12px, 6.4px/char at 11px; full-width note under 110
  chars; 40px between neighbouring point labels; bottom note 22px below the last row, H clears it
  by 8px. NO line, arrow, gridline or curve may cross a text label (the gate flags
  line-through-text); text must sit wholly inside any rect it is placed in (text-out-of-box). When
  in doubt, shorten or move the label into clear space.
- Floor: one figure per Part plus one in the build-along. Draw the MECHANISM (the pathway, the
  timeline, the before-after of a body response, the evidence split), never a metaphor literally,
  never decoration.

## Voice and honesty

Every Part gets a real-world story. The running case is **Malia**, a constructed nurse-turned-
operations-analyst for a hospital group, on rotating deadlines (month-end close, a board pack every
six weeks, audits with two days' notice). Say "constructed" on the page. Never Phoebe, her
employers or clients. Malia's numbers (ratings, minutes) are constructed and say "your numbers will
differ". Bench numbers quoted on any page must be exactly the map's canon.

## Cross-links (absolute URLs)

- Workload, planning, saying no: https://phoebefu6.github.io/learn-time-management-with-phoebe/
- Meditation practice and its own pacer: https://phoebefu6.github.io/learn-meditation-with-phoebe/
- Traditions: https://phoebefu6.github.io/learn-tcm-with-phoebe/ · https://phoebefu6.github.io/learn-taichi-with-phoebe/
- Hub: https://phoebefu6.github.io/learn-with-phoebe/

## Footer chain and session titles

1 `01-what-stress-is-for.html` What the stress response is for
2 `02-breathing-as-a-lever.html` Breathing as a lever on the nervous system
3 `03-reappraising-arousal.html` Reappraisal: changing what the arousal means
4 `04-the-sleep-bench.html` The sleep bench
5 `05-recovery-is-part-of-the-work.html` Recovery is part of the work
6 `06-your-stress-plan.html` Your stress plan, and when to get help

Footer left: "Session N of 6 · learn-stress-control-with-phoebe · by Phoebe Fu &nbsp;·&nbsp; 📚 <a href="https://phoebefu6.github.io/learn-with-phoebe/">Learn with Phoebe ↗</a>"
Footer right: `<a href="PREV">← Prev: Title</a> &nbsp;·&nbsp; <a href="NEXT">Next: Title →</a>` (last page: "← Prev" and `<a href="../index.html">Course home →</a>`).
