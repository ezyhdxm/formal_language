# Formal Languages and Neural Sequence Models, Book Plan

> Working title: **"Languages, Machines, and Learners: A Mechanistic Guide to What Transformers, RNNs, and LSTMs Can Compute."**

This document is the editorial and structural plan for the book. It defines the
audience, the pedagogical strategy, the part/chapter structure, and, crucially, 
a *unifying foundation* so that a reader with **no background in formal language
theory** can read any of the research papers in `papers/` with confidence.

---

## 1. Vision and thesis

The book answers one question from many angles:

> **When we train a neural sequence model on a task, what is it actually able to compute, and why?**

We use **formal language theory** (the Chomsky hierarchy, automata, circuits, and
logic) as the *measuring stick* for the computational power of neural
architectures (Transformers, RNNs, LSTMs, and state-space models). The recurring
narrative is the tension between three things:

1. **Expressivity**, what a model *can* represent in principle.
2. **Learnability / inductive bias**, what gradient descent *actually finds*.
3. **Generalization**, whether the learned solution extrapolates (especially to
   *longer* inputs than seen in training).

A secondary thread connects all of this to **compression**: prediction and
lossless compression are formally equivalent, and "the model that compresses best
generalizes best" gives a unifying lens (Solomonoff / MDL / Kolmogorov).

## 2. Audience and prerequisites

- **Primary reader:** a strong undergraduate / early-grad ML practitioner who
  knows Python and the basics of neural nets and attention, but has **never taken
  a formal languages / theory-of-computation course**.
- **Assumed math:** sets, functions, basic logic, big-O, light linear algebra.
- **Not assumed:** automata, regular expressions, grammars, circuit complexity,
  descriptive complexity / logic. The book *builds all of this from scratch* in
  Part 0.

**Design principle:** every research result is reachable by a "ladder" of
prerequisite concepts that were all defined earlier in the book. No paper is
introduced before its prerequisites exist as chapters.

## 3. Pedagogical strategy (how we make papers "easy")

Each hard paper is wrapped in a consistent scaffold:

1. **The one-sentence claim** (plain English).
2. **Why anyone should care** (the practical phenomenon it explains).
3. **Prerequisites checklist**, links back to the exact foundation chapters.
4. **The setup**, restated in the book's *single unified notation* (see §7).
5. **The key idea / proof sketch**, with an interactive visual.
6. **What it does *not* say** (scope, assumptions, common misreadings).
7. **Connections**, forward/backward links to other papers in the map.

Two unifying devices run through the whole book:

- **The "model ⇄ machine ⇄ circuit ⇄ logic" Rosetta stone.** Every expressivity
  result is a statement that "architecture X under assumptions A sits between
  complexity classes L and U." We keep one master diagram and color every result
  onto it.
- **The "train it yourself" task gallery.** Parity, `a^n b^n`, Dyck-k, modular
  addition, flip-flop, addition, copying, sorting, each defined once, reused
  everywhere, each with an interactive demo.

---

## 4. Part and chapter structure

### Part 0: Foundations (the "no background needed" core)

This is the part that makes the rest legible. ~8 short, visual chapters.

- **0.1 What is a formal language?** Alphabets, strings, languages as sets of
  strings, the membership problem, recognition vs. generation. *(Interactive:
  string/alphabet playground.)*
- **0.2 Regular languages and finite automata (DFA/NFA).** States, transitions,
  acceptance; regular expressions; the pumping lemma intuitively; why "counting"
  is hard. *(Interactive: DFA simulator + parity machine.)*
- **0.3 Beyond regular: grammars and the Chomsky hierarchy.** Context-free
  grammars, pushdown automata + a stack, context-sensitive, recursively
  enumerable; the inclusion ladder. *(Interactive: Chomsky-hierarchy explorer.)*
- **0.4 Counter languages and Dyck languages.** `a^n b^n`, balanced brackets,
  bounded vs. unbounded nesting (Dyck-k, Shuffle-Dyck). Why these are the
  "hydrogen atom" of the field. *(Interactive: bracket-matching visualizer.)*
- **0.5 Turing machines and computability.** Tape, head, halting; what
  "Turing-complete" really means and why it is often a *misleading* claim for
  neural nets.
- **0.6 Circuit complexity for people in a hurry.** Boolean circuits, depth vs.
  size, AC0, TC0 (threshold gates), NC1, the uniformity caveat. Why "constant
  depth, polynomial size" is the natural class for a single forward pass.
