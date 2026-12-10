            /* =================================================================
               5b. GEDEELD VOOR HOOFDSTUK 11 (TOETSEN)
                   getallen in invulvakjes, hypothesen, beslissing en conclusie,
                   en de normale toets (overschrijdingskans / kritiek gebied)
               ================================================================= */
            const XB = `<span class="math-var" style="text-decoration:overline">X</span>`;
            const xbar = `<span class="math-var" style="text-decoration:overline">x</span>`;
            const VX = `<span class="math-var">X</span>`;
            const VS = `<span class="math-var">S</span>`;
            const H0 = "H₀", H1 = "H₁";
            function varHtml(v) { return v === "X̄" ? XB : v === "S" ? VS : `<span class="math-var">${v}</span>`; }
            const REL_H = { lt: "&lt;", gt: "&gt;", ne: "≠" };
            const REL_OPTS = ["&lt;", "&gt;", "≠"];
            const REL_KEYS = ["lt", "gt", "ne"];
            function shuffled(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

            // Getal uit een invulvak: 0,05 · 0.05 · 5% · 3/4 · 12/√36 · 3√10 · √(2²+3²)
            function h11Num(str) {
                let t = String(str || "").trim().replace(/\s+/g, "").replace(/−/g, "-").replace(/[·×]/g, "*");
                if (!t) return { v: NaN };
                let pct = false;
                if (t.endsWith("%")) { pct = true; t = t.slice(0, -1); }
                t = t.replace(/(\d),(\d)/g, "$1.$2");
                if (/^-?\d*\.?\d+$/.test(t)) {
                    const dec = t.includes(".") ? t.split(".")[1].length : 0;
                    const v = parseFloat(t);
                    return { v: pct ? v / 100 : v, pct, dec, plain: true };
                }
                if (!/^[0-9.+\-*/()√^²]+$/.test(t)) return { v: NaN };
                let e = t.replace(/²/g, "^2").replace(/\^/g, "**");
                e = e.replace(/(\d|\))(√|\()/g, "$1*$2");
                e = e.replace(/√(\d*\.?\d+)/g, "Math.sqrt($1)").replace(/√\(/g, "Math.sqrt(");
                let v;
                try { v = Function(`"use strict"; return (${e});`)(); } catch (err) { return { v: NaN }; }
                if (!Number.isFinite(v)) return { v: NaN };
                return { v: pct ? v / 100 : v, pct, dec: 99, plain: false };
            }
            // Vergelijk met een exacte waarde: "ok", "round" (te weinig decimalen), "bad"
            function h11Match(n, exact, minDec) {
                if (!Number.isFinite(n.v)) return "bad";
                if (!n.plain) return Math.abs(n.v - exact) < 1e-6 * Math.max(1, Math.abs(exact)) ? "ok" : "bad";
                if (Math.abs(n.v - exact) < 1e-9) return "ok";
                const tol = 0.5 * Math.pow(10, -n.dec) * 1.0001 + 1e-12;
                if (Math.abs(n.v - exact) > tol) return "bad";
                return n.dec >= (minDec === undefined ? 2 : minDec) ? "ok" : "round";
            }

            // Vrije tekst ("gewicht van een pak") met tolerantie voor tikfouten
            // spec: { groups: [[...]], forbid: [...], strip: RegExp, wrongMsg, forbidMsg }
            function h11TextCheck(text, spec) {
                let norm = String(text).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
                    .replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
                if (spec.strip) norm = norm.replace(spec.strip, "").trim();
                const words = norm.split(/[\s-]+/).filter(Boolean);
                if (!words.length) return { status: "wrong", msg: spec.emptyMsg || "Vul eerst iets in." };
                if ((spec.forbid || []).some(f => words.includes(f))) return { status: "wrong", msg: spec.forbidMsg || spec.wrongMsg };
                const allow = w => (w.length <= 2 ? 0 : w.length <= 5 ? 1 : 2);
                const fixes = [];
                for (const group of spec.groups) {
                    let best = null;
                    for (const w of words) for (const opt of group) {
                        const dist = w === opt ? 0 : levenshtein(w, opt);
                        if (dist <= allow(opt) && (!best || dist < best.dist)) best = { w, opt, dist };
                    }
                    if (!best) return { status: "wrong", msg: spec.wrongMsg };
                    if (best.dist > 0) fixes.push(`"${best.w}" → "${best.opt}"`);
                }
                if (fixes.length) return { status: "typo", msg: `Let op de spelling: ${fixes.join(", ")}.` };
                return { status: "ok" };
            }

            // "X̄ is het gemiddelde …" / "X is het aantal …" als invulrij
            function varForm(o) {
                // o: { v: "X̄"|"X"|"S", labelHtml, groups, forbid, wrongMsg, id, askMsg, okMsg }
                return {
                    id: o.id || "xdef", phase: "pre", tag: o.v === "X̄" ? "X̄" : o.v, badge: `${o.v} benoemd`,
                    promptHtml: o.promptHtml || "",
                    fields: [{ type: "text", labelHtml: o.labelHtml, width: "flex-1 min-w-[180px]", placeholder: "…………" }],
                    check: (vals) => h11TextCheck(vals[0], { groups: o.groups, forbid: o.forbid, wrongMsg: o.wrongMsg, forbidMsg: o.forbidMsg,
                        strip: /^((x|s)\s+is\s+)?(het\s+|de\s+)?(gemiddelde\s+|gemiddeld\s+|aantal\s+|totale\s+|som\s+van\s+de\s+)?/ }),
                    summaryHtml: (vals) => `${o.labelHtml} ${String(vals[0]).replace(/[<>&]/g, "").replace(/^\s*((x̄|x|s)\s+is\s+)?(het\s+|de\s+)?(gemiddelde\s+|gemiddeld\s+|aantal\s+)?/i, "")}`,
                    askMsg: o.askMsg || "", okMsg: o.okMsg || "", animStep: o.animStep
                };
            }

            /* ---------- Hypothesen + significantieniveau ---------- */
            // o: { param: "μ"|"p", value, side: "lt"|"gt"|"ne", alpha, relHint, alphaGiven: "0,05"|"5%", noAlpha, askMsg, okMsg, animStep }
            function hypForm(o) {
                const par = o.param, val = o.value;
                const valTxt = o.valTxt || nl(val);
                const fields = [
                    { type: "text", labelHtml: `${H0}: ${par} =`, numeric: true, width: "w-24" },
                    { type: "choice", labelHtml: `&nbsp;&nbsp;${H1}: ${par}`, options: REL_OPTS },
                    { type: "text", numeric: true, width: "w-24" }
                ];
                if (!o.noAlpha) fields.push({ type: "text", labelHtml: "&nbsp;&nbsp;α =", numeric: true, width: "w-20" });
                const valMsg = (v) => {
                    if (par === "p" && v.v > 1 && Math.abs(v.v / 100 - val) < 1e-9) return `p is een kans: schrijf ${valTxt} in plaats van een percentage.`;
                    if (par === "p" && v.pct && Math.abs(v.v - val) < 1e-9) return `p is een kans: schrijf ${valTxt} in plaats van een percentage.`;
                    return null;
                };
                return {
                    id: o.id || "hyp", phase: "pre", tag: "H₀ / H₁", badge: "hypothesen",
                    promptHtml: o.promptHtml || `Stel de nulhypothese ${H0} en de alternatieve hypothese ${H1} op${o.noAlpha ? "" : " en schrijf het significantieniveau α op"}.`,
                    fields,
                    check: (vals) => {
                        const v0 = h11Num(vals[0]), v1 = h11Num(vals[2]);
                        const m0 = valMsg(v0); if (m0) return { status: "wrong", msg: m0 };
                        if (!Number.isFinite(v0.v)) return { status: "wrong", msg: `Vul bij ${H0} een getal in.` };
                        if (o.valTxt && Math.abs(v0.v - val) < 0.006 && Math.abs(v0.v - val) > 1e-9) return { status: "wrong", msg: `Schrijf de kans exact: ${H0}: ${par} = ${valTxt}.` };
                        if (Math.abs(v0.v - val) > 1e-9) return { status: "wrong", msg: `${H0} klopt niet. In ${H0} staat wat er beweerd wordt of wat er "normaal" is: de waarde die je wilt toetsen.${o.h0Hint ? " " + o.h0Hint : ""}` };
                        const rel = REL_KEYS[+vals[1]];
                        if (rel !== o.side) {
                            return { status: "wrong", msg: `${H1} klopt nog niet. ${H1} is wat je vermoedt of wilt aantonen.${o.relHint ? " " + o.relHint : ""} Onthoud: groter/meer → &gt;, kleiner/minder → &lt;, afwijken/anders → ≠.` };
                        }
                        const m1 = valMsg(v1); if (m1) return { status: "wrong", msg: m1 };
                        if (!Number.isFinite(v1.v)) return { status: "wrong", msg: `Vul ook bij ${H1} het getal in.` };
                        if (Math.abs(v1.v - val) > 1e-9) return { status: "wrong", msg: `In ${H1} staat hetzelfde getal als in ${H0} (${valTxt}); alleen het teken verschilt.` };
                        if (!o.noAlpha) {
                            const a = h11Num(vals[3]);
                            if (!Number.isFinite(a.v)) return { status: "wrong", msg: "Vul bij α het significantieniveau in, bijvoorbeeld 0,05." };
                            if (a.v > 1 && Math.abs(a.v / 100 - o.alpha) < 1e-9) return { status: "wrong", msg: `α is een kans: schrijf ${nl(o.alpha)} in plaats van ${vals[3]}.` };
                            if (Math.abs(a.v - o.alpha) > 1e-9) return { status: "wrong", msg: "α klopt niet. Het significantieniveau staat in de opgave (soms als percentage)." };
                            if (a.pct) return { status: "typo", msg: `Schrijf α als kans: α = ${nl(o.alpha)}.` };
                        }
                        return { status: "ok" };
                    },
                    summaryHtml: () => `${H0}: ${par} = ${valTxt} &nbsp;&nbsp; ${H1}: ${par} ${REL_H[o.side]} ${valTxt}${o.noAlpha ? "" : ` &nbsp;&nbsp; α = ${nl(o.alpha)}`}`,
                    askMsg: o.askMsg || "", okMsg: o.okMsg || "", animStep: o.animStep
                };
            }

            /* ---------- Conclusie in de context ---------- */
            // Drie zinnen: verwerpen, niet verwerpen, en de denkfout "H₀ is aangetoond"
            function conclusionOptions(h1Text, h0Text) {
                const list = [
                    { key: "rej", html: `Er is reden om aan te nemen dat ${h1Text}.` },
                    { key: "not", html: `Er is geen reden om aan te nemen dat ${h1Text}.` },
                    { key: "proof", html: `Het is aangetoond dat ${h0Text}.` }
                ];
                return shuffled(list);
            }
            function conclusionCheck(opt, reject) {
                if (opt.key === "proof") return `Een toets kan ${H0} nooit bewijzen. Als je ${H0} niet verwerpt, zeg je: er is geen reden om aan te nemen dat … (${H1} in woorden).`;
                if (reject && opt.key !== "rej") return `Je verwerpt ${H0}. Kies de conclusie die daarbij hoort: er is wél reden om ${H1} aan te nemen.`;
                if (!reject && opt.key !== "not") return `Je verwerpt ${H0} niet. Dan is er geen reden om ${H1} aan te nemen.`;
                return null;
            }

            /* ---------- Beslissing met de overschrijdingskans ---------- */
            // o: { pval, alpha, two (tweezijdig), h1Text, h0Text, id }
            function decisionForm(o) {
                const pr = nl(roundTo(o.pval, 3), 3);
                const aEff = o.two ? o.alpha / 2 : o.alpha;
                const reject = o.pval <= aEff;
                const cmpOpts = o.two
                    ? [`kleiner dan ½α = ${nl(o.alpha / 2)}`, `groter dan ½α = ${nl(o.alpha / 2)}`, `kleiner dan α = ${nl(o.alpha)}`, `groter dan α = ${nl(o.alpha)}`]
                    : [`kleiner dan α = ${nl(o.alpha)}`, `groter dan α = ${nl(o.alpha)}`];
                const cmpOk = o.two ? (reject ? 0 : 1) : (reject ? 0 : 1);
                const concl = conclusionOptions(o.h1Text, o.h0Text);
                return {
                    id: o.id || "dec", phase: "post", tag: "Besluit", badge: "besluit",
                    promptHtml: `Vergelijk de overschrijdingskans met ${o.two ? "het significantieniveau (let op: tweezijdig)" : "α"}, neem een besluit en trek de conclusie.`,
                    fields: [
                        { type: "choice", labelHtml: `De overschrijdingskans ${pr} is`, options: cmpOpts },
                        { type: "choice", labelHtml: "Dus:", options: [`${H0} verwerpen`, `${H0} niet verwerpen`], br: true },
                        { type: "choice", labelHtml: "Conclusie:", options: concl.map(c => c.html), br: true }
                    ],
                    check: (vals) => {
                        const c = +vals[0];
                        if (o.two && c >= 2) return { status: "wrong", msg: `Bij een tweezijdige toets verdeel je α over beide kanten. Je vergelijkt de overschrijdingskans dus met ½α = ${nl(o.alpha / 2)}.` };
                        if (c !== cmpOk) return { status: "wrong", msg: `Kijk nog eens naar de getallen: ${pr} en ${nl(aEff)}. Welke is groter?` };
                        const r = +vals[1] === 0;
                        if (r !== reject) return { status: "wrong", msg: `Is de overschrijdingskans kleiner dan (of gelijk aan) ${o.two ? "½α" : "α"}, dan verwerp je ${H0}. Is hij groter, dan verwerp je ${H0} niet.` };
                        const m = conclusionCheck(concl[+vals[2]], reject);
                        if (m) return { status: "wrong", msg: m };
                        return { status: "ok" };
                    },
                    summaryHtml: (vals) => `${pr} ${reject ? "&lt;" : "&gt;"} ${o.two ? "½α" : "α"} = ${nl(aEff)}, dus ${H0} ${reject ? "verwerpen" : "niet verwerpen"}. ${concl[+vals[2]].html}`,
                    askMsg: `Vergelijk nu de overschrijdingskans met ${o.two ? "½α" : "α"} en trek de conclusie.`,
                    modelHtml: `${pr} ${reject ? "&lt;" : "&gt;"} ${o.two ? "½α" : "α"} = ${nl(aEff)}, dus ${H0} ${reject ? "verwerpen" : "niet verwerpen"}. ${(concl.find(c => !conclusionCheck(c, reject)) || { html: "" }).html}`,
                    reject, aEff
                };
            }

            /* ---------- Beslissing met het kritieke gebied ---------- */
            // o: { vHtml, side: "lt"|"gt"|"two", g (afgerond) of g1/g2, D, integer, obs, obsHtml, h1Text, h0Text }
            function kgDecisionForm(o) {
                const concl = conclusionOptions(o.h1Text, o.h0Text);
                const inKG = o.side === "gt" ? o.obs >= o.g : o.side === "lt" ? o.obs <= o.g : (o.obs <= o.g1 || o.obs >= o.g2);
                const fields = o.side === "two"
                    ? [{ type: "text", labelHtml: `Kritiek gebied: ${o.vHtml} ≤`, numeric: true, width: "w-24" }, { type: "text", labelHtml: `of ${o.vHtml} ≥`, numeric: true, width: "w-24" }]
                    : [{ type: "choice", labelHtml: `Kritiek gebied: ${o.vHtml}`, options: ["≤", "≥"] }, { type: "text", numeric: true, width: "w-24" }];
                fields.push({ type: "choice", labelHtml: `${o.obsHtml} ligt`, options: ["in het kritieke gebied", "niet in het kritieke gebied"], br: true });
                fields.push({ type: "choice", labelHtml: "Dus:", options: [`${H0} verwerpen`, `${H0} niet verwerpen`], br: true });
                fields.push({ type: "choice", labelHtml: "Conclusie:", options: concl.map(c => c.html), br: true });
                const D = o.D || 0;
                const checkG = (str, exact, name) => {
                    const n = h11Num(str);
                    if (!Number.isFinite(n.v)) return `Vul bij ${name} een getal in.`;
                    if (o.integer) return Math.abs(n.v - exact) < 1e-9 ? null : `De grens ${name} klopt niet. Kijk naar de grens die je net hebt berekend.`;
                    const m = h11Match(n, exact, D);
                    if (m === "bad") return `De grens ${name} klopt niet. Neem de grens over die je net hebt berekend (${D} ${D === 1 ? "decimaal" : "decimalen"}).`;
                    if (m === "round") return `Rond de grens ${name} af op ${D} ${D === 1 ? "decimaal" : "decimalen"}.`;
                    return null;
                };
                const gTxt = (g) => o.integer ? String(g) : nl(roundTo(g, D), D);
                return {
                    id: o.id || "kg", phase: "post", tag: "Besluit", badge: "besluit",
                    promptHtml: "Schrijf het kritieke gebied op, kijk of de waarneming erin ligt, neem een besluit en trek de conclusie.",
                    fields,
                    check: (vals) => {
                        let k = 0;
                        if (o.side === "two") {
                            const e1 = checkG(vals[0], o.g1, "links"); if (e1) return { status: "wrong", msg: e1 };
                            const e2 = checkG(vals[1], o.g2, "rechts"); if (e2) return { status: "wrong", msg: e2 };
                            k = 2;
                        } else {
                            const dir = +vals[0] === 0 ? "lt" : "gt";
                            if (dir !== o.side) return { status: "wrong", msg: `Het kritieke gebied ligt aan de kant van ${H1}: ${o.side === "gt" ? "grote" : "kleine"} waarden. Dus ${o.vHtml} ${o.side === "gt" ? "≥" : "≤"} …` };
                            const e = checkG(vals[1], o.g, "g"); if (e) return { status: "wrong", msg: e };
                            k = 2;
                        }
                        if ((+vals[k] === 0) !== inKG) return { status: "wrong", msg: `Kijk nog eens: ligt ${o.obsHtml} in het kritieke gebied? Vergelijk de waarneming met de grens${o.side === "two" ? "en" : ""}.` };
                        if ((+vals[k + 1] === 0) !== inKG) return { status: "wrong", msg: `Ligt de waarneming in het kritieke gebied, dan verwerp je ${H0}. Ligt hij erbuiten, dan verwerp je ${H0} niet.` };
                        const m = conclusionCheck(concl[+vals[k + 2]], inKG);
                        if (m) return { status: "wrong", msg: m };
                        return { status: "ok" };
                    },
                    summaryHtml: (vals) => {
                        const kgTxt = o.side === "two" ? `${o.vHtml} ≤ ${gTxt(o.g1)} of ${o.vHtml} ≥ ${gTxt(o.g2)}` : `${o.vHtml} ${o.side === "gt" ? "≥" : "≤"} ${gTxt(o.g)}`;
                        const k = 2;
                        return `Kritiek gebied: ${kgTxt}. ${o.obsHtml} ligt ${inKG ? "erin" : "er niet in"}, dus ${H0} ${inKG ? "verwerpen" : "niet verwerpen"}. ${concl[+vals[k + 2]].html}`;
                    },
                    askMsg: "Schrijf nu het kritieke gebied op en neem een besluit.",
                    modelHtml: `Kritiek gebied: ${o.side === "two" ? `${o.vHtml} ≤ ${gTxt(o.g1)} of ${o.vHtml} ≥ ${gTxt(o.g2)}` : `${o.vHtml} ${o.side === "gt" ? "≥" : "≤"} ${gTxt(o.g)}`}. ${o.obsHtml} ligt ${inKG ? "erin" : "er niet in"}, dus ${H0} ${inKG ? "verwerpen" : "niet verwerpen"}. ${(concl.find(c => !conclusionCheck(c, inKG)) || { html: "" }).html}`,
                    inKG
                };
            }

            /* ---------- Kansnotatie met de juiste letter (X̄, S of X) ---------- */
            function h11LetterCheck(raw, P) {
                const src = (raw || "").trim().replace(/(?:=|\\approx|≈)\s*$/, "").trim();
                try {
                    const parts = parseChain(src);
                    const a = parts[0].ast;
                    if (a.op === "prob" && a.event && a.event.v && P.probVar && a.event.v !== P.probVar) {
                        const wrong = a.event.v;
                        const want = P.probVar === "X̄" ? "X̄ (het steekproefgemiddelde, knop X̄)" : P.probVar === "S" ? "S (de som)" : "X";
                        return { status: "warning", msg: `Let op de letter: het gaat hier om ${want}, niet om ${wrong}. Schrijf ${P.notationHtml || P.eqHtml}` };
                    }
                } catch (e) {}
                return null;
            }
            function h11NotationStep(raw, P, q) {
                return h11LetterCheck(raw, P) || checkNotationStep(raw, P, q);
            }

            // Parameters op de NumWorks bij een normale verdeling met de wortel-n-wet
            // o: { mu, sd, sigma1, n, kind: "mean"|"sum"|"single", muWrong: [{v,msg}], nextMsg, askExtra }
            function wnParamSpec(o) {
                const name = o.kind === "mean" ? `σ(${XB})` : o.kind === "sum" ? "σ(S)" : "σ";
                return {
                    fields: [{ label: "μ", labelHtml: "μ" }, { label: "σ", labelHtml: "σ" }],
                    askMsg: `Goed opgeschreven! Vul nu de parameters in die je op de NumWorks gebruikt: μ = … en σ = …${o.kind === "mean" ? ` (gebruik ${name} = σ/√n)` : o.kind === "sum" ? " (gebruik σ(S) = σ · √n)" : ""}`,
                    nextMsg: o.nextMsg,
                    check: (vals) => {
                        const mv = h11Num(vals[0]), sv = h11Num(vals[1]);
                        if (!Number.isFinite(mv.v)) return { status: "wrong", msg: "Vul bij μ een getal in." };
                        if (!Number.isFinite(sv.v)) return { status: "wrong", msg: "Vul bij σ een getal in (een breuk met √ mag ook, bijvoorbeeld 12/√36)." };
                        if (Math.abs(mv.v - o.mu) > 1e-6) {
                            const w = (o.muWrong || []).find(x => Math.abs(x.v - mv.v) < 1e-6);
                            if (w) return { status: "wrong", msg: w.msg };
                            if (Math.abs(mv.v - o.sd) < 1e-6 && Math.abs(sv.v - o.mu) < 1e-6) return { status: "wrong", msg: "Je hebt μ en σ omgewisseld." };
                            return { status: "wrong", msg: o.kind === "sum" ? `μ klopt niet. Voor de som geldt E(S) = n · μ.` : `μ klopt niet. Kijk nog eens in de opgave${o.muHint ? ": " + o.muHint : ""}.` };
                        }
                        const m = h11Match(sv, o.sd, 2);
                        if (m === "ok") {
                            if (sv.plain && Math.abs(sv.v - o.sd) > 1e-9) return { status: "typo", msg: `Reken op de NumWorks liever met de exacte waarde (${o.exactTxt || "zonder afronden"}).` };
                            return { status: "ok" };
                        }
                        if (m === "round") return { status: "wrong", msg: `Rond σ niet zo grof af. Gebruik minstens 2 decimalen of de exacte waarde (${o.exactTxt || ""}).` };
                        if (o.kind !== "single" && Math.abs(sv.v - o.sigma1) < 1e-6) return { status: "wrong", msg: o.kind === "mean" ? `Je gebruikt σ van één waarneming. Voor het gemiddelde van n = ${o.n} geldt de wortel-n-wet: ${name} = σ/√n.` : `Je gebruikt σ van één waarneming. Voor de som van n = ${o.n} geldt de wortel-n-wet: σ(S) = σ · √n.` };
                        if (o.kind === "mean" && Math.abs(sv.v - o.sigma1 * Math.sqrt(o.n)) < 1e-6) return { status: "wrong", msg: `Dat is σ van de som. Voor het gemiddelde deel je door √n: ${name} = σ/√n.` };
                        if (o.kind === "sum" && Math.abs(sv.v - o.sigma1 / Math.sqrt(o.n)) < 1e-6) return { status: "wrong", msg: "Dat is σ van het gemiddelde. Voor de som vermenigvuldig je met √n: σ(S) = σ · √n." };
                        if (Math.abs(sv.v - o.sigma1 / o.n) < 1e-6 || Math.abs(sv.v - o.sigma1 * o.n) < 1e-6) return { status: "wrong", msg: "Let op de wortel: bij de wortel-n-wet gebruik je √n, niet n." };
                        return { status: "wrong", msg: `σ klopt niet.${o.kind === "single" ? " σ is de standaardafwijking uit de opgave." : ` Gebruik de wortel-n-wet: ${name} = ${o.kind === "mean" ? "σ/√n" : "σ · √n"}.`}` };
                    }
                };
            }

            // Invulrij: eerst zelf de wortel-n-wet opschrijven, daarna pas op de NumWorks invullen
            // o: { kind: "mean"|"sum", mu, sd (σ van één waarneming), n, underH0, askMsg, animStep }
            function wnForm(o) {
                const VH = o.kind === "sum" ? VS : XB;
                const eLab = `E(${VH})`, sLab = `σ(${VH})`;
                const E = o.kind === "sum" ? o.n * o.mu : o.mu;
                const S = o.kind === "sum" ? o.sd * Math.sqrt(o.n) : o.sd / Math.sqrt(o.n);
                const exact = o.kind === "sum" ? `${nl(o.sd)} · √${o.n}` : `${nl(o.sd)}/√${o.n}`;
                const nice = Math.abs(S - roundTo(S, 4)) < 1e-9;
                const sTxt = nice ? nl(S) : `${exact} ≈ ${nl(roundTo(S, 2), 2)}`;
                const eRule = o.kind === "sum" ? `n · μ = ${o.n} · ${nl(o.mu)}` : "μ";
                const sRule = o.kind === "sum" ? "σ · √n" : "σ/√n";
                const line = `${eLab} = ${eRule}${o.kind === "sum" ? " = " + nl(E) : " = " + nl(E)} &nbsp;&nbsp; ${sLab} = ${sRule} = ${exact}${nice ? " = " + nl(S) : " ≈ " + nl(roundTo(S, 2), 2)}`;
                return {
                    id: "wn", phase: "pre", tag: "√n-wet", badge: "wortel-n-wet",
                    promptHtml: `Pas eerst de wortel-n-wet toe${o.underH0 ? ` (onder ${H0})` : ""}: schrijf ${eLab} en ${sLab} op. Een exacte vorm mag (bijvoorbeeld ${o.kind === "sum" ? "5√10" : "12/√36"}), anders rond je σ af op 2 decimalen.`,
                    fields: [{ type: "text", labelHtml: `${eLab} =`, numeric: true, width: "w-28" }, { type: "text", labelHtml: `&nbsp;&nbsp;${sLab} =`, numeric: true, width: "w-32" }],
                    check: (vals) => {
                        const e = h11Num(vals[0]), sv = h11Num(vals[1]);
                        if (!Number.isFinite(e.v)) return { status: "wrong", msg: `Vul bij ${eLab} een getal in.` };
                        if (Math.abs(e.v - E) > 1e-6) {
                            if (o.kind === "sum" && Math.abs(e.v - o.mu) < 1e-6) return { status: "wrong", msg: `Voor de som van n = ${o.n} waarden geldt ${eLab} = n · μ = ${o.n} · ${nl(o.mu)}.` };
                            if (o.kind === "mean" && Math.abs(e.v - o.mu * o.n) < 1e-6) return { status: "wrong", msg: `Dat is de verwachting van de som. Voor het gemiddelde geldt ${eLab} = μ.` };
                            return { status: "wrong", msg: `${eLab} klopt niet. ${o.kind === "sum" ? `${eLab} = n · μ.` : `${eLab} = μ${o.underH0 ? ` uit ${H0}` : ""}.`}` };
                        }
                        if (!Number.isFinite(sv.v)) return { status: "wrong", msg: `Vul bij ${sLab} een getal in (${exact} mag ook).` };
                        const m = h11Match(sv, S, 2);
                        if (m === "round") return { status: "wrong", msg: `${sLab} komt niet mooi uit: rond af op minstens 2 decimalen of schrijf ${exact}.` };
                        if (m === "bad") {
                            const near = (v) => Math.abs(sv.v - v) < 0.006;
                            if (near(o.sd)) return { status: "wrong", msg: o.kind === "sum" ? `Dat is σ van één waarneming. Voor de som geldt ${sLab} = σ · √n.` : `Dat is σ van één waarneming. Een gemiddelde spreidt minder: ${sLab} = σ/√n.` };
                            if (o.kind === "mean" && near(o.sd / o.n)) return { status: "wrong", msg: `Let op de wortel: ${sLab} = σ/√n, niet σ/n.` };
                            if (o.kind === "mean" && near(o.sd * Math.sqrt(o.n))) return { status: "wrong", msg: `Dat is σ van de som. Voor het gemiddelde deel je door √n: ${sLab} = σ/√n.` };
                            if (o.kind === "sum" && near(o.sd * o.n)) return { status: "wrong", msg: `Let op de wortel: ${sLab} = σ · √n, niet σ · n.` };
                            if (o.kind === "sum" && near(o.sd / Math.sqrt(o.n))) return { status: "wrong", msg: `Dat is σ van het gemiddelde. Voor de som geldt ${sLab} = σ · √n.` };
                            return { status: "wrong", msg: `${sLab} klopt niet. Gebruik de wortel-n-wet: ${sLab} = ${sRule}.` };
                        }
                        return { status: "ok" };
                    },
                    summaryHtml: () => line,
                    askMsg: o.askMsg || "", animStep: o.animStep,
                    line, E, S, sTxt
                };
            }

            /* =================================================================
               NORMALE TOETS (§11.2 en §11.3)
               spec: { method: "p"|"kg", mean: bool, mu0, sigma, n, side: "lt"|"gt"|"ne", alpha, obs, story, D, alphaPct }
               ================================================================= */
            const NT_STORIES = [
                { icon: "🍬", what: "pakken suiker", unit: "gram", mus: [1000], sigmas: [4, 5, 6], ns: [16, 25, 36], step: 0.1, single: true,
                  claim: (m) => `Een fabrikant beweert dat zijn pakken suiker gemiddeld ${nl(m)} gram wegen. Het gewicht is normaal verdeeld met σ = `,
                  susp: { gt: "Een controleur vermoedt dat de machine de pakken gemiddeld te zwaar vult.", lt: "De consumentenbond vermoedt dat de pakken gemiddeld minder wegen.", ne: "Een controleur wil weten of het gemiddelde gewicht afwijkt van wat de fabrikant beweert." },
                  h1: { gt: m => `de pakken gemiddeld meer dan ${nl(m)} gram wegen`, lt: m => `de pakken gemiddeld minder dan ${nl(m)} gram wegen`, ne: m => `het gemiddelde gewicht afwijkt van ${nl(m)} gram` },
                  h0: m => `de pakken gemiddeld ${nl(m)} gram wegen`,
                  obsMean: (n, v) => `In een steekproef van ${n} pakken is het gemiddelde gewicht ${nl(v)} gram.`,
                  obsOne: (v) => `Een willekeurig gekozen pak weegt ${nl(v)} gram.`,
                  meanLabel: "het gemiddelde gewicht van", oneLabel: "het gewicht van",
                  groups: [["gewicht", "gewichten", "massa", "zwaarte", "weegt", "wegen"]] },
                { icon: "🔋", what: "batterijen", unit: "uur", mus: [40, 50], sigmas: [3, 4, 5], ns: [25, 36, 49], step: 0.1, single: true,
                  claim: (m) => `Volgens de fabrikant gaan zijn batterijen gemiddeld ${nl(m)} uur mee. De levensduur is normaal verdeeld met σ = `,
                  susp: { gt: "De fabrikant heeft de batterij verbeterd en wil aantonen dat ze nu gemiddeld langer meegaan.", lt: "Een klant vermoedt dat de batterijen gemiddeld korter meegaan.", ne: "Een testbureau onderzoekt of de gemiddelde levensduur afwijkt van wat de fabrikant zegt." },
                  h1: { gt: m => `de batterijen gemiddeld langer dan ${nl(m)} uur meegaan`, lt: m => `de batterijen gemiddeld korter dan ${nl(m)} uur meegaan`, ne: m => `de gemiddelde levensduur afwijkt van ${nl(m)} uur` },
                  h0: m => `de batterijen gemiddeld ${nl(m)} uur meegaan`,
                  obsMean: (n, v) => `Van ${n} batterijen is de gemiddelde levensduur ${nl(v)} uur.`,
                  obsOne: (v) => `Een willekeurig gekozen batterij gaat ${nl(v)} uur mee.`,
                  meanLabel: "de gemiddelde levensduur van", oneLabel: "de levensduur van",
                  groups: [["levensduur", "levensduren", "duur", "meegaan", "gaat", "uur", "uren", "tijd"]] },
                { icon: "🥤", what: "flessen frisdrank", unit: "ml", mus: [1500], sigmas: [8, 10, 12], ns: [16, 25, 64], step: 0.1, single: true,
                  claim: (m) => `Op flessen frisdrank staat dat er gemiddeld ${nl(m)} ml in zit. De inhoud is normaal verdeeld met σ = `,
                  susp: { gt: "De bottelaar vermoedt dat de vulmachine gemiddeld te veel in de flessen doet.", lt: "Een consumentenprogramma vermoedt dat er gemiddeld te weinig in de flessen zit.", ne: "De kwaliteitsdienst controleert of de gemiddelde inhoud afwijkt van wat er op de fles staat." },
                  h1: { gt: m => `er gemiddeld meer dan ${nl(m)} ml in een fles zit`, lt: m => `er gemiddeld minder dan ${nl(m)} ml in een fles zit`, ne: m => `de gemiddelde inhoud afwijkt van ${nl(m)} ml` },
                  h0: m => `er gemiddeld ${nl(m)} ml in een fles zit`,
                  obsMean: (n, v) => `In een steekproef van ${n} flessen zit gemiddeld ${nl(v)} ml.`,
                  obsOne: (v) => `In een willekeurig gekozen fles zit ${nl(v)} ml.`,
                  meanLabel: "de gemiddelde inhoud van", oneLabel: "de inhoud van",
                  groups: [["inhoud", "inhouden", "hoeveelheid", "volume", "ml", "frisdrank"]] },
                { icon: "🧠", what: "leerlingen", unit: "punten", mus: [100], sigmas: [15], ns: [25, 36, 100], step: 0.1, single: false,
                  claim: () => `De scores op een landelijke test zijn normaal verdeeld met μ = 100 en σ = `,
                  susp: { gt: "Een school vermoedt dat haar leerlingen gemiddeld hoger scoren dan het landelijk gemiddelde.", lt: "Een onderzoeker vermoedt dat leerlingen die weinig slapen gemiddeld lager scoren.", ne: "Een onderzoeker wil weten of leerlingen uit één regio gemiddeld anders scoren dan landelijk." },
                  h1: { gt: m => `de leerlingen van deze school gemiddeld hoger scoren dan ${nl(m)}`, lt: m => `deze leerlingen gemiddeld lager scoren dan ${nl(m)}`, ne: m => `deze leerlingen gemiddeld anders scoren dan ${nl(m)}` },
                  h0: m => `deze leerlingen gemiddeld ${nl(m)} scoren`,
                  obsMean: (n, v) => `Van ${n} van deze leerlingen is de gemiddelde score ${nl(v)}.`,
                  meanLabel: "de gemiddelde score van", oneLabel: "de score van",
                  groups: [["score", "scores", "testscore", "punten", "resultaat", "uitslag", "iq"]] },
                { icon: "🚌", what: "busritten", unit: "minuten", mus: [30, 35], sigmas: [3, 4], ns: [16, 25, 36], step: 0.1, single: true,
                  claim: (m) => `Volgens de dienstregeling duurt een busrit gemiddeld ${nl(m)} minuten. De reistijd is normaal verdeeld met σ = `,
                  susp: { gt: "Reizigers klagen dat de rit sinds de wegwerkzaamheden gemiddeld langer duurt.", lt: "Door een nieuwe busbaan zou de rit gemiddeld korter moeten duren.", ne: "Het busbedrijf wil weten of de gemiddelde reistijd afwijkt van de dienstregeling." },
                  h1: { gt: m => `een rit gemiddeld langer dan ${nl(m)} minuten duurt`, lt: m => `een rit gemiddeld korter dan ${nl(m)} minuten duurt`, ne: m => `de gemiddelde reistijd afwijkt van ${nl(m)} minuten` },
                  h0: m => `een rit gemiddeld ${nl(m)} minuten duurt`,
                  obsMean: (n, v) => `Van ${n} ritten is de gemiddelde reistijd ${nl(v)} minuten.`,
                  obsOne: (v) => `Een willekeurige rit duurt ${nl(v)} minuten.`,
                  meanLabel: "de gemiddelde reistijd van", oneLabel: "de reistijd van",
                  groups: [["reistijd", "reistijden", "tijd", "duur", "ritduur", "minuten", "rit", "ritten"]] }
            ];

            function ntSideWord(side) { return side === "gt" ? "rechtszijdig" : side === "lt" ? "linkszijdig" : "tweezijdig"; }

            function buildNormToets(category, spec) {
                const { method, mean, mu0, sigma, n, side, alpha, obs } = spec;
                const story = spec.story || null;
                const sd = mean ? sigma / Math.sqrt(n) : sigma;
                const V = mean ? "X̄" : "X", VH = mean ? XB : VX;
                const two = side === "ne";
                const aEff = two ? alpha / 2 : alpha;
                const upper = side === "gt" || (two && obs > mu0);      // kant van de overschrijdingskans
                const D = spec.D !== undefined ? spec.D : (sd < 1 ? 2 : 1);
                const obsHtml = mean ? `${xbar} = ${nl(obs)}` : `<span class="math-var">x</span> = ${nl(obs)}`;
                const alphaTxt = spec.alphaPct ? `${nl(roundTo(alpha * 100, 4))}%` : nl(alpha);
                const sdExact = mean ? `${nl(sigma)}/√${n}` : nl(sigma);
                const sdTxt = mean ? (Math.abs(sd - roundTo(sd, 4)) < 1e-9 ? nl(sd) : `${sdExact} ≈ ${nl(roundTo(sd, 4))}`) : nl(sigma);
                const h1Text = story ? story.h1[side](mu0) : `μ ${side === "gt" ? "groter is dan" : side === "lt" ? "kleiner is dan" : "afwijkt van"} ${nl(mu0)}`;
                const h0Text = story ? story.h0(mu0) : `μ = ${nl(mu0)}`;
                const lab = method === "kg" ? "kritiek gebied" : "overschrijdingskans";

                // Tekst van de opgave
                let storyHtml;
                const alphaSentence = spec.alphaPct ? `Toets met een significantieniveau van ${alphaTxt}.` : `Neem α = ${alphaTxt}.`;
                const task = method === "kg"
                    ? `<strong>Bereken het kritieke gebied en voer de toets uit.</strong>`
                    : `<strong>Voer de toets uit met de overschrijdingskans.</strong>`;
                if (story) {
                    const obsS = mean ? story.obsMean(n, obs) : story.obsOne(obs);
                    storyHtml = `${story.claim(mu0)}${nl(sigma)} ${story.unit === "punten" ? "" : story.unit}. ${story.susp[side]} ${obsS} ${alphaSentence} ${task}`;
                } else {
                    const hTxt = `Toets ${H0}: μ = ${nl(mu0)} tegen ${H1}: μ ${REL_H[side]} ${nl(mu0)}.`;
                    storyHtml = `${VX} is normaal verdeeld met σ = ${nl(sigma)}. ${hTxt} ${mean ? `Een steekproef van n = ${n} geeft ${obsHtml}.` : `Een waarneming geeft ${obsHtml}.`} ${alphaSentence} ${task}`;
                }
                const label = story ? `${story.icon} ${story.what}: ${lab}${two ? " (tweezijdig)" : ""}` : `μ₀ = ${nl(mu0)}, ${mean ? "n = " + n + ", " : ""}${H1}: μ ${REL_H[side]} ${nl(mu0)}: ${lab}`;

                const P = {
                    category, method, mean, mu0, sigma, n, side, alpha, obs, story, sd, V, two, aEff, upper, D,
                    probVar: V, decimals: method === "kg" ? D : 3,
                    label, storyHtml, equationLatex: "\\text{Toets}",
                    btnHtml: story ? `${story.icon} ${story.what}: ${lab}` : `μ = ${nl(mu0)}, ${H1}: μ ${REL_H[side]} ${nl(mu0)}${mean ? ", n = " + n : ""}`,
                    obsHtml, h1Text, h0Text, sdTxt
                };

                // Invulrijen: (verhaal) wat is X̄ / X, dan hypothesen
                P.forms = [];
                if (story) {
                    const lab = mean ? story.meanLabel : story.oneLabel;
                    P.forms.push({
                        id: "xdef", phase: "pre", tag: V, badge: `${V} benoemd`,
                        promptHtml: `Schrijf eerst op wat ${VH} is${mean ? " (het steekproefgemiddelde van …)" : ""}.`,
                        modelHtml: `${VH} is ${lab} ${mean ? "de " + n + " " + story.what : "een van de " + story.what}`,
                        fields: [{ type: "text", labelHtml: `${VH} is`, width: "flex-1 min-w-[200px]", placeholder: mean ? "het gemiddelde …" : "het/de …" }],
                        check: (vals) => {
                            const r = h11TextCheck(vals[0], { groups: [story.groups[0]], strip: /^((x|s)\s+is\s+)?/, emptyMsg: `Vul in wat ${V} is.`,
                                wrongMsg: `Waar gaat het om? Schrijf bijvoorbeeld: ${VH} is ${lab} ${mean ? "de " + n + " " + story.what : "een van de " + story.what}.` });
                            if (r.status !== "wrong" && mean && !/gemiddel/i.test(vals[0])) return { status: "wrong", msg: `${VH} is een gemiddelde: schrijf ${VH} is ${lab} …` };
                            return r;
                        },
                        summaryHtml: (vals) => `${VH} is ${String(vals[0]).replace(/[<>&]/g, "").replace(/^\s*((x̄|x)\s+is\s+)/i, "")}`,
                        askMsg: "Stel nu de hypothesen op."
                    });
                }
                P.forms.push(hypForm({
                    param: "μ", value: mu0, side, alpha,
                    relHint: story ? `Lees nog eens wat er vermoed of onderzocht wordt: "${story.susp[side]}"` : "",
                    askMsg: method === "kg"
                        ? `Stel nu de vergelijking op voor de grens g van het kritieke gebied, bijvoorbeeld ${upper || side === "gt" ? `P(${VH} ≥ <span class="math-var">g</span>)` : `P(${VH} ≤ <span class="math-var">g</span>)`} = ${nl(aEff)}.`
                        : `Schrijf nu de overschrijdingskans op als kansnotatie, zonder antwoord. De overschrijdingskans is de kans op ${obsHtml} of nog ${upper ? "groter" : "kleiner"}.`,
                    animStep: 1
                }));
                if (two && method === "kg") P.forms[P.forms.length - 1].askMsg = `Tweezijdig: het kritieke gebied ligt aan beide kanten, met ½α = ${nl(aEff)} per kant. Begin met de linkergrens: P(${VH} ≤ <span class="math-var">g</span>) = ${nl(aEff)}.`;
                let wnLines = [];
                if (mean) {
                    const hf = P.forms[P.forms.length - 1];
                    const wf = wnForm({ kind: "mean", mu: mu0, sd: sigma, n, underH0: true, askMsg: hf.askMsg, animStep: 1 });
                    hf.askMsg = `Pas nu de wortel-n-wet toe: schrijf ${"E(" + XB + ")"} en ${"σ(" + XB + ")"} op, voordat je iets op de NumWorks invult.`;
                    P.forms.push(wf);
                    wnLines = [wf.line];
                }

                const nwKindTxt = upper ? "P(X ≥ a)" : "P(X ≤ a)";
                const hypLine = `${H0}: μ = ${nl(mu0)} &nbsp; ${H1}: μ ${REL_H[side]} ${nl(mu0)} &nbsp; α = ${nl(alpha)}`;
                const distLine = `Onder ${H0}: ${VH} is <strong>normaal</strong> verdeeld met μ = ${nl(mu0)} en σ${mean ? `(${XB})` : ""} = ${sdTxt}`;
                // Zolang de wortel-n-wet-rij niet is ingevuld: σ(X̄) niet verklappen in tussenstappen en uitleg
                const hideWn = (Q) => {
                    if (!mean) return Q;
                    Q.paramsKnownAfter = "wn";
                    Q.bannersNoParams = [null, [hypLine, `E(${XB}) = ? &nbsp; σ(${XB}) = ? <span style="color:var(--text-soft)">(wortel-n-wet: schrijf je eerst zelf op)</span>`], null, null];
                    Q.explanations = Q.explanations.slice();
                    Q.explanations[1] = Object.assign({}, Q.explanations[1], { noParamsBody: `${hypLine}. Onder ${H0} is ${XB} normaal verdeeld. Bereken nu zelf met de wortel-n-wet E(${XB}) en σ(${XB}).` });
                    return Q;
                };

                if (method === "p") {
                    const pval = upper ? 1 - normCdf(obs, mu0, sd) : normCdf(obs, mu0, sd);
                    const notH = `P(${VH} ${upper ? "≥" : "≤"} ${nl(obs)})`;
                    const rounded = nl(roundTo(pval, 3), 3);
                    Object.assign(P, {
                        target: pval, pval, rounded, notationHtml: notH, nwHtml: notH,
                        ev: { type: upper ? "gt" : "lt", a: obs },
                        ctx: { dist: { type: "norm" }, vars: { "μ": mu0, "σ": sd } }
                    });
                    const wrongs = [];
                    const addW = (v, msg) => { if (Number.isFinite(v) && Math.abs(v - pval) > 1e-6) wrongs.push({ value: v, msg }); };
                    addW(1 - pval, `Je hebt de verkeerde kant berekend. De overschrijdingskans is de kans op ${obsHtml} of nog ${upper ? "groter" : "kleiner"} (in de richting van ${H1}).`);
                    if (mean) {
                        const p1 = upper ? 1 - normCdf(obs, mu0, sigma) : normCdf(obs, mu0, sigma);
                        addW(p1, `Je rekent met σ = ${nl(sigma)} van één waarneming. Voor het gemiddelde gebruik je σ(${XB}) = σ/√n = ${sdTxt}.`);
                    }
                    P.eventHint = (v) => {
                        const w = wrongs.find(x => Math.abs(x.value - v) < 1e-6);
                        return (w ? w.msg + " " : "") + `De overschrijdingskans is ${notH}.`;
                    };
                    P.valueHint = (v, tol) => { const w = wrongs.find(x => Math.abs(x.value - v) <= Math.max(tol, 1e-9)); return w ? w.msg : ""; };
                    P.isNwReady = (ast) => {
                        if (containsNode(ast, nd => nd.op === "func")) return true;
                        if (ast.op !== "prob") return false;
                        const e = ast.event;
                        return !e.eq && (!e.lo || e.loIncl) && (!e.hi || e.hiIncl);
                    };
                    P.nwNeededMsg = `Goed! Op de NumWorks gebruik je ≤ of ≥. Schrijf die vorm erachter: … = ${notH} =`;
                    P.paramSpec = wnParamSpec({
                        mu: mu0, sd, sigma1: sigma, n, kind: mean ? "mean" : "single", exactTxt: sdExact,
                        muWrong: [{ v: obs, msg: `μ is de waarde uit ${H0} (μ = ${nl(mu0)}). Je rekent "onder ${H0}". De waarneming ${nl(obs)} is de grens.` }],
                        nextMsg: `Bekijk nu in het animatiescherm hoe je dit invult op de NumWorks. Schrijf daarna de overschrijdingskans op: ${notH} ≈ … (3 decimalen).`
                    });
                    const dec = decisionForm({ pval, alpha, two, h1Text, h0Text });
                    P.forms.push(dec);
                    P.reject = dec.reject;
                    P.answerMsg = `Goed, de overschrijdingskans is ${rounded}.`;
                    P.notebook = [hypLine, ...wnLines, distLine, `${notH} ≈ ${rounded}`,
                        `${rounded} ${dec.reject ? "&lt;" : "&gt;"} ${two ? "½α = " + nl(aEff) : "α = " + nl(alpha)}, dus ${H0} ${dec.reject ? "verwerpen" : "niet verwerpen"}.`,
                        `Conclusie: er is ${dec.reject ? "" : "geen "}reden om aan te nemen dat ${h1Text}.`];
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: (story ? `Lees wat er beweerd wordt (${H0}) en wat er vermoed wordt (${H1}).` : `Gegeven zijn ${H0}, ${H1} en de waarneming.`) + ` Waarneming: ${obsHtml}. Significantieniveau: ${spec.alphaPct ? alphaTxt : "α = " + alphaTxt}.`, rule: "Een toets: ga uit van H₀ en kijk of de waarneming onder H₀ erg onwaarschijnlijk is." },
                        { title: "Stap 2: Hypothesen", body: `${hypLine}. Dit is een ${ntSideWord(side)}e toets. Onder ${H0} is ${VH} normaal verdeeld met μ = ${nl(mu0)} en σ${mean ? `(${XB}) = σ/√n = ${sdTxt}` : " = " + nl(sigma)}.`, rule: mean ? "Wortel-n-wet: σ(X̄) = σ/√n." : "H₀ bevat altijd het =-teken; H₁ is het vermoeden." },
                        { title: "Stap 3: Overschrijdingskans", body: `De overschrijdingskans is de kans op ${obsHtml} of nog ${upper ? "groter" : "kleiner"}, onder ${H0}: ${notH}.${two ? " Tweezijdig: kijk aan de kant waar de waarneming ligt." : ""}`, rule: "Overschrijdingskans: de kans op de waarneming of nog extremer, in de richting van H₁." },
                        { title: "Stap 4: NumWorks & besluit", body: `Kansrekenen-app → Normale verdeling → μ = ${pt(mu0)}, σ = ${mean ? pt(sigma) + "/√" + n : pt(sigma)} → Volgende → ${nwKindTxt} met ${pt(obs)}. Uitkomst ${String(+pval.toPrecision(7))}, dus ${notH} ≈ <strong>${rounded}</strong>. ${rounded} ${dec.reject ? "&lt;" : "&gt;"} ${two ? "½α" : "α"} = ${nl(aEff)}, dus ${H0} ${dec.reject ? "verwerpen" : "niet verwerpen"}.`,
                          hiddenBody: `Kansrekenen-app → Normale verdeling → μ = ${pt(mu0)}, σ = ${mean ? pt(sigma) + "/√" + n : pt(sigma)} → Volgende. Kies zelf het juiste symbool, vul de waarneming in en schrijf de overschrijdingskans op (3 decimalen).`,
                          valueBody: `De NumWorks geeft ${String(+pval.toPrecision(7))}. Rond zelf af op 3 decimalen en schrijf op: ${notH} ≈ …`,
                          rule: `Overschrijdingskans ≤ ${two ? "½α" : "α"} → H₀ verwerpen; groter → H₀ niet verwerpen.` }
                    ];
                    P.banners = [
                        [],
                        [hypLine, ...wnLines, distLine],
                        [`Overschrijdingskans: <strong>${notH}</strong>`, `kans op ${obsHtml} of nog ${upper ? "groter" : "kleiner"}`],
                        [`NumWorks: ${notH} = ${String(+pval.toPrecision(7))}`, `<strong style="color: var(--emerald-dark);">${notH} ≈ ${rounded}</strong>`, `${rounded} ${dec.reject ? "&lt;" : "&gt;"} ${two ? "½α" : "α"} = ${nl(aEff)} → ${H0} ${dec.reject ? "verwerpen" : "niet verwerpen"}`]
                    ];
                    P.bannersHidden = [null, null, null, [`Kansrekenen-app → Normale verdeling: μ = ${pt(mu0)}, σ = ${mean ? pt(sigma) + "/√" + n : pt(sigma)} → Volgende`, `Kies nu zelf het symbool en vul de waarneming in`, `Schrijf zelf op: ${notH} ≈ … (3 decimalen)`]];
                    P.bannersValue = [null, null, null, [`NumWorks: ${notH} = ${String(+pval.toPrecision(7))}`, `Rond nu zelf af en schrijf op: ${notH} ≈ … (3 decimalen)`]];
                } else {
                    // Kritiek gebied: P(X̄ ≥ g) = α (rechts), P(X̄ ≤ g) = α (links), tweezijdig in twee delen
                    const mk = (sideK, part) => buildNTGrens(P, sideK, part);
                    if (two) {
                        const P1 = mk("lt", 1), P2 = mk("gt", 2);
                        const kgf = kgDecisionForm({ vHtml: VH, side: "two", g1: P1.trueU, g2: P2.trueU, D, obs, obsHtml, h1Text, h0Text });
                        P2.forms = [kgf];
                        P2.notebook = [`P(${VH} ≥ <span class="math-var">g</span>) = ${nl(aEff)} geeft <span class="math-var">g</span> ≈ ${P2.ans}`,
                            `Kritiek gebied: ${VH} ≤ ${P1.ans} of ${VH} ≥ ${P2.ans}`,
                            `${obsHtml} ligt ${kgf.inKG ? "in" : "niet in"} het kritieke gebied, dus ${H0} ${kgf.inKG ? "verwerpen" : "niet verwerpen"}.`,
                            `Conclusie: er is ${kgf.inKG ? "" : "geen "}reden om aan te nemen dat ${h1Text}.`];
                        P2.answerMsg = `Goed, de rechtergrens is ${P2.ans}.`;
                        P1.nextStage = P2;
                        P1.forms = P.forms;
                        P1.notebook = [hypLine, ...wnLines, distLine, `P(${VH} ≤ <span class="math-var">g</span>) = ${nl(aEff)} geeft <span class="math-var">g</span> ≈ ${P1.ans}`];
                        P1.reject = kgf.inKG; P2.reject = kgf.inKG;
                        return hideWn(P1);
                    }
                    const PG = mk(side, 0);
                    const kgf = kgDecisionForm({ vHtml: VH, side, g: PG.trueU, D, obs, obsHtml, h1Text, h0Text });
                    PG.forms = P.forms.concat([kgf]);
                    PG.reject = kgf.inKG;
                    PG.answerMsg = `Goed, de grens van het kritieke gebied is ${PG.ans}.`;
                    PG.notebook = [hypLine, ...wnLines, distLine, `P(${VH} ${side === "gt" ? "≥" : "≤"} <span class="math-var">g</span>) = ${nl(alpha)} geeft <span class="math-var">g</span> ≈ ${PG.ans}`,
                        `Kritiek gebied: ${VH} ${side === "gt" ? "≥" : "≤"} ${PG.ans}`,
                        `${obsHtml} ligt ${kgf.inKG ? "in" : "niet in"} het kritieke gebied, dus ${H0} ${kgf.inKG ? "verwerpen" : "niet verwerpen"}.`,
                        `Conclusie: er is ${kgf.inKG ? "" : "geen "}reden om aan te nemen dat ${h1Text}.`];
                    return hideWn(PG);
                }
                return hideWn(P);
            }

            // Eén grens van het kritieke gebied (normaal). part: 0 = eenzijdig, 1 = linkergrens, 2 = rechtergrens
            function buildNTGrens(B, sideK, part) {
                const { mu0, sd, sigma, n, mean, aEff, D, V, two } = B;
                const VH = mean ? XB : VX;
                const leftP = sideK === "lt" ? aEff : 1 - aEff;
                const g = invNorm(leftP, mu0, sd);
                const ans = nl(roundTo(g, D), D);
                const opH = sideK === "lt" ? "≤" : "≥";
                const eqHtml = `P(${VH} ${opH} <span class="math-var">g</span>) = ${nl(aEff)}`;
                const P = Object.assign({}, B, {
                    kgSide: sideK, part, bound: g, U: "g", unknown: "g", trueU: g, ans, decimals: D, eqHtml, exampleEqHtml: eqHtml,
                    ctx: { dist: { type: "norm" }, vars: { "μ": mu0, "σ": sd, g } },
                    perturbCtx: { dist: { type: "norm" }, vars: { "μ": mu0, "σ": sd, g: g + 0.6 * sd } },
                    stageName: part === 1 ? "linkergrens" : part === 2 ? "rechtergrens" : "",
                    forms: null
                });
                const wf = [];
                const addWF = (v, msg) => { if (Math.abs(roundTo(v, D) - roundTo(g, D)) > 1e-9) wf.push({ value: roundTo(v, D), msg }); };
                addWF(invNorm(1 - leftP, mu0, sd), `Let op de kant: ${sideK === "lt" ? "links" : "rechts"} van g ligt ${nl(aEff)}. invnorm rekent met de kans links van de grens${sideK === "gt" ? `, dus ${nl(roundTo(1 - aEff, 6))}` : ""}.`);
                if (mean) addWF(invNorm(leftP, mu0, sigma), `Je rekent met σ = ${nl(sigma)} van één waarneming. Voor het gemiddelde gebruik je σ(${XB}) = σ/√n.`);
                if (two) {
                    const lp2 = sideK === "lt" ? B.alpha : 1 - B.alpha;
                    addWF(invNorm(lp2, mu0, sd), `Tweezijdig: per kant hoort ½α = ${nl(aEff)}, niet α = ${nl(B.alpha)}.`);
                }
                P.wrongFinals = wf;
                P.eqHint = () => `Deze vergelijking klopt niet. Het kritieke gebied ligt ${sideK === "lt" ? "links" : "rechts"}: ${eqHtml}${two ? " (½α per kant)" : ""}.`;
                if (part === 2) {
                    P.paramSpec = null;             // μ en σ zijn al ingevuld in deel 1
                    P.stageMsg = `Linkergrens goed! Nu de rechtergrens: ${eqHtml}. μ en σ blijven hetzelfde.`;
                } else {
                    P.paramSpec = wnParamSpec({
                        mu: mu0, sd, sigma1: sigma, n, kind: mean ? "mean" : "single", exactTxt: mean ? `${nl(sigma)}/√${n}` : nl(sigma),
                        muWrong: [{ v: B.obs, msg: `μ is de waarde uit ${H0} (μ = ${nl(mu0)}), niet de waarneming.` }],
                        nextMsg: `Bekijk nu in het animatiescherm hoe je g oplost met de NumWorks. Schrijf daarna g ≈ … op (${D} ${D === 1 ? "decimaal" : "decimalen"}).`
                    });
                }
                const nwPick = sideK === "lt" ? "P(X ≤ a)" : "P(X ≥ a)";
                const sdNum = mean ? `${pt(sigma)}/√${n}` : pt(sigma);
                P.explanations = [
                    B.method ? { title: "Stap 1: De opgave", body: `Waarneming: ${B.obsHtml}. Significantieniveau α = ${nl(B.alpha)}. Bepaal eerst het kritieke gebied en kijk dan of de waarneming erin ligt.`, rule: "Kritiek gebied: de waarden waarbij je H₀ verwerpt." } : null,
                    { title: "Stap 2: Hypothesen", body: `${H0}: μ = ${nl(mu0)}, ${H1}: μ ${REL_H[B.side]} ${nl(mu0)}. Onder ${H0} is ${VH} normaal verdeeld met μ = ${nl(mu0)} en σ${mean ? `(${XB}) = ${B.sdTxt}` : " = " + nl(sigma)}. ${two ? `Tweezijdig: aan elke kant ½α = ${nl(aEff)}.` : `Het kritieke gebied ligt ${sideK === "lt" ? "links" : "rechts"} (kant van ${H1}).`}`, rule: two ? "Tweezijdig: ½α links en ½α rechts." : "Het kritieke gebied ligt aan de kant van H₁." },
                    { title: "Stap 3: Vergelijking", body: `De grens g van het kritieke gebied: ${eqHtml}. Op de NumWorks: kies ${nwPick} en vul rechts de kans ${pt(aEff)} in.`, rule: "Bij de grens hoort een kans van precies α (of ½α)." },
                    { title: "Stap 4: NumWorks & grens", body: `Kansrekenen-app → Normale verdeling → μ = ${pt(mu0)}, σ = ${sdNum} → Volgende → ${nwPick} → kans ${pt(aEff)}. De NumWorks geeft ${String(+g.toPrecision(7))}, dus <strong>g ≈ ${ans}</strong>.`,
                      hiddenBody: `Kansrekenen-app → Normale verdeling → μ = ${pt(mu0)}, σ = ${sdNum} → Volgende. Kies zelf het symbool, vul de kans in en lees de grens af. Schrijf op: g ≈ … (${D} ${D === 1 ? "decimaal" : "decimalen"}).`,
                      valueBody: `De NumWorks geeft ${String(+g.toPrecision(7))}. Rond af op ${D} ${D === 1 ? "decimaal" : "decimalen"}: g ≈ …`,
                      rule: "Schrijf daarna het kritieke gebied op en kijk of de waarneming erin ligt." }
                ];
                if (!P.explanations[0]) P.explanations[0] = { title: "Stap 1: De opgave", body: "", rule: "" };
                P.banners = [
                    [],
                    [`${H0}: μ = ${nl(mu0)} &nbsp; ${H1}: μ ${REL_H[B.side]} ${nl(mu0)} &nbsp; α = ${nl(B.alpha)}`, `Onder ${H0}: μ = ${nl(mu0)}, σ${mean ? `(${XB})` : ""} = ${B.sdTxt}`],
                    [`<strong>${eqHtml}</strong>`, `NumWorks: ${nwPick} met kans ${pt(aEff)}`],
                    [`NumWorks: g = ${String(+g.toPrecision(7))}`, `<strong style="color: var(--emerald-dark);">g ≈ ${ans}</strong>`]
                ];
                P.bannersHidden = [null, null, null, [`Kansrekenen-app → Normale verdeling: μ = ${pt(mu0)}, σ = ${sdNum} → Volgende`, `Kies zelf het symbool en vul de kans ${pt(aEff)} in`, `Schrijf zelf op: g ≈ …`]];
                P.bannersValue = [null, null, null, [`NumWorks: g = ${String(+g.toPrecision(7))}`, `Rond nu zelf af: g ≈ …`]];
                return P;
            }

            // Generator: getallen zo kiezen dat de beslissing duidelijk is
            function generateNormToets(cat, opts) {
                // opts: { method, mean, side, story (object|null), alphas }
                for (let tries = 0; tries < 100; tries++) {
                    const st = opts.story === undefined ? null : opts.story;
                    const story = st === "random" ? randChoice(NT_STORIES.filter(s => opts.mean || s.single)) : st;
                    const side = opts.side === "random" ? randChoice(["lt", "gt"]) : opts.side === "any" ? randChoice(["lt", "gt", "ne"]) : opts.side;
                    let mu0, sigma, n;
                    if (story) { mu0 = randChoice(story.mus); sigma = randChoice(story.sigmas); n = randChoice(story.ns); }
                    else { mu0 = randInt(4, 40) * 5; sigma = randChoice([2, 3, 4, 5, 6, 8, 10, 12, 15]); n = randChoice([16, 25, 36, 49, 64, 100]); }
                    if (!opts.mean) n = 1;
                    const sd = sigma / Math.sqrt(n);
                    const alpha = randChoice(opts.alphas || [0.05, 0.05, 0.01, 0.1]);
                    const two = side === "ne";
                    const dir = side === "gt" ? 1 : side === "lt" ? -1 : randChoice([-1, 1]);
                    const z = 0.9 + Math.random() * 2.1;
                    const step = opts.mean ? (sd < 1 ? 0.01 : 0.1) : (sigma >= 10 ? 1 : 0.1);
                    const obs = roundTo(Math.round((mu0 + dir * z * sd) / step) * step, 4);
                    const aEff = two ? alpha / 2 : alpha;
                    const upper = side === "gt" || (two && obs > mu0);
                    const pval = upper ? 1 - normCdf(obs, mu0, sd) : normCdf(obs, mu0, sd);
                    if (!(pval > 0.002 && pval < 0.3)) continue;
                    if (Math.abs(roundTo(pval, 3) - aEff) < 0.004 || Math.abs(pval - aEff) < 0.003) continue;
                    if (Math.abs(roundTo(pval * 1000, 6) % 1 - 0.5) < 0.02) continue;
                    const spec = { method: opts.method, mean: opts.mean, mu0, sigma, n, side, alpha, obs, story, alphaPct: Boolean(story) && Math.random() < 0.5 };
                    if (opts.method === "kg") {
                        const D = sd < 1 ? 2 : 1;
                        const gs = two ? [invNorm(aEff, mu0, sd), invNorm(1 - aEff, mu0, sd)] : [invNorm(side === "lt" ? alpha : 1 - alpha, mu0, sd)];
                        if (gs.some(g => Math.abs(roundTo(g * Math.pow(10, D), 6) % 1 - 0.5) < 0.03)) continue;
                        if (gs.some(g => Math.abs(obs - g) < 2 * Math.pow(10, -D))) continue;
                    }
                    return buildNormToets(cat, spec);
                }
                return buildNormToets(cat, { method: opts.method, mean: opts.mean, mu0: 500, sigma: 12, n: opts.mean ? 36 : 1, side: opts.side === "lt" ? "lt" : opts.side === "ne" ? "ne" : "gt", alpha: 0.05, obs: opts.mean ? 503.5 : 521, story: null });
            }

            /* ---------- Alleen hypothesen opstellen (noFormula) ---------- */
            // spec: { param: "μ"|"p", value, side, alpha, alphaPct, text (verhaal), susp, story, h1Text, xform (optioneel) }
            function buildHypOnly(category, spec) {
                const par = spec.param, val = spec.value, vt = spec.valTxt || nl(val);
                const alphaTxt = spec.alphaPct ? `${nl(roundTo(spec.alpha * 100, 4))}%` : nl(spec.alpha);
                const P = {
                    category, hypOnly: true, valTxt: spec.valTxt, noFormula: true, param: par, value: val, side: spec.side, alpha: spec.alpha,
                    label: spec.label, btnHtml: spec.label, equationLatex: "\\text{Hypothesen}",
                    storyHtml: `${spec.text} ${spec.alphaPct ? `Er wordt getoetst met een significantieniveau van ${alphaTxt}.` : `Neem α = ${alphaTxt}.`} <strong>Stel de hypothesen op en schrijf α op.</strong>`,
                    solvedMsg: "Uitstekend! De hypothesen kloppen.",
                    target: 0, decimals: 3, ctx: { dist: { type: "norm" }, vars: {} }
                };
                P.forms = (spec.xform ? [spec.xform] : []).concat([hypForm({ param: par, value: val, valTxt: spec.valTxt, side: spec.side, alpha: spec.alpha, relHint: `Lees nog eens: "${spec.susp}"`, animStep: 3 })]);
                const kw = spec.side === "gt" ? "groter / meer / hoger / langer" : spec.side === "lt" ? "kleiner / minder / lager / korter" : "afwijken / anders / verschillen";
                const hypLine = `${H0}: ${par} = ${vt} &nbsp; ${H1}: ${par} ${REL_H[spec.side]} ${vt} &nbsp; α = ${nl(spec.alpha)}`;
                P.explanations = [
                    { title: "Stap 1: De opgave", body: spec.text, rule: "Zoek wat er beweerd wordt (H₀) en wat er vermoed wordt (H₁)." },
                    { title: "Stap 2: Nulhypothese", body: `${H0} is wat er beweerd wordt, of wat "normaal" is: ${H0}: ${par} = ${vt}.`, rule: "In H₀ staat altijd het =-teken." },
                    { title: "Stap 3: Alternatieve hypothese", body: `Het vermoeden: "${spec.susp}" Signaalwoorden: ${kw}. Dus ${H1}: ${par} ${REL_H[spec.side]} ${vt}: een ${ntSideWord(spec.side)}e toets.`, rule: "groter/meer → >, kleiner/minder → <, afwijken/anders → ≠ (tweezijdig)." },
                    { title: "Stap 4: Samen", body: `${hypLine}.${spec.alphaPct ? ` Het significantieniveau ${alphaTxt} schrijf je als kans: α = ${nl(spec.alpha)}.` : ""}`, rule: "α is de kans dat je H₀ ten onrechte verwerpt." }
                ];
                P.banners = [[], [`${H0}: ${par} = ${vt}`], [`"${spec.susp}"`, `→ ${H1}: ${par} ${REL_H[spec.side]} ${vt} (${ntSideWord(spec.side)})`], [hypLine]];
                P.notebook = (spec.xNotebook ? [spec.xNotebook] : []).concat([hypLine]);
                P.chips = { claim: spec.claimShort || `${par} = ${vt}`, susp: spec.suspShort || spec.susp };
                return P;
            }

            /* ---------- Animatiescherm (normale toets en hypothesen) ---------- */
            function ntChart(P, opts) {
                const mu = P.mu0, s = P.sd;
                const labels = [{ v: mu, txt: `μ = ${nl(mu)}`, bold: true }];
                return buildNormalChart(mu, s, Object.assign({ labels }, opts || {}));
            }
            function hypChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                const par = P.param || "μ", val = P.value !== undefined ? P.value : P.mu0;
                const vt = P.valTxt || nl(val);
                return [ctx.chipBox([{ html: `${H0}: ${par} = ${vt}`, type: "var1" }], { animCls: a }),
                        ctx.chipBox([{ html: `${H1}: ${par} ${REL_H[P.side]} ${vt}`, type: "var2" }], { badge: ntSideWord(P.side), animCls: a }),
                        ctx.chipBox([{ html: `α = ${nl(P.alpha)}`, type: "num" }], { animCls: a })];
            }
            function ntQuestionChips(P, ctx, anim) {
                const a = anim ? "anim-enter" : "none";
                const items = [];
                items.push(ctx.chipBox([{ html: `bewering: μ = ${nl(P.mu0)}`, type: "num" }], { animCls: a }));
                items.push(ctx.chipBox([{ html: `σ = ${nl(P.sigma)}`, type: "num" }], { animCls: a }));
                if (P.mean) items.push(ctx.chipBox([{ html: `n = ${P.n}`, type: "num" }], { animCls: a }));
                items.push(ctx.chipBox([{ html: P.obsHtml, type: "group" }], { badge: "waarneming", animCls: a }));
                return items;
            }
            function renderHypOnly(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const a = "anim-enter";
                if (k === 0) { col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: P.chips.claim, type: "num" }], { badge: "bewering", animCls: a }), ctx.chipBox([{ html: P.chips.susp, type: "group" }], { badge: "vermoeden", animCls: a })])); return; }
                if (k === 1) { col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: `${H0}: ${P.param} = ${P.valTxt || nl(P.value)}`, type: "var1" }], { badge: "nulhypothese", animCls: a })])); return; }
                if (k === 2) {
                    const row = chipsRow(ctx, [ctx.chipBox([{ html: P.chips.susp, type: "group" }], { badge: "vermoeden", animCls: a })]);
                    col.appendChild(row);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); row.appendChild(ctx.dot("→")); row.appendChild(ctx.chipBox([{ html: `${H1}: ${P.param} ${REL_H[P.side]} ${P.valTxt || nl(P.value)}`, type: "var2" }], { badge: ntSideWord(P.side), animCls: "anim-flip" })); }, 700);
                    return;
                }
                if (!ctx.silent) ctx.Sound.success();
                col.appendChild(chipsRow(ctx, hypChips(P, ctx, true)));
            }
            function ntShadeTail(P, chart, ms) {
                const big = 1e9;
                if (P.method === "p") { if (P.upper) chart.shade(P.obs, big, null, ms, true); else chart.shade(-big, P.obs, null, ms, false); }
            }
            function renderNormToets(P, k, ctx) {
                if (P.hypOnly) return renderHypOnly(P, k, ctx);
                const col = stageColumn();
                ctx.row.appendChild(col);
                const VH = P.mean ? XB : VX;
                if (k === 0) { col.appendChild(chipsRow(ctx, ntQuestionChips(P, ctx, true))); return; }
                if (k === 1) {
                    if (!ctx.silent) ctx.Sound.ping(1);
                    col.appendChild(chipsRow(ctx, hypChips(P, ctx, true)));
                    col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: `onder ${H0}: μ = ${nl(P.mu0)}, σ${P.mean ? `(${XB})` : ""} = ${P.mean && ctx.hideParams ? "?" : P.sdTxt}`, type: "one" }], { badge: P.mean ? "wortel-n-wet" : "verdeling", animCls: "anim-enter" })]));
                    const chart = ntChart(P);
                    chart.svg.classList.add("anim-enter");
                    col.appendChild(chart.svg);
                    if (P.method === "p") ctx.schedule(() => chart.marker(P.obs, nl(P.obs)), 700);
                    return;
                }
                if (k === 2) {
                    if (P.method === "p") {
                        const row = chipsRow(ctx, [ctx.chipBox([{ html: P.notationHtml, type: "var1" }], { badge: "overschrijdingskans", animCls: "anim-enter" })]);
                        col.appendChild(row);
                        const chart = ntChart(P);
                        col.appendChild(chart.svg);
                        chart.marker(P.obs, nl(P.obs));
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); ntShadeTail(P, chart, 900 * (ctx.speed || 1)); }, 400);
                        ctx.schedule(() => chart.areaLabel(P.upper ? P.obs : chart.xmin, P.upper ? chart.xmax : P.obs, "?"), 1400);
                    } else {
                        col.appendChild(chipsRow(ctx, [ctx.chipBox([{ html: P.eqHtml, type: "var1" }], { badge: P.part === 1 ? "linkergrens" : P.part === 2 ? "rechtergrens" : "grens van het kritieke gebied", animCls: "anim-enter" })]));
                        const chart = ntChart(P);
                        col.appendChild(chart.svg);
                        const big = 1e9;
                        ctx.schedule(() => {
                            if (!ctx.silent) ctx.Sound.ping(2);
                            if (P.kgSide === "lt") chart.shade(-big, P.bound, "rgba(220,38,38,0.35)", 800 * (ctx.speed || 1), false);
                            else chart.shade(P.bound, big, "rgba(220,38,38,0.35)", 800 * (ctx.speed || 1), true);
                        }, 400);
                        ctx.schedule(() => { chart.marker(P.bound, "g = ?"); chart.areaLabel(P.kgSide === "lt" ? chart.xmin : P.bound, P.kgSide === "lt" ? P.bound : chart.xmax, nl(P.aEff)); }, 1300);
                    }
                    return;
                }
                // k === 3: NumWorks en besluit
                const sdNum = P.mean ? `${pt(P.sigma)}/√${P.n}` : pt(P.sigma);
                const rows = [{ sym: "μ", desc: "Gemiddelde", val: pt(P.mu0) }, { sym: "σ", desc: "Standaardafwijking", val: sdNum }];
                if (ctx.hideCalc) {
                    nwParamsOnly(ctx, col, "Normale verdeling", rows, "Laat een veld leeg om de bijbehorende waarde te berekenen.",
                        P.method === "p" ? `${P.notationHtml} ≈ …` : `<span class="math-var">g</span> ≈ …`, P.method === "p" ? "kies zelf het symbool en de grens op je NumWorks" : "kies zelf het symbool en vul de kans in");
                    return;
                }
                const reveal = ctx.progressive();
                const ps = nwParamScreen("Normale verdeling", rows, "Laat een veld leeg om de bijbehorende waarde te berekenen.");
                col.appendChild(ps.el);
                ps.select(0);
                ctx.schedule(() => ps.fill(0), 450);
                ctx.schedule(() => { ps.select(1); ps.fill(1); if (!ctx.silent) ctx.Sound.step(); }, 1000);
                ctx.schedule(() => ps.select(2), 1550);
                let cs = null, chart = null;
                const isP = P.method === "p";
                const sideUp = isP ? P.upper : P.kgSide === "gt";
                ctx.schedule(() => {
                    if (!ctx.silent) ctx.Sound.step();
                    col.innerHTML = "";
                    chart = nwNormChart(P.mu0, P.sd);
                    cs = nwCalcScreen("Normale verdeling", `μ = ${pt(P.mu0)} σ = ${pt(roundTo(P.sd, 6))}`, sideUp ? "ge" : "le", chart.svg, ["le", "range", "ge"]);
                    cs.setOpen(true);
                    col.appendChild(cs.el);
                }, 2150);
                if (isP) {
                    ctx.schedule(() => { cs.setOpen(false); cs.fillInputs(pt(P.obs)); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                    ctx.schedule(() => { cs.setResult(String(+P.pval.toPrecision(7))); if (sideUp) chart.fill(P.obs, 1e9); else chart.fill(-1e9, P.obs); if (!ctx.silent) ctx.Sound.ping(4); reveal(); }, 3700);
                } else {
                    ctx.schedule(() => { cs.setOpen(false); cs.setResult(pt(P.aEff)); if (!ctx.silent) ctx.Sound.ping(2); }, 3000);
                    ctx.schedule(() => { cs.fillInputs(String(+P.bound.toPrecision(7))); if (sideUp) chart.fill(P.bound, 1e9); else chart.fill(-1e9, P.bound); if (!ctx.silent) ctx.Sound.ping(4); reveal(); }, 3700);
                }
                ctx.schedule(() => {
                    reveal();
                    if (ctx.hideAnswer) {
                        col.appendChild(ctx.chipBox([{ html: isP ? `${P.notationHtml} ≈ …` : `<span class="math-var">g</span> ≈ …`, type: "one" }], { badge: "rond nu zelf af en schrijf het antwoord op", animCls: "anim-enter" }));
                        return;
                    }
                    col.appendChild(ctx.chipBox([{ html: isP ? `${P.notationHtml} ≈ ${P.rounded}` : `<span class="math-var">g</span> ≈ ${P.ans}`, type: "var1" }], { badge: isP ? "overschrijdingskans" : "grens", animCls: "anim-enter" }));
                    const decDone = ctx.formsDone === null || (P.forms || []).some(f => f.phase === "post" && ctx.formsDone[f.id]);
                    const hasPost = (P.forms || []).some(f => f.phase === "post");
                    if (!hasPost) return;
                    if (decDone) {
                        if (!ctx.silent) ctx.Sound.success();
                        const txt = isP
                            ? `${P.rounded} ${P.reject ? "&lt;" : "&gt;"} ${P.two ? "½α" : "α"} = ${nl(P.aEff)} → ${H0} ${P.reject ? "verwerpen" : "niet verwerpen"}`
                            : `${P.obsHtml} ligt ${P.reject ? "in" : "niet in"} het kritieke gebied → ${H0} ${P.reject ? "verwerpen" : "niet verwerpen"}`;
                        col.appendChild(ctx.chipBox([{ html: txt, type: P.reject ? "var2" : "num" }], { badge: "besluit", animCls: "anim-enter" }));
                    } else {
                        col.appendChild(ctx.chipBox([{ html: isP ? `vergelijk ${P.rounded} met ${P.two ? "½α" : "α"}` : "kritiek gebied → besluit", type: "one" }], { badge: "neem nu zelf een besluit", animCls: "anim-enter" }));
                    }
                }, 4500);
            }
            function renderNormToetsPrev(P, k, ctx) {
                if (P.hypOnly) {
                    const boxes = k === 0 ? [ctx.chipBox([{ html: P.chips.claim, type: "num" }], { animCls: "none" })] : k === 1 ? [ctx.chipBox([{ html: `${H0}: ${P.param} = ${nl(P.value)}`, type: "var1" }], { animCls: "none" })] : hypChips(P, ctx, false);
                    boxes.forEach(b => ctx.row.appendChild(b));
                    return;
                }
                const boxes = k === 0 ? ntQuestionChips(P, ctx, false) : k === 1 ? hypChips(P, ctx, false)
                    : [ctx.chipBox([{ html: P.method === "p" ? P.notationHtml : P.eqHtml, type: "var1" }], { animCls: "none" })];
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            // Welke animatiestappen zijn open? (invulrijen tellen mee)
            function h11Unlocked(P, q) {
                const done = q.formsDone || {};
                if (P.noFormula) return (P.forms || []).every(f => done[f.id]) ? 3 : 0;
                if (q.calcShown) return 3;
                if (q.steps.length > 0) return 2;
                const pre = (P.forms || []).filter(f => f.phase === "pre");
                const hyp = pre.find(f => f.id === "hyp");
                if (q.stages && q.stages.length) return 1;
                if (hyp ? done[hyp.id] : pre.every(f => done[f.id])) return 1;
                return 0;
            }
            function h11NormCheck(raw, P, q) {
                if (P.method === "kg") {
                    const lc = h11LetterCheck(raw, P);
                    if (lc) return lc;
                    // De kans in P(X̄ ≥ g) = … moet precies α (of ½α) zijn; de gewone tolerantie is bij kleine kansen te ruim
                    try {
                        const parts = parseChain(raw);
                        const lit = parts.length === 2 && parts[0].ast.op === "prob" ? literalInfo(parts[1].ast) : null;
                        if (lit && Math.abs(lit.value - P.aEff) > 1e-9) {
                            if (P.two && Math.abs(lit.value - P.alpha) < 1e-9) return { status: "error", msg: `Tweezijdig: aan elke kant ligt ½α = ${nl(P.aEff)}, niet α = ${nl(P.alpha)}.` };
                            return { status: "error", msg: `Bij de grens van het kritieke gebied hoort de kans ${P.two ? "½α" : "α"} = ${nl(P.aEff)}.` };
                        }
                    } catch (e) {}
                    return checkEqStep(raw, P, q.steps.length === 0, q);
                }
                return h11NotationStep(raw, P, q);
            }
