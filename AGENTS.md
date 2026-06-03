# AGENTS.md: Writing & authoring guide

This repo is an **interactive HTML book** on formal language theory and what
neural sequence models (Transformers, RNNs/LSTMs, SSMs) can compute. Each chapter
is a standalone HTML page under `book/`; a shared shell (`book/assets/js/book.js`)
injects the sidebar, nav, and theme from `book/assets/data/toc.js`.

For **structure, audience, part/chapter map, notation, and the task gallery**, read
[`BOOK_PLAN.md`](BOOK_PLAN.md). That file is the source of truth for *what* to write.
This file is about *how* to write it. When in doubt about a past decision, search the
agent transcripts before inventing a new convention.

---

## 1. Hard rules (these have bitten us repeatedly, do not break them)

1. **No em-dashes or en-dashes. Ever.** Never use `—`, `–`, or `&mdash;`/`&ndash;`.
   Use a colon, comma, parentheses, or two short sentences instead. Before finishing
   any edit, grep the file for `—|–|&mdash;|&ndash;` and remove every hit. This is the
   single most common style violation.
2. **Always ground claims in the actual paper.** When stating a paper's results,
   languages, numbers, or constructions, verify against the source (local PDF in
   `papers/`, or fetch the ar5iv / arXiv HTML). Do not invent results, accuracy
   numbers, or language lists from memory. If a source cannot be retrieved, say so
   and hedge rather than fabricate.
3. **Lead with concrete examples.** Every abstract idea gets a tiny worked instance:
   an accept/reject string (`(()(()))` ✓, `())(` ✗), an input→output pair, or a short
   trace. Recognition tasks show one accepted and one rejected string.
4. **For any limitation/impossibility, answer "in what sense?"** Separate
   *representability* vs *learnability* vs *length generalization* (the recurring
   three-way distinction). Do not flatten "can't do X" claims.
5. **Plain English first, formalism second.** State the intuition, then the
   definition/theorem. Jargon on first use gets a `term` tooltip (see §4).

## 2. Voice & tone

- Second person, direct, confident but not breezy. Explain *why* something matters
  before *what* it is.
- Short paragraphs. One idea each. Prefer a vivid sentence over a hedged one.
- Define a term once, reuse it; keep notation consistent with `BOOK_PLAN.md` §7
  (alphabet `Σ`, string `w = w_1…w_n`, length `n`, language `L ⊆ Σ*`, classes
  `AC⁰ ⊆ TC⁰ ⊆ NC¹ ⊆ … ⊆ P`, attention named *soft / average-hard / unique-hard*).
- Use US spelling. Keep claims falsifiable and scoped.

## 3. Page scaffold for a Part II paper chapter

Follow the existing chapters (e.g. `book/part2/b1-recognizing-fls.html`,
`b2-overcoming-limitation.html`). The skeleton:

```
<span class="kicker">Part II · Expressivity &amp; mechanism · Thread B</span>
<h1>B.x Title</h1>
<p class="lead">One-paragraph plain-English summary.</p>

<div class="paper-head">
  <div class="meta">arXiv:… · source slug <code>slug</code> · Authors, Venue Year</div>
  <p class="claim">The one-sentence claim.</p>
  <div class="chips"> … PDF + arXiv chips … </div>
</div>

<div class="callout prereq"> Prerequisites + chips linking to foundation chapters </div>

<h2>1 · Why anyone should care</h2>
<h2>2 · The setup, in our notation</h2>
<h2>3 · The key idea …</h2>     (often followed by an <h3>See it: …</h3> + widget)
<h2>4 · What it does <em>not</em> say</h2>   (bulleted scope/misreadings)
<h2>5 · Connections</h2>                       (forward/backward links)

<div class="callout prereq"><div class="ct">✓ You now know</div> … recap … </div>
```

- Section headings use a middle dot: `<h2>1 · Title</h2>`. Widget/sub-sections use
  `<h3>`, and demo intros start `See it: …`.
- Foundation chapters (`book/foundations/…`) are lighter: lead + definitions +
  examples + a widget, no paper-head.

## 4. HTML component vocabulary (reuse, don't reinvent)

Boxed asides, **`mathblock`** with a variant and a `mb-h` header:
- `mathblock def` (Definition), `mathblock thm` (Theorem/Results),
  `mathblock rem` (Remark), `mathblock ex` (Example).
- Header pattern: `<div class="mb-h">Definition <span class="mb-name">(short label)</span></div>`.

Callouts, **`callout`** plus optional variant, each with a `<div class="ct">` title:
- `callout prereq` (prerequisites, and the closing "✓ You now know" recap),
  `callout tip`, `callout warn`, or plain `callout`. A starred aside uses a `★` in
  the `ct` title.

Inline jargon tooltip:
```
<span class="term" data-tip="Plain-language gloss shown on hover/focus.">layer normalization</span>
```
Use `data-tip` for definitions-in-passing and for concrete examples (the §4.2 atlas
puts example sequences in `data-tip`). Keep tips one or two sentences, no em-dashes.

Tables: wrap in `<div class="table-wrap"><table class="data">…</table></div>` with a
`<thead>`. Good for catalogues (languages tested, terminology, comparisons).

Figures (placeholder images live in `book/assets/figures/`):
```
<figure class="paper-figure">
  <img src="../assets/figures/x.png" alt="…">
  <figcaption><span class="figsrc">Figure N · Authors, Venue Year · <a …>arXiv:…</a></span> How to read it: …</figcaption>
</figure>
```
Captions should explain how to read the figure (axes, what the curves mean), not
just name it.

## 5. Math

- MathJax via CDN. Inline math `\( … \)`; display math `\[ … \]`.
- Real subscripts/superscripts: `L_d` must be `\(L_d\)` (or, inside SVG, a `<tspan>`),
  never a literal underscore in prose.
- Use `\(\Theta(1)\)`, `\(\log 2\)`, `\(\varepsilon\)` etc. consistently.

## 6. Interactive widgets

- Vanilla JS only, no framework. Must work offline via `file://` (the whole site is
  zero-build; data ships as `*.js` globals, never `fetch`-ed JSON).
- Pattern: a `<div class="widget" id="x">` with `wtitle` / `whelp` / `controls`, then
  a trailing `<script>` IIFE `(function(){ … })();` using `var` and
  `document.getElementById`. Render with inline SVG built as strings; pull colors from
  CSS variables (`var(--accent)`, `var(--muted)`, `var(--border)`, `var(--bg-elev)`).
- Keep widgets small and legible; they illustrate one idea.

## 7. Page wiring

- Each page sets `<script>window.PAGE_ID = "part2/slug";</script>` in `<head>` and
  loads, in order at the end of `<body>`: `toc.js`, `papers.js`, `widgets.js`,
  `book.js`, then any page-local `<script>`.
- New chapters must be registered in `book/assets/data/toc.js` (this drives the
  sidebar, prev/next, and search). Part 0's `0.3.x` items are nested as `children`.
- Relative asset paths (`../assets/…`) since pages open directly from disk.

## 8. Before you finish (checklist)

- [ ] Grep the edited file(s) for `—|–|&mdash;|&ndash;` → zero hits.
- [ ] Every new claim about a paper is backed by the source, not memory.
- [ ] New/changed jargon has a `term` tooltip or a `mathblock def`.
- [ ] At least one concrete accept/reject (or input→output) example per new concept.
- [ ] Internal links resolve; new pages are in `toc.js`.
- [ ] Run `ReadLints` on edited files; fix introduced lints.