- **0.7 A first taste of descriptive complexity / logic.** First-order logic over
  strings, counting quantifiers, the FO ⊆ AC0 and FO[+] / majority-logic ideas, 
  just enough to read the "logic for transformers" results.
- **0.8 Compression, prediction, and information.** Entropy, arithmetic coding,
  MDL, Kolmogorov complexity, Solomonoff induction; the prediction⇄compression
  equivalence. Bridges to Part IV.

### Part I: The learners: architectures as computational models

- **1.1 RNNs and LSTMs as machines.** Hidden state as memory; saturation; finite
  vs. infinite precision; the practical "counter" behavior of LSTMs.
- **1.2 The Transformer, precisely.** Attention as a soft lookup; positional
  information; encoder vs. decoder; hard / soft / average-hard attention;
  precision assumptions; depth vs. sequence length.
- **1.3 State-space models & modern recurrence.** Linear recurrences, Mamba-style
  SSMs; why they look powerful but share a key limitation with transformers.

### Part II: Expressivity & mechanism (the paper-driven core)

Grouped into threads. Each chapter ≈ one or two papers, fully scaffolded.

**Thread A, Upper bounds: what transformers *cannot* do.**
- A.1 Hahn's impossibility results (`hahn_theoretical_limitations`).
- A.2 Hard-attention transformers and AC0 (`hao_hard_attention_circuit`).
- A.3 Saturated / log-precision transformers ⊆ TC0
  (`merrill_saturated_threshold_circuits`, `merrill_parallelism_tradeoff`).
- A.4 A *logic* for log-precision transformers
  (`merrill_logic_logprecision`).
- A.5 Why sensitive functions are hard (`hahn_sensitive_functions`).

**Thread B, Lower bounds & constructions: what they *can* do.**
- B.1 Recognizing formal languages, empirically (`bhattamishra_ability_limitations`).
- B.2 Overcoming a theoretical limitation (`chiang_overcoming_limitation`).
- B.3 Bounded hierarchical (Dyck) languages (`yao_bounded_hierarchical`).
- B.4 Programming transformers: RASP / "Thinking Like Transformers"
  (`weiss_thinking_like_transformers`).

**Thread C, Automata, shortcuts, and state tracking.**
- C.1 Transformers learn shortcuts to automata (`liu_transformers_shortcuts_automata`).
- C.2 Attention glitches & flip-flop monitoring (`liu_flipflop_attention_glitches`).
- C.3 The illusion of state in SSMs (`merrill_illusion_of_state_ssm`).

**Thread D, Parallelism, depth, and chain-of-thought.**
- D.1 Representational strengths & limits (`sanford_representational_strengths`).
- D.2 Parallel computation & logarithmic depth (`sanford_parallel_log_depth`).
- D.3 Chain-of-thought as added serial computation (`merrill_cot_expressive_power`).
  Full chapter: the CoT step-count ladder (O(1)->TC0, log->L, linear->regular/CSL,
  poly->P) plus a PARITY worked example and faithfulness caveats. Mechanistic
  PARITY+CoT case study (hidden-state registers, parity heads, training dynamics,
  provable CoT learning, faithful vs. unfaithful chains, latent CoT) appears in
  both D.3 and 4.4, drawing on `kim_cot_parity`, `huang_regular_language_dynamics`,
  `li_lm_track_state`, `kudo_faithful_cot`, `turpin_cot_unfaithful`, `hao_coconut`.

**Thread E, RNNs in the hierarchy.**
- E.1 A formal hierarchy of RNN architectures (`merrill_formal_hierarchy_rnn`).

**Thread F, The empirical map & length generalization.**
- F.1 Neural networks and the Chomsky hierarchy (`deletang_chomsky_hierarchy`).
- F.2 What algorithms can transformers learn? (RASP-L, length generalization)
  (`zhou_what_algorithms_length_gen`).
- F.3 Mechanistic interpretability: grokking modular addition
  (`nanda_grokking_progress_measures`).

**Thread G, The synthesizing survey.**
- G.1 What formal languages can transformers express?, the survey as the
  capstone map (`survey_transformers_formal_langs`).

### Part III: Compression as the unifying lens

- 3.1 Language modeling *is* compression (`deletang_lm_is_compression`).
- 3.2 Compression represents intelligence (`huang_compression_intelligence`).
- 3.3 Tying it together: MDL, inductive bias, and why "what generalizes" and
  "what compresses" are the same question.

### Part IV: The empirical playbook (training & analysis methods)

A method-focused companion that synthesizes *how* the empirical/mechanistic
papers actually run experiments (as opposed to *what* they conclude). Cross-cuts
the empirical papers of Threads B, C, F and the new Thread H.

