            /* =================================================================
               DIAGNOSTISCHE TOETS — HOOFDSTUK 11 TOETSEN
               build.py plakt dit in plaats van het H9-deel van toets.js
               (LEVELS, GEN, SECTION_NAME en makeQuestion). De rest van de
               toets (rondes, verbeteren, scoreoverzicht, Forms) is gedeeld.
               ================================================================= */
            const LEVELS = {
                "11.1": ["Som S", "Gemiddelde X̄", "Verschillende variabelen", "Kans met S of X̄", "Steekproefgrootte n"],
                "11.2": ["Hypothesen opstellen", "Overschrijdingskans: één waarneming", "Overschrijdingskans: gemiddelde", "Kritiek gebied", "Kritiek gebied"],
                "11.3": ["Eenzijdig of tweezijdig", "Tweezijdig: overschrijdingskans", "Tweezijdig: kritiek gebied", "Gemengd: een- of tweezijdig", "Gemengd: een- of tweezijdig"],
                "11.4": ["Hypothesen en X", "Overschrijdingskans", "Tweezijdig toetsen", "Kritiek gebied", "Kritiek gebied"]
            };
            const MODS = { "11.1": MOD111, "11.2": MOD112, "11.3": MOD113, "11.4": MOD114 };
            const GEN = { "11.1": MOD111.generate, "11.2": MOD112.generate, "11.3": MOD113.generate, "11.4": MOD114.generate };
            const SECTION_NAME = { "11.1": "11.1 De wortel-n-wet", "11.2": "11.2 Beslissen op grond van een steekproef", "11.3": "11.3 Eenzijdig en tweezijdig toetsen", "11.4": "11.4 Binomiale toetsen" };

            Object.assign(ADVICE, {
                "11.1 Wortel-n-wet": "WortelNLab, niveau 1 en 2: E(S) = n · μ en σ(S) = √n · σ; E(X̄) = μ en σ(X̄) = σ/√n.",
                "11.1 Verschillende variabelen": "WortelNLab, niveau 3: tel de varianties op, niet de standaardafwijkingen.",
                "11.1 Kans met S of X̄": "WortelNLab, niveau 4: eerst de wortel-n-wet opschrijven, dan de kansnotatie en de NumWorks.",
                "11.1 Steekproefgrootte n": "WortelNLab, niveau 5: stel een ongelijkheid op met √n en let op het afronden.",
                "11.2 Hypothesen": "BeslissenLab, niveau 1: H₀ is de bewering (=), H₁ het vermoeden (< of >).",
                "11.2 Overschrijdingskans": "BeslissenLab, niveau 2 en 3: de kans op de waarneming of nog extremer, onder H₀.",
                "11.2 Kritiek gebied": "BeslissenLab, niveau 4: los P(X̄ ≥ g) = α op met de NumWorks.",
                "11.2 Besluit & conclusie": "BeslissenLab: vergelijk met α en schrijf de conclusie in de context (H₀ is nooit bewezen).",
                "11.3 Eenzijdig of tweezijdig": "ZijdigLab, niveau 1: afwijken/anders/veranderd → ≠, een tweezijdige toets.",
                "11.3 Tweezijdig toetsen": "ZijdigLab, niveau 2 en 3: ½α aan elke kant; bij het kritieke gebied twee grenzen.",
                "11.3 ½α & besluit": "ZijdigLab: bij een tweezijdige toets vergelijk je met ½α.",
                "11.4 X en hypothesen": "BinomToetsLab, niveau 1: X telt de successen; de hypothesen gaan over de kans p.",
                "11.4 Overschrijdingskans": "BinomToetsLab, niveau 2 en 3: de waarneming hoort er zelf bij; n en p uit H₀.",
                "11.4 Kritiek gebied": "BinomToetsLab, niveau 4: P(X ≥ g) ≤ α; probeer waarden van g op de NumWorks.",
                "11.4 Besluit & conclusie": "BinomToetsLab: vergelijk met α (of ½α) en schrijf de conclusie in de context."
            });

            const TB_N11 = [["P\\left(#?\\right)", "P( )"], ["\\le", "≤"], ["\\ge", "≥"], ["<", "&lt;"], [">", "&gt;"], ["=", "="], ["\\overline{X}", "X̄"], ["S", "S"]];
            const TB_EQ11 = [["P\\left(#?\\right)", "P( )"], ["\\le", "≤"], ["\\ge", "≥"], ["=", "="], ["\\overline{X}", "X̄"], ["g", "<i>g</i>"]];
            const TB_INEQ11 = [["P\\left(#?\\right)", "P( )"], ["\\le", "≤"], ["\\ge", "≥"], ["<", "&lt;"], [">", "&gt;"], ["g", "<i>g</i>"]];

            const FORM_LABEL = { xdef: "Wat is de letter?", hyp: "Hypothesen", wn: "Wortel-n-wet", es: "E en σ", n: "Steekproefgrootte", dec: "Besluit & conclusie", kg: "Besluit & conclusie" };

            function buildPartsH11(section, P) {
                const parts = [];
                const hypSkill = { "11.1": "11.1 Kans met S of X̄", "11.2": "11.2 Hypothesen", "11.3": "11.3 Eenzijdig of tweezijdig", "11.4": "11.4 X en hypothesen" }[section];
                const decSkill = { "11.2": "11.2 Besluit & conclusie", "11.3": "11.3 ½α & besluit", "11.4": "11.4 Besluit & conclusie" }[section];
                const formSkill = f => f.id === "wn" ? "11.1 Wortel-n-wet" : f.id === "es" ? (P.kind === "ver" ? "11.1 Verschillende variabelen" : "11.1 Wortel-n-wet") : f.id === "n" ? "11.1 Steekproefgrootte n" : f.phase === "post" ? decSkill : hypSkill;
                const addForms = (Q, phase) => (Q.forms || []).filter(f => f.phase === phase).forEach(f => parts.push({ type: "form", form: f, P: Q, label: FORM_LABEL[f.id] || f.tag, skill: formSkill(f) }));
                addForms(P, "pre");
                if (P.noFormula) return parts;
                let calc;
                if (section === "11.1") calc = "11.1 Kans met S of X̄";
                else if (section === "11.4") calc = P.method === "kg" ? "11.4 Kritiek gebied" : "11.4 Overschrijdingskans";
                else calc = P.two ? "11.3 Tweezijdig toetsen" : P.method === "kg" ? "11.2 Kritiek gebied" : "11.2 Overschrijdingskans";
                const paramModel = Q => P.binom ? `n = ${Q.n}, p = ${Q.valTxt}` : section === "11.1" ? `μ = ${nl(Q.E)}, σ = ${nl(roundTo(Q.S, 4))}` : `μ = ${nl(Q.mu0)}, σ = ${Q.sdTxt}`;
                if (P.binom && P.method === "kg") {
                    parts.push({ type: "ineq", label: "Ongelijkheid voor g", skill: calc, P, tb: TB_INEQ11 });
                    parts.push({ type: "params", label: "Parameters", skill: calc, P, model: paramModel(P) });
                    parts.push({ type: "gval", label: "Grens g", skill: calc, P });
                } else if (P.method === "kg") {
                    const two = Boolean(P.nextStage);
                    const asG = Q => Object.assign(Object.create(Q), { kind: "g" });
                    parts.push({ type: "eqH11", label: two ? "Linkergrens · vergelijking" : "Vergelijking voor g", skill: calc, P, tb: TB_EQ11 });
                    if (P.paramSpec) parts.push({ type: "params", label: "Parameters", skill: calc, P, model: paramModel(P) });
                    parts.push({ type: "answer", label: two ? "Linkergrens · g" : "Grens g", skill: calc, P: asG(P) });
                    if (two) {
                        const P2 = P.nextStage;
                        parts.push({ type: "eqH11", label: "Rechtergrens · vergelijking", skill: calc, P: P2, tb: TB_EQ11 });
                        parts.push({ type: "answer", label: "Rechtergrens · g", skill: calc, P: asG(P2) });
                    }
                } else {
                    parts.push({ type: "notation", label: "Kansnotatie", skill: calc, P, tb: TB_N11 });
                    parts.push({ type: "params", label: "Parameters", skill: calc, P, model: paramModel(P) });
                    // In 11.1 betekent P.kind "sum"/"mean"; de toets leest kind als "onbekende grens"
                    parts.push({ type: "answer", label: P.method === "p" ? "Overschrijdings\u00adkans" : "Antwoord", skill: calc, P: section === "11.1" ? Object.assign(Object.create(P), { kind: undefined }) : P });
                }
                addForms(P.nextStage || P, "post");
                return parts;
            }

            // ---------- Toeval met zaadje (zelfde toets voor iedereen met dezelfde code) ----------
            function makeQuestion(i, cfg) {
                const sections = cfg.section === "H11" ? ["11.1", "11.2", "11.3", "11.4"] : [cfg.section];
                const section = sections[i % sections.length];
                let level;
                if (cfg.mode === "aantal") level = Math.min(4, Math.floor(i / Math.max(1, cfg.count) * 5));
                else level = Math.min(4, Math.floor(i / (sections.length === 1 ? 2 : sections.length)));
                const seed = cfg.code ? hashStr(`${cfg.code.toUpperCase()}|${cfg.section}|${cfg.mode}|${cfg.count}|${i}`) : Math.floor(Math.random() * 4294967296);
                const P = withSeed(seed, () => GEN[section](LEVELS[section][level], "mixed"));
                const parts = buildPartsH11(section, P);
                parts.forEach(pt0 => { pt0.value = pt0.type === "params" ? ["", ""] : pt0.type === "form" ? pt0.form.fields.map(() => "") : ""; pt0.dontKnow = false; pt0.r1 = null; pt0.r2 = null; pt0.r1value = null; });
                return { index: i, section, level, problem: P, parts };
            }

            // ---------- Invulrijen in de toets ----------
            function formFilledH11(part) { return part.form.fields.every((f, i) => f.optional || String(part.value[i] || "").trim()); }
            function formBlankH11(part) { return part.form.fields.every((f, i) => !String(part.value[i] || "").trim()); }
            // Feedback zonder het antwoord voor te zeggen
            function sanitizeH11(msg, f) {
                if (f.id === "xdef") return "Dat klopt nog niet. Wat stelt de letter precies voor? Lees de opgave nog eens.";
                let t = String(msg || "");
                t = t.replace(/\s*(Schrijf bijvoorbeeld|bijvoorbeeld:)[^]*$/i, "");
                t = t.replace(/\s*=\s*\d[\d,]*\s*·\s*\d[\d,]*/g, "");
                t = t.replace(/\s*Stel de ongelijkheid op:[^.]*\.?/g, " Stel de ongelijkheid op met de wortel-n-wet.");
                t = t.replace(/Bij n = \d+ is [^;]*; /g, "Controleer je n: ");
                t = t.replace(/(Kwadrateer nog)[^]*$/, "$1.").replace(/,?\s*dus √n[^]*$/, ".");
                return t.trim() || "Dat klopt nog niet.";
            }
            function checkPartH11(q, part, P) {
                if (part.type === "form") {
                    const r = part.form.check(part.value.map(v => String(v)), {}) || { status: "ok" };
                    if (r.status === "wrong") return { ok: false, msg: sanitizeH11(r.msg, part.form) };
                    return { ok: true, msg: r.status === "typo" ? r.msg : "" };
                }
                if (part.type === "notation") {
                    if (h11LetterCheck(String(part.value), P)) return { ok: false, msg: "Let op de letter: gaat het om X, X̄ of S?" };
                    return null;
                }
                if (part.type === "eqH11") {
                    const r = MODS[q.section].checkStep(String(part.value), P, { steps: [], stages: [], formsDone: {} });
                    if (r.status === "step" || r.status === "solved") return { ok: true, msg: "" };
                    return { ok: false, msg: cleanHint(r.msg) || "Deze vergelijking klopt niet." };
                }
                if (part.type === "ineq") {
                    const r = MOD114.checkStep(String(part.value), P, { calcShown: false });
                    if (r.status === "step") return { ok: true, msg: "" };
                    return { ok: false, msg: String(r.msg || "").replace(/\s*(Schrijf|Begin met|Dus)\b[^]*$/, "").trim() || "Deze ongelijkheid klopt niet. Begin met P(X … g) en vergelijk met α." };
                }
                if (part.type === "gval") {
                    const s = String(part.value).replace(/^.*=/, "").trim();
                    if (!/^\d+$/.test(s)) return { ok: false, msg: "Vul een geheel getal in." };
                    const r = MOD114.checkStep(`g=${s}`, P, { calcShown: true });
                    return r.status === "solved" ? { ok: true, msg: "" } : { ok: false, msg: r.msg };
                }
                return null;
            }
            function modelAnswerH11(q, part, P) {
                if (part.type === "form") {
                    const f = part.form;
                    if (f.modelHtml) return f.modelHtml;
                    try { return f.summaryHtml(f.fields.map(() => "0")); } catch (e) { return ""; }
                }
                if (part.type === "ineq") return P.ineqHtml;
                if (part.type === "gval") return `<span class="math-var">g</span> = ${P.g} (kritiek gebied ${P.kgSide === "gt" ? "X ≥" : "X ≤"} ${P.g})`;
                if (part.type === "eqH11") return P.eqHtml;
                if (part.type === "params" && part.model) return part.model;
                return null;
            }
            function formOwnH11(part) {
                const esc0 = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
                return part.form.fields.map((f, i) => {
                    const v = part.value[i];
                    const lab = f.labelHtml ? f.labelHtml.replace(/&nbsp;/g, " ").trim() + " " : "";
                    if (f.type === "choice") return lab + (v === "" || v == null ? "—" : f.options[+v]);
                    return lab + esc0(v || "—");
                }).join(" &nbsp; ");
            }
            function formEditorH11(part, locked, onChange) {
                const f = part.form;
                const box = document.createElement("div");
                box.className = "flex-1 min-w-[240px]";
                if (f.promptHtml) {
                    const pr = document.createElement("div");
                    pr.className = "text-xs text-slate-500 mb-1.5";
                    pr.innerHTML = formatMathText(f.promptHtml);
                    box.appendChild(pr);
                }
                const row = document.createElement("div");
                row.className = "flex flex-wrap items-center gap-x-2 gap-y-2";
                const inputCls = "px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:bg-slate-100 disabled:text-slate-500";
                f.fields.forEach((fd, i) => {
                    if (fd.br) { const br = document.createElement("div"); br.className = "basis-full h-0"; row.appendChild(br); }
                    if (fd.labelHtml) {
                        const lab = document.createElement("span");
                        lab.className = "math-font text-base";
                        lab.innerHTML = fd.labelHtml;
                        row.appendChild(lab);
                    }
                    if (fd.type === "choice") {
                        const grp = document.createElement("div");
                        grp.className = "inline-flex flex-wrap gap-1";
                        const paint = () => Array.from(grp.children).forEach((b, j) => {
                            const on = String(part.value[i]) === String(j);
                            b.className = "px-2.5 py-1 text-sm rounded-lg border font-semibold transition-colors " + (on ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-800 border-slate-300 hover:bg-blue-50");
                        });
                        fd.options.forEach((opt, j) => {
                            const b = document.createElement("button");
                            b.type = "button";
                            b.innerHTML = opt;
                            b.disabled = locked;
                            b.addEventListener("click", () => { part.value[i] = String(j); paint(); onChange(); });
                            grp.appendChild(b);
                        });
                        paint();
                        row.appendChild(grp);
                    } else {
                        const inp = document.createElement("input");
                        inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = fd.placeholder || "…";
                        inp.className = inputCls + " " + (fd.width || "w-28");
                        inp.value = part.value[i] || ""; inp.disabled = locked;
                        inp.addEventListener("input", () => { part.value[i] = inp.value; onChange(); });
                        row.appendChild(inp);
                    }
                });
                box.appendChild(row);
                return box;
            }
            function gvalEditorH11(part, locked, onChange) {
                const box = document.createElement("div");
                box.className = "flex flex-wrap items-center gap-2";
                box.innerHTML = `<span class="math-font text-lg"><span class="math-var">g</span> =</span>`;
                const inp = document.createElement("input");
                inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = "…";
                inp.className = "px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:bg-slate-100 disabled:text-slate-500 w-24";
                inp.value = part.value || ""; inp.disabled = locked;
                inp.addEventListener("input", () => { part.value = inp.value; onChange(); });
                const tip = document.createElement("span");
                tip.className = "text-xs text-slate-500";
                tip.textContent = "(een geheel getal)";
                box.append(inp, tip);
                return box;
            }
