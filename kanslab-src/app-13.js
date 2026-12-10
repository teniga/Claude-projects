            /* =================================================================
               6. OPGAVEN 1.3 — INTERPOLEREN, EXTRAPOLEREN EN EVENREDIGHEID
                  Lineair interpoleren/extrapoleren tussen of buiten twee
                  waarden; recht en omgekeerd evenredig herkennen en formule
               ================================================================= */
            const CTX13I = [
                { key: "plant", icon: "🌱", yv: "h", xv: "w", yHead: "h (cm)", xHead: "w (weken)", dec: 1,
                  desc: "h is de hoogte in cm en w is het aantal weken",
                  gen: () => { const x1 = randInt(2, 5), x2 = x1 + randChoice([2, 4]); const y1 = randInt(12, 25), r = randChoice([1.5, 2, 2.5, 3, 3.5]); return [x1, y1, x2, +(y1 + r * (x2 - x1)).toFixed(6)]; },
                  ask: (x, ex) => `Schat met lineair ${ex ? "extrapoleren" : "interpoleren"} de hoogte na ${fmt(x)} weken.`, xr: [0, 16], ans: y => `de hoogte is ongeveer ${fmt(y)} cm` },
                { key: "berg", icon: "⛰️", yv: "T", xv: "h", yHead: "T (graden)", xHead: "h (meter)", dec: 1,
                  desc: "T is de temperatuur in graden en h is de hoogte in meter",
                  gen: () => { const x1 = randChoice([500, 800, 1000]), x2 = x1 + randChoice([1000, 1500, 2000]); const y1 = randInt(14, 22); return [x1, y1, x2, +(y1 - 0.006 * (x2 - x1)).toFixed(6)]; },
                  ask: (x, ex) => `Schat met lineair ${ex ? "extrapoleren" : "interpoleren"} de temperatuur op ${fmt(x)} meter hoogte.`, step: 100, xr: [0, 4000], ans: y => `het is daar ongeveer ${fmt(y)} graden` },
                { key: "abonnement", icon: "📱", yv: "K", xv: "t", yHead: "K (euro)", xHead: "t (jaartal)", dec: 2, money: true,
                  desc: "K is de prijs per maand in euro en t is het jaartal",
                  gen: () => { const x1 = randChoice([2016, 2018, 2019]), x2 = x1 + randChoice([4, 5]); const y1 = randChoice([22, 25, 28, 30]), r = randChoice([0.8, 1.2, 1.5, 2]); return [x1, y1, x2, +(y1 + r * (x2 - x1)).toFixed(6)]; },
                  ask: (x, ex) => `Schat met lineair ${ex ? "extrapoleren" : "interpoleren"} de prijs in ${x}.`, xr: [2010, 2030], ans: y => `de prijs is ongeveer €${fmtMoney(y)}` },
                { key: "zwembad", icon: "🏊", yv: "V", xv: "t", yHead: "V (m³)", xHead: "t (uur)", dec: 1,
                  desc: "V is de hoeveelheid water in m³ en t is de tijd in uren",
                  gen: () => { const x1 = randInt(1, 3), x2 = x1 + randChoice([3, 5]); const y1 = randChoice([40, 55, 70]), r = randChoice([8, 12, 15, 18]); return [x1, y1, x2, +(y1 + r * (x2 - x1)).toFixed(6)]; },
                  ask: (x, ex) => `Een zwembad wordt gevuld. Schat met lineair ${ex ? "extrapoleren" : "interpoleren"} hoeveel water er na ${fmt(x)} uur in zit.`, xr: [0, 14], ans: y => `er zit ongeveer ${fmt(y)} m³ water in` }
            ];
            const CTX13E = {
                recht: [
                    { key: "benzine", icon: "⛽", yv: "K", xv: "V", yHead: "K (euro)", xHead: "V (liter)", money: true, desc: "K is de prijs in euro en V is het aantal liter benzine",
                      gen: () => ({ k: randChoice([1.85, 1.9, 1.95, 2.05]), xs: randChoice([[10, 20, 25, 40], [5, 15, 30, 45], [12, 20, 35, 50]]) }) },
                    { key: "kaas", icon: "🧀", yv: "K", xv: "g", yHead: "K (euro)", xHead: "g (kg)", money: true, desc: "K is de prijs in euro en g is het gewicht in kg",
                      gen: () => ({ k: randChoice([12, 14, 16, 18]), xs: randChoice([[0.25, 0.5, 0.75, 1.5], [0.2, 0.4, 1, 2.5], [0.5, 1.25, 2, 3]]) }) },
                    { key: "wandelen", icon: "🥾", yv: "s", xv: "t", yHead: "s (km)", xHead: "t (uur)", desc: "s is de afstand in km en t is de tijd in uren",
                      gen: () => ({ k: randChoice([4, 4.5, 5, 5.5]), xs: randChoice([[0.5, 1, 2, 3], [1, 1.5, 2.5, 4], [2, 3, 5, 6]]) }) }
                ],
                omg: [
                    { key: "reis", icon: "🚗", yv: "t", xv: "v", yHead: "t (uur)", xHead: "v (km/u)", desc: "t is de reistijd in uren en v is de gemiddelde snelheid in km per uur",
                      gen: () => { const k = randChoice([120, 180, 240, 360]); return { k, xs: [40, 60, 80, 120].filter(v => isTerminating(k / v) && Number.isInteger(k / v * 100)) }; } },
                    { key: "verdelen", icon: "🎁", yv: "B", xv: "n", yHead: "B (euro)", xHead: "n (personen)", money: true, desc: "B is het bedrag per persoon in euro en n is het aantal personen",
                      gen: () => { const k = randChoice([120, 180, 240, 300]); return { k, xs: [2, 3, 4, 5, 6, 8, 10].filter(n => Number.isInteger(k / n * 100)).slice(0, 4) }; } },
                    { key: "rechthoek", icon: "▭", yv: "l", xv: "w", yHead: "l (cm)", xHead: "w (cm)", desc: "Een rechthoek heeft steeds dezelfde oppervlakte. l is de lengte in cm en w is de breedte in cm",
                      gen: () => { const k = randChoice([24, 36, 48, 60]); return { k, xs: [2, 3, 4, 5, 6, 8].filter(w => Number.isInteger(k / w * 10)).slice(0, 4) }; } }
                ],
                lin: [
                    { key: "huur", icon: "🛶", yv: "K", xv: "t", yHead: "K (euro)", xHead: "t (uur)", money: true, desc: "K is de huurprijs van een kano in euro en t is het aantal uur",
                      gen: () => ({ a: randChoice([6, 7.5, 8, 10]), b: randChoice([5, 10, 12.5]), xs: [1, 2, 4, 6] }) }
                ]
            };
            const CAT13 = ["Interpoleren", "Extrapoleren", "Recht evenredig", "Omgekeerd evenredig", "Welk verband?"];
            const TYPE13 = { "Interpoleren": "interp", "Extrapoleren": "extrap", "Recht evenredig": "recht", "Omgekeerd evenredig": "omg", "Welk verband?": "mix" };

            function tableRowsHtml(xHead, yHead, xs, ys, extra, money) {
                const td = "border:1px solid #cbd5e1; padding:2px 10px; text-align:center; min-width:34px;";
                let h = `<table style="border-collapse:collapse; margin:4px 0; background:#fff;"><tr><th style="${td} background:#f1f5f9">${xHead}</th>${xs.map(x => `<td style="${td} background:#f1f5f9">${fmt(x)}</td>`).join("")}</tr>` +
                    `<tr><th style="${td}">${yHead}</th>${ys.map(y => `<td style="${td}">${money ? fmtMoney(y) : fmt(y)}</td>`).join("")}</tr>`;
                if (extra) h += `<tr><th style="${td} background:#fef3c7">${extra.head}</th>${extra.vals.map(v => `<td style="${td} background:#fffbeb; font-weight:700">${v}</td>`).join("")}</tr>`;
                return h + `</table>`;
            }

            function buildP13(category, spec) {
                const type = TYPE13[category];
                const C = spec.ctx || null;
                const yv = C ? C.yv : "y", xv = C ? C.xv : "x";
                const soft = t => `<span style="color:var(--text-soft)">${t}</span>`;
                const P = { category, type, yv, xv, story: C, ctx13: C, money: Boolean(C && C.money) };
                if (type === "interp" || type === "extrap") {
                    const [x1, y1, x2, y2] = spec.pts4, x0 = spec.x0;
                    const a = +((y2 - y1) / (x2 - x1)).toFixed(10), b = +(y1 - a * x1).toFixed(10);
                    const ref = (type === "extrap" && x0 > x2) ? [x2, y2] : [x1, y1];
                    const target = +(ref[1] + a * (x0 - ref[0])).toFixed(10);
                    const D = C ? C.dec : (isTerminating(target) && Number.isInteger(+(target * 10).toFixed(6)) ? 1 : 2);
                    Object.assign(P, { a, b, pts: [[x1, y1], [x2, y2]], x0, target, decimals: D, ref, needRc: false });
                    const tbl = tableRowsHtml(C ? C.xHead : "x", C ? C.yHead : "y", [x1, x2], [y1, y2], null, P.money);
                    P.tableHtml = tbl;
                    const ask = C ? C.ask(x0, type === "extrap") : `Bereken met lineair ${type === "extrap" ? "extrapoleren" : "interpoleren"} de waarde van y bij x = ${fmt(x0)}.`;
                    P.storyHtml = `${C ? C.desc + ". " : ""}In de tabel staan twee waarnemingen; neem aan dat het verband daartussen lineair is.${tbl}<strong>${ask}</strong> <span style="color:var(--text-soft)">(${D === 0 ? "Rond af op een heel getal." : "Rond zo nodig af op " + D + " " + (D === 1 ? "decimaal" : "decimalen") + "."})</span>`;
                    const dx = +(x0 - ref[0]).toFixed(6);
                    P.rcCalcHtml = `a = Δ${vHtml(yv)} / Δ${vHtml(xv)} = (${fmt(y2)} − ${fmt(y1)}) / (${fmt(x2)} − ${fmt(x1)}) = ${numHtml(a)}`;
                    P.calcHtml = `${fmt(ref[1])} ${dx * a < 0 ? "−" : "+"} ${fmt(Math.abs(dx))} · ${numHtml(Math.abs(a))}`;
                    const tShow = P.money ? fmtMoney(roundTo(target, 2)) : fmt(roundTo(target, D));
                    P.ansHtml = `${vHtml(yv)} ${near(roundTo(target, D), target) ? "=" : "≈"} ${tShow}`;
                    P.label = `${vHtml(yv)} bij ${vHtml(xv)} = ${fmt(x0)}`;
                    P.equationLatex = `\\text{${C ? C.icon + " " : ""}${yv} bij ${xv} = ${fmt(x0)}}`;
                    P.btnHtml = `${C ? C.icon + " " : ""}${fmt(x1)} → ${fmt(x2)}, ${vHtml(xv)} = ${fmt(x0)}`;
                    P.notebook = [P.rcCalcHtml + soft(" (toename per 1)"), `${vHtml(yv)} = ${P.calcHtml} ${near(roundTo(target, D), target) ? "=" : "≈"} ${tShow}`]
                        .concat(C ? [soft(C.ans(roundTo(target, D)) + ".")] : [])
                        .concat(type === "extrap" ? [soft("Extrapoleren is minder betrouwbaar dan interpoleren: je weet niet of het verband buiten de metingen lineair blijft.")] : []);
                    P.explanations = [
                        { title: "Stap 1: De opgave", body: P.storyHtml.replace(/<table[\s\S]*<\/table>/, " "), rule: type === "extrap" ? "Extrapoleren: een waarde schatten búiten de gegeven waarden." : "Interpoleren: een waarde schatten tússen twee gegeven waarden." },
                        { title: "Stap 2: Toename per 1", body: `${P.rcCalcHtml}.`, rule: "Ga ervan uit dat het verband tussen de twee waarnemingen lineair is." },
                        { title: "Stap 3: Invullen", body: `Vanaf ${vHtml(xv)} = ${fmt(ref[0])} is het ${fmt(dx)} verder: ${vHtml(yv)} = ${P.calcHtml}.`, rule: "Begin bij een bekend punt en tel er (aantal stappen) × (toename per 1) bij op." },
                        { title: "Stap 4: Antwoord", body: `${P.ansHtml}.${type === "extrap" ? " Let op: extrapoleren is minder betrouwbaar." : ""}`, rule: "Of: stel de formule op (zoals in 1.2) en vul de waarde in." }
                    ];
                    P.banners = [[], [P.rcCalcHtml], [`${vHtml(yv)} = ${P.calcHtml}`], [`<strong style="color:var(--emerald-dark)">${P.ansHtml}</strong>`]];
                    return P;
                }
                // ---------- Evenredigheid ----------
                const kind = spec.kind;                       // "recht" | "omg" | "lin"
                const xs = spec.xs;
                const ys = xs.map(x => +(kind === "recht" ? spec.k * x : kind === "omg" ? spec.k / x : spec.a * x + spec.b).toFixed(6));
                Object.assign(P, { kind, k: spec.k, a: kind === "lin" ? spec.a : spec.k, b: kind === "lin" ? spec.b : 0, xs, ys });
                const xH = C ? C.xHead : "x", yH = C ? C.yHead : "y";
                P.tableHtml = tableRowsHtml(xH, yH, xs, ys, null, P.money);
                const quot = xs.map((x, i) => ys[i] / x), prod = xs.map((x, i) => ys[i] * x);
                P.extraRow = kind === "omg" ? { head: `${vHtml(xv)} · ${vHtml(yv)}`, vals: prod.map(v => fmt(+v.toFixed(6))) }
                    : kind === "recht" ? { head: `${vHtml(yv)} / ${vHtml(xv)}`, vals: quot.map(v => fmt(+v.toFixed(6))) }
                    : { head: `${vHtml(yv)} / ${vHtml(xv)}`, vals: quot.map(v => numText(+v.toFixed(6))) };
                const ask = type === "mix" ? `Onderzoek of het verband recht evenredig, omgekeerd evenredig of geen van beide is. Stel een formule op voor ${yv}.`
                    : type === "recht" ? `Laat zien dat ${yv} recht evenredig is met ${xv} en stel een formule op.` : `Laat zien dat ${yv} omgekeerd evenredig is met ${xv} en stel een formule op.`;
                P.storyHtml = `${C ? C.desc + "." : "In de tabel staat het verband tussen x en y."}${P.tableHtml}<strong>${ask}</strong>`;
                const formula = kind === "omg" ? `${vHtml(yv)} = ${fracOfHtml(fmt(spec.k), vHtml(xv))}` : linHtml(P.a, P.b, yv, xv);
                P.formulaHtml = formula;
                P.constHtml = kind === "omg" ? `a = ${vHtml(xv)} · ${vHtml(yv)} = ${fmt(xs[0])} · ${fmt(ys[0])} = ${fmt(spec.k)}`
                    : kind === "recht" ? `a = ${vHtml(yv)} / ${vHtml(xv)} = ${fmt(ys[0])} / ${fmt(xs[0])} = ${numHtml(spec.k)}`
                    : `a = Δ${vHtml(yv)} / Δ${vHtml(xv)} = (${fmt(ys[1])} − ${fmt(ys[0])}) / (${fmt(xs[1])} − ${fmt(xs[0])}) = ${numHtml(spec.a)}`;
                const verdict = kind === "omg" ? `Het product ${vHtml(xv)} · ${vHtml(yv)} is steeds ${fmt(spec.k)}: ${vHtml(yv)} is omgekeerd evenredig met ${vHtml(xv)}.`
                    : kind === "recht" ? `Het quotiënt ${vHtml(yv)} / ${vHtml(xv)} is steeds ${numHtml(spec.k)}: ${vHtml(yv)} is recht evenredig met ${vHtml(xv)}.`
                    : `Het quotiënt ${vHtml(yv)} / ${vHtml(xv)} en het product zijn niet constant, maar de toename is wel gelijk: het verband is lineair, niet evenredig.`;
                P.verdict = verdict;
                P.label = `${vHtml(yv)} = …`;
                P.equationLatex = `\\text{${C ? C.icon + " " : ""}${yv} = ?}`;
                P.btnHtml = `${C ? C.icon + " " + C.key : "tabel " + xs.map(fmt).join(", ")}`;
                P.notebook = [tableRowsHtml(xH, yH, xs, ys, P.extraRow, P.money), verdict, P.constHtml, `<strong>${formula}</strong>`];
                const rule = "Recht evenredig: y = a · x (y / x constant). Omgekeerd evenredig: y = a / x (x · y constant).";
                P.explanations = [
                    { title: "Stap 1: De opgave", body: P.storyHtml.replace(/<table[\s\S]*<\/table>/, " "), rule },
                    { title: kind === "omg" ? "Stap 2: Product" : "Stap 2: Quotiënt", body: verdict, rule: kind === "omg" ? "Reken bij elke kolom x · y uit." : "Reken bij elke kolom y / x uit." },
                    { title: "Stap 3: Formule", body: `${P.constHtml}, dus ${formula}.`, rule },
                    { title: "Stap 4: Grafiek", body: kind === "recht" ? "De grafiek is een rechte lijn door de oorsprong (0, 0)." : kind === "omg" ? "De grafiek is een hyperbool: hoe groter x, hoe kleiner y (maar nooit 0)." : "De grafiek is een rechte lijn, maar niet door de oorsprong.", rule: "Recht evenredig: lijn door (0, 0). Omgekeerd evenredig: hyperbool." }
                ];
                P.banners = [[], [verdict], [P.constHtml, `<strong>${formula}</strong>`], [`<strong style="color:var(--emerald-dark)">${formula}</strong>`]];
                return P;
            }

            // ---------- Generator ----------
            function genInterp(type, C) {
                for (let t = 0; t < 80; t++) {
                    let x1, y1, x2, y2;
                    if (C) [x1, y1, x2, y2] = C.gen();
                    else { x1 = randInt(1, 6); x2 = x1 + randChoice([2, 4, 5]); y1 = randInt(4, 30); y2 = y1 + randChoice([-6, -4, -3, 3, 4, 6, 8, 10]); }
                    let x0;
                    const st = C && C.step ? C.step : 1;
                    if (type === "interp") {
                        const n = Math.round((x2 - x1) / st);
                        if (n < 2) continue;
                        x0 = x1 + st * randInt(1, n - 1);
                    } else {
                        x0 = Math.random() < 0.7 ? x2 + st * randInt(1, 3) : x1 - st * randInt(1, 2);
                        if (C && (x0 < C.xr[0] || x0 > C.xr[1])) continue;
                    }
                    const a = (y2 - y1) / (x2 - x1);
                    if (!toFrac(a) && !isTerminating(a)) continue;
                    const v = y1 + a * (x0 - x1);
                    if (C && C.yv !== "T" && v < 0) continue;
                    return { pts4: [x1, y1, x2, y2], x0 };
                }
                return { pts4: [2, 10, 6, 22], x0: 3 };
            }
            function generate13(categoryChoice, mode) {
                const cat = categoryChoice === "mixed" ? randChoice(CAT13) : categoryChoice;
                const type = TYPE13[cat];
                const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                if (type === "interp" || type === "extrap") {
                    const C = useStory ? randChoice(CTX13I) : null;
                    return buildP13(cat, Object.assign({ ctx: C }, genInterp(type, C)));
                }
                const kind = type === "mix" ? randChoice(["recht", "omg", "lin"]) : type;
                if (useStory) {
                    const C = randChoice(CTX13E[kind]);
                    const g = C.gen();
                    return buildP13(cat, Object.assign({ ctx: C, kind }, g));
                }
                if (kind === "recht") return buildP13(cat, { kind, k: randChoice([0.5, 1.5, 2, 2.5, 3, 4, 1.2, 0.8]), xs: randChoice([[1, 2, 5, 8], [2, 3, 6, 10], [4, 5, 10, 15]]) });
                if (kind === "omg") { const k = randChoice([12, 24, 36, 48, 60, 72]); return buildP13(cat, { kind, k, xs: [1, 2, 3, 4, 5, 6, 8, 10, 12].filter(x => Number.isInteger(k / x * 10)).slice(1, 5) }); }
                return buildP13(cat, { kind, a: randChoice([2, 3, -2, 1.5, 4]), b: randChoice([3, 5, -4, 6, 10]), xs: [1, 2, 4, 5] });
            }

            // ---------- Nakijken ----------
            function checkInterp(raw, P, q) {
                const kind = lineKind(raw, P);
                const Pnr = Object.assign({}, P, { needRc: false, rcOnly: false });
                if (kind) {
                    const res = checkTwoPointLine(raw, Pnr, q);
                    if (res.status === "solved") return { status: "step", note: "formule", msg: `Goed, dat is de formule. Vul nu ${P.xv} = ${fmt(P.x0)} in: ${P.yv} = …` };
                    if (res.status === "step" && kind === "rc") return { status: "step", note: "toename per 1", msg: `Goed, de toename per 1 is ${numHtml(P.a)}. Bereken nu ${P.yv} bij ${P.xv} = ${fmt(P.x0)}: begin bij een bekende waarde en tel ${fmt(Math.abs(P.x0 - P.ref[0]))} × ${numHtml(P.a)} erbij op (of eraf).` };
                    return res;
                }
                let parts;
                try { parts = parseChain(stripEnd(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                const done = q.steps.map(st => lineKind(st.latex, P));
                let start = 0;
                if (parts[0].ast.op === "var") {
                    if (parts[0].ast.name !== P.yv) return { status: "warning", msg: `Schrijf ${P.yv} = … (of alleen de berekening).${caseHint(parts[0].ast.name, P.yv)}` };
                    start = 1;
                }
                if (parts.length - start < 1) return { status: "warning", msg: `Zet achter ${P.yv} = je berekening.` };
                if (!done.includes("rc") && !done.includes("formula") && !done.includes("formb")) return { status: "warning", msg: `Bereken eerst de toename per 1: a = Δ${P.yv} / Δ${P.xv} = …` };
                const T = P.target, D = P.decimals;
                for (let i = start; i < parts.length; i++) {
                    const vs = collectVars(parts[i].ast);
                    if (vs.has(P.xv)) return { status: "warning", msg: `Vul ${P.xv} = ${fmt(P.x0)} in: schrijf het getal op de plaats van ${P.xv}.` };
                    if (vs.size) return { status: "warning", msg: "Achter het =-teken horen alleen getallen." };
                    let v;
                    try { v = evalAst(parts[i].ast, { vars: {} }); } catch (e) { return { status: "error", msg: e.message }; }
                    const lit = literalInfo(parts[i].ast);
                    if (near(v, T, 1e-7)) continue;
                    if (lit && i === parts.length - 1 && near(v, T, 0.5 * Math.pow(10, -lit.decimals) + 1e-9)) {
                        if (lit.decimals >= D) continue;
                        return { status: "warning", msg: `Rond af op ${D} ${D === 1 ? "decimaal" : "decimalen"}.` };
                    }
                    const fromOther = P.pts.find(p => !near(p[0], P.ref[0]));
                    if (near(v, P.ref[1] + P.a * (P.ref[0] - P.x0), 1e-7) || (fromOther && near(v, fromOther[1] + P.a * (P.x0 - P.ref[0]), 1e-7))) return { status: "error", msg: `Let op: tel het juiste aantal stappen vanaf het punt waar je begint. Van ${P.xv} = ${fmt(P.ref[0])} naar ${P.xv} = ${fmt(P.x0)} is ${fmt(P.x0 - P.ref[0])}.` };
                    return { status: "error", msg: `Dat klopt niet. Begin bij ${P.xv} = ${fmt(P.ref[0])} (${P.yv} = ${fmt(P.ref[1])}) en tel er ${fmt(P.x0 - P.ref[0])} × ${numHtml(P.a)} bij op.` };
                }
                if (literalInfo(parts[parts.length - 1].ast)) return { status: "solved" };
                return { status: "step", msg: "Goed! Reken het nu uit en rond zo nodig af." };
            }
            // Soort formule: { kind: "recht"|"omg"|"lin", k, a, b } of null
            function formulaShape(ast, v) {
                const lin = linOf(ast, v);
                if (lin) return near(lin.b, 0) ? { kind: "recht", k: lin.a, a: lin.a, b: 0 } : { kind: "lin", a: lin.a, b: lin.b };
                const f = t => evalAst(ast, { vars: { [v]: t } });
                const c1 = f(1), c2 = f(2) * 2, c3 = f(5) * 5;
                if ([c1, c2, c3].every(Number.isFinite) && near(c1, c2, 1e-7) && near(c1, c3, 1e-7)) return { kind: "omg", k: c1 };
                return null;
            }
            function checkEven(raw, P, q) {
                let parts;
                try { parts = parseChain(prepTwoPoint(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                if (parts.length < 2) return { status: "warning", msg: `Schrijf eerst de constante op (a = …) en daarna de formule: ${P.yv} = …` };
                const L = parts[0].ast;
                const hasA = q.steps.some(st => { try { const p0 = parseChain(prepTwoPoint(st.latex)); return p0[0].ast.op === "var" && p0[0].ast.name === "a"; } catch (e) { return false; } });
                const target = P.kind === "lin" ? P.a : P.k;
                if (L.op === "var" && L.name === "a") {
                    for (let i = 1; i < parts.length; i++) {
                        let v;
                        try { v = evalAst(parts[i].ast, { vars: {} }); } catch (e) { return { status: "error", msg: e.message }; }
                        if (near(v, target, 1e-7)) continue;
                        const x0 = P.xs[0], y0 = P.ys[0];
                        if (P.kind === "recht" && near(v, x0 * y0, 1e-7)) return { status: "error", msg: `Bij recht evenredig is het quotiënt ${P.yv} / ${P.xv} constant, niet het product.` };
                        if (P.kind === "omg" && near(v, y0 / x0, 1e-7)) return { status: "error", msg: `Kijk naar het quotiënt ${P.yv} / ${P.xv}: dat is niet steeds gelijk. Reken het product ${P.xv} · ${P.yv} uit.` };
                        if (near(v, x0 / y0, 1e-7)) return { status: "error", msg: `Je hebt ${P.xv} / ${P.yv} gedaan; deel ${P.yv} door ${P.xv}.` };
                        return { status: "error", msg: P.kind === "omg" ? `a = ${P.xv} · ${P.yv} klopt niet. Neem een kolom uit de tabel: ${fmt(x0)} · ${fmt(y0)}.` : P.kind === "recht" ? `a = ${P.yv} / ${P.xv} klopt niet. Neem een kolom uit de tabel: ${fmt(y0)} / ${fmt(x0)}.` : `Dat klopt niet. Is het quotiënt of het product steeds gelijk? Zo niet: kijk naar de toename.` };
                    }
                    const f = finalNum(parts[parts.length - 1].ast, target, "a");
                    if (f.warn) return { status: "warning", msg: f.warn };
                    if (!f.ok) return { status: "step", msg: f.more };
                    return { status: "step", note: "constante", msg: `Goed! Schrijf nu de formule op: ${P.yv} = …` };
                }
                if (L.op !== "var" || L.name !== P.yv) return { status: "warning", msg: `Schrijf de formule op als ${P.yv} = …${L.op === "var" ? caseHint(L.name, P.yv) : ""}` };
                if (parts.length > 2) return { status: "warning", msg: "Schrijf de formule op met één =-teken." };
                const vs = collectVars(parts[1].ast);
                for (const v of vs) if (v !== P.xv) return { status: "warning", msg: `Gebruik rechts alleen de letter ${P.xv}.${caseHint(v, P.xv)}` };
                if (!vs.has(P.xv)) return { status: "error", msg: `In je formule staat de letter ${P.xv} niet.` };
                if (P.type !== "mix" && !hasA) return { status: "warning", msg: P.kind === "omg" ? `Laat eerst zien dat het product constant is: a = ${P.xv} · ${P.yv} = …` : `Laat eerst zien dat het quotiënt constant is: a = ${P.yv} / ${P.xv} = …` };
                let sh;
                try { sh = formulaShape(parts[1].ast, P.xv); } catch (e) { return { status: "error", msg: e.message }; }
                if (!sh) return { status: "error", msg: "Deze formule past niet bij een recht evenredig, omgekeerd evenredig of lineair verband." };
                if (sh.kind !== P.kind) {
                    if (P.kind === "omg") return { status: "error", msg: `Kijk naar het product ${P.xv} · ${P.yv}: dat is steeds ${fmt(P.k)}. Het verband is omgekeerd evenredig: ${P.yv} = a / ${P.xv}.` };
                    if (P.kind === "recht") return { status: "error", msg: `Het quotiënt ${P.yv} / ${P.xv} is steeds ${numHtml(P.k)}. Het verband is recht evenredig: ${P.yv} = a · ${P.xv}, zonder startgetal.` };
                    return { status: "error", msg: `Quotiënt en product zijn niet constant, dus het verband is niet evenredig. De toename is wel steeds gelijk: het is lineair, ${P.yv} = a · ${P.xv} + b.` };
                }
                if (P.kind === "lin") {
                    const d = linDiffMsg(sh, Object.assign({}, P, { dyDx: true }), true);
                    return d || { status: "solved" };
                }
                if (near(sh.k, P.k)) return { status: "solved" };
                if (!isTerminating(P.k) && near(sh.k, P.k, 0.006)) return { status: "warning", msg: `Rond niet af: gebruik de breuk ${numText(P.k)}.` };
                return { status: "error", msg: `Het getal a klopt niet. ${P.kind === "omg" ? `a = ${P.xv} · ${P.yv} = ${fmt(P.k)}` : `a = ${P.yv} / ${P.xv}`}.` };
            }

            // ---------- Animatiescherm ----------
            function chip13(ctx, html, type, badge, anim) { return ctx.chipBox([{ html: `<span>${html}</span>`, type }], { badge, animCls: anim || "anim-enter" }); }
            function graph13(P) {
                const C = P.ctx13;
                if (P.type === "interp" || P.type === "extrap") {
                    const xs = P.pts.map(p => p[0]).concat([P.x0]);
                    const lo = Math.min(...xs), hi = Math.max(...xs), pad = (hi - lo) * 0.15 || 1;
                    const x0 = C && C.key === "abonnement" ? lo - pad : Math.max(0, lo - pad), x1 = hi + pad;
                    const ys = P.pts.map(p => p[1]).concat([P.target]);
                    let ylo = Math.min(...ys), yhi = Math.max(...ys);
                    const yst = niceStep((yhi - ylo) || 1, 4);
                    ylo = Math.floor(ylo / yst - 0.5) * yst; yhi = Math.ceil(yhi / yst + 0.5) * yst;
                    if (ylo < 0 && Math.min(...ys) >= 0) ylo = 0;
                    return linGraph({ xmin: x0, xmax: x1, ymin: ylo, ymax: yhi, xstep: niceStep(x1 - x0, 5), ystep: yst, W: 300, H: 210, xlab: C ? C.xHead : "x", ylab: C ? C.yHead : "y" });
                }
                const xmax = Math.max(...P.xs) * 1.15;
                const ys = P.ys.concat(P.kind === "lin" ? [P.b] : [0]);
                let yhi = Math.max(...ys) * 1.15, ylo = Math.min(0, ...ys);
                if (P.kind === "omg") yhi = Math.max(...P.ys) * 1.3;
                const yst = niceStep(yhi - ylo, 5);
                return linGraph({ xmin: 0, xmax, ymin: ylo < 0 ? Math.floor(ylo / yst) * yst : 0, ymax: Math.ceil(yhi / yst) * yst, xstep: niceStep(xmax, 6), ystep: yst, W: 300, H: 210, xlab: C ? C.xHead : "x", ylab: C ? C.yHead : "y" });
            }
            function tableEl(html) { const d = document.createElement("div"); d.className = "anim-enter math-font"; d.innerHTML = html; return d; }
            function render13Prev(P, k, ctx) {
                const html = k === 0 ? P.label : (P.type === "interp" || P.type === "extrap") ? (k === 1 ? `a = ${numHtml(P.a)}` : `${vHtml(P.yv)} = ${P.calcHtml}`) : (k === 1 ? P.constHtml : P.formulaHtml);
                ctx.row.appendChild(chip13(ctx, html, k === 0 ? "group" : "var1", null, "none"));
            }
            function render13Step(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const isI = P.type === "interp" || P.type === "extrap";
                if (k === 0) {
                    col.appendChild(tableEl(P.tableHtml));
                    col.appendChild(chipsRow(ctx, [chip13(ctx, P.label, "group", "gevraagd")]));
                    return;
                }
                if (isI) {
                    const g = graph13(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                    const [A, B] = P.pts;
                    g.dot(A[0], A[1]); g.dot(B[0], B[1]);
                    if (k === 1) {
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(1); g.seg(A[0], A[1], B[0], B[1], { stroke: "#2563eb", "stroke-width": 2.4 }); }, 400);
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); g.seg(A[0], A[1], B[0], A[1], { stroke: "#64748b", "stroke-dasharray": "3 2" }); g.seg(B[0], A[1], B[0], B[1], { stroke: "#f59e0b", "stroke-width": 2.6 }); }, 1000);
                        ctx.schedule(() => col.appendChild(chipsRow(ctx, [chip13(ctx, P.rcCalcHtml, "var2", "toename per 1", "anim-flip")])), 1600);
                        return;
                    }
                    g.seg(A[0], A[1], B[0], B[1], { stroke: "#2563eb", "stroke-width": 2.4 });
                    if (P.type === "extrap") ctx.schedule(() => { const lo = Math.min(P.x0, A[0]), hi = Math.max(P.x0, B[0]); g.seg(lo, P.a * lo + P.b, hi, P.a * hi + P.b, { stroke: "#2563eb", "stroke-dasharray": "6 4", "stroke-width": 2 }); }, 300);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(3); g.dot(P.x0, P.target, { r: 5, fill: "#f59e0b" }); }, 800);
                    if (k === 2) { ctx.schedule(() => col.appendChild(chipsRow(ctx, [chip13(ctx, `${vHtml(P.yv)} = ${P.calcHtml}`, "var2", `vanaf ${P.xv} = ${fmt(P.ref[0])}`, "anim-flip")])), 1300); return; }
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip13(ctx, P.ansHtml, "var1", "antwoord")); if (P.type === "extrap") col.appendChild(chip13(ctx, "Extrapoleren is minder betrouwbaar dan interpoleren.", "one")); }, 1300);
                    return;
                }
                if (k === 1) {
                    const wrap = document.createElement("div"); col.appendChild(wrap);
                    const draw = n => { wrap.innerHTML = ""; wrap.appendChild(tableEl(tableRowsHtml(P.ctx13 ? P.ctx13.xHead : "x", P.ctx13 ? P.ctx13.yHead : "y", P.xs, P.ys, { head: P.extraRow.head, vals: P.extraRow.vals.map((v, i) => i < n ? v : "…") }, P.money))); };
                    draw(0);
                    P.xs.forEach((x, i) => ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(i + 1); draw(i + 1); }, 500 + i * 550));
                    ctx.schedule(() => col.appendChild(chip13(ctx, P.verdict, "one", P.kind === "lin" ? "niet evenredig" : P.kind === "omg" ? "product constant" : "quotiënt constant", "anim-flip")), 700 + P.xs.length * 550);
                    return;
                }
                if (k === 2) {
                    col.appendChild(chip13(ctx, P.constHtml, "var2", "constante"));
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip13(ctx, P.formulaHtml, "var1", "formule", "anim-flip")); }, 800);
                    return;
                }
                const g = graph13(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                if (P.kind === "omg") g.curve(x => P.k / x, {}, 0.02); else g.line(P.a, P.b, {}, 0);
                P.xs.forEach((x, i) => ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(i + 1); g.dot(x, P.ys[i], { fill: "#f59e0b" }); }, 300 + i * 300));
                ctx.schedule(() => col.appendChild(chip13(ctx, P.explanations[3].body, "one")), 400 + P.xs.length * 300);
            }

            const lvl13 = q => {
                if (q.solved) return 3;
                const P = q.problem;
                if (P.type === "interp" || P.type === "extrap") { const k = q.steps.map(st => lineKind(st.latex, P)); return (k.includes("rc") || k.includes("formula")) ? 1 : 0; }
                return q.steps.length ? 1 : 0;
            };
            const APP = {
                categories: [
                    { name: "Interpoleren", icon: "↔️", cls: "bg-slate-50 border-slate-200" },
                    { name: "Extrapoleren", icon: "➡️", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Recht evenredig", icon: "📏", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Omgekeerd evenredig", icon: "🔄", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "Welk verband?", icon: "🤔", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generate13,
                parseCustom: () => null,
                customError: "In 1.3 kun je (nog) geen eigen opgave invoeren. Kies een voorbeeld of een willekeurige opgave.",
                renderStep: render13Step,
                renderPrev: render13Prev,
                autoplayExtra: (P, k) => k === 0 ? 300 : k === 1 ? 2600 : 1600,
                checkStep: (raw, P, q) => (P.type === "interp" || P.type === "extrap") ? checkInterp(raw, P, q) : checkEven(raw, P, q),
                maxUnlocked: (P, q) => lvl13(q),
                animPos: q => lvl13(q),
                stepLabels: P => (P.type === "interp" || P.type === "extrap") ? ["Opgave", "Toename per 1", "Invullen", "Antwoord"] : ["Opgave", P.type === "mix" ? "Quotiënt of product" : P.kind === "omg" ? "Product" : "Quotiënt", "Formule", "Grafiek"],
                lockHint: (P, q, k) => (P.type === "interp" || P.type === "extrap") ? (k === 1 ? "Bereken eerst zelf de toename per 1: a = Δy / Δx." : "Reken het eerst zelf uit.") : (k === 1 ? "Reken eerst zelf het quotiënt y / x of het product x · y uit: a = …" : "Schrijf eerst zelf de formule op."),
                emptyMsg: "Schrijf je stap op, bijvoorbeeld a = (22 − 10) / (6 − 2) = 3.",
                solvedSuffix: "Dit is het juiste antwoord."
            };
            APP.EXAMPLES = [
                buildP13("Interpoleren", { pts4: [2, 10, 6, 22], x0: 3, ctx: null }),
                buildP13("Interpoleren", { pts4: [4, 18, 8, 28], x0: 5, ctx: CTX13I[0] }),
                buildP13("Interpoleren", { pts4: [2018, 25, 2023, 31], x0: 2021, ctx: CTX13I[2] }),
                buildP13("Extrapoleren", { pts4: [2, 10, 6, 22], x0: 9, ctx: null }),
                buildP13("Extrapoleren", { pts4: [1000, 18, 2500, 9], x0: 3200, ctx: CTX13I[1] }),
                buildP13("Extrapoleren", { pts4: [2, 55, 5, 91], x0: 8, ctx: CTX13I[3] }),
                buildP13("Recht evenredig", { kind: "recht", k: 2.5, xs: [2, 3, 6, 10], ctx: null }),
                buildP13("Recht evenredig", { kind: "recht", k: 1.9, xs: [10, 20, 25, 40], ctx: CTX13E.recht[0] }),
                buildP13("Recht evenredig", { kind: "recht", k: 16, xs: [0.25, 0.5, 0.75, 1.5], ctx: CTX13E.recht[1] }),
                buildP13("Omgekeerd evenredig", { kind: "omg", k: 24, xs: [2, 3, 4, 6], ctx: null }),
                buildP13("Omgekeerd evenredig", { kind: "omg", k: 240, xs: [40, 60, 80, 120], ctx: CTX13E.omg[0] }),
                buildP13("Omgekeerd evenredig", { kind: "omg", k: 180, xs: [2, 3, 4, 5], ctx: CTX13E.omg[1] }),
                buildP13("Welk verband?", { kind: "lin", a: 3, b: 5, xs: [1, 2, 4, 5], ctx: null }),
                buildP13("Welk verband?", { kind: "omg", k: 36, xs: [2, 3, 4, 6], ctx: CTX13E.omg[2] }),
                buildP13("Welk verband?", { kind: "lin", a: 7.5, b: 10, xs: [1, 2, 4, 6], ctx: CTX13E.lin[0] })
            ];