- 4.1 The empirical turn: train, probe, evaluate (expressivity vs. empirical
  result; the five-stage loop; the roster of empirical papers).
- 4.2 Designing synthetic tasks & data (recognition vs. transduction; the task
  gallery as datasets; sampling pitfalls; length / systematic / i.i.d. splits).
  *(Interactive: synthetic-task sampler.)*
- 4.3 Training techniques that decide success (positional encodings incl.
  randomized PE & NoPE; curricula & formatting; scratchpad; weight decay &
  grokking; RASP-L representation choice). *(Interactive: PE coverage.)*
- 4.4 Analysis & interpretability methods (length curves, per-token loss,
  probing, ablation, activation patching, feature/Fourier analysis, phase-change
  detection, RASP/Tracr ground truth, progress measures). *(Interactive:
  length-generalization curve.)*

### Part V: Synthesis & open problems

- 5.1 The unified picture (one big annotated diagram).
- 5.2 Open problems, pitfalls in reading expressivity claims, and a reading guide.
- Appendices: notation, glossary, task gallery, proof-technique cheat-sheets.

---

## 5. Paper → chapter → prerequisite map

| Paper (slug) | Short title | Year | Venue | Lands in | Hard prereqs (Part 0/I) |
|---|---|---|---|---|---|
| `deletang_chomsky_hierarchy` | Neural Nets & the Chomsky Hierarchy | 2023 | ICLR | F.1 | 0.2, 0.3, 0.4, 1.1, 1.2 |
| `liu_transformers_shortcuts_automata` | Transformers Learn Shortcuts to Automata | 2023 | ICLR | C.1 | 0.2, 0.6, 1.2 |
| `survey_transformers_formal_langs` | What Formal Languages…Survey | 2024 | TACL | G.1 | all of Part 0 |
| `hahn_theoretical_limitations` | Theoretical Limitations of Self-Attention | 2020 | TACL | A.1 | 0.2, 0.4, 1.2 |
| `bhattamishra_ability_limitations` | Ability & Limitations to Recognize FLs | 2020 | EMNLP | B.1 | 0.2, 0.4, 1.2 |
| `chiang_overcoming_limitation` | Overcoming a Theoretical Limitation | 2022 | ACL | B.2 | 0.4, 1.2, A.1 |
| `merrill_saturated_threshold_circuits` | Saturated Transformers = TC0 | 2022 | TACL | A.3 | 0.6, 1.2 |
| `merrill_parallelism_tradeoff` | Parallelism Tradeoff (log-precision) | 2023 | TACL | A.3 | 0.6, 1.2 |
| `merrill_logic_logprecision` | A Logic for Log-Precision Transformers | 2023 | NeurIPS | A.4 | 0.6, 0.7 |
| `hao_hard_attention_circuit` | Hard-Attention & Circuit Complexity | 2022 | TACL | A.2 | 0.6, 1.2 |
| `hahn_sensitive_functions` | Why Sensitive Functions Are Hard | 2024 | ACL | A.5 | 0.2, 0.6, 1.2 |
| `weiss_thinking_like_transformers` | Thinking Like Transformers (RASP) | 2021 | ICML | B.4 | 1.2 |
| `zhou_what_algorithms_length_gen` | What Algorithms…Length Generalization | 2024 | ICLR | F.2 | B.4, 0.2 |
| `liu_flipflop_attention_glitches` | Flip-Flop Language Modeling | 2023 | NeurIPS | C.2 | 0.2, C.1 |
| `yao_bounded_hierarchical` | Bounded Hierarchical (Dyck) Languages | 2021 | ACL | B.3 | 0.3, 0.4, 1.2 |
| `merrill_formal_hierarchy_rnn` | A Formal Hierarchy of RNN Architectures | 2020 | ACL | E.1 | 0.2, 0.4, 1.1 |
| `merrill_illusion_of_state_ssm` | The Illusion of State in SSMs | 2024 | COLM | C.3 | 0.2, 0.6, 1.3 |
| `sanford_representational_strengths` | Representational Strengths & Limits | 2023 | NeurIPS | D.1 | 0.6, 1.2 |
| `sanford_parallel_log_depth` | Parallel Computation & Log Depth | 2024 | ICML | D.2 | 0.6, 1.2 |
| `merrill_cot_expressive_power` | Expressive Power w/ Chain of Thought | 2024 | ICLR | D.3 | 0.5, 0.6, A.4 |
| `nanda_grokking_progress_measures` | Progress Measures for Grokking | 2023 | ICLR | F.3 | 1.2 |
| `deletang_lm_is_compression` | Language Modeling Is Compression | 2024 | ICLR | 3.1 | 0.8 |
| `huang_compression_intelligence` | Compression Represents Intelligence | 2024 | COLM | 3.2 | 0.8 |
| `petty_relic` | RELIC: Language Recognition In-Context | 2025 | NeurIPS-W | 0.3.1, F | 0.3.1, 0.6 |
| `hu_between_circuits_chomsky` | Between Circuits and Chomsky | 2025 | ACL (Outstanding) | 0.3, 0.4, F | 0.3, 0.4, 0.6, 0.7 |
| `bergstrasser_transformers_succinct` | Transformers are Inherently Succinct | 2025 | arXiv | 0.2, 0.8 | 0.2, 0.6 |
| `furst_saxe_sipser_parity` | Parity, Circuits & the PH | 1984 | Math. Sys. Theory | 0.6 | 0.2, 0.6 |
| `beame_switching_lemma_primer` | A Switching Lemma Primer | 1994 | UW tech report | 0.6 | 0.2, 0.6 |
| `weiss_finite_precision_rnn` | Practical Power of Finite-Precision RNNs | 2018 | ACL | 4.1, 4.2 | 0.4, 1.1 |
| `csordas_devil_in_detail` | The Devil is in the Detail (tricks) | 2021 | EMNLP | 4.3 | 1.2 |
| `power_grokking` | Grokking on Small Algorithmic Datasets | 2022 | ICLR-W | 4.3 | 1.2 |
| `olsson_induction_heads` | In-context Learning & Induction Heads | 2022 | Transf. Circuits | 4.4 | 1.2 |
| `lindner_tracr` | Tracr: Compiled Transformers | 2023 | NeurIPS | 4.4 | 0.7, 1.2 |
| `murty_structural_grokking` | Grokking of Hierarchical Structure | 2023 | ACL | 4.3, 4.4 | 0.3, 1.2 |
| `ruoss_randomized_pe` | Randomized Positional Encodings | 2023 | ACL | 4.3 | 1.2, F.2 |
| `kazemnejad_nope_length_gen` | Impact of Positional Encoding (NoPE) | 2023 | NeurIPS | 4.3 | 1.2, F.2 |
| `huang_regular_language_dynamics` | How Transformers Learn Regular Lang. Recognition | 2025 | ICML | 4.4, D.3 | 0.2, 0.6, 1.2 |
| `li_lm_track_state` | (How) Do Language Models Track State? | 2025 | arXiv | 4.4 | 0.2, 0.6, 1.2 |
| `kim_cot_parity` | Transformers Provably Solve Parity w/ CoT | 2024 | arXiv | D.3, 4.4 | 0.6, 1.2 |
| `kudo_faithful_cot` | LLMs Faithfully & Iteratively Compute Answers (CoT) | 2024 | arXiv | D.3, 4.4 | 1.2 |
| `turpin_cot_unfaithful` | LMs Don't Always Say What They Think | 2023 | NeurIPS | D.3 | 1.2 |
| `hao_coconut` | Reason in a Continuous Latent Space (COCONUT) | 2024 | arXiv | D.3 | 1.2 |
| `akyurek_in_context_language_learning` | In-Context Language Learning (regular langs, n-gram heads) | 2024 | ICML | C.1, 4.1, 4.2, 4.4 | 1.2 |
| `friedman_transformer_programs` | Learning Transformer Programs (decompile to RASP) | 2023 | NeurIPS oral | B.4, 4.4 | 1.2 |
| `zhong_clock_and_pizza` | The Clock and the Pizza (modular arithmetic) | 2023 | NeurIPS oral | F.3, 4.4 | 1.2 |
| `brinkmann_symbolic_reasoning` | Mechanistic Analysis of Symbolic Multi-Step Reasoning | 2024 | ACL Findings | 4.4 | 1.2 |
| `stolfo_arithmetic_mechanistic` | Arithmetic Reasoning via Causal Mediation | 2023 | EMNLP | 4.4 | 1.2 |
| `wang_grokked_implicit_reasoners` | Grokked Transformers are Implicit Reasoners | 2024 | NeurIPS | F.3, 4.4 | 1.2 |
| `murty_pushdown_layers` | Pushdown Layers (recursive stack tape) | 2023 | EMNLP | B.3, 4.3 | 1.2 |
| `dziri_faith_and_fate` | Faith and Fate: Limits on Compositionality | 2023 | NeurIPS | 4.1, 4.2 | 1.2 |

