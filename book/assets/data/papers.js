/* Paper manifest for the book's library page and cross-references.
 * Shipped as a JS global (not JSON) so the site works from file:// offline.
 * `file` paths are relative to the book/ root (PDFs live in ../papers/).
 */
window.PAPERS = [
  {
    slug: "deletang_chomsky_hierarchy",
    title: "Neural Networks and the Chomsky Hierarchy",
    authors: "Delétang, Ruoss, Grau-Moya, Genewein, Wenliang, Catt, Cundy, Hutter, Legg, Veness, Ortega",
    group: "Google DeepMind",
    year: 2023, venue: "ICLR", arxiv: "2207.02098",
    thread: "F. Empirical map",
    tags: ["empirical", "length-generalization", "RNN", "LSTM", "Transformer", "memory-augmented"],
    file: "../papers/deletang_chomsky_hierarchy.pdf",
    blurb: "20,910 models across 15 tasks: the Chomsky hierarchy forecasts which architectures generalize out-of-distribution. Only structured-memory models climb past regular/counter languages."
  },
  {
    slug: "liu_transformers_shortcuts_automata",
    title: "Transformers Learn Shortcuts to Automata",
    authors: "Liu, Ash, Goel, Krishnamurthy, Zhang",
    group: "CMU / Microsoft Research / UPenn",
    year: 2023, venue: "ICLR", arxiv: "2210.10749",
    thread: "C. Automata & state tracking",
    tags: ["automata", "Krohn-Rhodes", "circuit-complexity", "shortcuts"],
    file: "../papers/liu_transformers_shortcuts_automata.pdf",
    blurb: "A shallow, non-recurrent transformer can simulate any finite-state automaton with O(log T) (often O(1)) depth, via Krohn–Rhodes decomposition, but these shortcut solutions are brittle."
  },
  {
    slug: "survey_transformers_formal_langs",
    title: "What Formal Languages Can Transformers Express? A Survey",
    authors: "Strobl, Merrill, Weiss, Chiang, Angluin",
    group: "Umeå / NYU / EPFL / Notre Dame / Yale",
    year: 2024, venue: "TACL",  arxiv: "2311.00208",
    thread: "G. Synthesizing survey",
    tags: ["survey", "circuits", "logic", "automata", "capstone"],
    file: "../papers/survey_transformers_formal_langs.pdf",
    blurb: "The capstone map: a unified framework reconciling contradictory expressivity results across attention types, precision, and position encodings."
  },
  {
    slug: "hahn_theoretical_limitations",
    title: "Theoretical Limitations of Self-Attention in Neural Sequence Models",
    authors: "Hahn",
    group: "Stanford",
    year: 2020, venue: "TACL", arxiv: "1906.06755",
    thread: "A. Upper bounds",
    tags: ["impossibility", "PARITY", "Dyck", "hard-attention"],
    file: "../papers/hahn_theoretical_limitations.pdf",
    blurb: "Foundational impossibility results: hard-attention transformers cannot robustly recognize PARITY or Dyck-2; a single input change can flip the output, bounding sensitivity."
  },
  {
    slug: "bhattamishra_ability_limitations",
    title: "On the Ability and Limitations of Transformers to Recognize Formal Languages",
    authors: "Bhattamishra, Ahuja, Goyal",
    group: "Microsoft Research India",
    year: 2020, venue: "EMNLP", arxiv: "2009.11264",
    thread: "B. Lower bounds & constructions",
    tags: ["empirical", "counter-languages", "Shuffle-Dyck", "Dyck"],
    file: "../papers/bhattamishra_ability_limitations.pdf",
    blurb: "Maps which formal languages transformers learn in practice: strong on counter/Shuffle-Dyck languages, weak on others; constructions explain why."
  },
  {
    slug: "chiang_overcoming_limitation",
    title: "Overcoming a Theoretical Limitation of Self-Attention",
    authors: "Chiang, Cholak",
    group: "University of Notre Dame",
    year: 2022, venue: "ACL", arxiv: "2202.12172",
    thread: "B. Lower bounds & constructions",
    tags: ["PARITY", "layer-norm", "cross-entropy", "construction"],
    file: "../papers/chiang_overcoming_limitation.pdf",
    blurb: "Constructs transformers that do recognize PARITY and FIRST, sidestepping Hahn's barrier, but with vanishing confidence; ties theory to training loss."
  },
  {
    slug: "merrill_saturated_threshold_circuits",
    title: "Saturated Transformers are Constant-Depth Threshold Circuits",
    authors: "Merrill, Sabharwal, Smith",
    group: "AI2 / NYU / UW",
    year: 2022, venue: "TACL", arxiv: "2106.16213",
    thread: "A. Upper bounds",
    tags: ["TC0", "saturated-attention", "circuit-complexity"],
    file: "../papers/merrill_saturated_threshold_circuits.pdf",
    blurb: "Saturated (average-hard) attention transformers are contained in TC0, constant-depth threshold circuits, bounding what one forward pass can compute."
  },
  {
    slug: "merrill_parallelism_tradeoff",
    title: "The Parallelism Tradeoff: Limitations of Log-Precision Transformers",
    authors: "Merrill, Sabharwal",
    group: "NYU / AI2",
    year: 2023, venue: "TACL", arxiv: "2207.00729",
    thread: "A. Upper bounds",
    tags: ["TC0", "log-precision", "parallelism"],
    file: "../papers/merrill_parallelism_tradeoff.pdf",
    blurb: "Log-precision transformers ⊆ uniform TC0: their parallelism is exactly what stops them from solving inherently sequential problems."
  },
  {
    slug: "merrill_logic_logprecision",
    title: "A Logic for Expressing Log-Precision Transformers",
    authors: "Merrill, Sabharwal",
    group: "NYU / AI2",
    year: 2023, venue: "NeurIPS", arxiv: "2210.02671",
    thread: "A. Upper bounds",
    tags: ["logic", "FO(M)", "descriptive-complexity"],
    file: "../papers/merrill_logic_logprecision.pdf",
    blurb: "Any log-precision transformer can be expressed in first-order logic with majority quantifiers (FO[M]), a clean logical characterization of their power."
  },
  {
    slug: "hao_hard_attention_circuit",
    title: "Formal Language Recognition by Hard Attention Transformers: Perspectives from Circuit Complexity",
    authors: "Hao, Angluin, Frank",
    group: "Yale University",
    year: 2022, venue: "TACL", arxiv: "2204.06618",
    thread: "A. Upper bounds",
    tags: ["AC0", "unique-hard-attention", "circuit-complexity"],
    file: "../papers/hao_hard_attention_circuit.pdf",
    blurb: "Unique-hard-attention transformers recognize only languages in AC0; sharpens the circuit-complexity placement of attention variants."
  },
  {
    slug: "hahn_sensitive_functions",
    title: "Why are Sensitive Functions Hard for Transformers?",
    authors: "Hahn, Rofin",
    group: "Saarland University",
    year: 2024, venue: "ACL", arxiv: "2402.09963",
    thread: "A. Upper bounds",
    tags: ["sensitivity", "loss-landscape", "PARITY", "inductive-bias"],
    file: "../papers/hahn_sensitive_functions.pdf",
    blurb: "Explains the inductive bias: the transformer loss landscape is biased toward low-sensitivity functions, so highly sensitive tasks (like PARITY) sit in sharp minima."
  },
  {
    slug: "weiss_thinking_like_transformers",
    title: "Thinking Like Transformers",
    authors: "Weiss, Goldberg, Yahav",
    group: "Technion / Bar-Ilan / AI2",
    year: 2021, venue: "ICML", arxiv: "2106.06981",
    thread: "B. Lower bounds & constructions",
    tags: ["RASP", "programming-model", "construction"],
    file: "../papers/weiss_thinking_like_transformers.pdf",
    blurb: "Introduces RASP, a tiny programming language whose primitives map onto attention/MLP, a human-readable 'assembly language' for what transformers can compute."
  },
  {
    slug: "zhou_what_algorithms_length_gen",
    title: "What Algorithms can Transformers Learn? A Study in Length Generalization",
    authors: "Zhou, Bradley, Littwin, Razin, Saremi, Susskind, Bengio, Nakkiran",
    group: "Apple / Mila / Tel Aviv",
    year: 2024, venue: "ICLR", arxiv: "2310.16028",
    thread: "F. Empirical map",
    tags: ["RASP-L", "length-generalization", "conjecture"],
    file: "../papers/zhou_what_algorithms_length_gen.pdf",
    blurb: "The RASP-L conjecture: transformers length-generalize exactly on tasks with a short, simple RASP-L program, a predictive rule for extrapolation."
  },
  {
    slug: "liu_flipflop_attention_glitches",
    title: "Exposing Attention Glitches with Flip-Flop Language Modeling",
    authors: "Liu, Ash, Goel, Krishnamurthy, Zhang",
    group: "CMU / Microsoft Research / UPenn",
    year: 2023, venue: "NeurIPS", arxiv: "2306.00946",
    thread: "C. Automata & state tracking",
    tags: ["flip-flop", "attention-glitches", "hallucination", "state-tracking"],
    file: "../papers/liu_flipflop_attention_glitches.pdf",
    blurb: "A minimal flip-flop language exposes sporadic 'attention glitches', rare long-range reasoning errors that mirror closed-domain hallucination in LLMs."
  },
  {
    slug: "yao_bounded_hierarchical",
    title: "Self-Attention Networks Can Process Bounded Hierarchical Languages",
    authors: "Yao, Peng, Papadimitriou, Narasimhan",
    group: "Princeton / Columbia",
    year: 2021, venue: "ACL", arxiv: "2105.11115",
    thread: "B. Lower bounds & constructions",
    tags: ["Dyck-k-D", "bounded-depth", "construction"],
    file: "../papers/yao_bounded_hierarchical.pdf",
    blurb: "Transformers can process Dyck languages of bounded nesting depth with only O(log) layers/width, bounded hierarchy is enough for natural language."
  },
  {
    slug: "merrill_formal_hierarchy_rnn",
    title: "A Formal Hierarchy of RNN Architectures",
    authors: "Merrill, Weiss, Goldberg, Schwartz, Smith, Yahav",
    group: "AI2 / Technion / UW",
    year: 2020, venue: "ACL", arxiv: "2004.08500",
    thread: "E. RNNs in the hierarchy",
    tags: ["RNN", "LSTM", "rational-recurrence", "space-complexity"],
    file: "../papers/merrill_formal_hierarchy_rnn.pdf",
    blurb: "Organizes RNN variants by 'rational recurrence' and memory capacity, explaining why LSTMs count but simple RNNs/GRUs do not."
  },
  {
    slug: "merrill_illusion_of_state_ssm",
    title: "The Illusion of State in State-Space Models",
    authors: "Merrill, Petty, Sabharwal",
    group: "NYU / AI2",
    year: 2024, venue: "COLM", arxiv: "2404.08819",
    thread: "C. Automata & state tracking",
    tags: ["SSM", "Mamba", "TC0", "state-tracking"],
    file: "../papers/merrill_illusion_of_state_ssm.pdf",
    blurb: "Despite the name, SSMs (Mamba-like) are no more powerful than transformers for state tracking, both stuck in TC0, unable to solve inherently sequential problems."
  },
  {
    slug: "sanford_representational_strengths",
    title: "Representational Strengths and Limitations of Transformers",
    authors: "Sanford, Hsu, Telgarsky",
    group: "Columbia / NYU",
    year: 2023, venue: "NeurIPS", arxiv: "2306.02896",
    thread: "D. Parallelism, depth & CoT",
    tags: ["sparse-averaging", "communication-complexity", "lower-bounds"],
    file: "../papers/sanford_representational_strengths.pdf",
    blurb: "Uses communication complexity to show tasks transformers do efficiently (sparse averaging) and ones needing huge width, strengths and sharp limits."
  },
  {
    slug: "sanford_parallel_log_depth",
    title: "Transformers, Parallel Computation, and Logarithmic Depth",
    authors: "Sanford, Hsu, Telgarsky",
    group: "Columbia / NYU",
    year: 2024, venue: "ICML", arxiv: "2402.09268",
    thread: "D. Parallelism, depth & CoT",
    tags: ["MPC", "log-depth", "parallel-computation"],
    file: "../papers/sanford_parallel_log_depth.pdf",
    blurb: "A constant number of self-attention layers simulates massively-parallel computation rounds; log-depth transformers solve tasks no sub-log model can."
  },
  {
    slug: "merrill_cot_expressive_power",
    title: "The Expressive Power of Transformers with Chain of Thought",
    authors: "Merrill, Sabharwal",
    group: "NYU / AI2",
    year: 2024, venue: "ICLR", arxiv: "2310.07923",
    thread: "D. Parallelism, depth & CoT",
    tags: ["chain-of-thought", "serial-computation", "expressivity"],
    file: "../papers/merrill_cot_expressive_power.pdf",
    blurb: "Intermediate decoding steps (chain of thought) add serial computation: more steps strictly increase expressive power, climbing out of TC0."
  },
  {
    slug: "feng_cot_theory_dp",
    title: "Towards Revealing the Mystery behind Chain of Thought: A Theoretical Perspective",
    authors: "Feng, Zhang, Gu, Ye, He, Wang",
    group: "Peking University",
    year: 2023, venue: "NeurIPS", arxiv: "2305.15408",
    thread: "D. Parallelism, depth & CoT",
    tags: ["chain-of-thought", "dynamic-programming", "arithmetic", "expressivity", "constant-depth"],
    file: "../papers/feng_cot_theory_dp.pdf",
    blurb: "Proves that bounded-depth, bounded-width transformers cannot solve basic arithmetic or general dynamic-programming problems in one pass, but the same constant-size transformer with chain-of-thought can: it constructs CoT solutions for arithmetic, equation solving and a class of DP problems, with the scratchpad emitting the DP table cell by cell. The first theory pinning CoT's gain to serial DP-style computation."
  },
  {
    slug: "yang_efficient_transformers_dp",
    title: "Do Efficient Transformers Really Save Computation?",
    authors: "Yang, Ackermann, He, Feng, Zhang, Feng, Ye, He, Wang",
    group: "Peking University / ETH Zürich",
    year: 2024, venue: "ICML", arxiv: "2402.13934",
    thread: "D. Parallelism, depth & CoT",
    tags: ["chain-of-thought", "dynamic-programming", "efficient-transformers", "sparse-attention", "linear-attention"],
    file: "../papers/yang_efficient_transformers_dp.pdf",
    blurb: "Following Feng et al.'s DP framing, studies Sparse and Linear Transformers with CoT: they remain expressive enough for general DP, but need hidden dimension scaling with problem size, so total computation matches a vanilla transformer. Only a 'local' subclass of DP problems admits genuine savings. A reminder that DP-solvability and DP-efficiency are different questions."
  },
  {
    slug: "nanda_grokking_progress_measures",
    title: "Progress Measures for Grokking via Mechanistic Interpretability",
    authors: "Nanda, Chan, Lieberum, Smith, Steinhardt",
    group: "Independent / UC Berkeley",
    year: 2023, venue: "ICLR", arxiv: "2301.05217",
    thread: "F. Empirical map",
    tags: ["mechanistic-interpretability", "grokking", "modular-addition"],
    file: "../papers/nanda_grokking_progress_measures.pdf",
    blurb: "Reverse-engineers a transformer that learned modular addition via Fourier features, and uses the mechanism to define progress measures that explain grokking."
  },
  {
    slug: "deletang_lm_is_compression",
    title: "Language Modeling Is Compression",
    authors: "Delétang, Ruoss, Duquenne, Catt, Genewein, Mattern, Grau-Moya, Wenliang, Aitchison, Orseau, Hutter, Veness",
    group: "Google DeepMind",
    year: 2024, venue: "ICLR", arxiv: "2309.10668",
    thread: "Compression",
    tags: ["compression", "arithmetic-coding", "scaling-laws", "MDL"],
    file: "../papers/deletang_lm_is_compression.pdf",
    blurb: "Prediction ⇄ lossless compression: foundation models are general-purpose compressors (Chinchilla 70B beats PNG/FLAC), giving fresh views on scaling and tokenization."
  },
  {
    slug: "huang_compression_intelligence",
    title: "Compression Represents Intelligence Linearly",
    authors: "Huang, Zhang, Shan, He",
    group: "HKUST / Tencent",
    year: 2024, venue: "COLM", arxiv: "2404.09937",
    thread: "Compression",
    tags: ["compression", "intelligence", "benchmark", "scaling"],
    file: "../papers/huang_compression_intelligence.pdf",
    blurb: "Empirically, an LLM's compression ability correlates almost linearly with downstream benchmark 'intelligence', operationalizing 'compression = intelligence'."
  },
  {
    slug: "petty_relic",
    title: "RELIC: Evaluating Compositional Instruction Following via Language Recognition",
    authors: "Petty, Hu, Wang, Ravfogel, Merrill, Linzen",
    group: "New York University",
    year: 2025, venue: "NeurIPS LLM-Eval Workshop", arxiv: "2506.05205",
    thread: "F. Empirical map",
    tags: ["in-context", "context-free", "instruction-following", "benchmark", "heuristics", "LLM"],
    file: "../papers/petty_relic.pdf",
    blurb: "Asks frontier LLMs to decide membership in a context-free grammar presented in-context. Accuracy is predicted by grammar/string complexity and collapses to near-chance on hard cases, where models drop algorithmic parsing for shallow heuristics, matching the theory that CFL recognition exceeds transformers."
  },
  {
    slug: "hu_between_circuits_chomsky",
    title: "Between Circuits and Chomsky: Pre-pretraining on Formal Languages Imparts Linguistic Biases",
    authors: "Hu, Petty, Shi, Merrill, Linzen",
    group: "New York University",
    year: 2025, venue: "ACL (Outstanding Paper)", arxiv: "2502.19249",
    thread: "F. Empirical map",
    tags: ["pre-pretraining", "Chomsky-hierarchy", "circuit-complexity", "C-RASP", "Shuffle-Dyck", "inductive-bias"],
    file: "../papers/hu_between_circuits_chomsky.pdf",
    blurb: "Two hierarchies at once: the best language for pre-pretraining (k-Shuffle Dyck) is both hierarchically expressive (context-sensitive) and inside the transformer's circuit limits (definable in C-RASP). It cuts a 1B model's token budget by 33%, and the attention heads it learns transfer to natural language."
  },
  {
    slug: "bergstrasser_transformers_succinct",
    title: "Transformers are Inherently Succinct",
    authors: "Bergsträßer, Cotterell, Lin",
    group: "RPTU Kaiserslautern / ETH Zürich / MPI-SWS",
    year: 2025, venue: "arXiv preprint", arxiv: "2510.19315",
    thread: "A. Upper bounds",
    tags: ["succinctness", "LTL", "automata", "compression", "verification", "EXPSPACE"],
    file: "../papers/bergstrasser_transformers_succinct.pdf",
    blurb: "Measures expressive power as succinctness: fixed-precision transformers can be exponentially smaller than LTL or RNNs/SSMs, and doubly-exponentially smaller than finite automata, for the same language. The price of that compactness is that verifying them (emptiness, equivalence) is EXPSPACE-complete."
  },
  {
    slug: "furst_saxe_sipser_parity",
    title: "Parity, Circuits, and the Polynomial-Time Hierarchy",
    authors: "Furst, Saxe, Sipser",
    group: "Carnegie Mellon / MIT",
    year: 1984, venue: "Mathematical Systems Theory 17:13-27", arxiv: null,
    thread: "Foundations: circuit complexity",
    tags: ["AC0", "PARITY", "lower-bound", "classic"],
    file: "../papers/furst_saxe_sipser_parity.pdf",
    blurb: "The first super-polynomial lower bound for constant-depth circuits computing PARITY, establishing AC0 \u2260 NC1. The origin of the circuit-complexity argument later sharpened by Hastad's switching lemma."
  },
  {
    slug: "beame_switching_lemma_primer",
    title: "A Switching Lemma Primer",
    authors: "Beame",
    group: "University of Washington",
    year: 1994, venue: "Tech. Report UW-CSE-95-07-01", arxiv: null,
    thread: "Foundations: circuit complexity",
    tags: ["switching-lemma", "AC0", "PARITY", "proof-technique"],
    file: "../papers/beame_switching_lemma_primer.pdf",
    blurb: "A clean, counting-based exposition of Hastad's switching lemma and its use to prove PARITY \u2209 AC0; the reference we follow for the end-to-end lower-bound argument in \u00a70.6."
  },
  {
    slug: "weiss_finite_precision_rnn",
    title: "On the Practical Computational Power of Finite Precision RNNs for Language Recognition",
    authors: "Weiss, Goldberg, Yahav",
    group: "Technion / Bar-Ilan",
    year: 2018, venue: "ACL", arxiv: "1805.04908",
    thread: "H. Empirical methods",
    tags: ["empirical", "RNN", "LSTM", "GRU", "counting", "a^n b^n"],
    file: "../papers/weiss_finite_precision_rnn.pdf",
    blurb: "The classic counting demonstration: trained LSTMs (and IRNNs) recognize a^n b^n and a^n b^n c^n by using an unbounded cell state as a counter, while GRUs and simple tanh-RNNs cannot. Pairs a small theory with clean controlled experiments."
  },
  {
    slug: "csordas_devil_in_detail",
    title: "The Devil is in the Detail: Simple Tricks Improve Systematic Generalization of Transformers",
    authors: "Csordás, Irie, Schmidhuber",
    group: "The Swiss AI Lab IDSIA",
    year: 2021, venue: "EMNLP", arxiv: "2108.12284",
    thread: "H. Empirical methods",
    tags: ["empirical", "systematic-generalization", "training-technique", "relative-position", "early-stopping", "SCAN", "PCFG", "COGS"],
    file: "../papers/csordas_devil_in_detail.pdf",
    blurb: "Shows that mundane choices (relative position embeddings, where the decoder reads, validation/early-stopping on the right split, EOS handling) move compositional-generalization accuracy by tens of points on SCAN, PCFG, CFQ and COGS. A catalogue of training tricks and how to measure them."
  },
  {
    slug: "power_grokking",
    title: "Grokking: Generalization Beyond Overfitting on Small Algorithmic Datasets",
    authors: "Power, Burda, Edwards, Babuschkin, Misra",
    group: "OpenAI",
    year: 2022, venue: "ICLR 2022 MATH-AI Workshop", arxiv: "2201.02177",
    thread: "H. Empirical methods",
    tags: ["empirical", "grokking", "modular-arithmetic", "weight-decay", "generalization"],
    file: "../papers/power_grokking.pdf",
    blurb: "Discovers 'grokking': on small algorithmic datasets (e.g. modular arithmetic) a transformer can reach perfect test accuracy long after perfectly fitting the training set. Maps how dataset size, weight decay and other regularizers control the delay."
  },
  {
    slug: "murty_structural_grokking",
    title: "Grokking of Hierarchical Structure in Vanilla Transformers",
    authors: "Murty, Sharma, Andreas, Manning",
    group: "Stanford / MIT",
    year: 2023, venue: "ACL", arxiv: "2305.18741",
    thread: "H. Empirical methods",
    tags: ["empirical", "grokking", "hierarchical-generalization", "probing", "tree-structuredness"],
    file: "../papers/murty_structural_grokking.pdf",
    blurb: "Vanilla transformers eventually 'structurally grok': hierarchical (depth) generalization emerges late in training, well after in-distribution accuracy saturates. Introduces a tree-structuredness probe to measure how tree-like the learned computation is."
  },
  {
    slug: "olsson_induction_heads",
    title: "In-context Learning and Induction Heads",
    authors: "Olsson, Elhage, Nanda, et al.",
    group: "Anthropic",
    year: 2022, venue: "Transformer Circuits Thread", arxiv: "2209.11895",
    thread: "H. Empirical methods",
    tags: ["mechanistic-interpretability", "induction-heads", "in-context-learning", "ablation", "phase-change"],
    file: "../papers/olsson_induction_heads.pdf",
    blurb: "Identifies 'induction heads' (a [A][B]...[A]->[B] copy mechanism) as the engine of in-context learning. The methods are the lesson: per-token loss, a derivative-based phase-change detector, and head ablation across model sizes, six converging lines of evidence."
  },
  {
    slug: "lindner_tracr",
    title: "Tracr: Compiled Transformers as a Laboratory for Interpretability",
    authors: "Lindner, Kramár, Farquhar, Rahtz, McGrath, Mikulik",
    group: "Google DeepMind",
    year: 2023, venue: "NeurIPS", arxiv: "2301.05062",
    thread: "H. Empirical methods",
    tags: ["interpretability", "RASP", "compiler", "ground-truth", "tool"],
    file: "../papers/lindner_tracr.pdf",
    blurb: "Compiles human-written RASP programs into concrete transformer weights, producing models whose 'ground-truth' algorithm is known. A test-bed for validating interpretability methods: if your probe cannot recover a mechanism Tracr put there, it is suspect."
  },
  {
    slug: "ruoss_randomized_pe",
    title: "Randomized Positional Encodings Boost Length Generalization of Transformers",
    authors: "Ruoss, Delétang, Genewein, Grau-Moya, Csordás, Bennani, Legg, Veness",
    group: "Google DeepMind / IDSIA",
    year: 2023, venue: "ACL (short)", arxiv: "2305.16843",
    thread: "H. Empirical methods",
    tags: ["empirical", "training-technique", "positional-encoding", "length-generalization", "algorithmic-tasks"],
    file: "../papers/ruoss_randomized_pe.pdf",
    blurb: "A drop-in training technique: each step, sample an ordered subset of positions from a much larger range L, so that long test sequences never produce out-of-distribution positions. Across 6000 models on 15 algorithmic tasks it lifts length-generalization accuracy by 12% on average."
  },
  {
    slug: "kazemnejad_nope_length_gen",
    title: "The Impact of Positional Encoding on Length Generalization in Transformers",
    authors: "Kazemnejad, Padhi, Natesan Ramamurthy, Das, Reddy",
    group: "Mila / IBM Research / McGill",
    year: 2023, venue: "NeurIPS", arxiv: "2305.19466",
    thread: "H. Empirical methods",
    tags: ["empirical", "positional-encoding", "NoPE", "length-generalization", "scratchpad"],
    file: "../papers/kazemnejad_nope_length_gen.pdf",
    blurb: "A controlled bake-off of APE, T5-relative, ALiBi, Rotary and no positional encoding (NoPE) on reasoning/math tasks. NoPE generalizes best in decoder-only models, and the paper shows scratchpad helps only when its format is right."
  },
  {
    slug: "huang_regular_language_dynamics",
    title: "How Transformers Learn Regular Language Recognition: A Theoretical Study on Training Dynamics and Implicit Bias",
    authors: "Huang, Liang, Yang",
    group: "Penn State / Ohio State",
    year: 2025, venue: "ICML", arxiv: "2505.00926",
    thread: "H. Empirical methods",
    tags: ["training-dynamics", "parity", "even-pairs", "chain-of-thought", "implicit-bias", "mechanistic"],
    file: "../papers/huang_regular_language_dynamics.pdf",
    blurb: "Analyzes how a one-layer transformer learns 'even pairs' and 'parity check' under gradient descent: a two-phase trajectory (attention grows and separates the data, then the linear head grows logarithmically to a max-margin solution). Even-pairs is solvable in one pass; parity-check needs chain-of-thought."
  },
  {
    slug: "li_lm_track_state",
    title: "(How) Do Language Models Track State?",
    authors: "Li, Guo, Andreas",
    group: "MIT",
    year: 2025, venue: "arXiv preprint", arxiv: "2503.02854",
    thread: "C. Automata & state tracking",
    tags: ["state-tracking", "mechanistic-interpretability", "probing", "activation-patching", "parity", "associative-scan"],
    file: "../papers/li_lm_track_state.pdf",
    blurb: "Reverse-engineers how LMs track permutation state and finds two learned mechanisms: an associative scan, and a 'parity-associative algorithm' using parity heads and hidden-state registers that store parity and complement. Evidence from probes, representation patching, attention maps, and error patterns."
  },
  {
    slug: "kim_cot_parity",
    title: "Transformers Provably Solve Parity Efficiently with Chain of Thought",
    authors: "Kim, Suzuki",
    group: "University of Tokyo / RIKEN",
    year: 2024, venue: "arXiv preprint", arxiv: "2410.08633",
    thread: "D. Parallelism, depth & CoT",
    tags: ["chain-of-thought", "parity", "optimization", "process-supervision", "theory"],
    file: "../papers/kim_cot_parity.pdf",
    blurb: "An optimization guarantee for CoT: a one-layer transformer recursively applied to its own output learns any subset-parity in a single gradient update when trained with teacher-forced intermediate states (process supervision), formalizing why stepwise reasoning emerges and helps."
  },
  {
    slug: "kudo_faithful_cot",
    title: "LLMs Faithfully and Iteratively Compute Answers During CoT: A Systematic Analysis With Multi-step Arithmetics",
    authors: "Kudo, Aoki, Kuribayashi, Sone, Taniguchi, Brassard, Sakaguchi, Inui",
    group: "Tohoku University / RIKEN / MBZUAI",
    year: 2024, venue: "arXiv preprint", arxiv: "2412.01113",
    thread: "D. Parallelism, depth & CoT",
    tags: ["chain-of-thought", "probing", "activation-patching", "faithfulness", "hidden-states"],
    file: "../papers/kudo_faithful_cot.pdf",
    blurb: "Layer-by-timestep linear probes on symbolic arithmetic show the answer is not present after reading the problem but forms on the fly during the chain; causal interventions reveal a recency-biased dependency graph, evidence that CoT is faithful for these tasks."
  },
  {
    slug: "turpin_cot_unfaithful",
    title: "Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting",
    authors: "Turpin, Michael, Perez, Bowman",
    group: "NYU / Anthropic",
    year: 2023, venue: "NeurIPS", arxiv: "2305.04388",
    thread: "D. Parallelism, depth & CoT",
    tags: ["chain-of-thought", "faithfulness", "bias", "interpretability-caveat"],
    file: "../papers/turpin_cot_unfaithful.pdf",
    blurb: "The faithfulness counterpoint: CoT explanations can be systematically unfaithful, models change answers under biasing cues while giving rationales that never mention the cue. A warning that the visible chain is not always the computation."
  },
  {
    slug: "hao_coconut",
    title: "Training Large Language Models to Reason in a Continuous Latent Space",
    authors: "Hao, Sukhbaatar, Su, Li, Hu, Weston, Tian",
    group: "Meta FAIR / UC San Diego",
    year: 2024, venue: "arXiv preprint", arxiv: "2412.06769",
    thread: "D. Parallelism, depth & CoT",
    tags: ["latent-CoT", "continuous-thought", "COCONUT", "reasoning", "hidden-states"],
    file: "../papers/hao_coconut.pdf",
    blurb: "COCONUT feeds the last hidden state back as the next input embedding, so reasoning happens in a continuous latent space instead of emitted tokens. The latent 'thought' can encode several next steps at once, enabling breadth-first-like search with fewer tokens."
  },
  {
    slug: "akyurek_in_context_language_learning",
    title: "In-Context Language Learning: Architectures and Algorithms",
    authors: "Akyürek, Wang, Kim, Andreas",
    group: "MIT CSAIL",
    year: 2024, venue: "ICML", arxiv: "2401.12973",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["in-context-learning", "regular-languages", "finite-automata", "n-gram-heads", "induction-heads", "mechanistic"],
    file: "../papers/akyurek_in_context_language_learning.pdf",
    blurb: "Defines in-context language learning (ICLL): models see strings from a formal language (regular languages drawn from random finite automata) and must continue it. Transformers beat RNN/conv/SSM baselines by forming 'n-gram heads', higher-order induction heads that compute input-conditional n-gram statistics; hard-wiring those heads even lowers natural-language perplexity."
  },
  {
    slug: "friedman_transformer_programs",
    title: "Learning Transformer Programs",
    authors: "Friedman, Wettig, Chen",
    group: "Princeton NLP",
    year: 2023, venue: "NeurIPS (oral)", arxiv: "2306.01128",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["RASP", "interpretable-by-design", "Dyck", "sorting", "decompilation", "mechanistic"],
    file: "../papers/friedman_transformer_programs.pdf",
    blurb: "Trains transformers that are interpretable by construction: weight constraints plus a continuous relaxation let a trained model be decompiled into a human-readable RASP-like Python program. Demonstrated on algorithmic tasks including Dyck recognition and sorting, giving exact ground-truth circuits."
  },
  {
    slug: "zhong_clock_and_pizza",
    title: "The Clock and the Pizza: Two Stories in Mechanistic Explanation of Neural Networks",
    authors: "Zhong, Liu, Tegmark, Andreas",
    group: "MIT",
    year: 2023, venue: "NeurIPS (oral)", arxiv: "2306.17844",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["modular-arithmetic", "grokking", "algorithmic-phase-transition", "mechanistic", "group-tasks"],
    file: "../papers/zhong_clock_and_pizza.pdf",
    blurb: "Networks trained on modular addition do not always rediscover one algorithm: depending on width and attention strength they learn the known 'Clock' (Nanda et al.) or a newly described 'Pizza' algorithm, with sharp phase transitions between them. A caution that mechanistic stories are hyperparameter-dependent."
  },
  {
    slug: "brinkmann_symbolic_reasoning",
    title: "A Mechanistic Analysis of a Transformer Trained on a Symbolic Multi-Step Reasoning Task",
    authors: "Brinkmann, Sheshadri, Levoso, Swoboda, Bartelt",
    group: "Mannheim / Georgia Tech",
    year: 2024, venue: "ACL Findings", arxiv: "2402.11917",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["symbolic-reasoning", "deduction-heads", "backward-chaining", "activation-patching", "causal-scrubbing", "registers"],
    file: "../papers/brinkmann_symbolic_reasoning.pdf",
    blurb: "Reverse-engineers a transformer trained on tree path-finding. Finds 'deduction heads' that climb one tree level per layer (a backward-chaining algorithm), a parallelization motif that stores intermediate results in register tokens, validated by linear probing, activation patching, and causal scrubbing."
  },
  {
    slug: "stolfo_arithmetic_mechanistic",
    title: "A Mechanistic Interpretation of Arithmetic Reasoning in Language Models using Causal Mediation Analysis",
    authors: "Stolfo, Belinkov, Sachan",
    group: "ETH Zürich / Technion",
    year: 2023, venue: "EMNLP", arxiv: "2305.15054",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["causal-mediation", "arithmetic", "activation-intervention", "residual-stream", "MLP", "mechanistic"],
    file: "../papers/stolfo_arithmetic_mechanistic.pdf",
    blurb: "Uses causal mediation analysis to trace how LMs do arithmetic: query information moves from mid-sequence early layers to the final token via attention, then a set of MLP modules writes result-related information into the residual stream. Contrasts arithmetic with number retrieval and factual recall to show specificity."
  },
  {
    slug: "wang_grokked_implicit_reasoners",
    title: "Grokked Transformers are Implicit Reasoners: A Mechanistic Journey to the Edge of Generalization",
    authors: "Wang, Yue, Su, Sun",
    group: "Ohio State (OSU NLP)",
    year: 2024, venue: "NeurIPS", arxiv: "2405.15071",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["grokking", "implicit-reasoning", "composition", "comparison", "generalizing-circuit", "mechanistic"],
    file: "../papers/wang_grokked_implicit_reasoners.pdf",
    blurb: "Transformers learn implicit multi-hop reasoning (composition and comparison) only via grokking, training far past overfitting. Tracking internals shows a generalizing circuit forms and overtakes the memorizing circuit; systematic out-of-distribution generalization emerges for comparison but not composition."
  },
  {
    slug: "murty_pushdown_layers",
    title: "Pushdown Layers: Encoding Recursive Structure in Transformer Language Models",
    authors: "Murty, Sharma, Andreas, Manning",
    group: "Stanford / MIT",
    year: 2023, venue: "EMNLP", arxiv: "2310.19089",
    thread: "H. Empirical methods",
    tags: ["recursive-structure", "stack-tape", "syntactic-generalization", "architecture", "sample-efficiency"],
    file: "../papers/murty_pushdown_layers.pdf",
    blurb: "A drop-in self-attention replacement with a differentiable 'stack tape' that tracks each token's estimated parse depth and softly modulates attention (for example, skipping closed constituents). Gives 3-5x more sample-efficient syntactic generalization, an explicit recursive-state mechanism for transformers."
  },
  {
    slug: "dziri_faith_and_fate",
    title: "Faith and Fate: Limits of Transformers on Compositionality",
    authors: "Dziri, Lu, Sclar, Li, Jiang, Lin, West, Bhagavatula, Le Bras, Hwang, Sanyal, Welleck, Ren, Ettinger, Harchaoui, Choi",
    group: "Allen Institute for AI / UW",
    year: 2023, venue: "NeurIPS", arxiv: "2305.18654",
    thread: "H. Empirical methods",
    tags: ["compositionality", "multiplication", "computation-graph", "memorization", "length-generalization"],
    file: "../papers/dziri_faith_and_fate.pdf",
    blurb: "Casts multi-step problems (multi-digit multiplication, Einstein puzzles, dynamic programming) as computation graphs and shows transformers solve them largely by memorizing subgraph patterns rather than learning the algorithm, with accuracy collapsing as the required compositional depth grows, even after fine-tuning."
  },
  {
    slug: "butoi_flare_recognizers",
    title: "Training Neural Networks as Recognizers of Formal Languages",
    authors: "Butoi, Khalighinejad, Svete, Valvoda, Cotterell, DuSell",
    group: "ETH Zürich",
    year: 2025, venue: "ICLR", arxiv: "2411.07107",
    thread: "H. Empirical methods",
    tags: ["recognizers", "benchmark", "FLaRe", "Chomsky-hierarchy", "RNN", "LSTM", "transformer"],
    file: "../papers/butoi_flare_recognizers.pdf",
    blurb: "Argues that formal-language claims should be tested on recognizers (string classifiers), not LM/seq2seq proxies, and does exactly that: trains a simple RNN, an LSTM and a causal transformer as binary classifiers across the Chomsky hierarchy, with length-controlled sampling. Finds RNNs/LSTMs often beat the transformer and that auxiliary objectives help unevenly. Releases the FLaRe benchmark."
  },
  {
    slug: "hewitt_rnn_dyck_km",
    title: "RNNs Can Generate Bounded Hierarchical Languages with Optimal Memory",
    authors: "Hewitt, Hahn, Ganguli, Liang, Manning",
    group: "Stanford",
    year: 2020, venue: "EMNLP", arxiv: "2010.07515",
    thread: "E. RNNs in the hierarchy",
    tags: ["Dyck-k-m", "bounded-depth", "RNN", "memory-lower-bound", "syntax", "construction"],
    file: "../papers/hewitt_rnn_dyck_km.pdf",
    blurb: "Introduces Dyck-(k,m): well-nested brackets of k types with nesting depth bounded by m, a model of the bounded memory and long-range dependencies of natural-language syntax. Proves an explicit RNN with O(m log k) hidden units can generate it, an exponential reduction over the prior O(k^{m/2}), and that no algorithm can do with fewer units."
  },
  {
    slug: "irie_linear_transformers_fwp",
    title: "Practical Computational Power of Linear Transformers and Their Recurrent and Self-Referential Extensions",
    authors: "Irie, Csordás, Schmidhuber",
    group: "Harvard / IDSIA",
    year: 2023, venue: "EMNLP (short)", arxiv: "2310.16076",
    thread: "E. RNNs in the hierarchy",
    tags: ["linear-transformers", "fast-weight-programmers", "fixed-state-RNN", "parity", "formal-language", "self-referential"],
    file: "../papers/irie_linear_transformers_fwp.pdf",
    blurb: "Linear (linearized-attention) transformers are equivalent to fixed-size-state RNN-like processors yet expressible as self-attention. Many standard-transformer results transfer to them, and formal-language recognition experiments show that recurrent and self-referential Fast Weight Programmer extensions overcome linear-attention limits, for example enabling generalization on parity."
  },
  {
    slug: "suzgun_lstm_dynamic_counting",
    title: "LSTM Networks Can Perform Dynamic Counting",
    authors: "Suzgun, Gehrmann, Belinkov, Shieber",
    group: "Harvard / MIT",
    year: 2019, venue: "ACL Workshop (DeepLo)", arxiv: "1906.03648",
    thread: "E. RNNs in the hierarchy",
    tags: ["LSTM", "counter-machine", "Dyck-1", "shuffle-Dyck", "interpretability", "counting"],
    file: "../papers/suzgun_lstm_dynamic_counting.pdf",
    blurb: "Small, deliberately tiny LSTMs learn to recognize Dyck-1 and shuffles of several Dyck-1 languages by emulating simple real-time k-counter machines, with a single hidden unit sufficing for Dyck-1. They fail on Dyck-2, which needs a stack, giving a clean empirical picture of the counter-versus-stack boundary."
  },
  {
    slug: "allenzhu_physics_cfg",
    title: "Physics of Language Models: Part 1, Learning Hierarchical Language Structures",
    authors: "Allen-Zhu, Li",
    group: "Meta / FAIR · MBZUAI",
    year: 2023, venue: "arXiv (SSRN)", arxiv: "2305.13673",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["context-free-grammar", "synthetic-pretraining", "linear-probing", "dynamic-programming", "attention-analysis", "positional-encoding"],
    file: "../papers/allenzhu_physics_cfg.pdf",
    blurb: "Trains GPT on synthetic CFGs whose long, locally ambiguous strings require dynamic programming to parse. Multi-head linear probing shows hidden states almost perfectly encode the parse (nonterminal ancestor and subtree-boundary information), and attention forms boundary-to-boundary patterns mimicking DP. Corollaries: relative/rotary beat absolute positions, encoder-only models struggle on deep CFGs, and injecting structural noise into pretraining improves robustness."
  },
  {
    slug: "wen_uninterpretable_dyck",
    title: "Transformers are Uninterpretable with Myopic Methods: A Case Study with Bounded Dyck Grammars",
    authors: "Wen, Li, Liu, Risteski",
    group: "Tsinghua / CMU",
    year: 2023, venue: "NeurIPS", arxiv: "2312.01429",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["Dyck", "bracket-completion", "attention-patterns", "pumping-lemma", "interpretability-caveat", "non-stack-like"],
    file: "../papers/wen_uninterpretable_dyck.pdf",
    blurb: "Characterizes all (near-)optimal 2-layer transformer solutions to bounded Dyck (bracket completion) via a 'balance condition' derived from the pumping lemma, and shows the optimal set is rich: attention can be nearly uniform or otherwise non-stack-like while still solving the task. So reading an algorithm off individual heads or weight matrices can be misleading."
  },
  {
    slug: "sharma_decodability_causal",
    title: "Dissociating Decodability and Causal Use in Bracket-Sequence Transformers",
    authors: "Sharma, Dawes, Raval",
    group: "(independent / academic)",
    year: 2026, venue: "arXiv (preprint)", arxiv: "2604.22128",
    thread: "I. Mechanistic interpretability & probing",
    tags: ["Dyck", "bracket-completion", "probing", "activation-patching", "top-of-stack", "decodable-vs-causal"],
    file: "../papers/dissociating_decodability_causal.pdf",
    blurb: "On Dyck-trained transformers, depth, distance and top-of-stack identity are all linearly decodable, but their causal roles diverge: masking the true top-of-stack attention edge is catastrophic for long-distance accuracy, while ablating probe-aligned residual subspaces barely matters. Activation patching localizes the critical retrieval to a single block, and the dissociation replicates in a templated natural-language setting. Decodability does not imply causal use."
  },
  {
    slug: "ebrahimi_dyck_selfattention",
    title: "How Can Self-Attention Networks Recognize Dyck-n Languages?",
    authors: "Ebrahimi, Gelda, Zhang",
    group: "Visa Research",
    year: 2020, venue: "Findings of EMNLP", arxiv: "2010.04303",
    thread: "H. Empirical methods",
    tags: ["empirical", "Dyck", "self-attention", "stack-like", "starting-symbol", "attention-maps", "interpretability"],
    file: "../papers/ebrahimi_dyck_selfattention.pdf",
    blurb: "The first empirical study of self-attention on formal languages. A two-layer encoder with an added starting symbol (SA+) generalizes to far longer Dyck-n strings than one without (SA-), learning near-hard attention that pops to the last unmatched opener, a pattern compatible with a stack-based recognizer, and performs on par with LSTMs. Evidence that attention can do hierarchy without recurrence."
  },
  {
    slug: "tiwari_emergent_stack",
    title: "Emergent Stack Representations in Modeling Counter Languages Using Transformers",
    authors: "Tiwari, Gupta, Hahn",
    group: "BITS Pilani / Saarland University",
    year: 2025, venue: "ICLR Workshop (World Models)", arxiv: "2502.01432",
    thread: "H. Empirical methods",
    tags: ["empirical", "probing", "counter-languages", "Dyck", "Shuffle-Dyck", "stack-depth", "emergent-representation", "mechanistic"],
    file: "../papers/tiwari_emergent_stack.pdf",
    blurb: "Probes encoder transformers trained as next-token predictors on Dyck-1 and Shuffle-2/4/6 and finds the per-token stack depth (counter value) is linearly decodable from the hidden states, while a randomized-label control stays at chance. Probe accuracy is higher for Shuffle-k and grows with k (each stack updates less often). The authors make no causal claim, which ties directly to the decodable-versus-causal caveat of H.6."
  },
  {
    slug: "yehudai_count_to_n",
    title: "When Can Transformers Count to n?",
    authors: "Yehudai, Kaplan, Dar, Rassin, Ghandeharioun, Geva, Globerson",
    group: "Tel Aviv University / Google Research / NYU",
    year: 2024, venue: "arXiv preprint", arxiv: "2407.15160",
    thread: "F. Empirical map",
    tags: ["empirical", "counting", "phase-transition", "embedding-dimension", "vocabulary", "communication-complexity", "LLM"],
    file: "../papers/yehudai_count_to_n.pdf",
    blurb: "Counting hinges on a sharp ratio: when the embedding dimension d is at least the vocabulary size m, a one-layer transformer counts exactly via an orthogonal histogram; when m > d, interference forces polynomially large weights and exact counting becomes unstable and unlearnable. The phase transition at d=m is confirmed by training from scratch, and state-of-the-art pretrained models (Llama, Gemma, Qwen, Phi) fail as length grows, with chain-of-thought no cure."
  },
  {
    slug: "zhang_counting_tokenization",
    title: "Counting Ability of Large Language Models and Impact of Tokenization",
    authors: "Zhang, Cao, You",
    group: "University of British Columbia",
    year: 2024, venue: "arXiv preprint", arxiv: "2410.19730",
    thread: "F. Empirical map",
    tags: ["empirical", "counting", "tokenization", "BPE", "chain-of-thought", "TC0", "LLM"],
    file: "../papers/zhang_counting_tokenization.pdf",
    blurb: "Constant-depth transformers (TC0) cannot count inductively in one pass, so chain-of-thought helps (about +20% on average). But for real LLMs the byte-pair tokenizer matters first: BPE merges characters and hides item boundaries, dropping counting accuracy by up to 80% past length 20, while item-separated tokenization (delimiters) recovers 1% to 40%. A model's theoretical counting ability can be undone by how the input is tokenized."
  },
  {
    slug: "dong_chomskybench",
    title: "Evaluating the Formal Reasoning Capabilities of Large Language Models through Chomsky Hierarchy",
    authors: "Dong, Xiao, Jiang, Guo, Fan, Qian, Zhang, Li, Jin, Li",
    group: "Peking University / Wuhan University",
    year: 2026, venue: "arXiv (preprint)", arxiv: "2604.02709",
    thread: "F. Empirical map",
    tags: ["benchmark", "Chomsky-hierarchy", "real-LLM", "formal-reasoning", "chain-of-thought", "test-time-scaling"],
    file: "../papers/dong_chomskybench.pdf",
    blurb: "Introduces ChomskyBench, the first benchmark giving SOTA LLMs full Chomsky-hierarchy coverage (Type-3 regular through Type-0 recursively enumerable) with process-trace natural-language evaluation and deterministic symbolic verification. LLM accuracy degrades monotonically as the language class climbs the hierarchy; larger models and chain-of-thought help only with prohibitive test-time cost, and a time-complexity analysis shows LLMs are orders of magnitude less efficient than classical algorithms. Failures trace to an inability to manage deep recursion and maintain state over long dependencies."
  }
];

