            /* =================================================================
               6. OPGAVEN 9.1 — TOEVALSVARIABELEN EN VERWACHTINGSWAARDE
                  Laplace, zonder terugleggen (breuken vermenigvuldigen, volgordes,
                  binomial), kansverdeling (tabel) en verwachtingswaarde (ook spellen)
               ================================================================= */
            const CTX91 = [
                { icon: "🔴", key: "knikkers", one: { w: "rood", adj: "rode", p: "rode knikkers", s: "rode knikker", color: "#ef4444" },
                  two: { w: "blauw", adj: "blauwe", p: "blauwe knikkers", s: "blauwe knikker", color: "#3b82f6" },
                  intro: (R, B) => `In een vaas zitten ${R} rode en ${B} blauwe knikkers.`,
                  draw: n => `Je pakt zonder terugleggen ${n} knikkers.`, thing: "knikker", things: "knikkers",
                  xspec: { groups: [["rood", "rode"], ["knikker", "knikkers"]], forbid: ["blauw", "blauwe", "niet"] } },
                { icon: "🧑‍🎓", key: "klas", one: { w: "meisje", adj: "", p: "meisjes", s: "meisje", color: "#ec4899" },
                  two: { w: "jongen", adj: "", p: "jongens", s: "jongen", color: "#0ea5e9" },
                  intro: (R, B) => `Een groep bestaat uit ${R} meisjes en ${B} jongens.`,
                  draw: n => `Er worden willekeurig ${n} leerlingen gekozen.`, thing: "leerling", things: "leerlingen",
                  xspec: { groups: [["meisje", "meisjes", "meiden", "meid"]], forbid: ["jongen", "jongens", "niet"] } },
                { icon: "🍬", key: "snoep", one: { w: "drop", adj: "", p: "dropjes", s: "dropje", color: "#1f2937" },
                  two: { w: "zuur", adj: "", p: "zuurtjes", s: "zuurtje", color: "#f59e0b" },
                  intro: (R, B) => `In een zak zitten ${R} dropjes en ${B} zuurtjes.`,
                  draw: n => `Je pakt zonder te kijken ${n} snoepjes.`, thing: "snoepje", things: "snoepjes",
                  xspec: { groups: [["drop", "dropje", "dropjes"]], forbid: ["zuur", "zuurtje", "zuurtjes", "niet"] } },
                { icon: "🧦", key: "sokken", one: { w: "zwart", adj: "zwarte", p: "zwarte sokken", s: "zwarte sok", color: "#334155" },
                  two: { w: "wit", adj: "witte", p: "witte sokken", s: "witte sok", color: "#e2e8f0" },
                  intro: (R, B) => `In een la liggen ${R} zwarte en ${B} witte sokken.`,
                  draw: n => `Je pakt in het donker ${n} sokken.`, thing: "sok", things: "sokken",
                  xspec: { groups: [["zwart", "zwarte"], ["sok", "sokken"]], forbid: ["wit", "witte", "niet"] } }
            ];
            const CAT91 = ["Laplace", "Vaste volgorde", "Volgorde maakt niet uit", "Kansverdeling", "Verwachtingswaarde"];

            function prodFrac(R, B, seq) {           // seq: lijst van 1 (kleur 1) en 2 (kleur 2), zonder terugleggen
                let r = R, b = B, num = 1, den = 1;
                const factors = [];
                seq.forEach(c => {
                    const N = r + b, k = c === 1 ? r : b;
                    factors.push([k, N]);
                    num *= k; den *= N;
                    if (c === 1) r--; else b--;
                });
                return { num, den, factors };
            }
            const fracsHtml = fs => fs.map(f => fracHtml(f[0], f[1])).join(" · ");
            const fracsLatex = fs => fs.map(f => `\\frac{${f[0]}}{${f[1]}}`).join("\\cdot ");

            function orderList(n, k, ctx) {          // alle volgordes van k keer kleur 1 en n−k keer kleur 2
                const out = [];
                const rec = (pre, a, b0) => {
                    if (pre.length === n) { out.push(pre); return; }
                    if (a > 0) rec(pre + ctx.one.w[0], a - 1, b0);
                    if (b0 > 0) rec(pre + ctx.two.w[0], a, b0 - 1);
                };
                rec("", k, n - k);
                return out;
            }

            function buildP91(category, spec) {
                const { type, R, B, n } = spec;
                const C = spec.ctx;
                const N = R + B;
                const P = { category, type, R, B, n, N, story: spec.mode === "verhaal" ? Object.assign({ unit: C.one.p }, C) : null, ctx91: C, decimals: 3 };
                const nameOne = C.one, nameTwo = C.two;
                const intro = `${C.intro(R, B)}${n ? " " + C.draw(n) : ""}`;
                let notationHtml, notationLatex, T, Tnum, Tden, question, factorsAll = null, orders = null, rawNum, rawDen;

                if (type === "laplace") {
                    const which = spec.which || 1;
                    const k = which === 1 ? R : B;
                    const nm = which === 1 ? nameOne : nameTwo;
                    notationHtml = `P(${nm.w})`;
                    question = `Je pakt één ${C.thing}. Bereken de kans op een ${nm.s}.`;
                    [Tnum, Tden] = simplifyFrac(k, N); rawNum = k; rawDen = N;
                    factorsAll = [[k, N]];
                    P.which = which;
                    P.cands = [{ value: (N - k) / N, msg: "Je hebt de kans op de andere kleur berekend. Tel de gunstige uitkomsten nog eens." }];
                } else if (type === "ordered") {
                    const seq = spec.seq;
                    const pf = prodFrac(R, B, seq);
                    factorsAll = pf.factors;
                    rawNum = pf.num; rawDen = pf.den;
                    [Tnum, Tden] = simplifyFrac(pf.num, pf.den);
                    const words = seq.map(c => (c === 1 ? nameOne : nameTwo).w);
                    notationHtml = `P(${words.join(", ")})`;
                    const desc = seq.length === 2 ? `eerst een ${(seq[0] === 1 ? nameOne : nameTwo).s} en daarna een ${(seq[1] === 1 ? nameOne : nameTwo).s}`
                        : seq.every(c => c === seq[0]) ? `${seq.length} keer een ${(seq[0] === 1 ? nameOne : nameTwo).s}` : `in deze volgorde: ${seq.map(c => (c === 1 ? nameOne : nameTwo).s).join(", ")}`;
                    question = `Bereken de kans op ${desc}.`;
                    P.seq = seq;
                    // met terugleggen (veelgemaakte fout)
                    let wr = 1; seq.forEach(c => { wr *= (c === 1 ? R : B) / N; });
                    P.cands = [{ value: wr, msg: "Let op: zonder terugleggen! Na elke trekking is er één minder in totaal (en van die kleur)." }];
                } else if (type === "unordered") {
                    const k = spec.k;
                    const seq = Array(k).fill(1).concat(Array(n - k).fill(2));
                    const pf = prodFrac(R, B, seq);
                    const nOrd = nCr(n, k);
                    orders = orderList(n, k, C);
                    factorsAll = pf.factors;
                    rawNum = nOrd * pf.num; rawDen = pf.den;
                    [Tnum, Tden] = simplifyFrac(rawNum, rawDen);
                    notationHtml = `P(${k} ${nameOne.w}${n - k > 0 ? " en " + (n - k) + " " + nameTwo.w : ""})`;
                    question = `Bereken de kans op precies ${k} ${k === 1 ? nameOne.s : nameOne.p}${n - k > 0 ? ` en ${n - k} ${n - k === 1 ? nameTwo.s : nameTwo.p}` : ""}.`;
                    P.k = k; P.nOrd = nOrd; P.orders = orders;
                    P.kOrd = Math.min(k, n - k);          // aantal volgordes als (3 boven 1), zoals in het boek
                    let wr = nOrd; seq.forEach(c => { wr *= (c === 1 ? R : B) / N; });
                    const cR = nCr(R, k), cB = nCr(B, n - k), cN = nCr(N, n);
                    P.comb = { cR, cB, cN };
                    P.cands = [
                        { value: pf.num / pf.den, msg: `Je bent het aantal volgordes vergeten. Er zijn (${n} boven ${Math.min(k, n - k)}) = ${nOrd} volgordes (bijvoorbeeld ${orders.slice(0, 3).join(", ")}${orders.length > 3 ? ", …" : ""}).` },
                        { value: wr, msg: "Let op: zonder terugleggen! Na elke trekking is er één minder in totaal (en van die kleur)." },
                        { value: cR * cB, msg: `Bij Laplace met combinaties deel je nog door het aantal mogelijke uitkomsten: (${N} boven ${n}) = ${cN}.` },
                        { value: cR * cB / cN * nOrd, msg: "Bij Laplace met combinaties zitten de volgordes er al in. Je hoeft niet meer met het aantal volgordes te vermenigvuldigen." },
                        { value: 0, msg: `Controleer de combinaties: bovenaan staat het aantal waaruit je kiest, onderaan hoeveel je er kiest, bijvoorbeeld (${R} boven ${k}).` },
                        { value: nOrd * nCr(R, k) / cN, msg: "Gebruik bij Laplace met combinaties voor elke kleur een eigen combinatie: gunstig = (rood boven …) · (blauw boven …)." }
                    ];
                }

                const X = `<span class="math-var">X</span>`;
                if (type === "laplace" || type === "ordered" || type === "unordered") {
                    T = Tnum / Tden;
                    P.target = T; P.Tnum = Tnum; P.Tden = Tden; P.rawNum = rawNum; P.rawDen = rawDen; P.factors = factorsAll;
                    P.notationHtml = notationHtml;
                    P.ctx = { labelProb: T, vars: {} };
                    const ansHtml = `${fracHtml(Tnum, Tden)} ≈ ${nl(roundTo(T, 3), 3)}`;
                    const calcHtml = type === "laplace" ? fracHtml(rawNum, rawDen)
                        : type === "ordered" ? `${fracsHtml(factorsAll)} = ${fracHtml(rawNum, rawDen)}`
                        : `${combHtml(n, P.kOrd)} · ${fracsHtml(factorsAll)} = ${fracHtml(rawNum, rawDen)}`;
                    // Andere manier: Laplace met combinaties
                    const lapNumHtml = type === "unordered" ? (n - P.k > 0 ? `${combHtml(R, P.k)} · ${combHtml(B, n - P.k)}` : combHtml(R, P.k)) : "";
                    const binomHtml = type === "unordered" ? fracOfHtml(lapNumHtml, combHtml(N, n)) : "";
                    const lapCalcHtml = type === "unordered" ? `${binomHtml} = ${fracOfHtml(n - P.k > 0 ? `${P.comb.cR} · ${P.comb.cB}` : `${P.comb.cR}`, `${P.comb.cN}`)}${P.comb.cR * P.comb.cB !== Tnum || P.comb.cN !== Tden ? " = " + fracHtml(Tnum, Tden) : ""}` : "";
                    P.lapCalcHtml = lapCalcHtml;
                    P.binomInlineHtml = type === "unordered" ? `${lapNumHtml} / ${combHtml(N, n)}` : "";
                    P.calcHtml = calcHtml; P.binomHtml = binomHtml;
                    P.label = `${notationHtml} = ?`;
                    P.storyHtml = `${intro} <strong>${question}</strong> <span style="color:var(--text-soft)">(Exact als breuk of afgerond op 3 decimalen.)</span>`;
                    P.equationLatex = `\\text{${C.icon} ${notationHtml}}`;
                    P.btnHtml = `${C.icon} ${notationHtml}`;
                    P.notebook = [`${notationHtml} = ${calcHtml}${rawNum !== Tnum ? " = " + fracHtml(Tnum, Tden) : ""} ≈ ${nl(roundTo(T, 3), 3)}`];
                    if (binomHtml) P.notebook.push(`<span style="color:var(--text-soft)">of (Laplace met combinaties): ${notationHtml} = ${lapCalcHtml}</span>`);
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: `${intro} ${question}`, rule: "Laplace: P(gebeurtenis) = aantal gunstige uitkomsten / aantal mogelijke uitkomsten." },
                        { title: "Stap 2: Uitkomsten", body: `Er zijn ${N} ${C.things}: ${R} ${R === 1 ? nameOne.s : nameOne.p} en ${B} ${B === 1 ? nameTwo.s : nameTwo.p}.` + (n ? ` Je pakt er ${n} zonder terugleggen: na elke trekking is er één minder.` : ""), rule: "Zonder terugleggen: bij elke volgende trekking wordt de noemer (en soms de teller) één kleiner." },
                        { title: "Stap 3: Kansen", body: type === "laplace" ? `Gunstig: ${rawNum}, mogelijk: ${rawDen}, dus ${notationHtml} = ${fracHtml(rawNum, rawDen)}.`
                            : type === "ordered" ? `Vermenigvuldig de kansen per trekking: ${notationHtml} = ${fracsHtml(factorsAll)}.`
                            : `Eén volgorde (bijvoorbeeld ${orders[0]}) heeft kans ${fracsHtml(factorsAll)}. Er zijn ${combHtml(n, P.kOrd)} = ${P.nOrd} volgordes (${orders.join(", ")}), dus ${notationHtml} = ${combHtml(n, P.kOrd)} · ${fracsHtml(factorsAll)}. Andere manier (Laplace met combinaties): gunstig ${lapNumHtml}, mogelijk ${combHtml(N, n)}, dus ${notationHtml} = ${binomHtml}.`,
                          rule: type === "unordered" ? "Maakt de volgorde niet uit? Vermenigvuldig met het aantal volgordes (n boven k). Op de NumWorks: (5 boven 2) = binomial(5,2)." : "Kansen van opeenvolgende trekkingen vermenigvuldig je." },
                        { title: "Stap 4: Antwoord", body: `${notationHtml} = ${calcHtml}${rawNum !== Tnum ? " = " + fracHtml(Tnum, Tden) : ""} ≈ ${nl(roundTo(T, 3), 3)}.`, rule: "Vereenvoudig de breuk zo ver mogelijk, of rond af op 3 decimalen." }
                    ];
                    P.banners = [[], [`${R} ${nameOne.p} + ${B} ${nameTwo.p} = ${N} ${C.things}`],
                        [`${notationHtml} = ${type === "laplace" ? fracHtml(rawNum, rawDen) : type === "ordered" ? fracsHtml(factorsAll) : combHtml(n, P.kOrd) + " · " + fracsHtml(factorsAll)}`].concat(binomHtml ? [`<span style="color:var(--text-soft)">of: ${binomHtml}</span>`] : []),
                        [`= ${fracHtml(rawNum, rawDen)}${rawNum !== Tnum ? " = " + fracHtml(Tnum, Tden) : ""}`, `<strong style="color:var(--emerald-dark)">${notationHtml} = ${ansHtml}</strong>`]];
                    return P;
                }

                // ---------- Tabellen: kansverdeling en verwachtingswaarde ----------
                if (type === "verdeling" || (type === "verwachting" && !spec.game)) {
                    const xs = []; for (let k = 0; k <= n; k++) xs.push(k);
                    const fr = xs.map(k => simplifyFrac(nCr(R, k) * nCr(B, n - k), nCr(N, n)));
                    const probs = fr.map(f => f[0] / f[1]);
                    const E = xs.reduce((a0, x, i) => a0 + x * probs[i], 0);
                    P.xs = xs; P.fr = fr; P.probs = probs; P.E = E;
                    P.xVar = "X";
                    P.unitHtml = nameOne.p;
                    P.ctx = { dist: { type: "hyper", N, R, n }, vars: {}, expect: E };
                    if (spec.mode === "verhaal") P.xCheck = (txt) => checkXDescription(txt, Object.assign({ success: `een ${nameOne.s}` }, C.xspec));
                    const rows = [{ labelHtml: `P(${X} = x)`, exact: probs, minDec: 3 }];
                    if (type === "verwachting") rows.push({ labelHtml: `x · P(${X} = x)`, exact: xs.map((x, i) => x * probs[i]), minDec: 3 });
                    P.tableSpec = {
                        headHtml: `x`, colHtml: xs.map(String), rows,
                        solveOnDone: type === "verdeling",
                        cellHint: (r, c, v) => {
                            const withRep = nCr(n, xs[c]) * Math.pow(R / N, xs[c]) * Math.pow(B / N, n - xs[c]);
                            if (r === 0 && Math.abs(v - withRep) < 1e-9) return "Let op: zonder terugleggen (niet binomiaal met terugleggen).";
                            const one = prodFrac(R, B, Array(xs[c]).fill(1).concat(Array(n - xs[c]).fill(2)));
                            if (r === 0 && Math.abs(v - one.num / one.den) < 1e-9 && nCr(n, xs[c]) > 1) return `Bij X = ${xs[c]} zijn er ${nCr(n, xs[c])} volgordes: vergeet niet daarmee te vermenigvuldigen.`;
                            return "";
                        }
                    };
                    const Efr = simplifyFrac(xs.reduce((a0, x, i) => a0 + x * fr[i][0] * (nCr(N, n) / fr[i][1]), 0), nCr(N, n));
                    P.Efr = Efr;
                    P.target = E; P.Tnum = Efr[0]; P.Tden = Efr[1];
                    P.label = type === "verdeling" ? `kansverdeling van X` : `E(X) = ?`;
                    const qText = type === "verdeling"
                        ? `X is het aantal ${nameOne.p}. Stel de kansverdeling van X op in een tabel.`
                        : `X is het aantal ${nameOne.p}. Stel de kansverdeling op en bereken de verwachtingswaarde E(X).`;
                    P.storyHtml = `${intro} <strong>${spec.mode === "verhaal" ? qText.replace(/^X is het aantal [^.]*\. /, "Wat is het aantal dat je telt (X)? ") : qText}</strong> <span style="color:var(--text-soft)">(Kansen als breuk of op 3 decimalen.)</span>`;
                    if (spec.mode !== "verhaal") P.storyHtml = `${intro} <strong>${qText}</strong> <span style="color:var(--text-soft)">(Kansen als breuk of op 3 decimalen.)</span>`;
                    else P.storyHtml = `${intro} <strong>Noem X het aantal ${nameOne.p} en ${type === "verdeling" ? "stel de kansverdeling van X op" : "bereken de verwachtingswaarde van X"}.</strong> <span style="color:var(--text-soft)">(Kansen als breuk of op 3 decimalen.)</span>`;
                    P.equationLatex = `\\text{${C.icon} ${type === "verdeling" ? "kansverdeling van X" : "E(X)"}}`;
                    P.btnHtml = `${C.icon} ${type === "verdeling" ? "kansverdeling" : "E(X)"} (${n} trekkingen)`;
                    P.notationHtml = `E(${X})`;
                    const tableShow = (withXP) => {
                        const td = "border:1px solid #cbd5e1; padding:2px 8px; text-align:center;";
                        return `<table style="border-collapse:collapse; margin:2px 0;"><tr><th style="${td} background:#f1f5f9">x</th>${xs.map(x => `<td style="${td} background:#f1f5f9">${x}</td>`).join("")}</tr>` +
                            `<tr><th style="${td}">P(${X} = x)</th>${fr.map(f => `<td style="${td}">${fracHtml(f[0], f[1])}</td>`).join("")}</tr>` +
                            (withXP ? `<tr><th style="${td}">x · P</th>${xs.map((x, i) => `<td style="${td}">${fracHtml(...simplifyFrac(x * fr[i][0], fr[i][1]))}</td>`).join("")}</tr>` : "") + `</table>`;
                    };
                    P.tableHtml = tableShow(type === "verwachting");
                    const EsumHtml = xs.map((x, i) => `${x} · ${fracHtml(fr[i][0], fr[i][1])}`).join(" + ");
                    P.notebook = (spec.mode === "verhaal" ? [`${X} is aantal ${nameOne.p}`] : []).concat([P.tableHtml])
                        .concat(type === "verwachting" ? [`E(${X}) = ${EsumHtml} = ${fracHtml(Efr[0], Efr[1])}${Efr[1] !== 1 ? " ≈ " + nl(roundTo(E, 3), 3) : ""}`] : []);
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: `${intro} ${qText}`, rule: "Een kansverdeling geeft voor elke waarde x de kans P(X = x). Samen is dat 1." },
                        { title: "Stap 2: Waarden van X", body: `Je pakt ${n} keer, dus X kan ${xs.slice(0, -1).join(", ")} of ${xs[xs.length - 1]} zijn.`, rule: "Zoek eerst alle mogelijke waarden van X." },
                        { title: "Stap 3: Kansen", body: `Bereken per waarde de kans: aantal volgordes × product van de breuken (zonder terugleggen), of met combinaties: P(X = k) = binomial(${R}, k) · binomial(${B}, ${n} − k) / binomial(${N}, ${n}).`, rule: "Controle: alle kansen samen zijn 1." },
                        { title: type === "verdeling" ? "Stap 4: Tabel klaar" : "Stap 4: Verwachtingswaarde", body: type === "verdeling" ? "De kansen tellen op tot 1: de kansverdeling klopt." : `E(X) = Σ x · P(X = x) = ${EsumHtml} = ${fracHtml(Efr[0], Efr[1])}.`, rule: type === "verdeling" ? "Tel als controle de kansen op: dat moet 1 zijn." : "E(X) = Σ x · P(X = x): vermenigvuldig elke waarde met zijn kans en tel op." }
                    ];
                    P.banners = [[], [`X = aantal ${nameOne.p}: ${xs.join(", ")}`],
                        xs.map((x, i) => `P(X = ${x}) = ${fracHtml(fr[i][0], fr[i][1])}`),
                        type === "verdeling" ? [`Som: ${fr.map(f => fracHtml(f[0], f[1])).join(" + ")} = 1 ✓`] : [`E(X) = ${EsumHtml}`, `<strong style="color:var(--emerald-dark)">E(X) = ${fracHtml(Efr[0], Efr[1])}${Efr[1] !== 1 ? " ≈ " + nl(roundTo(E, 3), 3) : ""}</strong>`]];
                    return P;
                }

                // ---------- Spel met winst W ----------
                const { inzet, pay } = spec.game;          // pay[k] = uitbetaling bij k keer kleur 1
                const groups = new Map();
                for (let k = 0; k <= n; k++) {
                    const w = pay[k] - inzet;
                    const cnt = nCr(R, k) * nCr(B, n - k);
                    groups.set(w, (groups.get(w) || 0) + cnt);
                }
                const ws = [...groups.keys()].sort((a0, b0) => a0 - b0);
                const den = nCr(N, n);
                const fr = ws.map(w => simplifyFrac(groups.get(w), den));
                const probs = fr.map(f => f[0] / f[1]);
                const E = ws.reduce((a0, w, i) => a0 + w * probs[i], 0);
                const Enum = ws.reduce((a0, w) => a0 + w * groups.get(w), 0);
                const Efr = simplifyFrac(Enum, den);
                const W = `<span class="math-var">W</span>`;
                P.xs = ws; P.fr = fr; P.probs = probs; P.E = E; P.Efr = Efr; P.game = spec.game; P.isGame = true;
                P.target = E; P.Tnum = Efr[0]; P.Tden = Efr[1];
                P.ctx = { dist: { type: "table", values: ws, probs }, dists: { W: { type: "table", values: ws, probs } }, vars: {}, expect: E };
                P.tableSpec = {
                    headHtml: "w (winst in €)", colHtml: ws.map(w => nl(w)),
                    rows: [{ labelHtml: `P(${W} = w)`, exact: probs, minDec: 3 }, { labelHtml: `w · P(${W} = w)`, exact: ws.map((w, i) => w * probs[i]), minDec: 2 }],
                    solveOnDone: false,
                    cellHint: (r, c, v) => {
                        if (r === 1 && Math.abs(v - (ws[c] + inzet) * probs[c]) < 1e-9) return "Let op: W is de winst, dus uitbetaling min inzet.";
                        return "";
                    }
                };
                const payTxt = pay.map((u, k) => ({ k, u })).filter(o => o.u > 0).sort((a0, b0) => b0.k - a0.k)
                    .map(o => `bij ${o.k} ${o.k === 1 ? nameOne.s : nameOne.p} krijg je €${nl(o.u)}`).join(", ");
                const gameIntro = `${C.intro(R, B)} Bij een spel pak je zonder terugleggen ${n} ${C.things}. De inzet is €${nl(inzet)}; ${payTxt}, anders krijg je niets.`;
                P.storyHtml = `${gameIntro} <strong>W is de winst (uitbetaling − inzet). Stel de kansverdeling van W op, bereken E(W) en zeg of het spel eerlijk is.</strong> <span style="color:var(--text-soft)">(Exact of afgerond op 2 decimalen.)</span>`;
                P.label = "E(W) = ?";
                P.equationLatex = `\\text{${C.icon} spel: E(W)}`;
                P.btnHtml = `${C.icon} spel: E(W)`;
                P.notationHtml = `E(${W})`;
                P.decimals = 2; P.acceptDecimals = [2, 3];
                const verdict = Math.abs(E) < 1e-9 ? "E(W) = 0, dus het spel is eerlijk." : E < 0 ? "E(W) < 0, dus het spel is nadelig voor de speler." : "E(W) > 0, dus het spel is voordelig voor de speler.";
                P.verdict = verdict;
                const td = "border:1px solid #cbd5e1; padding:2px 8px; text-align:center;";
                P.tableHtml = `<table style="border-collapse:collapse; margin:2px 0;"><tr><th style="${td} background:#f1f5f9">w</th>${ws.map(w => `<td style="${td} background:#f1f5f9">${nl(w)}</td>`).join("")}</tr>` +
                    `<tr><th style="${td}">P(${W} = w)</th>${fr.map(f => `<td style="${td}">${fracHtml(f[0], f[1])}</td>`).join("")}</tr>` +
                    `<tr><th style="${td}">w · P</th>${ws.map((w, i) => `<td style="${td}">${fracHtml(...simplifyFrac(w * fr[i][0], fr[i][1]))}</td>`).join("")}</tr></table>`;
                const EsumHtml = ws.map((w, i) => `${nl(w)} · ${fracHtml(fr[i][0], fr[i][1])}`).join(" + ");
                P.notebook = [`${W} = winst (uitbetaling − inzet)`, P.tableHtml, `E(${W}) = ${EsumHtml} = ${fracHtml(Efr[0], Efr[1])} ≈ €${nl(roundTo(E, 2), 2)}`, verdict];
                P.explanations = [
                    { title: "Stap 1: De opgave", body: gameIntro, rule: "Winst = uitbetaling − inzet. Een spel is eerlijk als E(W) = 0." },
                    { title: "Stap 2: Waarden van W", body: `Mogelijke winsten: ${ws.map(w => "€" + nl(w)).join(", ")} (uitbetaling min de inzet van €${nl(inzet)}).`, rule: "Trek de inzet af van elke uitbetaling." },
                    { title: "Stap 3: Kansen", body: `Bereken de kans op elke winst (zonder terugleggen: volgordes × breuken, of met combinaties).`, rule: "Controle: alle kansen samen zijn 1." },
                    { title: "Stap 4: Verwachtingswaarde", body: `E(W) = ${EsumHtml} = ${fracHtml(Efr[0], Efr[1])} ≈ €${nl(roundTo(E, 2), 2)}. ${verdict}`, rule: "E(W) = Σ w · P(W = w). Negatief: je verliest gemiddeld geld per spel." }
                ];
                P.banners = [[], [`W: ${ws.map(w => "€" + nl(w)).join(", ")}`], ws.map((w, i) => `P(W = ${nl(w)}) = ${fracHtml(fr[i][0], fr[i][1])}`),
                    [`E(W) = ${EsumHtml}`, `<strong style="color:var(--emerald-dark)">E(W) = ${fracHtml(Efr[0], Efr[1])} ≈ €${nl(roundTo(E, 2), 2)}</strong>`, verdict]];
                return P;
            }

            // ---------- Generator ----------
            function generate91(categoryChoice, mode) {
                const cat = categoryChoice === "mixed" ? randChoice(CAT91) : categoryChoice;
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                const C = useStory ? randChoice(CTX91) : CTX91[0];
                const m = useStory ? "verhaal" : "kaal";
                for (let tries = 0; tries < 60; tries++) {
                    const R = randInt(2, 7), B = randInt(2, 7);
                    if (cat === "Laplace") return buildP91(cat, { type: "laplace", R, B, n: 0, which: randChoice([1, 1, 2]), ctx: C, mode: m });
                    if (cat === "Vaste volgorde") {
                        const n = randChoice([2, 2, 3]);
                        const seq = Array.from({ length: n }, () => randChoice([1, 2]));
                        if (seq.filter(c => c === 1).length > R || seq.filter(c => c === 2).length > B) continue;
                        return buildP91(cat, { type: "ordered", R, B, n, seq, ctx: C, mode: m });
                    }
                    if (cat === "Volgorde maakt niet uit") {
                        const n = randChoice([2, 3, 3]);
                        const k = randInt(1, n - 1);
                        if (k > R || n - k > B) continue;
                        return buildP91(cat, { type: "unordered", R, B, n, k, ctx: C, mode: m });
                    }
                    if (cat === "Kansverdeling") {
                        const n = randChoice([2, 3]);
                        if (R < n || B < n || R + B > 10) continue;
                        return buildP91(cat, { type: "verdeling", R, B, n, ctx: C, mode: m });
                    }
                    // Verwachtingswaarde: aantal of spel
                    if (Math.random() < 0.5) {
                        const n = randChoice([2, 3]);
                        if (R < n || B < n || R + B > 10) continue;
                        return buildP91(cat, { type: "verwachting", R, B, n, ctx: C, mode: m });
                    }
                    const n = 2;
                    const inzet = randChoice([1, 2, 2, 3]);
                    const pay = [0, randChoice([0, inzet, inzet + 1]), randChoice([5, 6, 8, 10])];
                    if (R + B > 10) continue;
                    return buildP91(cat, { type: "verwachting", R, B, n, ctx: CTX91[0], mode: m, game: { inzet, pay } });
                }
                return buildP91(cat, { type: "laplace", R: 5, B: 3, n: 0, ctx: C, mode: m });
            }

            // ---------- Nakijken ----------
            // (2 boven 5) i.p.v. (5 boven 2): getallen in een combinatie omgedraaid
            function swappedComb(raw) {
                const src = expandShorthandLatex(raw);
                const res = [/\\binom\{\s*(\d+)\s*\}\{\s*(\d+)\s*\}/g, /binomial\}?\s*(?:\\left)?\s*\(\s*(\d+)\s*,\s*(\d+)/g, /\\begin\{[pbBvV]?matrix\}\s*(\d+)\s*\\\\\s*(\d+)/g];
                for (const re of res) { let m; while ((m = re.exec(src))) { if (+m[1] < +m[2]) return [m[1], m[2]]; } }
                return null;
            }
            function checkFracStep(raw, P) {
                const sw = swappedComb(raw);
                if (sw) return { status: "error", msg: `De getallen in de combinatie staan omgedraaid: (${sw[0]} boven ${sw[1]}) kan niet. Bovenaan staat het aantal waaruit je kiest, onderaan hoeveel je er kiest, dus (${sw[1]} boven ${sw[0]}).` };
                let parts;
                const src = String(raw).trim().replace(/(?:=|\\approx|≈)\s*$/, "").trim();
                try { parts = parseChain(src); } catch (e) { return { status: "error", msg: e.message }; }
                if (parts[0].ast.op !== "prob") return { status: "warning", msg: `Begin met de kansnotatie, bijvoorbeeld ${P.notationHtml} = … Anders is je uitwerking niet volledig.` };
                if (parts.length < 2) return { status: "warning", msg: `Zet achter ${P.notationHtml} een = en je berekening.` };
                let vals;
                try { vals = parts.map((pp, i) => i === 0 ? null : evalAst(pp.ast, P.ctx)); } catch (e) { return { status: "error", msg: e instanceof TypeError ? "Deze berekening kan ik niet lezen. Schrijf alleen getallen, breuken, · en binomial(…) achter het =-teken." : e.message }; }
                const T = P.target;
                for (let i = 1; i < parts.length; i++) {
                    const tol = partTolerance(parts[i].ast, 1e-9);
                    if (!(Math.abs(vals[i] - T) <= tol)) {
                        const c = (P.cands || []).find(cc => Math.abs(cc.value - vals[i]) <= Math.max(tol, 1e-9));
                        return { status: "error", msg: c ? c.msg : "Deze berekening geeft niet de gevraagde kans. Controleer de breuken (zonder terugleggen!) en de volgordes." };
                    }
                }
                return finalFracCheck(parts[parts.length - 1].ast, P, "Goede tussenstap! Reken uit en vereenvoudig de breuk (of rond af op 3 decimalen).");
            }
            // Eindantwoord: vereenvoudigde breuk of afgerond kommagetal
            function finalFracCheck(ast, P, stepMsg) {
                const lit = literalInfo(ast);
                const D = P.decimals;
                if (lit) {
                    if (lit.decimals === 0 && Math.abs(lit.value - P.target) < 1e-9) return { status: "solved" };
                    if (lit.decimals > 0 && isRoundedAnswer(lit, P)) return { status: "solved" };
                    if (lit.decimals > 0 && lit.decimals < Math.min(...(P.acceptDecimals || [D]))) return { status: "warning", msg: `Rond af op ${D} decimalen, of geef het exacte antwoord als breuk.` };
                    return { status: "step", msg: `Goede tussenstap! Rond af op ${D} decimalen, of geef het antwoord als breuk.` };
                }
                const node = ast.op === "neg" ? ast.expr : ast;
                if (node.op === "/" && literalInfo(node.left) && literalInfo(node.right) && literalInfo(node.left).decimals === 0 && literalInfo(node.right).decimals === 0) {
                    const a = literalInfo(node.left).value, b = literalInfo(node.right).value;
                    if (gcdInt(a, b) === 1) return { status: "solved" };
                    return { status: "step", msg: `Goed! Vereenvoudig de breuk nog: deel teller en noemer door ${gcdInt(a, b)}.` };
                }
                return { status: "step", msg: stepMsg };
            }
            function checkExpectStep(raw, P) {
                let parts;
                const src = String(raw).trim().replace(/(?:=|\\approx|≈)\s*$/, "").trim();
                try { parts = parseChain(src); } catch (e) { return { status: "error", msg: e.message }; }
                const v = P.isGame ? "W" : "X";
                if (parts[0].ast.op !== "expect") return { status: "warning", msg: `Begin met E(${v}) = … Anders is je uitwerking niet volledig.` };
                if (parts.length < 2) return { status: "warning", msg: `Zet achter E(${v}) een = en je berekening: Σ ${v.toLowerCase()} · P(${v} = ${v.toLowerCase()}).` };
                let vals;
                try { vals = parts.map((pp, i) => i === 0 ? null : evalAst(pp.ast, P.ctx)); } catch (e) { return { status: "error", msg: e instanceof TypeError ? "Deze berekening kan ik niet lezen. Schrijf alleen getallen, breuken, · en binomial(…) achter het =-teken." : e.message }; }
                for (let i = 1; i < parts.length; i++) {
                    const tol = partTolerance(parts[i].ast, 1e-9);
                    if (!(Math.abs(vals[i] - P.E) <= tol)) {
                        const sumP = P.probs.reduce((a0, x) => a0 + x, 0);
                        if (P.isGame && Math.abs(vals[i] - (P.E + P.game.inzet)) <= Math.max(tol, 1e-9)) return { status: "error", msg: "Dat is de verwachte uitbetaling. De winst W is uitbetaling min inzet." };
                        return { status: "error", msg: `Dit is niet E(${v}). Vermenigvuldig elke waarde met zijn kans en tel alles op (gebruik de tabel).` + (Math.abs(sumP - 1) > 1e-9 ? "" : "") };
                    }
                }
                return finalFracCheck(parts[parts.length - 1].ast, P, `Goede tussenstap! Reken uit: breuk vereenvoudigen of afronden op ${P.decimals} decimalen.`);
            }

            // ---------- Animatiescherm ----------
            function buildVase(P) {
                const C = P.ctx91;
                const total = P.N, cols = Math.min(6, Math.max(3, Math.ceil(Math.sqrt(total * 1.4))));
                const rowsN = Math.ceil(total / cols);
                const W0 = 170, r = 11, gap = 4;
                const H0 = rowsN * (2 * r + gap) + 26;
                const svg = svgEl("svg", { viewBox: `0 0 ${W0} ${H0}`, width: W0, height: H0, style: "display:block; overflow:visible" });
                svgEl("path", { d: `M 12 4 L 12 ${H0 - 8} Q 12 ${H0 - 2} 20 ${H0 - 2} L ${W0 - 20} ${H0 - 2} Q ${W0 - 12} ${H0 - 2} ${W0 - 12} ${H0 - 8} L ${W0 - 12} 4`, fill: "rgba(219,234,254,0.35)", stroke: "#94a3b8", "stroke-width": 2 }, svg);
                const balls = [];
                const order = Array(P.R).fill(1).concat(Array(P.B).fill(2));
                const startX = (W0 - cols * (2 * r + gap) + gap) / 2 + r;
                order.forEach((c, i) => {
                    const row = Math.floor(i / cols), col = i % cols;
                    const cx = startX + col * (2 * r + gap), cy = H0 - 10 - r - row * (2 * r + gap);
                    const color = c === 1 ? C.one.color : C.two.color;
                    const el = svgEl("circle", { cx, cy, r, fill: color, stroke: "#334155", "stroke-width": 1 }, svg);
                    el.style.transition = "opacity 0.4s ease, transform 0.4s ease";
                    balls.push({ el, c, taken: false });
                });
                return {
                    svg, balls,
                    take(c) { const b = balls.find(bb => bb.c === c && !bb.taken); if (b) { b.taken = true; b.el.style.opacity = "0.15"; } },
                    highlight(c) { balls.forEach(b => { if (b.c === c && !b.taken) { b.el.setAttribute("stroke", "#facc15"); b.el.setAttribute("stroke-width", 3); } }); }
                };
            }
            function chip91(ctx, html, type, badge, anim) { return ctx.chipBox([{ html, type }], { badge, animCls: anim || "anim-enter" }); }
            function tableStage(P, ctx, upto, withXP) {
                const vals = [P.fr.map((f, i) => i < upto ? fracText(f[0], f[1]) : "")];
                if (withXP) vals.push(P.xs.map((x, i) => fracText(...simplifyFrac(x * P.fr[i][0], P.fr[i][1]))));
                const spec = Object.assign({}, P.tableSpec);
                if (!withXP) spec.rows = [P.tableSpec.rows[0]];
                else if (spec.rows.length < 2) spec.rows = [P.tableSpec.rows[0], { labelHtml: "x · P(X = x)", exact: P.xs.map((x, i) => x * P.probs[i]) }];
                return buildTableEditor(spec, vals, { readOnly: true, displayHtml: (r, c) => {
                    if (r === 0) return c < upto ? fracHtml(P.fr[c][0], P.fr[c][1]) : "…";
                    return fracHtml(...simplifyFrac(P.xs[c] * P.fr[c][0], P.fr[c][1]));
                } });
            }

            function render91Prev(P, k, ctx) {
                const boxes = k === 0 ? [chip91(ctx, P.label, "group", "gevraagd", "none")]
                    : k === 1 ? [chip91(ctx, `${P.N} ${P.ctx91.things}`, "num", null, "none")]
                    : [chip91(ctx, P.tableSpec ? "kansen per waarde" : P.notationHtml, "var1", null, "none")];
                boxes.forEach(b => ctx.row.appendChild(b));
            }

            function render91Step(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const C = P.ctx91;
                if (k === 0) {
                    col.appendChild(chipsRow(ctx, [
                        chip91(ctx, `${P.R} ${C.one.p}`, "num"), chip91(ctx, `${P.B} ${C.two.p}`, "num"),
                        P.n ? chip91(ctx, `${P.n} keer, zonder terugleggen`, "one") : null,
                        chip91(ctx, P.label, "group", "gevraagd")
                    ].filter(Boolean)));
                    return;
                }
                if (k === 1) {
                    const vase = buildVase(P);
                    vase.svg.classList.add("anim-enter");
                    col.appendChild(vase.svg);
                    if (P.tableSpec) {
                        ctx.schedule(() => col.appendChild(chipsRow(ctx, P.xs.map(x => chip91(ctx, `${P.isGame ? "W" : "X"} = ${P.isGame ? "€" + nl(x) : x}`, "var2")))), 600);
                    } else {
                        col.appendChild(chipsRow(ctx, [chip91(ctx, `totaal: ${P.N}`, "num")]));
                    }
                    return;
                }
                if (k === 2) {
                    const vase = buildVase(P);
                    if (P.type === "laplace") {
                        col.appendChild(vase.svg);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); vase.highlight(P.which); }, 400);
                        ctx.schedule(() => {
                            col.appendChild(chipsRow(ctx, [chip91(ctx, `gunstig: ${P.rawNum}`, "var1"), chip91(ctx, `mogelijk: ${P.rawDen}`, "num"), ctx.dot("→"), chip91(ctx, `${P.notationHtml} = ${fracHtml(P.rawNum, P.rawDen)}`, "group")]));
                        }, 1000);
                        return;
                    }
                    if (P.type === "ordered" || P.type === "unordered") {
                        col.appendChild(vase.svg);
                        const row = chipsRow(ctx, [chip91(ctx, P.notationHtml + " =", "var1")]);
                        col.appendChild(row);
                        const seq = P.type === "ordered" ? P.seq : Array(P.k).fill(1).concat(Array(P.n - P.k).fill(2));
                        if (P.type === "unordered") ctx.schedule(() => { row.appendChild(chip91(ctx, combHtml(P.n, P.kOrd), "var2", `${P.nOrd} volgordes`)); row.appendChild(ctx.dot("·")); }, 200);
                        seq.forEach((c, i) => ctx.schedule(() => {
                            if (!ctx.silent) ctx.Sound.ping(i + 1);
                            vase.take(c);
                            if (i > 0) row.appendChild(ctx.dot("·"));
                            row.appendChild(chip91(ctx, fracHtml(P.factors[i][0], P.factors[i][1]), c === 1 ? "group" : "num", `trekking ${i + 1}`, "anim-flip"));
                        }, 500 + i * 900));
                        if (P.type === "unordered") ctx.schedule(() => {
                            col.appendChild(chipsRow(ctx, [chip91(ctx, P.orders.join(", "), "one", `${combHtml(P.n, P.kOrd)} = ${P.nOrd} volgordes`), chip91(ctx, P.binomInlineHtml, "one", "of: Laplace met combinaties")]));
                        }, 600 + seq.length * 900);
                        return;
                    }
                    // tabellen: kansen één voor één invullen
                    const wrap = document.createElement("div");
                    col.appendChild(wrap);
                    const draw = (u) => { wrap.innerHTML = ""; wrap.appendChild(tableStage(P, ctx, u, false)); };
                    draw(0);
                    P.xs.forEach((x, i) => ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(i + 1); draw(i + 1); }, 500 + i * 700));
                    return;
                }
                // k === 3: antwoord
                if (!P.tableSpec) {
                    const row = chipsRow(ctx, [chip91(ctx, `${P.notationHtml} = ${P.calcHtml}`, "var1")]);
                    col.appendChild(row);
                    ctx.schedule(() => {
                        if (!ctx.silent) ctx.Sound.success();
                        row.appendChild(ctx.dot("="));
                        row.appendChild(chip91(ctx, `${fracHtml(P.Tnum, P.Tden)} ≈ ${nl(roundTo(P.target, 3), 3)}`, "group", "antwoord", "anim-flip"));
                    }, 900);
                    return;
                }
                const isE = P.type === "verwachting";
                col.appendChild(tableStage(P, ctx, P.xs.length, isE));
                ctx.schedule(() => {
                    if (!ctx.silent) ctx.Sound.success();
                    if (isE) col.appendChild(chip91(ctx, `${P.notationHtml} = ${fracHtml(P.Efr[0], P.Efr[1])}${P.Efr[1] !== 1 ? " ≈ " + nl(roundTo(P.E, P.decimals), P.decimals) : ""}`, "group", "verwachtingswaarde", "anim-flip"));
                    else col.appendChild(chip91(ctx, "som van de kansen = 1 ✓", "var1", "controle", "anim-flip"));
                    if (P.verdict) col.appendChild(chip91(ctx, P.verdict, "one", null, "anim-enter"));
                }, 800);
            }

            const APP = {
                categories: [
                    { name: "Laplace", icon: "🎯", cls: "bg-slate-50 border-slate-200" },
                    { name: "Vaste volgorde", icon: "➡️", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Volgorde maakt niet uit", icon: "🔀", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Kansverdeling", icon: "📋", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "Verwachtingswaarde", icon: "⚖️", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generate91,
                parseCustom: () => null,
                customError: "In 9.1 kun je (nog) geen eigen opgave invoeren. Kies een voorbeeld of een willekeurige opgave.",
                renderStep: render91Step,
                renderPrev: render91Prev,
                autoplayExtra: (P, k) => k === 2 ? (P.tableSpec ? 600 + P.xs.length * 700 : 600 + (P.n || 1) * 900) : k === 3 ? 1200 : 600,
                checkStep: (raw, P) => P.tableSpec ? checkExpectStep(raw, P) : checkFracStep(raw, P),
                maxUnlocked: (P, q) => (q.steps.length > 0 || q.tableDone) ? 2 : 1,
                lockHint: (P, q, k) => k === 2 ? (P.tableSpec ? "Vul eerst zelf de tabel in." : "Schrijf eerst zelf de kansnotatie en de berekening op.") : "Maak eerst de opgave zelf af.",
                emptyMsg: "Schrijf je stap op, bijvoorbeeld P(rood, blauw) = 5/8 · 3/7.",
                solvedSuffix: "Dit is het juiste antwoord."
            };
            APP.EXAMPLES = [
                buildP91("Laplace", { type: "laplace", R: 5, B: 3, n: 0, which: 1, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Laplace", { type: "laplace", R: 6, B: 4, n: 0, which: 2, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Laplace", { type: "laplace", R: 12, B: 15, n: 0, which: 1, ctx: CTX91[1], mode: "verhaal" }),
                buildP91("Vaste volgorde", { type: "ordered", R: 5, B: 3, n: 2, seq: [1, 2], ctx: CTX91[0], mode: "kaal" }),
                buildP91("Vaste volgorde", { type: "ordered", R: 4, B: 6, n: 3, seq: [1, 1, 1], ctx: CTX91[0], mode: "kaal" }),
                buildP91("Vaste volgorde", { type: "ordered", R: 4, B: 5, n: 2, seq: [2, 1], ctx: CTX91[2], mode: "verhaal" }),
                buildP91("Volgorde maakt niet uit", { type: "unordered", R: 5, B: 3, n: 2, k: 1, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Volgorde maakt niet uit", { type: "unordered", R: 5, B: 4, n: 3, k: 2, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Volgorde maakt niet uit", { type: "unordered", R: 6, B: 4, n: 3, k: 1, ctx: CTX91[3], mode: "verhaal" }),
                buildP91("Kansverdeling", { type: "verdeling", R: 3, B: 5, n: 2, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Kansverdeling", { type: "verdeling", R: 4, B: 4, n: 3, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Kansverdeling", { type: "verdeling", R: 3, B: 4, n: 2, ctx: CTX91[1], mode: "verhaal" }),
                buildP91("Verwachtingswaarde", { type: "verwachting", R: 3, B: 5, n: 2, ctx: CTX91[0], mode: "kaal" }),
                buildP91("Verwachtingswaarde", { type: "verwachting", R: 4, B: 3, n: 3, ctx: CTX91[2], mode: "verhaal" }),
                buildP91("Verwachtingswaarde", { type: "verwachting", R: 3, B: 5, n: 2, ctx: CTX91[0], mode: "kaal", game: { inzet: 2, pay: [0, 2, 10] } })
            ];
