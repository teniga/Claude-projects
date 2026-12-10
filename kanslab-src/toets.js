            /* =================================================================
               DIAGNOSTISCHE TOETS — HOOFDSTUK 9
               Ronde 1: maken zonder feedback → feedback per onderdeel →
               ronde 2: verbeteren → korte feedback → scoreoverzicht (pdf)
               ================================================================= */
            const LEVELS = {
                "9.1": ["Laplace", "Vaste volgorde", "Volgorde maakt niet uit", "Kansverdeling", "Verwachtingswaarde"],
                "9.2": ["P(X = k)", "P(X ≤ k)", "Omzetten", "Tussen twee grenzen", "In woorden"],
                "9.3": ["Links van een grens", "Rechts van een grens", "Tussen twee grenzen", "In woorden", "Gemengd+"],
                "9.4": ["Grens links", "Grens rechts", "Onbekende μ", "Onbekende σ", "Normaal + binomiaal"]
            };
            const GEN = { "9.1": MOD91.generate, "9.2": MOD92.generate, "9.3": MOD93.generate, "9.4": MOD94.generate };
            const SECTION_NAME = { "9.1": "9.1 Toevalsvariabelen en verwachtingswaarde", "9.2": "9.2 Binomiale verdeling", "9.3": "9.3 Normale verdeling", "9.4": "9.4 Normale verdeling toepassen" };

            // ---------- Toeval met zaadje (zelfde toets voor iedereen met dezelfde code) ----------
            function hashStr(str) {
                let h = 2166136261;
                for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
                return h >>> 0;
            }
            function mulberry32(a) {
                return function () {
                    a |= 0; a = (a + 0x6D2B79F5) | 0;
                    let t = Math.imul(a ^ (a >>> 15), 1 | a);
                    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
                    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
                };
            }
            function withSeed(seed, fn) {
                const orig = Math.random;
                Math.random = mulberry32(seed);
                try { return fn(); } finally { Math.random = orig; }
            }

            // ---------- Opbouw van een vraag ----------
            function makeQuestion(i, cfg) {
                const sections = cfg.section === "H9" ? ["9.1", "9.2", "9.3", "9.4"] : [cfg.section];
                const section = sections[i % sections.length];
                let level;
                if (cfg.mode === "aantal") level = Math.min(4, Math.floor(i / Math.max(1, cfg.count) * 5));
                else level = Math.min(4, Math.floor(i / (sections.length === 1 ? 2 : sections.length)));
                const seed = cfg.code ? hashStr(`${cfg.code.toUpperCase()}|${cfg.section}|${cfg.mode}|${cfg.count}|${i}`) : Math.floor(Math.random() * 4294967296);
                const P = withSeed(seed, () => GEN[section](LEVELS[section][level], "mixed"));
                const parts = [];
                if (section === "9.1") {
                    if (P.tableSpec) {
                        if (P.xCheck) parts.push({ type: "xdef", label: "X is aantal …", skill: "9.1 Kansverdeling" });
                        parts.push({ type: "table", label: "Kansverdeling", skill: "9.1 Kansverdeling" });
                        if (P.type === "verwachting") parts.push({ type: "expect", label: P.isGame ? "E(W)" : "E(X)", skill: "9.1 Verwachtingswaarde" });
                    } else {
                        const sk = P.type === "laplace" ? "9.1 Laplace" : "9.1 Zonder terugleggen";
                        parts.push({ type: "calc91", label: "Berekening", skill: sk });
                        parts.push({ type: "frac", label: "Antwoord", skill: sk });
                    }
                } else if (section === "9.2") {
                    if (P.xCheck) parts.push({ type: "xdef", label: "X is aantal …", skill: "9.2 X benoemen" });
                    parts.push({ type: "notation", label: "Kansnotatie", skill: "9.2 Kansnotatie" });
                    parts.push({ type: "params", label: "Parameters", skill: "9.2 Parameters n en p" });
                    parts.push({ type: "answer", label: "Antwoord", skill: "9.2 NumWorks & afronden" });
                } else if (section === "9.3") {
                    parts.push({ type: "notation", label: "Kansnotatie", skill: "9.3 Kansnotatie" });
                    parts.push({ type: "params", label: "Parameters", skill: "9.3 Parameters μ en σ" });
                    parts.push({ type: "answer", label: "Antwoord", skill: "9.3 NumWorks & afronden" });
                } else if (P.nextStage) {
                    // Normaal + binomiaal: onderdelen van deel 1 (P) en deel 2 (P.nextStage)
                    const P2 = P.nextStage;
                    parts.push({ type: "notation", label: "Deel 1 · kansnotatie", skill: "9.4 Normaal → kans p", P });
                    parts.push({ type: "params", label: "Deel 1 · μ en σ", skill: "9.4 Normaal → kans p", P });
                    parts.push({ type: "answer", label: "Deel 1 · kans p", skill: "9.4 Normaal → kans p", P });
                    parts.push({ type: "xdef", label: "Deel 2 · Y is aantal …", skill: "9.4 Binomiaal met p", P: P2 });
                    parts.push({ type: "notation", label: "Deel 2 · kansnotatie", skill: "9.4 Binomiaal met p", P: P2 });
                    parts.push({ type: "params", label: "Deel 2 · n en p", skill: "9.4 Binomiaal met p", P: P2 });
                    parts.push({ type: "answer", label: "Deel 2 · antwoord", skill: "9.4 Binomiaal met p", P: P2 });
                } else {
                    parts.push({ type: "equation", label: "Kansvergelijking", skill: "9.4 Kansvergelijking" });
                    parts.push({ type: "params", label: "Parameters", skill: "9.4 Parameters μ en σ" });
                    parts.push({ type: "answer", label: "Antwoord", skill: "9.4 Oplossen & afronden" });
                }
                parts.forEach(pt0 => { pt0.value = pt0.type === "params" ? ["", ""] : pt0.type === "table" ? (pt0.P || P).tableSpec.rows.map(r0 => r0.exact.map(() => "")) : ""; pt0.dontKnow = false; pt0.r1 = null; pt0.r2 = null; pt0.r1value = null; });
                return { index: i, section, level, problem: P, parts };
            }

            // ---------- Nakijken per onderdeel (diagnose zonder het antwoord te verklappen) ----------
            // Feedback in de toets mag het antwoord (of de juiste notatie/functie) niet verklappen
            const cleanHint = m => {
                let t = String(m || "").replace(/\s*Kijk naar de staven[^.]*\./g, "").replace(/\s*Kijk welke staven[^.]*\./g, "").trim();
                if (/1 − binomcdf|binomcdf\(\d|binompdf \(P|normcdfrange\(\d|P\(X [≤≥=<>]|P\(<span/.test(t)) {
                    if (/grens/i.test(t)) t = "Let op de grens: hoort de grenswaarde er wel of niet bij?";
                    else if (/precies/i.test(t)) t = "Kijk goed of er naar precies één waarde wordt gevraagd of naar meerdere.";
                    else if (/tussen twee grenzen/i.test(t)) t = "Bij een kans tussen twee grenzen heb je beide grenzen nodig.";
                    else t = "Je hebt de verkeerde kant (het complement) berekend.";
                }
                return t;
            };
            const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            function isBlank(part) {
                if (part.dontKnow) return false;
                if (part.type === "params") return part.value.every(v => !String(v).trim()) ;
                if (part.type === "table") return Array.isArray(part.value) && part.value.every(row => row.every(v => !String(v).trim()));
                return !String(part.value || "").trim();
            }
            const PP = (q, part) => part.P || q.problem;
            function filled(part, q) {
                if (part.dontKnow) return true;
                if (part.type === "table") return part.value.every(row => row.every(v => String(v).trim()));
                if (part.type === "params") {
                    const spec = PP(q, part).paramSpec;
                    return spec.allowEmpty ? part.value.some(v => String(v).trim()) : part.value.every(v => String(v).trim());
                }
                return Boolean(String(part.value || "").trim());
            }

            function checkPart(q, part) {
                const P = PP(q, part);
                if (part.dontKnow) return { ok: false, msg: "Weet ik niet." };
                if (!filled(part, q)) return { ok: false, msg: "Niet (volledig) ingevuld." };
                try {
                    if (part.type === "table") {
                        const r = checkTable(P.tableSpec, part.value);
                        return r.ok ? { ok: true, msg: "" } : { ok: false, msg: r.msg.replace(/ Controleer de rode vakjes\./, ""), results: r.results };
                    }
                    if (part.type === "calc91") {
                        const r = MOD91.checkStep(part.value, P);
                        return (r.status === "step" || r.status === "solved") ? { ok: true, msg: "" } : { ok: false, msg: r.msg };
                    }
                    if (part.type === "frac" || part.type === "expect") {
                        const pv = parseCellValue(String(part.value).replace(/^.*[=≈]/, ""));
                        if (!pv || pv.error) return { ok: false, msg: "Vul een breuk (bijv. 15/56) of een kommagetal in." };
                        const T = part.type === "expect" ? P.E : P.target;
                        if (pv.kind === "frac") {
                            const m = String(part.value).replace(/\s+/g, "").match(/(-?\d+)\/(\d+)$/);
                            if (Math.abs(pv.value - T) > 1e-9) return { ok: false, msg: part.type === "expect" ? "Dit is niet de verwachtingswaarde." : ((P.cands || []).find(c => Math.abs(c.value - pv.value) < 1e-9) || { msg: "Het antwoord klopt niet." }).msg };
                            if (m && gcdInt(+m[1], +m[2]) !== 1) return { ok: false, msg: "Juiste waarde, maar vereenvoudig de breuk." };
                            return { ok: true, msg: "" };
                        }
                        if (pv.kind === "int") return Math.abs(pv.value - T) < 1e-9 ? { ok: true, msg: "" } : { ok: false, msg: "Het antwoord klopt niet." };
                        if (isRoundedAnswer({ value: pv.value, decimals: pv.decimals }, Object.assign({}, P, { target: T }))) return { ok: true, msg: "" };
                        const tol = 0.5 * Math.pow(10, -pv.decimals) * 1.0001;
                        if (Math.abs(pv.value - T) <= tol) return { ok: false, msg: `Rond af op ${P.decimals} decimalen (of geef een breuk).` };
                        if (part.type === "expect" && P.isGame && Math.abs(pv.value - (T + P.game.inzet)) <= tol) return { ok: false, msg: "Dat is de verwachte uitbetaling. De winst W is uitbetaling min inzet." };
                        return { ok: false, msg: "Het antwoord klopt niet." };
                    }
                    if (part.type === "xdef") {
                        const r = P.xCheck(part.value);
                        if (r.status === "wrong") return { ok: false, msg: r.msg };
                        return { ok: true, msg: r.status === "typo" ? r.msg : "" };
                    }
                    if (part.type === "params") {
                        const r = P.paramSpec.check(part.value.map(v => String(v)));
                        return r.status === "wrong" ? { ok: false, msg: r.msg } : { ok: true, msg: r.status === "typo" ? r.msg : "" };
                    }
                    if (part.type === "notation") return checkNotationPart(P, part.value, q.section === "9.2" || q.section === "9.3" || Boolean(part.P));
                    if (part.type === "equation") {
                        const P2 = Object.assign(Object.create(P), {
                            exampleEqHtml: "P( … ) = de gegeven kans",
                            eqHint: () => "Deze vergelijking klopt niet. Controleer de kant (links of rechts van de grens) en de kans."
                        });
                        const r = checkEqStep(part.value, P2, true, null);
                        if (r.status === "step" || r.status === "solved") return { ok: true, msg: "" };
                        return { ok: false, msg: r.msg };
                    }
                    if (part.type === "answer") return checkAnswerPart(P, part.value);
                } catch (e) { return { ok: false, msg: e.message || "Kan niet worden nagekeken." }; }
                return { ok: false, msg: "" };
            }

            function checkNotationPart(P, raw, needNw) {
                const src = String(raw).trim().replace(/(?:=|\\approx|≈)\s*$/, "").trim();
                let parts;
                try { parts = parseChain(src); } catch (e) { return { ok: false, msg: e.message }; }
                if (parts[0].ast.op !== "prob") return { ok: false, msg: "Begin met de kansnotatie P( … )." };
                const vals = parts.map(pp => evalAst(pp.ast, P.ctx));
                const T = P.target;
                for (let i = 0; i < vals.length; i++) {
                    const tol = i === 0 ? 1e-9 : partTolerance(parts[i].ast, 1e-7);
                    if (!(Math.abs(vals[i] - T) <= tol)) {
                        const hint = cleanHint(P.valueHint ? P.valueHint(vals[i], 1e-9) : "");
                        return { ok: false, msg: hint || "De kansnotatie past niet bij de vraag. Lees goed wat er gevraagd wordt." };
                    }
                }
                if (needNw && P.nwHtml !== P.notationHtml && !parts.some(pp => P.isNwReady(pp.ast))) {
                    return { ok: false, msg: "Goed begin, maar zet de notatie ook om naar de vorm die je op de NumWorks invult (met ≤ of ≥)." };
                }
                return { ok: true, msg: "" };
            }

            function checkAnswerPart(P, raw) {
                let s = String(raw).trim();
                const cut = Math.max(s.lastIndexOf("="), s.lastIndexOf("≈"));
                if (cut >= 0) s = s.slice(cut + 1);
                s = s.replace(/\s+/g, "").replace(",", ".");
                if (!/^-?\d*\.?\d+$/.test(s)) return { ok: false, msg: "Vul een getal in, bijvoorbeeld 0,350." };
                const v = parseFloat(s);
                const decs = s.includes(".") ? s.split(".")[1].length : 0;
                const D = P.decimals;
                const isEq = Boolean(P.kind);
                const T = isEq ? P.trueU : P.target;
                const word = D === 1 ? "decimaal" : "decimalen";
                if (!isEq ? isRoundedAnswer({ value: v, decimals: decs }, P) : (decs <= D && Math.abs(v - roundTo(T, D)) < 1e-9)) return { ok: true, msg: "" };
                const tolOwn = 0.5 * Math.pow(10, -decs) * 1.0001 + 1e-12;
                if (Math.abs(v - T) <= tolOwn && decs > D) return { ok: false, msg: `Juiste waarde, maar rond af op ${D} ${word}.` };
                if (Math.abs(v - T) <= tolOwn && decs < D) return { ok: false, msg: `Rond af op ${D} ${word} (niet minder).` };
                if (isEq) {
                    const w = (P.wrongFinals || []).find(wf => Math.abs(wf.value - v) <= tolOwn + 1e-9);
                    if (w) return { ok: false, msg: w.msg };
                } else {
                    const h = cleanHint(P.valueHint ? P.valueHint(v, tolOwn) : "");
                    if (h) return { ok: false, msg: h };
                }
                if (Math.abs(v - T) < 0.02 * Math.max(1, Math.abs(T))) return { ok: false, msg: "Bijna goed: controleer je invoer op de NumWorks en rond pas aan het eind af." };
                return { ok: false, msg: "Het antwoord klopt niet." };
            }

            function modelAnswer(q, part) {
                const P = PP(q, part);
                if (part.type === "table") return P.tableHtml;
                if (part.type === "calc91") return `${P.notationHtml} = ${P.calcHtml}`;
                if (part.type === "frac") return `${fracHtml(P.Tnum, P.Tden)} ≈ ${nl(roundTo(P.target, 3), 3)}`;
                if (part.type === "expect") return `${P.notationHtml} = ${fracHtml(P.Efr[0], P.Efr[1])}${P.Efr[1] !== 1 ? " ≈ " + nl(roundTo(P.E, P.decimals), P.decimals) : ""}`;
                if (part.type === "xdef") return `<span class="math-var">${P.xVar || "X"}</span> is aantal ${P.story.unit}`;
                if (part.type === "notation") return P.nwHtml && P.nwHtml !== P.notationHtml ? `${P.notationHtml} = ${P.nwHtml}` : P.notationHtml;
                if (part.type === "equation") return P.eqHtml;
                if (part.type === "params") {
                    if (P.n !== undefined) return `n = ${P.n}, p ${P.pObj.shown !== undefined ? "≈" : "="} ${pText(P.pObj)}`;
                    return `μ = ${P.kind === "mu" ? "?" : nl(P.mu)}, σ = ${P.kind === "sigma" ? "?" : nl(P.sigma)}`;
                }
                if (P.kind) return `${P.U === "g" ? '<span class="math-var">g</span>' : P.U} ≈ ${P.ans}`;
                return `${P.notationHtml} ≈ ${P.rounded}`;
            }

            /* =================================================================
               UI
               ================================================================= */
            document.addEventListener("DOMContentLoaded", async () => {
                await customElements.whenDefined("math-field");
                const $ = id => document.getElementById(id);
                const screens = ["setup-screen", "exam-screen", "review-screen", "result-screen"];
                const show = id => { hideKb(); screens.forEach(s => $(s).classList.toggle("hidden", s !== id)); };
                // Schermtoetsenbord (MathLive): altijd te openen met de knop; de pagina schuift mee zodat niets eronder verdwijnt
                const KB = window.mathVirtualKeyboard;
                function hideKb() { try { if (KB && KB.visible) KB.hide(); } catch (e) { /* geen toetsenbord */ } }
                try {
                    if (KB) KB.addEventListener("geometrychange", () => {
                        const h = KB.visible && KB.boundingRect ? KB.boundingRect.height : 0;
                        document.body.style.paddingBottom = h ? (h + 16) + "px" : "";
                    });
                } catch (e) { /* oudere MathLive */ }
                function kbButton(mf) {
                    const b = document.createElement("button");
                    b.type = "button";
                    b.className = "px-2 py-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded";
                    b.innerHTML = "⌨ Toetsenbord";
                    b.title = "Schermtoetsenbord openen of sluiten";
                    b.addEventListener("mousedown", e => e.preventDefault());
                    b.addEventListener("click", () => {
                        try {
                            if (KB && KB.visible) { KB.hide(); return; }
                            mf.focus();
                            if (KB) KB.show();
                            setTimeout(() => mf.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
                        } catch (e) { mf.focus(); }
                    });
                    return b;
                }

                let cfg = null, questions = [], current = 0, phase = "ronde1", timerId = null, endTime = 0, timeUp = false;

                // ---------- Instellingen ----------
                const syncSetup = () => {
                    $("count-input").disabled = !$("mode-aantal").checked;
                    $("minutes-input").disabled = !$("mode-tijd").checked;
                    $("code-input").disabled = !$("seed-code").checked;
                };
                ["mode-aantal", "mode-tijd", "seed-random", "seed-code"].forEach(id => $(id).addEventListener("change", syncSetup));
                syncSetup();

                $("start-btn").addEventListener("click", () => {
                    const name = $("name-input").value.trim();
                    if (!name) { $("setup-error").textContent = "Vul eerst je naam in."; $("setup-error").classList.remove("hidden"); return; }
                    const code = $("seed-code").checked ? $("code-input").value.trim() : "";
                    if ($("seed-code").checked && !code) { $("setup-error").textContent = "Vul de toetscode in die je docent heeft gegeven."; $("setup-error").classList.remove("hidden"); return; }
                    $("setup-error").classList.add("hidden");
                    cfg = {
                        name, code,
                        section: $("section-select").value,
                        mode: $("mode-aantal").checked ? "aantal" : "tijd",
                        count: Math.max(3, Math.min(30, parseInt($("count-input").value, 10) || 8)),
                        minutes: Math.max(5, Math.min(120, parseInt($("minutes-input").value, 10) || 20))
                    };
                    questions = [];
                    const n0 = cfg.mode === "aantal" ? cfg.count : 1;
                    for (let i = 0; i < n0; i++) questions.push(makeQuestion(i, cfg));
                    current = 0; phase = "ronde1"; timeUp = false;
                    show("exam-screen");
                    if (cfg.mode === "tijd") startTimer(); else $("timer").classList.add("hidden");
                    renderExam();
                });

                // ---------- Timer ----------
                function startTimer() {
                    endTime = Date.now() + cfg.minutes * 60000;
                    $("timer").classList.remove("hidden");
                    const tick = () => {
                        const left = Math.max(0, endTime - Date.now());
                        const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
                        $("timer").textContent = `⏱ ${m}:${String(s).padStart(2, "0")}`;
                        $("timer").classList.toggle("text-red-700", left < 60000);
                        if (left <= 0) {
                            clearInterval(timerId); timerId = null; timeUp = true;
                            submitRound1(true);
                        }
                    };
                    tick();
                    timerId = setInterval(tick, 500);
                }

                // ---------- Invoervelden per onderdeel ----------
                const TB_NOTATION = [["P\\left(#?\\right)", "P( )"], ["\\le", "≤"], ["\\ge", "≥"], ["<", "&lt;"], [">", "&gt;"], ["=", "="]];
                const TB_91 = [["P\\left(#?\\right)", "P( )"], ["\\frac{#?}{#?}", "Breuk a/b"], ["\\cdot", "·"], ["\\operatorname{binomial}\\left(#?\\right)", "binomial("], ["=", "="]];
                const TB_EQUATION = TB_NOTATION.concat([["\\operatorname{normcdf}\\left(#?\\right)", "normcdf("], ["\\operatorname{invnorm}\\left(#?\\right)", "invnorm("], ["\\mu", "μ"], ["\\sigma", "σ"], ["g", "<i>g</i>"]]);

                function partEditor(q, part, opts = {}) {
                    const wrap = document.createElement("div");
                    wrap.className = "flex flex-wrap items-center gap-2";
                    const locked = Boolean(opts.locked);
                    const onChange = () => { part.dontKnow = false; if (opts.onChange) opts.onChange(); };
                    const inputCls = "px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:bg-slate-100 disabled:text-slate-500";
                    const P = PP(q, part);
                    if (part.type === "table") {
                        if (!Array.isArray(part.value)) part.value = P.tableSpec.rows.map(r0 => r0.exact.map(() => ""));
                        wrap.appendChild(buildTableEditor(P.tableSpec, part.value, { results: opts.results || null, locked, onInput: onChange }));
                        const tip = document.createElement("span");
                        tip.className = "text-xs text-slate-500";
                        tip.textContent = "Breuk (bijv. 3/28) of kommagetal (bijv. 0,107)";
                        wrap.appendChild(tip);
                        return wrap;
                    }
                    if (part.type === "frac" || part.type === "expect") {
                        const lab = document.createElement("span");
                        lab.className = "math-font text-lg";
                        lab.innerHTML = part.type === "expect" ? `${P.notationHtml} =` : `${P.notationHtml} =`;
                        const inp = document.createElement("input");
                        inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = "…"; inp.className = inputCls + " w-36";
                        inp.value = part.value; inp.disabled = locked;
                        inp.addEventListener("input", () => { part.value = inp.value; onChange(); });
                        const tip = document.createElement("span");
                        tip.className = "text-xs text-slate-500";
                        tip.textContent = `(vereenvoudigde breuk of afgerond op ${P.decimals} decimalen)`;
                        wrap.append(lab, inp, tip);
                        return wrap;
                    }
                    if (part.type === "xdef") {
                        wrap.innerHTML = `<span class="math-font text-lg"><span class="math-var">${P.xVar || "X"}</span> is aantal</span>`;
                        const inp = document.createElement("input");
                        inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = "…………"; inp.className = inputCls + " flex-1 min-w-[180px]";
                        inp.value = part.value; inp.disabled = locked;
                        inp.addEventListener("input", () => { part.value = inp.value; onChange(); });
                        wrap.appendChild(inp);
                    } else if (part.type === "params") {
                        P.paramSpec.fields.forEach((f, i) => {
                            const lab = document.createElement("span");
                            lab.className = "math-font text-lg" + (i ? " ml-2" : "");
                            lab.innerHTML = `${f.labelHtml} =`;
                            const inp = document.createElement("input");
                            inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = "…"; inp.className = inputCls + " w-24";
                            inp.value = part.value[i]; inp.disabled = locked;
                            inp.addEventListener("input", () => { part.value[i] = inp.value; onChange(); });
                            wrap.append(lab, inp);
                        });
                        if (P.paramSpec.allowEmpty) {
                            const tip = document.createElement("span");
                            tip.className = "text-xs text-slate-500";
                            tip.textContent = "(onbekend? laat leeg of zet een ?)";
                            wrap.appendChild(tip);
                        }
                    } else if (part.type === "answer") {
                        const lab = document.createElement("span");
                        lab.className = "math-font text-lg";
                        lab.innerHTML = P.kind ? `${P.U === "g" ? '<span class="math-var">g</span>' : P.U} ≈` : (P.combo === "norm" ? "p ≈" : "Antwoord ≈");
                        const inp = document.createElement("input");
                        inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = "…"; inp.className = inputCls + " w-36";
                        inp.value = part.value; inp.disabled = locked;
                        inp.addEventListener("input", () => { part.value = inp.value; onChange(); });
                        const tip = document.createElement("span");
                        tip.className = "text-xs text-slate-500";
                        tip.textContent = `(afgerond op ${P.decimals} ${P.decimals === 1 ? "decimaal" : "decimalen"})`;
                        wrap.append(lab, inp, tip);
                    } else {
                        const col = document.createElement("div");
                        col.className = "flex-1 min-w-[240px]";
                        const mf = document.createElement("math-field");
                        mf.className = "formula-editor-field";
                        mf.setAttribute("math-virtual-keyboard-policy", "manual");
                        col.appendChild(mf);
                        requestAnimationFrame(() => {
                            mf.smartSuperscript = false;
                            mf.value = part.value || "";
                            if (locked) mf.setAttribute("read-only", "");
                        });
                        mf.addEventListener("input", () => { part.value = mf.value; onChange(); });
                        if (!locked) {
                            const tb = document.createElement("div");
                            tb.className = "mt-1.5 flex flex-wrap gap-1";
                            tb.appendChild(kbButton(mf));
                            (part.type === "equation" ? TB_EQUATION : part.type === "calc91" ? TB_91 : TB_NOTATION).forEach(([ins, lab]) => {
                                const b = document.createElement("button");
                                b.type = "button";
                                b.className = "px-2 py-1 text-xs font-semibold bg-white border border-slate-200 hover:bg-blue-50 hover:border-blue-300 rounded text-slate-800";
                                b.innerHTML = lab;
                                b.addEventListener("click", () => { mf.focus(); mf.executeCommand(["insert", ins]); });
                                tb.appendChild(b);
                            });
                            col.appendChild(tb);
                        }
                        wrap.appendChild(col);
                    }
                    return wrap;
                }

                function opgaveBlock(q) {
                    const box = document.createElement("div");
                    box.className = "px-4 py-3 bg-slate-50 border-b border-slate-200";
                    const head = `<div class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1">Vraag ${q.index + 1} · ${SECTION_NAME[q.section]}</div>`;
                    if (q.problem.storyHtml) {
                        box.innerHTML = head + `<div class="text-sm sm:text-base text-slate-800 leading-snug">${formatMathText(q.problem.comboStoryHtml || q.problem.storyHtml)}</div>`;
                    } else {
                        box.innerHTML = head;
                        const mf = document.createElement("math-field");
                        mf.setAttribute("read-only", "");
                        mf.className = "math-display font-bold text-slate-900";
                        box.appendChild(mf);
                        requestAnimationFrame(() => { mf.value = q.problem.equationLatex; });
                        const tip = document.createElement("div");
                        tip.className = "text-xs text-slate-500 mt-1";
                        tip.textContent = q.section === "9.4" ? `Rond af op ${q.problem.decimals} ${q.problem.decimals === 1 ? "decimaal" : "decimalen"}.` : "Rond af op 3 decimalen.";
                        box.appendChild(tip);
                    }
                    return box;
                }

                // ---------- Ronde 1: maken ----------
                let lastExamIndex = -1;
                function renderExam() {
                    if (lastExamIndex !== current) { hideKb(); lastExamIndex = current; }
                    $("exam-name").textContent = cfg.name;
                    $("exam-phase").textContent = "Ronde 1: maken (geen feedback)";
                    const pills = $("exam-pills");
                    pills.innerHTML = "";
                    questions.forEach((q, i) => {
                        const b = document.createElement("button");
                        b.type = "button";
                        const done = q.parts.every(pt0 => filled(pt0, q));
                        b.textContent = String(i + 1);
                        b.className = "px-2 py-0.5 rounded text-xs font-bold border transition-all " + (i === current
                            ? "bg-blue-600 text-white border-blue-600 ring-2 ring-blue-200"
                            : done ? "bg-slate-200 text-slate-800 border-slate-300" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100");
                        b.addEventListener("click", () => { current = i; renderExam(); });
                        pills.appendChild(b);
                    });
                    const q = questions[current];
                    const card = $("exam-card");
                    card.innerHTML = "";
                    card.appendChild(opgaveBlock(q));
                    const list = document.createElement("div");
                    list.className = "divide-y divide-slate-100";
                    q.parts.forEach(part => {
                        const row = document.createElement("div");
                        row.className = "px-4 py-3 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3";
                        row.innerHTML = `<span class="w-36 shrink-0 text-xs font-bold text-blue-700 uppercase tracking-wide pt-2">${part.label}</span>`;
                        const ed = partEditor(q, part, { onChange: () => refreshExamStatus() });
                        ed.classList.add("flex-1");
                        if (part.dontKnow) {
                            const dk = document.createElement("span");
                            dk.className = "text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800";
                            dk.textContent = "weet ik niet";
                            ed.appendChild(dk);
                        }
                        row.appendChild(ed);
                        list.appendChild(row);
                    });
                    card.appendChild(list);
                    const foot = document.createElement("div");
                    foot.className = "px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2";
                    const dk = document.createElement("button");
                    dk.type = "button";
                    dk.className = "px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700";
                    dk.textContent = "Weet ik niet (lege onderdelen)";
                    dk.addEventListener("click", () => { q.parts.forEach(pt0 => { if (!filled(pt0, q)) pt0.dontKnow = true; }); renderExam(); });
                    foot.appendChild(dk);
                    const info = document.createElement("span");
                    info.id = "exam-status";
                    info.className = "text-xs text-slate-500";
                    foot.appendChild(info);
                    card.appendChild(foot);

                    $("prev-q").disabled = current === 0;
                    if (cfg.mode === "tijd" && current === questions.length - 1) $("next-q").textContent = "Nieuwe vraag →";
                    else $("next-q").textContent = "Volgende vraag →";
                    $("next-q").disabled = cfg.mode === "aantal" && current === questions.length - 1;
                    refreshExamStatus();
                }
                function refreshExamStatus() {
                    const totalParts = questions.reduce((a, q) => a + q.parts.length, 0);
                    const filledParts = questions.reduce((a, q) => a + q.parts.filter(pt0 => filled(pt0, q)).length, 0);
                    const el = $("exam-status");
                    if (el) el.textContent = `${filledParts} van ${totalParts} onderdelen ingevuld`;
                    const allFilled = filledParts === totalParts;
                    $("submit-1").disabled = cfg.mode === "aantal" && !allFilled;
                    $("submit-1").title = $("submit-1").disabled ? "Vul eerst alle onderdelen in (of kies 'Weet ik niet')." : "";
                }
                $("prev-q").addEventListener("click", () => { if (current > 0) { current--; renderExam(); } });
                $("next-q").addEventListener("click", () => {
                    if (current < questions.length - 1) current++;
                    else if (cfg.mode === "tijd" && questions.length < 40) { questions.push(makeQuestion(questions.length, cfg)); current = questions.length - 1; }
                    renderExam();
                });
                $("submit-1").addEventListener("click", () => {
                    const empty = questions.reduce((a, q) => a + q.parts.filter(pt0 => !filled(pt0, q)).length, 0);
                    if (empty > 0 && !confirm(`Er zijn nog ${empty} lege onderdelen. Die tellen als fout. Toch inleveren?`)) return;
                    submitRound1(false);
                });

                function submitRound1(auto) {
                    if (timerId) { clearInterval(timerId); timerId = null; }
                    questions.forEach(q => q.parts.forEach(part => {
                        part.r1 = checkPart(q, part);
                        part.r1value = JSON.stringify([part.value, part.dontKnow]);
                    }));
                    phase = "verbeteren";
                    show("review-screen");
                    renderReview(auto);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }

                // ---------- Feedback ronde 1 + ronde 2: verbeteren ----------
                // Afgehandeld: aangepast, of in de verbeterronde bewust "Weet ik niet" gekozen (ook als dat in ronde 1 al zo was)
                function partChanged(part) { return JSON.stringify([part.value, part.dontKnow]) !== part.r1value || Boolean(part.reviewDk && part.dontKnow); }
                function wrongParts() { const out = []; questions.forEach(q => q.parts.forEach(part => { if (!part.r1.ok) out.push({ q, part }); })); return out; }

                function statusBadge(cls, txt) { return `<span class="shrink-0 px-2 py-0.5 rounded-full text-xs font-bold ${cls}">${txt}</span>`; }

                function renderReview(auto) {
                    const total = questions.reduce((a, q) => a + q.parts.length, 0);
                    const good = questions.reduce((a, q) => a + q.parts.filter(pt0 => pt0.r1.ok).length, 0);
                    $("review-intro").innerHTML = (auto ? `<div class="mb-2 font-bold text-red-700">⏱ De tijd is om. Je werk is automatisch ingeleverd.</div>` : "") +
                        `Ronde 1: <strong>${good} van ${total}</strong> onderdelen goed (${Math.round(good / total * 100)}%). ` +
                        (good === total ? "Alles goed, knap gedaan!" : `Verbeter de <span class="px-1.5 rounded bg-red-100 text-red-800 font-bold">rode</span> onderdelen. Je ziet wat er mis is, maar nog niet het goede antwoord. Een verbeterd onderdeel telt voor ¾ punt. Gebruik de knop <strong>Volgende om te verbeteren →</strong> onderaan om er snel naartoe te gaan.`);
                    renderSkillTable($("review-skills"), false);
                    const list = $("review-list");
                    list.innerHTML = "";
                    questions.forEach((q, qi) => {
                        const nWrong = q.parts.filter(pt0 => !pt0.r1.ok).length;
                        const card = document.createElement("div");
                        card.id = `rq-${qi}`;
                        card.className = "lab-card overflow-hidden scroll-mt-4 border-2 " + (nWrong ? "border-red-300" : "border-emerald-300");
                        const head = opgaveBlock(q);
                        head.classList.remove("bg-slate-50");
                        head.classList.add(nWrong ? "bg-red-50" : "bg-emerald-50");
                        const chip = document.createElement("div");
                        chip.className = "mb-1.5";
                        chip.innerHTML = nWrong
                            ? `<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-red-600 text-white">✗ ${nWrong} ${nWrong === 1 ? "onderdeel" : "onderdelen"} verbeteren</span>`
                            : `<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-emerald-600 text-white">✓ Helemaal goed</span>`;
                        head.insertBefore(chip, head.firstChild);
                        card.appendChild(head);
                        const body = document.createElement("div");
                        q.parts.forEach((part, pi) => {
                            const row = document.createElement("div");
                            row.id = `rp-${qi}-${pi}`;
                            row.className = "px-4 py-3 border-t border-slate-100 border-l-4 scroll-mt-24 transition-colors";
                            const top = document.createElement("div");
                            top.className = "flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3";
                            const lab = document.createElement("span");
                            lab.className = "w-36 shrink-0 text-xs font-bold uppercase tracking-wide pt-2";
                            top.appendChild(lab);
                            const ed = partEditor(q, part, { locked: part.r1.ok, results: part.r1.results, onChange: () => { paintRow(row, lab, part); refreshReviewStatus(); } });
                            ed.classList.add("flex-1");
                            top.appendChild(ed);
                            row.appendChild(top);
                            if (part.r1.msg) {
                                const fb = document.createElement("div");
                                fb.className = "mt-1.5 sm:ml-[9.75rem] text-xs sm:text-sm font-medium " + (part.r1.ok ? "text-amber-800" : "text-red-800");
                                fb.innerHTML = (part.r1.ok ? "Let op: " : "✗ ") + formatMathText(part.r1.msg);
                                row.appendChild(fb);
                            }
                            if (!part.r1.ok) {
                                const dk = document.createElement("button");
                                dk.type = "button";
                                dk.className = "mt-1.5 sm:ml-[9.75rem] px-2 py-0.5 text-xs font-semibold rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-600";
                                dk.textContent = "Weet ik niet";
                                dk.addEventListener("click", () => { part.dontKnow = true; part.reviewDk = true; dk.textContent = "Weet ik niet ✓"; paintRow(row, lab, part); refreshReviewStatus(); });
                                row.appendChild(dk);
                            }
                            paintRow(row, lab, part);
                            body.appendChild(row);
                        });
                        if (!nWrong) {
                            // Helemaal goed: ingeklapt, zodat leerlingen niet hoeven te zoeken
                            body.classList.add("hidden");
                            const tg = document.createElement("button");
                            tg.type = "button";
                            tg.className = "w-full px-4 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border-t border-emerald-200 text-left";
                            tg.textContent = "▸ Bekijk je antwoorden";
                            tg.addEventListener("click", () => { body.classList.toggle("hidden"); tg.textContent = body.classList.contains("hidden") ? "▸ Bekijk je antwoorden" : "▾ Verberg je antwoorden"; });
                            card.appendChild(tg);
                        }
                        card.appendChild(body);
                        list.appendChild(card);
                    });
                    refreshReviewStatus();
                }
                function paintRow(row, lab, part) {
                    row.classList.remove("bg-emerald-50", "border-l-emerald-400", "bg-red-50", "border-l-red-500", "bg-sky-50", "border-l-sky-500");
                    let state, txt;
                    if (part.r1.ok) { state = ["bg-emerald-50", "border-l-emerald-400"]; txt = `<span class="text-emerald-700">✓ ${part.label}</span>`; }
                    else if (partChanged(part)) { state = ["bg-sky-50", "border-l-sky-500"]; txt = `<span class="text-sky-700">✎ ${part.label}</span><span class="block normal-case font-semibold text-sky-600 mt-0.5">${part.dontKnow ? "weet ik niet" : "aangepast"}</span>`; }
                    else { state = ["bg-red-50", "border-l-red-500"]; txt = `<span class="text-red-700">✗ ${part.label}</span><span class="block normal-case font-semibold text-red-600 mt-0.5">verbeter dit</span>`; }
                    row.classList.add(...state);
                    lab.innerHTML = txt;
                }
                function focusRow(row) {
                    row.scrollIntoView({ behavior: "smooth", block: "center" });
                    row.classList.add("ring-4", "ring-amber-300");
                    setTimeout(() => row.classList.remove("ring-4", "ring-amber-300"), 1400);
                    const el = row.querySelector("math-field:not([read-only]), input:not([disabled])");
                    if (el) setTimeout(() => { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }, 350);
                }
                function nextToFix() {
                    let target = null;
                    questions.some((q, qi) => q.parts.some((part, pi) => { if (!part.r1.ok && !partChanged(part)) { target = $(`rp-${qi}-${pi}`); return true; } return false; }));
                    return target;
                }
                $("next-fix").addEventListener("click", () => { const r = nextToFix(); if (r) focusRow(r); });
                function refreshReviewStatus() {
                    const wp = wrongParts();
                    const changed = wp.filter(({ part }) => partChanged(part)).length;
                    $("review-status").textContent = wp.length ? `${changed} van ${wp.length} foute onderdelen aangepast` : "Geen foute onderdelen.";
                    $("submit-2").disabled = changed < wp.length;
                    $("submit-2").textContent = wp.length ? "Verbeteringen inleveren" : "Naar het scoreoverzicht";
                    $("next-fix").classList.toggle("hidden", changed >= wp.length);
                    const nav = $("review-nav");
                    nav.innerHTML = "";
                    questions.forEach((q, qi) => {
                        const wrong = q.parts.filter(pt0 => !pt0.r1.ok);
                        const open = wrong.filter(pt0 => !partChanged(pt0)).length;
                        const b = document.createElement("button");
                        b.type = "button";
                        b.className = "min-w-[2rem] px-1.5 py-0.5 rounded text-xs font-extrabold border " + (!wrong.length
                            ? "bg-emerald-100 border-emerald-400 text-emerald-800"
                            : open ? "bg-red-100 border-red-400 text-red-800" : "bg-sky-100 border-sky-400 text-sky-800");
                        b.textContent = String(qi + 1) + (open ? ` ✗${open > 1 ? open : ""}` : wrong.length ? " ✎" : " ✓");
                        b.title = !wrong.length ? "helemaal goed" : open ? `${open} onderdeel/onderdelen nog verbeteren` : "alles aangepast";
                        b.addEventListener("click", () => {
                            const firstOpen = q.parts.findIndex(pt0 => !pt0.r1.ok && !partChanged(pt0));
                            if (firstOpen >= 0) focusRow($(`rp-${qi}-${firstOpen}`));
                            else $(`rq-${qi}`).scrollIntoView({ behavior: "smooth", block: "start" });
                        });
                        nav.appendChild(b);
                    });
                }
                $("submit-2").addEventListener("click", () => {
                    wrongParts().forEach(({ q, part }) => { part.r2 = checkPart(q, part); });
                    phase = "klaar";
                    show("result-screen");
                    renderResult();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                });

                // ---------- Score per vaardigheid ----------
                function skillStats() {
                    const map = new Map();
                    questions.forEach(q => q.parts.forEach(part => {
                        if (!map.has(part.skill)) map.set(part.skill, { total: 0, r1: 0, r2: 0, points: 0 });
                        const s = map.get(part.skill);
                        s.total++;
                        if (part.r1 && part.r1.ok) { s.r1++; s.points += 1; }
                        else if (part.r2 && part.r2.ok) { s.r2++; s.points += 0.75; }
                    }));
                    return map;
                }
                function renderSkillTable(el, withR2) {
                    const rows = [];
                    skillStats().forEach((s, skill) => {
                        const pctv = Math.round((withR2 ? s.points : s.r1) / s.total * 100);
                        const color = pctv >= 80 ? "bg-emerald-500" : pctv >= 50 ? "bg-amber-400" : "bg-red-500";
                        rows.push(`<tr class="border-t border-slate-100">
                            <td class="py-1.5 pr-3 text-sm font-semibold text-slate-800">${skill}</td>
                            <td class="py-1.5 pr-3 text-sm text-slate-700 whitespace-nowrap">${s.r1}/${s.total} goed${withR2 && s.r2 ? ` + ${s.r2} verbeterd` : ""}</td>
                            <td class="py-1.5 w-40"><div class="h-2.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full ${color}" style="width:${pctv}%"></div></div></td>
                            <td class="py-1.5 pl-2 text-sm font-bold text-slate-800 text-right">${pctv}%</td></tr>`);
                    });
                    el.innerHTML = `<table class="w-full"><thead><tr><th class="text-left text-xs uppercase tracking-wide text-slate-500 pb-1">Vaardigheid</th><th class="text-left text-xs uppercase tracking-wide text-slate-500 pb-1">Resultaat</th><th></th><th class="text-right text-xs uppercase tracking-wide text-slate-500 pb-1">Score</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
                }

                // ---------- Scoreoverzicht ----------
                function renderResult() {
                    let total = 0, points = 0, r1 = 0, r2 = 0;
                    questions.forEach(q => q.parts.forEach(part => {
                        total++;
                        if (part.r1.ok) { points += 1; r1++; }
                        else if (part.r2 && part.r2.ok) { points += 0.75; r2++; }
                    }));
                    const pctv = Math.round(points / total * 1000) / 10;
                    const date = new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
                    $("result-head").innerHTML = `
                        <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Diagnostische toets · ${cfg.section === "H9" ? "Hoofdstuk 9 Kansverdelingen" : SECTION_NAME[cfg.section]}</div>
                        <div class="flex flex-wrap items-end justify-between gap-3 mt-1">
                            <div>
                                <div class="text-2xl font-extrabold text-slate-900">${esc(cfg.name)}</div>
                                <div class="text-sm text-slate-500">${date} · ${questions.length} vragen${cfg.mode === "tijd" ? ` · ${cfg.minutes} minuten` : ""}${cfg.code ? ` · toetscode ${esc(cfg.code)}` : ""}</div>
                            </div>
                            <div class="text-right">
                                <div class="text-4xl font-extrabold ${pctv >= 80 ? "text-emerald-700" : pctv >= 55 ? "text-amber-600" : "text-red-700"}">${String(pctv).replace(".", ",")}%</div>
                                <div class="text-xs text-slate-500">${r1} in één keer goed · ${r2} verbeterd (¾ punt) · ${total - r1 - r2} fout · van ${total} onderdelen</div>
                            </div>
                        </div>`;
                    renderSkillTable($("result-skills"), true);
                    const skillTxt = [];
                    skillStats().forEach((st, skill) => skillTxt.push(`${skill}: ${Math.round(st.points / st.total * 100)}% (${st.r1}/${st.total}${st.r2 ? ` +${st.r2} verb.` : ""})`));
                    lastResult = {
                        NAAM: cfg.name,
                        CODE: cfg.code ? cfg.code.toUpperCase() : "geen (eigen getallen)",
                        ONDERDEEL: `${cfg.section === "H9" ? "H9 compleet" : SECTION_NAME[cfg.section]} · ${questions.length} vragen${cfg.mode === "tijd" ? ` · ${cfg.minutes} min` : ""}`,
                        SCORE: String(pctv).replace(".", ","),
                        RONDE1: `${r1} van ${total} in één keer goed`,
                        RONDE2: `${r2} verbeterd · ${total - r1 - r2} fout`,
                        VAARDIGHEDEN: skillTxt.join("; ")
                    };
                    sealResult(lastResult);
                    $("result-head").insertAdjacentHTML("beforeend", `<div class="mt-1 text-xs text-slate-500">Controlecode: <span class="font-mono font-bold text-slate-700">${lastResult.CONTROLE}</span></div>`);
                    $("send-btn").textContent = "📨 Resultaat insturen naar docent";
                    $("send-note").classList.add("hidden");
                    const adv = [];
                    skillStats().forEach((s, skill) => { if ((s.points / s.total) < 0.8 && ADVICE[skill]) adv.push(`<li><strong>${skill}:</strong> ${ADVICE[skill]}</li>`); });
                    $("result-advice").innerHTML = adv.length ? `<div class="text-sm font-extrabold text-slate-800 mb-1">Advies om verder te oefenen</div><ul class="list-disc pl-5 text-sm text-slate-700 space-y-0.5">${adv.join("")}</ul>` : `<div class="text-sm font-bold text-emerald-700">Je beheerst alle onderdelen. Goed gedaan!</div>`;

                    const list = $("result-list");
                    list.innerHTML = "";
                    questions.forEach(q => {
                        const card = document.createElement("div");
                        card.className = "lab-card overflow-hidden print-avoid-break";
                        card.appendChild(opgaveBlock(q));
                        q.parts.forEach(part => {
                            const row = document.createElement("div");
                            row.className = "px-4 py-2 border-t border-slate-100 flex flex-col gap-1";
                            let badge, note = "";
                            if (part.r1.ok) badge = statusBadge("bg-emerald-100 text-emerald-800", "✓ goed (1)");
                            else if (part.r2 && part.r2.ok) badge = statusBadge("bg-amber-100 text-amber-800", "✓ verbeterd (¾)");
                            else badge = statusBadge("bg-red-100 text-red-800", "✗ fout (0)");
                            const own = part.dontKnow ? "<em>weet ik niet</em>"
                                : part.type === "table" ? part.value.map(row => row.map(v => esc(v || "—")).join(" | ")).join("<br>")
                                : part.type === "params" ? PP(q, part).paramSpec.fields.map((f, i) => `${f.label} = ${esc(part.value[i] || "?")}`).join(", ")
                                : esc(String(part.value || "—").replace(/\\lt(?![a-z])/g, "<").replace(/\\gt(?![a-z])/g, ">")).replace(/\\le\b|\\leq/g, "≤").replace(/\\ge\b|\\geq/g, "≥").replace(/\\left|\\right/g, "").replace(/\\approx/g, "≈").replace(/\\operatorname\{([^}]*)\}/g, "$1").replace(/\\mu/g, "μ").replace(/\\sigma/g, "σ").replace(/\\cdot/g, "·");
                            if (!part.r1.ok) {
                                const fb = part.r2 ? part.r2.msg : part.r1.msg;
                                note = `<div class="text-xs text-slate-600 sm:ml-[9.75rem]">${part.r2 && part.r2.ok ? "Nu goed. " : (fb ? "✗ " + formatMathText(fb) + " " : "")}Uitwerking: <strong class="math-font">${formatMathText(modelAnswer(q, part))}</strong></div>`;
                            }
                            row.innerHTML = `<div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                                <span class="w-36 shrink-0 text-xs font-bold uppercase tracking-wide text-slate-500">${part.label}</span>
                                <span class="flex-1 math-font text-slate-900">${own}</span>${badge}</div>${note}`;
                            card.appendChild(row);
                        });
                        list.appendChild(card);
                    });
                }
                $("print-btn").addEventListener("click", () => window.print());
                // ---------- Insturen via Microsoft Forms (vooraf ingevulde link) ----------
                const FORMS_URL = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=QErq7NnXAka_yoF3EoWAnNaBXtXWeX5Bu1kdvpDc4tdURUtNTVdLSktQMzhLUkQ4RFE2OEo1VE1CRy4u&r8a9868e5ee4143cead4264fdde8b0946=NAAM&ra59ae5e831d643e69c955617551290e2=CODE&ra9b57b3c8a05450facb6f400084f5bf4=ONDERDEEL&r7b77f612022446cfad5c7abcedbf00e8=SCORE&r8787722e154644a9b4c467b3d1c306a3=RONDE1&r682c9907417145dd866ae131f71eeb19=RONDE2&r1cf6eaf6a05e46c5960315c2ba4082b9=VAARDIGHEDEN";
                let lastResult = null;
                function sealResult(res) {
                    const base = FIELDS.map(k => res[k]);
                    res.CONTROLE = controlCode(base);
                    res.VAARDIGHEDEN = `${res.VAARDIGHEDEN} || controlecode: ${res.CONTROLE}`;
                    return res;
                }
                function formsLink(res) {
                    return FORMS_URL.replace(/=(NAAM|CODE|ONDERDEEL|SCORE|RONDE1|RONDE2|VAARDIGHEDEN)(?=&|$)/g, (m, key) => "=" + encodeURIComponent(res[key] || ""));
                }
                $("send-btn").addEventListener("click", () => {
                    if (!lastResult) return;
                    window.open(formsLink(lastResult), "_blank", "noopener");
                    $("send-btn").textContent = "📨 Opnieuw openen";
                    $("send-note").classList.remove("hidden");
                });
                $("restart-btn").addEventListener("click", () => { if (confirm("Een nieuwe toets starten? Dit overzicht verdwijnt (stuur het eerst in of druk het af).")) { show("setup-screen"); } });

                // Waarschuwing bij per ongeluk sluiten tijdens de toets
                window.addEventListener("beforeunload", (e) => { if (phase !== "klaar" && questions.length) { e.preventDefault(); e.returnValue = ""; } });

                show("setup-screen");
            });