window.TEXTBOOK = {
  slug: "hopcroft_automata_textbook",
  title: "Introduction to Automata Theory, Languages, and Computation",
  authors: "Hopcroft, Motwani, Ullman",
  year: 2006, venue: "Prentice Hall (3rd ed.)", arxiv: null,
  file: "../papers/hopcroft_automata_textbook.pdf",
  blurb: "The classic reference for Part 0 foundations: automata, grammars, the Chomsky hierarchy, decidability."
};

/* Explicit references per page (PAGE_ID -> list of source slugs).
 * "TEXTBOOK" refers to window.TEXTBOOK. book.js renders these as a formatted
 * "References" section at the bottom of every page. Edit here to update all
 * pages, no need to touch the HTML.
 */
window.CHAPTER_REFS = {
  "index": ["TEXTBOOK", "survey_transformers_formal_langs"],
  "papers": ["TEXTBOOK"],

  // Part 0: Foundations
  "foundations/01-what-is-a-formal-language": ["TEXTBOOK"],
  "foundations/02-regular-languages-and-automata": ["TEXTBOOK", "hahn_theoretical_limitations", "liu_transformers_shortcuts_automata", "bergstrasser_transformers_succinct"],
  "foundations/03-chomsky-hierarchy": ["TEXTBOOK", "deletang_chomsky_hierarchy", "hu_between_circuits_chomsky", "survey_transformers_formal_langs", "allenzhu_physics_cfg", "dong_chomskybench"],
  "foundations/03a-context-free-languages": ["TEXTBOOK", "deletang_chomsky_hierarchy", "yao_bounded_hierarchical", "bhattamishra_ability_limitations", "hahn_theoretical_limitations", "petty_relic", "allenzhu_physics_cfg"],
  "foundations/03b-context-sensitive-languages": ["TEXTBOOK", "deletang_chomsky_hierarchy", "survey_transformers_formal_langs"],
  "foundations/03c-recursively-enumerable": ["TEXTBOOK", "deletang_chomsky_hierarchy", "merrill_cot_expressive_power"],
  "foundations/04-counter-and-dyck": ["TEXTBOOK", "deletang_chomsky_hierarchy", "bhattamishra_ability_limitations", "merrill_formal_hierarchy_rnn", "yao_bounded_hierarchical", "hahn_theoretical_limitations", "hu_between_circuits_chomsky", "suzgun_lstm_dynamic_counting", "dziri_faith_and_fate"],
  "foundations/05-turing-machines": ["TEXTBOOK", "deletang_chomsky_hierarchy", "merrill_cot_expressive_power", "bergstrasser_transformers_succinct"],
  "foundations/06-circuit-complexity": ["furst_saxe_sipser_parity", "beame_switching_lemma_primer", "merrill_saturated_threshold_circuits", "merrill_parallelism_tradeoff", "hao_hard_attention_circuit", "survey_transformers_formal_langs", "liu_transformers_shortcuts_automata", "merrill_illusion_of_state_ssm"],
  "foundations/07-logic-descriptive-complexity": ["merrill_logic_logprecision", "survey_transformers_formal_langs", "hu_between_circuits_chomsky", "weiss_thinking_like_transformers"],
  "foundations/08-compression-and-information": ["deletang_lm_is_compression", "huang_compression_intelligence", "deletang_chomsky_hierarchy", "hu_between_circuits_chomsky", "zhou_what_algorithms_length_gen"],

  // Part I: The learners
  "part1/11-rnn-lstm-as-machines": ["merrill_formal_hierarchy_rnn", "weiss_finite_precision_rnn", "deletang_chomsky_hierarchy"],
  "part1/12-the-transformer-precisely": ["survey_transformers_formal_langs", "weiss_thinking_like_transformers", "merrill_saturated_threshold_circuits", "hao_hard_attention_circuit", "kazemnejad_nope_length_gen"],
  "part1/13-state-space-models": ["merrill_illusion_of_state_ssm", "merrill_parallelism_tradeoff", "deletang_chomsky_hierarchy", "irie_linear_transformers_fwp"],

  // Part II: Expressivity & mechanism
  "part2/a1-hahn-limitations": ["hahn_theoretical_limitations", "chiang_overcoming_limitation", "hahn_sensitive_functions", "furst_saxe_sipser_parity"],
  "part2/a2-hard-attention-ac0": ["hao_hard_attention_circuit"],
  "part2/a3-saturated-tc0": ["merrill_saturated_threshold_circuits", "merrill_parallelism_tradeoff"],
  "part2/a4-logic-for-transformers": ["merrill_logic_logprecision"],
  "part2/a5-sensitive-functions": ["hahn_sensitive_functions", "hahn_theoretical_limitations", "chiang_overcoming_limitation", "bhattamishra_ability_limitations"],
  "part2/b1-recognizing-fls": ["bhattamishra_ability_limitations", "hahn_theoretical_limitations", "merrill_formal_hierarchy_rnn", "yao_bounded_hierarchical", "deletang_chomsky_hierarchy", "butoi_flare_recognizers"],
  "part2/b2-overcoming-limitation": ["chiang_overcoming_limitation", "hahn_theoretical_limitations"],
  "part2/b3-bounded-hierarchical": ["yao_bounded_hierarchical", "hahn_theoretical_limitations", "bhattamishra_ability_limitations", "deletang_chomsky_hierarchy", "murty_pushdown_layers", "hewitt_rnn_dyck_km", "wen_uninterpretable_dyck"],
  "part2/b4-rasp": ["weiss_thinking_like_transformers", "friedman_transformer_programs", "lindner_tracr"],
  "part2/b5-transformer-programs": ["friedman_transformer_programs", "weiss_thinking_like_transformers", "lindner_tracr"],
  "part2/b6-pushdown-layers": ["murty_pushdown_layers", "yao_bounded_hierarchical", "deletang_chomsky_hierarchy"],
  "part2/c1-shortcuts-to-automata": ["liu_transformers_shortcuts_automata", "merrill_illusion_of_state_ssm", "liu_flipflop_attention_glitches", "akyurek_in_context_language_learning"],
  "part2/c2-flip-flop": ["liu_flipflop_attention_glitches", "liu_transformers_shortcuts_automata", "olsson_induction_heads"],
  "part2/c3-illusion-of-state": ["merrill_illusion_of_state_ssm", "irie_linear_transformers_fwp"],
  "part2/c4-in-context-automata": ["akyurek_in_context_language_learning", "olsson_induction_heads", "liu_transformers_shortcuts_automata"],
  "part2/d1-representational-strengths": ["sanford_representational_strengths"],
  "part2/d2-parallel-log-depth": ["sanford_parallel_log_depth"],
  "part2/d3-chain-of-thought": ["merrill_cot_expressive_power", "feng_cot_theory_dp", "yang_efficient_transformers_dp", "kim_cot_parity", "huang_regular_language_dynamics", "kudo_faithful_cot", "turpin_cot_unfaithful", "hao_coconut", "li_lm_track_state", "dziri_faith_and_fate"],
  "part2/e1-rnn-hierarchy": ["merrill_formal_hierarchy_rnn", "weiss_finite_precision_rnn", "deletang_chomsky_hierarchy", "hewitt_rnn_dyck_km", "suzgun_lstm_dynamic_counting", "irie_linear_transformers_fwp"],
  "part2/f1-chomsky-hierarchy": ["deletang_chomsky_hierarchy", "bhattamishra_ability_limitations", "zhou_what_algorithms_length_gen", "merrill_formal_hierarchy_rnn", "butoi_flare_recognizers", "dong_chomskybench"],
  "part2/f2-length-generalization": ["zhou_what_algorithms_length_gen", "weiss_thinking_like_transformers", "ruoss_randomized_pe", "kazemnejad_nope_length_gen", "deletang_chomsky_hierarchy"],
  "part2/f3-grokking": ["nanda_grokking_progress_measures", "zhong_clock_and_pizza", "wang_grokked_implicit_reasoners", "power_grokking", "murty_structural_grokking"],
  "part2/f4-compositionality-limits": ["dziri_faith_and_fate", "feng_cot_theory_dp", "yang_efficient_transformers_dp", "zhou_what_algorithms_length_gen", "bhattamishra_ability_limitations"],
  "part2/f5-recognizers-flare": ["butoi_flare_recognizers", "deletang_chomsky_hierarchy", "bhattamishra_ability_limitations", "merrill_formal_hierarchy_rnn"],
  "part2/f6-counting": ["yehudai_count_to_n", "zhang_counting_tokenization", "bhattamishra_ability_limitations", "sanford_representational_strengths", "merrill_cot_expressive_power", "dziri_faith_and_fate"],
  "part2/g1-survey": ["survey_transformers_formal_langs"],
  "part2/h1-clock-and-pizza": ["zhong_clock_and_pizza", "nanda_grokking_progress_measures", "liu_transformers_shortcuts_automata"],
  "part2/h2-symbolic-reasoning": ["brinkmann_symbolic_reasoning", "olsson_induction_heads", "merrill_cot_expressive_power"],
  "part2/h3-arithmetic-mediation": ["stolfo_arithmetic_mechanistic", "nanda_grokking_progress_measures"],
  "part2/h4-grokked-reasoners": ["wang_grokked_implicit_reasoners", "nanda_grokking_progress_measures", "power_grokking"],
  "part2/h5-cfg-probing": ["allenzhu_physics_cfg", "kazemnejad_nope_length_gen", "deletang_chomsky_hierarchy"],
  "part2/h6-dyck-interpretability": ["wen_uninterpretable_dyck", "sharma_decodability_causal", "yao_bounded_hierarchical", "friedman_transformer_programs"],
  "part2/h7-emergent-stack": ["tiwari_emergent_stack", "ebrahimi_dyck_selfattention", "bhattamishra_ability_limitations", "wen_uninterpretable_dyck", "yao_bounded_hierarchical", "suzgun_lstm_dynamic_counting"],

  // Part III: Compression
  "part3/31-language-modeling-is-compression": ["deletang_lm_is_compression", "huang_compression_intelligence", "deletang_chomsky_hierarchy"],
  "part3/32-compression-is-intelligence": ["huang_compression_intelligence", "deletang_lm_is_compression"],
  "part3/33-mdl-inductive-bias": ["deletang_lm_is_compression", "huang_compression_intelligence", "deletang_chomsky_hierarchy", "zhou_what_algorithms_length_gen", "hu_between_circuits_chomsky", "nanda_grokking_progress_measures"],

  // Part IV: The empirical playbook
  "part4/41-empirical-turn": ["deletang_chomsky_hierarchy", "bhattamishra_ability_limitations", "weiss_finite_precision_rnn", "zhou_what_algorithms_length_gen", "nanda_grokking_progress_measures", "liu_flipflop_attention_glitches", "hu_between_circuits_chomsky", "petty_relic", "dziri_faith_and_fate", "akyurek_in_context_language_learning", "butoi_flare_recognizers", "dong_chomskybench"],
  "part4/42-tasks-and-data": ["deletang_chomsky_hierarchy", "bhattamishra_ability_limitations", "weiss_finite_precision_rnn", "liu_flipflop_attention_glitches", "zhou_what_algorithms_length_gen", "hu_between_circuits_chomsky", "akyurek_in_context_language_learning", "dziri_faith_and_fate", "butoi_flare_recognizers", "dong_chomskybench"],
  "part4/43-training-techniques": ["ruoss_randomized_pe", "kazemnejad_nope_length_gen", "csordas_devil_in_detail", "power_grokking", "murty_structural_grokking", "zhou_what_algorithms_length_gen", "deletang_chomsky_hierarchy", "murty_pushdown_layers"],
  "part4/44-analysis-methods": ["nanda_grokking_progress_measures", "olsson_induction_heads", "lindner_tracr", "weiss_thinking_like_transformers", "liu_transformers_shortcuts_automata", "liu_flipflop_attention_glitches", "murty_structural_grokking", "huang_regular_language_dynamics", "li_lm_track_state", "kim_cot_parity", "kudo_faithful_cot", "friedman_transformer_programs", "zhong_clock_and_pizza", "stolfo_arithmetic_mechanistic", "brinkmann_symbolic_reasoning", "wang_grokked_implicit_reasoners", "akyurek_in_context_language_learning", "allenzhu_physics_cfg", "wen_uninterpretable_dyck", "sharma_decodability_causal"],

  // Part V: Synthesis
  "part5/51-unified-picture": ["survey_transformers_formal_langs", "deletang_chomsky_hierarchy", "merrill_parallelism_tradeoff"],
  "part5/52-open-problems": ["survey_transformers_formal_langs"]
};
