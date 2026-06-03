/* Table of contents, single source of truth for navigation.
 * `href` is relative to the book/ root. `status`: "ready" | "stub".
 * book.js builds the sidebar, prev/next, and progress from this.
 */
window.BOOK = {
  title: "Languages, Machines & Learners",
  subtitle: "A Mechanistic Guide to What Transformers, RNNs & LSTMs Can Compute",
  parts: [
    {
      title: "Front matter",
      chapters: [
        { id: "index", title: "Cover & how to read this book", href: "index.html", status: "ready" },
        { id: "papers", title: "Paper library", href: "papers.html", status: "ready" }
      ]
    },
    {
      title: "Part 0: Foundations",
      chapters: [
        { id: "foundations/01-what-is-a-formal-language", title: "0.1 What is a formal language?", href: "foundations/01-what-is-a-formal-language.html", status: "ready" },
        { id: "foundations/02-regular-languages-and-automata", title: "0.2 Regular languages & automata", href: "foundations/02-regular-languages-and-automata.html", status: "ready" },
        { id: "foundations/03-chomsky-hierarchy", title: "0.3 Grammars & the Chomsky hierarchy", href: "foundations/03-chomsky-hierarchy.html", status: "ready",
          children: [
            { id: "foundations/03a-context-free-languages", title: "0.3.1 Context-free languages & PDAs", href: "foundations/03a-context-free-languages.html", status: "ready" },
            { id: "foundations/03b-context-sensitive-languages", title: "0.3.2 Context-sensitive languages & LBAs", href: "foundations/03b-context-sensitive-languages.html", status: "ready" },
            { id: "foundations/03c-recursively-enumerable", title: "0.3.3 Recursively enumerable languages & TMs", href: "foundations/03c-recursively-enumerable.html", status: "ready" }
          ]
        },
        { id: "foundations/04-counter-and-dyck", title: "0.4 Counter & Dyck languages", href: "foundations/04-counter-and-dyck.html", status: "ready" },
        { id: "foundations/05-turing-machines", title: "0.5 Turing machines & computability", href: "foundations/05-turing-machines.html", status: "ready" },
        { id: "foundations/06-circuit-complexity", title: "0.6 Circuit complexity in a hurry", href: "foundations/06-circuit-complexity.html", status: "ready" },
        { id: "foundations/07-logic-descriptive-complexity", title: "0.7 Logic & descriptive complexity", href: "foundations/07-logic-descriptive-complexity.html", status: "ready" },
        { id: "foundations/08-compression-and-information", title: "0.8 Compression, prediction & information", href: "foundations/08-compression-and-information.html", status: "ready" }
      ]
    },
    {
      title: "Part I: The learners",
      chapters: [
        { id: "part1/11-rnn-lstm-as-machines", title: "1.1 RNNs & LSTMs as machines", href: "part1/11-rnn-lstm-as-machines.html", status: "ready" },
        { id: "part1/12-the-transformer-precisely", title: "1.2 The Transformer, precisely", href: "part1/12-the-transformer-precisely.html", status: "ready" },
        { id: "part1/13-state-space-models", title: "1.3 State-space models & recurrence", href: "part1/13-state-space-models.html", status: "ready" }
      ]
    },
    {
      title: "Part II: Expressivity & mechanism",
      chapters: [
        { id: "part2/a1-hahn-limitations", title: "A.1 Hahn's impossibility results", href: "part2/a1-hahn-limitations.html", status: "ready", featured: "repr" },
        { id: "part2/a2-hard-attention-ac0", title: "A.2 Hard attention & AC0", href: "part2/a2-hard-attention-ac0.html", status: "ready" },
        { id: "part2/a3-saturated-tc0", title: "A.3 Saturated / log-precision ⊆ TC0", href: "part2/a3-saturated-tc0.html", status: "ready" },
        { id: "part2/a4-logic-for-transformers", title: "A.4 A logic for transformers", href: "part2/a4-logic-for-transformers.html", status: "ready" },
        { id: "part2/a5-sensitive-functions", title: "A.5 Why sensitive functions are hard", href: "part2/a5-sensitive-functions.html", status: "ready", featured: "learn" },
        { id: "part2/b1-recognizing-fls", title: "B.1 Recognizing FLs, empirically", href: "part2/b1-recognizing-fls.html", status: "ready", featured: "learn" },
        { id: "part2/b2-overcoming-limitation", title: "B.2 Overcoming a limitation", href: "part2/b2-overcoming-limitation.html", status: "ready" },
        { id: "part2/b3-bounded-hierarchical", title: "B.3 Bounded hierarchical (Dyck)", href: "part2/b3-bounded-hierarchical.html", status: "ready", featured: "repr" },
        { id: "part2/b4-rasp", title: "B.4 Programming transformers (RASP)", href: "part2/b4-rasp.html", status: "ready" },
        { id: "part2/b5-transformer-programs", title: "B.5 Learning Transformer Programs", href: "part2/b5-transformer-programs.html", status: "ready" },
        { id: "part2/b6-pushdown-layers", title: "B.6 Pushdown layers & recursion", href: "part2/b6-pushdown-layers.html", status: "ready" },
        { id: "part2/c1-shortcuts-to-automata", title: "C.1 Shortcuts to automata", href: "part2/c1-shortcuts-to-automata.html", status: "ready", featured: "repr" },
        { id: "part2/c2-flip-flop", title: "C.2 Attention glitches & flip-flop", href: "part2/c2-flip-flop.html", status: "ready" },
        { id: "part2/c3-illusion-of-state", title: "C.3 The illusion of state in SSMs", href: "part2/c3-illusion-of-state.html", status: "ready" },
        { id: "part2/c4-in-context-automata", title: "C.4 In-context automata & n-gram heads", href: "part2/c4-in-context-automata.html", status: "ready", featured: "learn" },
        { id: "part2/d1-representational-strengths", title: "D.1 Representational strengths & limits", href: "part2/d1-representational-strengths.html", status: "ready" },
        { id: "part2/d2-parallel-log-depth", title: "D.2 Parallelism & logarithmic depth", href: "part2/d2-parallel-log-depth.html", status: "ready" },
        { id: "part2/d3-chain-of-thought", title: "D.3 Chain-of-thought as serial compute", href: "part2/d3-chain-of-thought.html", status: "ready" },
        { id: "part2/e1-rnn-hierarchy", title: "E.1 A formal hierarchy of RNNs", href: "part2/e1-rnn-hierarchy.html", status: "ready" },
        { id: "part2/f1-chomsky-hierarchy", title: "F.1 Neural nets & the Chomsky hierarchy", href: "part2/f1-chomsky-hierarchy.html", status: "ready", featured: "learn" },
        { id: "part2/f2-length-generalization", title: "F.2 What algorithms can transformers learn?", href: "part2/f2-length-generalization.html", status: "ready" },
        { id: "part2/f3-grokking", title: "F.3 Grokking & mechanistic interpretability", href: "part2/f3-grokking.html", status: "ready" },
        { id: "part2/f4-compositionality-limits", title: "F.4 The limits of compositionality", href: "part2/f4-compositionality-limits.html", status: "ready" },
        { id: "part2/f5-recognizers-flare", title: "F.5 Recognizers, not proxies (FLaRe)", href: "part2/f5-recognizers-flare.html", status: "ready", featured: "learn" },
        { id: "part2/f6-counting", title: "F.6 Can transformers count?", href: "part2/f6-counting.html", status: "ready" },
        { id: "part2/g1-survey", title: "G.1 The synthesizing survey", href: "part2/g1-survey.html", status: "ready" },
        { id: "part2/h1-clock-and-pizza", title: "H.1 Two algorithms for modular addition", href: "part2/h1-clock-and-pizza.html", status: "ready" },
        { id: "part2/h2-symbolic-reasoning", title: "H.2 Reverse-engineering symbolic reasoning", href: "part2/h2-symbolic-reasoning.html", status: "ready" },
        { id: "part2/h3-arithmetic-mediation", title: "H.3 Arithmetic via causal mediation", href: "part2/h3-arithmetic-mediation.html", status: "ready" },
        { id: "part2/h4-grokked-reasoners", title: "H.4 Grokked transformers as implicit reasoners", href: "part2/h4-grokked-reasoners.html", status: "ready" },
        { id: "part2/h5-cfg-probing", title: "H.5 Probing how GPT learns a grammar", href: "part2/h5-cfg-probing.html", status: "ready", featured: "learn" },
        { id: "part2/h6-dyck-interpretability", title: "H.6 When attention is not the algorithm", href: "part2/h6-dyck-interpretability.html", status: "ready" },
        { id: "part2/h7-emergent-stack", title: "H.7 Do transformers build a stack?", href: "part2/h7-emergent-stack.html", status: "ready" }
      ]
    },
    {
      title: "Part III: Compression",
      chapters: [
        { id: "part3/31-language-modeling-is-compression", title: "3.1 Language modeling is compression", href: "part3/31-language-modeling-is-compression.html", status: "ready" },
        { id: "part3/32-compression-is-intelligence", title: "3.2 Compression represents intelligence", href: "part3/32-compression-is-intelligence.html", status: "ready" },
        { id: "part3/33-mdl-inductive-bias", title: "3.3 MDL, inductive bias & generalization", href: "part3/33-mdl-inductive-bias.html", status: "ready" }
      ]
    },
    {
      title: "Part IV: The empirical playbook",
      chapters: [
        { id: "part4/41-empirical-turn", title: "4.1 The empirical turn: train, probe, evaluate", href: "part4/41-empirical-turn.html", status: "ready" },
        { id: "part4/42-tasks-and-data", title: "4.2 Designing synthetic tasks & data", href: "part4/42-tasks-and-data.html", status: "ready" },
        { id: "part4/43-training-techniques", title: "4.3 Training techniques that decide success", href: "part4/43-training-techniques.html", status: "ready" },
        { id: "part4/44-analysis-methods", title: "4.4 Analysis & interpretability methods", href: "part4/44-analysis-methods.html", status: "ready" }
      ]
    },
    {
      title: "Part V: Synthesis",
      chapters: [
        { id: "part5/51-unified-picture", title: "5.1 The unified picture", href: "part5/51-unified-picture.html", status: "stub" },
        { id: "part5/52-open-problems", title: "5.2 Open problems & reading guide", href: "part5/52-open-problems.html", status: "stub" }
      ]
    }
  ]
};