**Thread H (Empirical methods)** is the source pool for Part IV; it overlaps
Threads B/C/F (Bhattamishra, Liu, Delétang, Zhou, Nanda, Hu, Petty are all
empirical and are re-used as method case studies in Part IV).

**Thread I (Mechanistic interpretability & probing)** collects the reverse-
engineering / probing case studies (Akyürek, Friedman, Zhong, Brinkmann, Stolfo,
Wang). All are post-2022 and accepted at ICML / NeurIPS (several orals) / ACL /
EMNLP. They feed the analysis-methods chapter (4.4) and the grokking chapter (F.3).

(Years/venues are best-effort and should be confirmed against each PDF's front
matter while writing.)

## 6. Concept dependency graph (reading order)

```
0.1 → 0.2 → 0.3 → 0.4 ──────────────┐
                 └→ 0.5 → 0.6 → 0.7  │
                              0.8 ───┼────────────→ Part III (compression)
                                     │
 1.1 (RNN/LSTM) ─┐                   │
 1.2 (Transf.)  ─┼──→ Part II threads A–G
 1.3 (SSM)      ─┘
```

The book is designed so a reader can go **0.1→0.8 then 1.x**, and from there jump
to *any* Part II chapter without backtracking.

## 7. Unified notation (single source of truth)

