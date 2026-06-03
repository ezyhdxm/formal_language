/* widgets.js, small dependency-free interactive components.
 * Usage in a page: an element like
 *   <div data-widget="dfa"><script type="application/json">{...spec...}</script></div>
 * Auto-initialized on DOMContentLoaded. Also exposes window.LML.* for manual use.
 */
(function () {
  "use strict";
  var SVGNS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function cfg(node, fallback) {
    var s = node.querySelector('script[type="application/json"]');
    if (s) { try { return JSON.parse(s.textContent); } catch (e) { console.warn("widget config parse error", e); } }
    return fallback || {};
  }

  /* =================== DFA simulator =================== */
  var PARITY = {
    name: "PARITY (does the string contain an odd number of 1s?)",
    alphabet: ["0", "1"],
    states: ["even", "odd"],
    start: "even",
    accept: ["odd"],
    transitions: { "even,0": "even", "even,1": "odd", "odd,0": "odd", "odd,1": "even" },
    sample: "1011"
  };

  function dfaWidget(node) {
    var spec = cfg(node, PARITY);
    node.classList.add("widget");
    node.innerHTML = "";
    node.appendChild(h("div", "wtitle", "🔁 DFA simulator: " + (spec.name || "automaton")));
    node.appendChild(h("div", "whelp", "Type a string over {" + spec.alphabet.join(", ") + "} and step it through the machine. Green = accept state."));

    var controls = h("div", "controls");
    var input = h("input"); input.type = "text"; input.value = spec.sample || ""; input.size = 20; input.setAttribute("aria-label", "input string");
    var bStep = h("button", null, "Step ▶"); var bRun = h("button", "primary", "Run all ⏩"); var bReset = h("button", null, "Reset ⟲");
    controls.appendChild(input); controls.appendChild(bStep); controls.appendChild(bRun); controls.appendChild(bReset);
    node.appendChild(controls);

    var tape = h("div", "tape"); node.appendChild(tape);
    var readout = h("div", "readout"); node.appendChild(readout);
    var diagram = h("div", "svg-wrap"); node.appendChild(diagram);
    var status = h("div"); status.style.marginTop = "10px"; node.appendChild(status);

    var pos = 0, state = spec.start;

    function draw() {
      // tape
      tape.innerHTML = "";
      var str = input.value;
      for (var i = 0; i < str.length; i++) {
        var c = h("div", "cell" + (i === pos ? " head" : (i < pos ? " read" : "")), str[i]);
        tape.appendChild(c);
      }
      // optional decimal readout (e.g. binary -> base 10)
      if (spec.radix) {
        var prefix = str.slice(0, pos);
        var prefixVal = prefix === "" ? 0 : parseInt(prefix, spec.radix);
        var fullVal = str === "" ? 0 : parseInt(str, spec.radix);
        var html = "Read so far: <code>" + (prefix || "ε") + "</code> = <b>" + prefixVal + "</b><sub>10</sub>";
        if (Number.isFinite(fullVal)) {
          html += " &nbsp;·&nbsp; full string <code>" + (str || "ε") + "</code><sub>" + spec.radix + "</sub> = <b>" + fullVal + "</b><sub>10</sub>";
          if (spec.divisor) html += " = " + spec.divisor + "·" + (fullVal / spec.divisor) + (fullVal % spec.divisor === 0 ? " ✓" : " + " + (fullVal % spec.divisor));
        }
        readout.innerHTML = html;
      } else { readout.innerHTML = spec.stateNote ? "<span class='note'>" + spec.stateNote + "</span>" : ""; }
      // diagram
      diagram.innerHTML = "";
      diagram.appendChild(renderDFA(spec, state));
      // status
      var done = pos >= input.value.length;
      var accepted = done && spec.accept.indexOf(state) !== -1;
      var v = "Current state: <code>" + state + "</code>";
      if (spec.radix && spec.stateNote) v += " &nbsp;<span class='note'>(" + spec.stateNote + ")</span>";
      if (done) v += " &nbsp; <span class='verdict " + (accepted ? "accept" : "reject") + "'>" + (accepted ? "ACCEPT ✓" : "REJECT ✗") + "</span>";
      status.innerHTML = v;
    }
    function step() {
      var str = input.value;
      if (pos >= str.length) return;
      var sym = str[pos];
      var key = state + "," + sym;
      if (!(key in spec.transitions)) { status.innerHTML = "No transition for (" + state + ", " + sym + "), string rejected."; pos = str.length; draw(); return; }
      state = spec.transitions[key]; pos++; draw();
    }
    function reset() { pos = 0; state = spec.start; draw(); }
    bStep.onclick = step;
    bRun.onclick = function () { var guard = 0; while (pos < input.value.length && guard++ < 10000) step(); };
    bReset.onclick = reset;
    input.oninput = reset;
    reset();
  }

  function renderDFA(spec, current) {
    var n = spec.states.length;
    var NR = 26;                       // node radius
    var R = Math.max(70, 30 + n * 26);  // layout radius grows with # states
    var MARGIN = NR + 74;               // room for self-loops, labels, start arrow
    var size = 2 * (R + MARGIN);
    var cx = size / 2, cy = size / 2;
    var s = svg("svg", { viewBox: "0 0 " + size + " " + size, width: Math.min(size, 540) });

    var defs = svg("defs");
    var m = svg("marker", { id: "arr", viewBox: "0 0 10 10", refX: "8.5", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
    m.appendChild(svg("path", { d: "M0,0 L10,5 L0,10 z", fill: "var(--text-soft)" }));
    defs.appendChild(m); s.appendChild(defs);

    // positions: 1 node centered; 2 nodes horizontal; else on a circle (start at top)
    var pts = {}, ang0 = -Math.PI / 2;
    spec.states.forEach(function (st, i) {
      var a;
      if (n === 1) { pts[st] = { x: cx, y: cy, ang: ang0 }; return; }
      if (n === 2) { a = i === 0 ? Math.PI : 0; }
      else { a = ang0 + i * 2 * Math.PI / n; }
      pts[st] = { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), ang: a };
    });

    function rot(vx, vy, t) { return { x: vx * Math.cos(t) - vy * Math.sin(t), y: vx * Math.sin(t) + vy * Math.cos(t) }; }

    // merge transitions sharing the same (from -> to)
    var edges = {};
    for (var key in spec.transitions) {
      var parts = key.split(","), from = parts[0], sym = parts.slice(1).join(","), to = spec.transitions[key];
      var ek = from + "->" + to;
      (edges[ek] = edges[ek] || { from: from, to: to, syms: [] }).syms.push(sym);
    }

    Object.keys(edges).forEach(function (ek) {
      var e = edges[ek], a = pts[e.from], b = pts[e.to], label = e.syms.join(",");
      if (e.from === e.to) {
        // self-loop bulging radially OUTWARD from the layout center
        var rx = Math.cos(a.ang), ry = Math.sin(a.ang);     // outward radial unit
        if (n === 1) { rx = 0; ry = -1; }
        var pA = rot(rx, ry, -0.5), pB = rot(rx, ry, 0.5);
        var sx = a.x + NR * pA.x, sy = a.y + NR * pA.y;
        var ex = a.x + NR * pB.x, ey = a.y + NR * pB.y;
        var c1x = a.x + (NR + 46) * pA.x, c1y = a.y + (NR + 46) * pA.y;
        var c2x = a.x + (NR + 46) * pB.x, c2y = a.y + (NR + 46) * pB.y;
        s.appendChild(svg("path", { d: "M " + sx + " " + sy + " C " + c1x + " " + c1y + ", " + c2x + " " + c2y + ", " + ex + " " + ey, fill: "none", stroke: "var(--text-soft)", "stroke-width": "1.8", "marker-end": "url(#arr)" }));
        s.appendChild(text(a.x + (NR + 40) * rx, a.y + (NR + 40) * ry + 4, label));
      } else {
        var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
        var ux = dx / len, uy = dy / len;            // direction a->b
        var px = -uy, py = ux;                        // left-perpendicular
        var twoWay = !!edges[e.to + "->" + e.from];
        var bow = twoWay ? 30 : 0;                    // separate opposite arrows
        var sx = a.x + ux * NR + px * bow * 0.35, sy = a.y + uy * NR + py * bow * 0.35;
        var ex = b.x - ux * NR + px * bow * 0.35, ey = b.y - uy * NR + py * bow * 0.35;
        var mx = (a.x + b.x) / 2 + px * bow, my = (a.y + b.y) / 2 + py * bow;
        s.appendChild(svg("path", { d: "M " + sx + " " + sy + " Q " + mx + " " + my + " " + ex + " " + ey, fill: "none", stroke: "var(--text-soft)", "stroke-width": "1.8", "marker-end": "url(#arr)" }));
        // label at the curve apex (t=0.5), nudged outward
        var bx = 0.25 * sx + 0.5 * mx + 0.25 * ex, by = 0.25 * sy + 0.5 * my + 0.25 * ey;
        s.appendChild(text(bx + px * 9, by + py * 9 + 4, label));
      }
    });

    // start arrow: comes from outside, into the start node. The self-loop (if
    // any) bulges along the pure outward radial, so when the start state also
    // has a self-loop we swing the arrow off-axis to keep the two from colliding.
    var st0 = pts[spec.start];
    var sAng = n === 1 ? Math.PI : st0.ang;
    if (n !== 1 && edges[spec.start + "->" + spec.start]) sAng += 0.95;
    var orx = Math.cos(sAng), ory = Math.sin(sAng);
    s.appendChild(svg("line", { x1: st0.x + (NR + 34) * orx, y1: st0.y + (NR + 34) * ory, x2: st0.x + (NR + 4) * orx, y2: st0.y + (NR + 4) * ory, stroke: "var(--accent-2)", "stroke-width": "2.2", "marker-end": "url(#arr)" }));
    s.appendChild(text(st0.x + (NR + 48) * orx, st0.y + (NR + 48) * ory + 4, "start"));

    // nodes (drawn last so they sit on top of edges)
    spec.states.forEach(function (st) {
      var p = pts[st], isAcc = spec.accept.indexOf(st) !== -1, isCur = st === current;
      if (isAcc) s.appendChild(svg("circle", { cx: p.x, cy: p.y, r: NR + 5, fill: "none", stroke: isCur ? "var(--accent)" : "var(--text-soft)", "stroke-width": "1.5" }));
      s.appendChild(svg("circle", { cx: p.x, cy: p.y, r: NR, fill: isCur ? "var(--accent)" : "var(--bg-elev)", stroke: isCur ? "var(--accent)" : "var(--text-soft)", "stroke-width": "2" }));
      var t = text(p.x, p.y + 4, st); t.setAttribute("fill", isCur ? "#fff" : "var(--text)"); t.setAttribute("font-weight", "600");
      s.appendChild(t);
    });
    return s;
  }
  function text(x, y, str) {
    var t = svg("text", { x: x, y: y, "text-anchor": "middle", "font-size": "13", "font-family": "var(--mono)", fill: "var(--text-soft)" });
    t.textContent = str; return t;
  }

  /* =================== Dyck / bracket depth visualizer =================== */
  function dyckWidget(node) {
    var spec = cfg(node, { sample: "(()(()))", pairs: { "(": ")", "[": "]", "{": "}" } });
    node.classList.add("widget");
    node.innerHTML = "";
    node.appendChild(h("div", "wtitle", "🪜 Dyck / bracket-matching visualizer"));
    node.appendChild(h("div", "whelp", "Stack depth as you scan left→right. A string is in the Dyck language iff depth never goes below 0 and ends at 0."));
    var controls = h("div", "controls");
    var input = h("input"); input.type = "text"; input.value = spec.sample; input.size = 28;
    controls.appendChild(input); node.appendChild(controls);
    var chart = h("div", "svg-wrap"); node.appendChild(chart);
    var status = h("div"); status.style.marginTop = "8px"; node.appendChild(status);
    var opens = Object.keys(spec.pairs), closes = opens.map(function (o) { return spec.pairs[o]; });

    function render() {
      var str = input.value, depth = 0, depths = [0], ok = true, maxd = 1;
      for (var i = 0; i < str.length; i++) {
        var ch = str[i];
        if (opens.indexOf(ch) !== -1) depth++;
        else if (closes.indexOf(ch) !== -1) depth--;
        if (depth < 0) ok = false;
        depths.push(depth); if (depth > maxd) maxd = depth;
      }
      if (depth !== 0) ok = false;
      // chart
      var W = Math.max(360, (str.length + 1) * 34), H = 40 + maxd * 30 + 30, base = H - 30;
      var s = svg("svg", { viewBox: "0 0 " + W + " " + H, width: Math.min(W, 720) });
      s.appendChild(svg("line", { x1: 20, y1: base, x2: W - 10, y2: base, stroke: "var(--border)", "stroke-width": "1" }));
      for (var j = 0; j < depths.length; j++) {
        var x = 30 + j * 34, dval = depths[j];
        var y = base - dval * 30;
        var bad = dval < 0;
        s.appendChild(svg("rect", { x: x - 12, y: Math.min(y, base), width: 24, height: Math.abs(base - y) || 2, rx: 4, fill: bad ? "#ef4444" : "var(--accent)", opacity: ".85" }));
        if (j < str.length) { var tt = text(x, base + 18, str[j]); s.appendChild(tt); }
      }
      chart.innerHTML = ""; chart.appendChild(s);
      status.innerHTML = "Final depth: <code>" + depth + "</code> &nbsp; <span class='verdict " + (ok ? "accept" : "reject") + "'>" + (ok ? "balanced ✓" : "not balanced ✗") + "</span>";
    }
    input.oninput = render; render();
  }

  /* =================== Chomsky hierarchy explorer =================== */
  var CHOMSKY = [
    { name: "Regular (Type 3)", machine: "Finite automaton (DFA/NFA)", grammar: "Right-linear", ex: "PARITY, a*, (ab)*",
      neural: "Soft-attention transformers can't robustly do all regular langs (e.g. PARITY); LSTMs can; simple RNNs limited." },
    { name: "Context-free (Type 2)", machine: "Pushdown automaton (stack)", grammar: "A → α", ex: "aⁿbⁿ, Dyck-k, palindromes",
      neural: "Transformers handle bounded-depth Dyck (Yao+ 2021); unbounded nesting needs a stack, not in TC0." },
    { name: "Context-sensitive (Type 1)", machine: "Linear-bounded automaton", grammar: "αAβ → αγβ", ex: "aⁿbⁿcⁿ",
      neural: "Needs structured memory (tape) to length-generalize (Delétang+ 2023)." },
    { name: "Recursively enumerable (Type 0)", machine: "Turing machine", grammar: "unrestricted", ex: "the halting set",
      neural: "Transformers + unbounded chain-of-thought / decoding steps approach Turing-completeness (Merrill & Sabharwal 2024)." }
  ];
  function chomskyWidget(node) {
    node.classList.add("widget");
    node.innerHTML = "";
    node.appendChild(h("div", "wtitle", "🪆 Chomsky hierarchy explorer"));
    node.appendChild(h("div", "whelp", "Each class strictly contains the ones below it. Click a class to see its machine, an example language, and what neural models do with it."));
    var wrap = h("div"); wrap.style.display = "grid"; wrap.style.gridTemplateColumns = "1fr 1fr"; wrap.style.gap = "16px";
    var nest = h("div", "nest"); var panel = h("div");
    panel.style.cssText = "border:1px solid var(--border);border-radius:12px;padding:14px;background:var(--bg);align-self:start;";
    // outermost first (Type 0) down to Regular, nested visually
    var ordered = CHOMSKY.slice().reverse();
    var container = nest, built = [];
    ordered.forEach(function (cls, i) {
      var ring = h("div", "ring");
      ring.appendChild(h("div", "rname", cls.name));
      ring.appendChild(h("div", "rmeta", cls.machine));
      ring.onclick = function (ev) { ev.stopPropagation(); select(cls, ring); };
      built.push(ring);
      container.appendChild(ring);
      var inner = h("div"); inner.style.marginTop = "10px"; ring.appendChild(inner);
      container = inner;
    });
    function select(cls, ring) {
      built.forEach(function (r) { r.classList.remove("sel"); });
      ring.classList.add("sel");
      panel.innerHTML = "<h3 style='margin-top:0'>" + cls.name + "</h3>" +
        "<p style='font-family:var(--sans);font-size:.9rem'><b>Machine:</b> " + cls.machine + "<br>" +
        "<b>Grammar:</b> <code>" + cls.grammar + "</code><br>" +
        "<b>Examples:</b> " + cls.ex + "</p>" +
        "<p style='font-family:var(--serif);font-size:.95rem'><b>Neural models:</b> " + cls.neural + "</p>";
    }
    wrap.appendChild(nest); wrap.appendChild(panel); node.appendChild(wrap);
    select(CHOMSKY[0], built[built.length - 1]);
  }

  /* =================== auto-init =================== */
  var registry = { dfa: dfaWidget, dyck: dyckWidget, chomsky: chomskyWidget };
  function initAll() {
    document.querySelectorAll("[data-widget]").forEach(function (node) {
      var t = node.getAttribute("data-widget");
      if (registry[t]) try { registry[t](node); } catch (e) { console.error("widget", t, e); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAll);
  else initAll();

  window.LML = { dfa: dfaWidget, dyck: dyckWidget, chomsky: chomskyWidget, renderDFA: renderDFA };
})();