Defined once in Appendix A and used everywhere:

- Alphabet `Σ`, string `w = w_1 … w_n`, length `n = |w|`, language `L ⊆ Σ*`.
- Model `M` with depth `d`, width / model dim `m`, heads `H`, precision `p` bits.
- Sequence length `n` (the thing we scale to study generalization).
- Complexity classes typeset consistently: `AC0 ⊆ TC0 ⊆ NC1 ⊆ … ⊆ P`.
- "Recognizes `L`" vs. "uniformly recognizes" vs. "length-generalizes on `L`".
- Attention variants named consistently: *soft*, *average-hard (saturated)*,
  *unique-hard*, *leftmost-hard*.

A **notation cheat-sheet** card appears in the sidebar of every Part II chapter.

## 8. The task gallery (defined once, reused)

`PARITY`, `a^n b^n`, `a^n b^n c^n`, `Dyck-1`, `Dyck-k`, `Shuffle-Dyck`,
`MOD-ADD` (modular addition), `FLIP-FLOP`, `COPY`, `REVERSE`, `SORT`, `ADD`
(integer addition), `S5` / permutation composition (word problems of groups).
Each entry: definition, where on the Chomsky/circuit map it sits, which papers
use it, and an interactive demo.

## 9. Interactive / visual components (the "HTML book" payoff)

| Widget | Used in | What it shows |
|---|---|---|
| DFA simulator | 0.2, E.1, C.1 | step a string through states, watch acceptance |
| Chomsky hierarchy explorer | 0.3, G.1 | click a class → languages, machines, neural results |
| Bracket / Dyck visualizer | 0.4, B.3 | stack depth over a string, bounded vs. unbounded |
| Rosetta map (model⇄machine⇄circuit⇄logic) | A.*, G.1 | filter results by architecture/assumption |
| Attention-pattern heatmap | 1.2, B.4 | toy attention over a short string |
| Length-generalization plot | F.1, F.2 | accuracy vs. input length per task |
| Arithmetic-coding animator | 0.8, 3.1 | turn predicted probabilities into bits |

## 10. Tech / production notes for the HTML book

- **Zero-build static site**, openable directly via `file://` (no server needed):
  data is shipped as `*.js` globals (not `fetch`-ed JSON) to avoid CORS issues.
- Shared shell (`assets/js/book.js`) injects the sidebar, top bar, prev/next,
  dark-mode, reading progress, and an in-page table of contents (scrollspy) into
  every page from a single `toc.js` manifest. Content pages only contain their
  `<article>`.
- **Math:** MathJax via CDN. **Diagrams:** inline SVG + small vanilla-JS widgets
  (no framework) so widgets keep working offline.
- **Papers library page** is generated from `papers.js` (the manifest), linking
  to the local PDFs in `papers/`.
- Accessibility: semantic headings, keyboard nav (←/→ chapters, `/` search),
  prefers-color-scheme aware theme.

## 11. Suggested writing order (milestones)

1. Lock the template + Part 0.1–0.4 (the must-haves for any paper). ✅ template scaffolded
2. Write 1.1–1.2 (architectures).
3. Write the survey chapter G.1 *as the backbone*, then fill threads A–F to match.
4. Write Part III (compression) and Part IV synthesis last.
