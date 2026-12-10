            /* =================================================================
               6. OPGAVEN 1.2 — EEN LIJN DOOR TWEE GEGEVEN PUNTEN
                  rc = Δy/Δx, punt invullen → b, formule; ook uit een grafiek,
                  een tabel en evenwijdige lijnen
               ================================================================= */
            const CTX12 = [
                { key: "loodgieter", icon: "🔧", yv: "K", xv: "t", money: true, xr: [1, 8],
                  desc: "K is de kosten in euro en t is het aantal uur", yHead: "K (euro)", xHead: "t (uur)", xUnit1: "uur",
                  pick: () => ({ a: randChoice([40, 45, 50, 55, 60]), b: randChoice([30, 35, 40, 45, 50]) }),
                  two: (p, q) => `Een loodgieter rekent voorrijkosten en daarnaast een vast bedrag per uur. Een klus van ${fmt(p[0])} uur kost €${fmtMoney(p[1])} en een klus van ${fmt(q[0])} uur kost €${fmtMoney(q[1])}.`,
                  rcWord: a => `per uur komt er €${fmtMoney(a)} bij (het uurtarief)`,
                  par: (a, b0, p) => `Loodgieter A rekent met de formule ${linHtml(a, b0, "K", "t", "ba")}. Loodgieter B vraagt hetzelfde uurtarief, maar andere voorrijkosten. Bij B kost een klus van ${fmt(p[0])} uur €${fmtMoney(p[1])}.`,
                  parQ: "Stel een formule op voor de kosten K bij loodgieter B." },
                { key: "veer", icon: "🪝", yv: "L", xv: "m", money: false, xr: [1, 10],
                  desc: "L is de lengte van de veer in cm en m is het gewicht in kg", yHead: "L (cm)", xHead: "m (kg)", xUnit1: "kg",
                  pick: () => ({ a: randChoice([1.5, 2, 2.5, 3]), b: randChoice([10, 12, 15, 20]) }),
                  two: (p, q) => `Aan een veer hangt een gewicht. Bij ${fmt(p[0])} kg is de veer ${fmt(p[1])} cm lang en bij ${fmt(q[0])} kg is hij ${fmt(q[1])} cm lang. De lengte is lineair met het gewicht.`,
                  rcWord: a => `per kg wordt de veer ${fmt(a)} cm langer`,
                  par: (a, b0, p) => `Voor veer 1 geldt ${linHtml(a, b0, "L", "m")}. Veer 2 rekt per kg even ver uit, maar is bij ${fmt(p[0])} kg ${fmt(p[1])} cm lang.`,
                  parQ: "Stel een formule op voor de lengte L van veer 2." },
                { key: "oven", icon: "♨️", yv: "T", xv: "t", money: false, xr: [2, 20],
                  desc: "T is de temperatuur in graden en t is de tijd in minuten", yHead: "T (graden)", xHead: "t (min)", xUnit1: "minuut",
                  pick: () => ({ a: -randChoice([4, 5, 6, 8]), b: randChoice([180, 200, 220]) }),
                  two: (p, q) => `Een oven koelt af. Na ${fmt(p[0])} minuten is de temperatuur ${fmt(p[1])} graden en na ${fmt(q[0])} minuten is het ${fmt(q[1])} graden. De temperatuur daalt lineair.`,
                  rcWord: a => `per minuut daalt de temperatuur ${fmt(-a)} graden`,
                  par: (a, b0, p) => `Voor oven 1 geldt ${linHtml(a, b0, "T", "t")}. Oven 2 koelt even snel af, maar na ${fmt(p[0])} minuten is het in oven 2 ${fmt(p[1])} graden.`,
                  parQ: "Stel een formule op voor de temperatuur T in oven 2." },
                { key: "taxi", icon: "🚕", yv: "K", xv: "s", money: true, xr: [2, 30],
                  desc: "K is de kosten in euro en s is de afstand in km", yHead: "K (euro)", xHead: "s (km)", xUnit1: "km",
                  pick: () => ({ a: randChoice([1.8, 2, 2.2, 2.5]), b: randChoice([3, 3.5, 4, 5]) }),
                  two: (p, q) => `Een taxirit van ${fmt(p[0])} km kost €${fmtMoney(p[1])} en een rit van ${fmt(q[0])} km kost €${fmtMoney(q[1])}. De kosten zijn lineair met de afstand.`,
                  rcWord: a => `per km komt er €${fmtMoney(a)} bij`,
                  par: (a, b0, p) => `Taxibedrijf A rekent met ${linHtml(a, b0, "K", "s", "ba")}. Bedrijf B vraagt hetzelfde bedrag per km, maar een ander vast bedrag. Bij B kost een rit van ${fmt(p[0])} km €${fmtMoney(p[1])}.`,
                  parQ: "Stel een formule op voor de kosten K bij bedrijf B." },
                { key: "boom", icon: "🌳", yv: "h", xv: "t", money: false, xr: [1, 10],
                  desc: "h is de hoogte in cm en t is de tijd in jaren", yHead: "h (cm)", xHead: "t (jaar)", xUnit1: "jaar",
                  pick: () => ({ a: randChoice([20, 25, 30, 40]), b: randChoice([50, 60, 80, 100]) }),
                  two: (p, q) => `Een jonge boom groeit lineair. Na ${fmt(p[0])} jaar is hij ${fmt(p[1])} cm hoog en na ${fmt(q[0])} jaar ${fmt(q[1])} cm.`,
                  rcWord: a => `per jaar groeit de boom ${fmt(a)} cm`,
                  par: (a, b0, p) => `Voor boom 1 geldt ${linHtml(a, b0, "h", "t")}. Boom 2 groeit even snel, maar is na ${fmt(p[0])} jaar ${fmt(p[1])} cm hoog.`,
                  parQ: "Stel een formule op voor de hoogte h van boom 2." }
            ];
            const CAT12 = ["Richtingscoëfficiënt", "Lijn door twee punten", "Twee punten uit een grafiek", "Lineair verband in een tabel", "Evenwijdige lijn"];
            const TYPE12 = { "Richtingscoëfficiënt": "rc", "Lijn door twee punten": "two", "Twee punten uit een grafiek": "graph", "Lineair verband in een tabel": "table", "Evenwijdige lijn": "par" };

            function buildP12(category, spec) {
                const type = TYPE12[category];
                const C = spec.ctx || null;
                const { a, b } = spec;
                const yv = C ? C.yv : "y", xv = C ? C.xv : "x";
                const pts = spec.pts;
                const [A, B] = pts;
                const P = { category, type, a, b, yv, xv, pts, story: C, ctx12: C, money: Boolean(C && C.money), xUnit1: C ? C.xUnit1 : "",
                    needRc: type !== "par", rcOnly: type === "rc", fromLine: type === "par" };
                const soft = t => `<span style="color:var(--text-soft)">${t}</span>`;
                const formula = linHtml(a, b, yv, xv);
                P.formulaHtml = formula;
                P.bHint = `Vul een punt in de formule ${yv} = ${numHtml(a)}${xv} + b in en reken b uit.`;
                const dy = +(B[1] - A[1]).toFixed(6), dx = +(B[0] - A[0]).toFixed(6);
                P.rcCalcHtml = type === "par" ? `a = ${numHtml(a)} (evenwijdig: dezelfde rc)` : `a = Δ${vHtml(yv)} / Δ${vHtml(xv)} = (${fmt(B[1])} − ${fmt(A[1])}) / (${fmt(B[0])} − ${fmt(A[0])}) = ${fmt(dy)} / ${fmt(dx)} = ${numHtml(a)}`;
                const prod = a * A[0];
                P.substHtml = `${fmt(A[1])} = ${numHtml(a)} · ${A[0] < 0 ? "(" + fmt(A[0]) + ")" : fmt(A[0])} + ${vHtml("b")}`;
                P.substHtml2 = isTerminating(prod) ? `${fmt(A[1])} = ${fmt(prod)} + ${vHtml("b")}` : "";
                P.bHtml = `${vHtml("b")} = ${numHtml(b)}`;
                let intro, ask;
                if (type === "rc" || type === "two") {
                    intro = C ? `${C.two(A, B)} ${C.desc}.` : `Een lijn gaat door de punten A${ptHtml(A[0], A[1])} en B${ptHtml(B[0], B[1])}.`;
                    ask = type === "rc" ? (C ? `Bereken de richtingscoëfficiënt van het lineaire verband tussen ${yv} en ${xv}.` : "Bereken de richtingscoëfficiënt van de lijn AB.") : (C ? `Stel een formule op voor ${yv}.` : "Stel de formule van de lijn AB op.");
                } else if (type === "graph") {
                    P.graphOpt = spec.graph;
                    const gh = graphHtml(spec.graph, g => { g.line(a, b, {}, C ? 0 : undefined); pts.forEach(p => g.dot(p[0], p[1])); });
                    intro = (C ? `In de grafiek zie je een lineair verband. ${C.desc}.` : "Hieronder zie je een lijn.") + " De stippen liggen op roosterpunten." + gh;
                    ask = `Stel een formule op voor ${yv}.`;
                } else if (type === "table") {
                    const xs = spec.xs, ys = xs.map(x => +(a * x + b).toFixed(6));
                    P.tableHtml = valueTableHtml(xv, yv, xs, ys, C ? { xHead: C.xHead, yHead: C.yHead, money: C.money } : null);
                    intro = (C ? `In de tabel staat een lineair verband. ${C.desc}.` : "In de tabel staat een lineair verband tussen x en y.") + P.tableHtml;
                    ask = `Stel een formule op voor ${yv}. Kies zelf twee kolommen.`;
                } else {
                    const b0 = spec.b0;
                    P.b0 = b0;
                    intro = C ? `${C.par(a, b0, A)} ${C.desc}.` : `Lijn k heeft de formule ${linHtml(a, b0, "y", "x")}. Lijn l is evenwijdig aan k en gaat door het punt A${ptHtml(A[0], A[1])}.`;
                    ask = C ? C.parQ : "Stel de formule van lijn l op.";
                }
                P.storyHtml = `${intro} <strong>${ask}</strong>`;
                P.label = type === "rc" ? "a = ?" : `${vHtml(yv)} = … · ${vHtml(xv)} + …`;
                P.equationLatex = `\\text{${C ? C.icon + " " : ""}${type === "rc" ? "rc" : yv + " = ?"}}`;
                P.btnHtml = C ? `${C.icon} ${C.key}` : (type === "table" ? `tabel ${spec.xs.map(fmt).join(", ")}` : type === "par" ? `evenwijdig aan ${linHtml(a, spec.b0, "y", "x")}` : `${ptHtml(A[0], A[1])} en ${ptHtml(B[0], B[1])}`);
                P.notebook = (P.tableHtml ? [P.tableHtml] : []).concat([P.rcCalcHtml + (C ? soft(" (" + C.rcWord(a) + ")") : "")]);
                if (type !== "rc") P.notebook = P.notebook.concat([`${vHtml(yv)} = ${numHtml(a)}${vHtml(xv)} + ${vHtml("b")}`, P.substHtml + (P.substHtml2 ? " → " + P.substHtml2 : ""), P.bHtml, `<strong>${formula}</strong>`]);
                const rule = "Lijn door twee punten: a = Δy / Δx. Vul daarna een punt in y = ax + b in om b te berekenen.";
                P.explanations = [
                    { title: "Stap 1: De opgave", body: P.storyHtml.replace(/<table[\s\S]*<\/table>|<div style="margin:6px[\s\S]*?<\/svg><\/div>/, " "), rule },
                    { title: "Stap 2: Richtingscoëfficiënt", body: type === "par" ? `Evenwijdige lijnen hebben dezelfde richtingscoëfficiënt. De gegeven lijn heeft rc ${numHtml(a)}, dus a = ${numHtml(a)}.` : `${P.rcCalcHtml}.${C ? " Betekenis: " + C.rcWord(a) + "." : ""}`, rule: type === "par" ? "Evenwijdig ⇔ dezelfde richtingscoëfficiënt." : "rc = Δy / Δx. Trek in teller en noemer in dezelfde volgorde af." },
                    { title: "Stap 3: Startgetal b", body: `${vHtml(yv)} = ${numHtml(a)}${vHtml(xv)} + b gaat door ${ptHtml(A[0], A[1])}: ${P.substHtml}${P.substHtml2 ? ", dus " + P.substHtml2 : ""}, dus ${P.bHtml}.`, rule: "Vul x en y van één punt in en los b op met de balansmethode." },
                    { title: "Stap 4: Formule", body: `${formula}. Controle met het andere punt: ${numHtml(a)} · ${fmt(B[0])} ${b < 0 ? "−" : "+"} ${numHtml(Math.abs(b))} = ${fmt(B[1])} ✓`, rule: "Controleer de formule altijd met het tweede punt." }
                ];
                if (type === "rc") P.explanations[3] = { title: "Stap 4: Antwoord", body: `De richtingscoëfficiënt is ${numHtml(a)}.${C ? " " + C.rcWord(a) + "." : ""}`, rule: "rc = Δy / Δx." };
                P.banners = [[], [P.rcCalcHtml], [P.substHtml, P.substHtml2, `<strong>${P.bHtml}</strong>`].filter(Boolean), type === "rc" ? [`<strong style="color:var(--emerald-dark)">a = ${numHtml(a)}</strong>`] : [`<strong style="color:var(--emerald-dark)">${formula}</strong>`, `controle: ${ptHtml(B[0], B[1])} ligt erop ✓`]];
                return P;
            }

            // ---------- Generator ----------
            const A12 = [[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [3, 2], [-1, 2], [-3, 2], [2, 3], [-2, 3], [1, 3], [3, 4], [-3, 4], [4, 3], [-1, 4]];
            function gen12Kaal(type) {
                for (let t = 0; t < 200; t++) {
                    const f = randChoice(A12), a = f[0] / f[1];
                    let x1 = randInt(-3, 6), x2 = x1 + f[1] * randChoice([1, 2, 3]);
                    if (type === "graph") { x1 = randInt(-2, 5); x2 = x1 + f[1] * randChoice([1, 2]); if (x1 === 0 || x2 === 0 || x2 > 8) continue; }
                    let y1;
                    if (type === "graph") y1 = randInt(-4, 6); else y1 = randInt(-6, 12);
                    const b = +(y1 - a * x1).toFixed(10);
                    const y2 = +(a * x2 + b).toFixed(10);
                    if (!Number.isInteger(y2)) continue;
                    if (type !== "graph" && !isTerminating(b) && type !== "two") continue;
                    if (type === "graph") {
                        if (y2 < -5 || y2 > 7 || Number.isInteger(b)) continue;       // b niet af te lezen: dan moet je echt rekenen
                        return { a, b, pts: [[x1, y1], [x2, y2]], graph: { xmin: -2, xmax: 8, ymin: -6, ymax: 8, xstep: 1, ystep: 2, gridX: 1, gridY: 1, W: 300, H: 260, xlab: "x", ylab: "y" } };
                    }
                    if (Math.abs(b) > 15) continue;
                    return { a, b, pts: [[x1, y1], [x2, y2]] };
                }
                return { a: 2, b: 1, pts: [[2, 5], [6, 13]] };
            }
            function gen12Ctx(C, type) {
                for (let t = 0; t < 100; t++) {
                    const { a, b } = C.pick();
                    const lo = C.xr[0], hi = a < 0 ? Math.min(C.xr[1], Math.floor(-b / a) - 1) : C.xr[1];
                    if (hi - lo < 3) continue;
                    const x1 = randInt(lo, hi - 2), x2 = randInt(x1 + 2, hi);
                    const p1 = [x1, +(a * x1 + b).toFixed(6)], p2 = [x2, +(a * x2 + b).toFixed(6)];
                    if (type === "graph") {
                        const w = autoWindow(a, b, 0, hi + 1);
                        // beide punten op roosterlijnen
                        const gy = w.ystep / 2, gx = w.xstep >= 2 ? w.xstep / 2 : 1;
                        const onGrid = p => near(p[0] / gx, Math.round(p[0] / gx)) && near(p[1] / gy, Math.round(p[1] / gy));
                        if (!onGrid(p1) || !onGrid(p2)) continue;
                        return { a, b, pts: [p1, p2], graph: Object.assign({}, w, { gridX: gx, gridY: gy, W: 320, H: 230, xlab: C.xHead, ylab: C.yHead }) };
                    }
                    return { a, b, pts: [p1, p2] };
                }
                return null;
            }
            function generate12(categoryChoice, mode) {
                const cat = categoryChoice === "mixed" ? randChoice(CAT12) : categoryChoice;
                const type = TYPE12[cat];
                for (let tries = 0; tries < 40; tries++) {
                    const useStory = mode === "verhaal" || (mode === "mixed" && Math.random() < 0.5);
                    const C = useStory ? randChoice(CTX12) : null;
                    if (type === "table") {
                        const s = C ? (() => { const { a, b } = C.pick(); return { a, b }; })() : { a: randChoice([2, 3, -2, 1.5, -0.5, 4, -3]), b: randInt(-5, 10) };
                        const lo = C ? C.xr[0] : 1, hi = C ? (s.a < 0 ? Math.min(C.xr[1], Math.floor(-s.b / s.a) - 1) : C.xr[1]) : 12;
                        const set = new Set();
                        while (set.size < 4 && hi - lo >= 5) set.add(randInt(lo, hi));
                        if (set.size < 4) continue;
                        const xs = [...set].sort((p, q) => p - q);
                        if (xs[0] === 0) continue;
                        if (!Number.isInteger(s.a * xs[0]) && !C) continue;
                        const pts = [[xs[0], +(s.a * xs[0] + s.b).toFixed(6)], [xs[1], +(s.a * xs[1] + s.b).toFixed(6)]];
                        return buildP12(cat, { a: s.a, b: s.b, ctx: C, pts, xs });
                    }
                    if (type === "par") {
                        if (C) {
                            const { a, b } = C.pick();
                            const b0 = C.pick().b;
                            if (near(b0, b)) continue;
                            const hi = a < 0 ? Math.min(C.xr[1], Math.floor(-b / a) - 1) : C.xr[1];
                            const x1 = randInt(C.xr[0] + 1, Math.max(C.xr[0] + 1, hi));
                            return buildP12(cat, { a, b, b0, ctx: C, pts: [[x1, +(a * x1 + b).toFixed(6)], [x1 + 1, +(a * (x1 + 1) + b).toFixed(6)]] });
                        }
                        const f = randChoice(A12.filter(fr => fr[1] <= 2)), a = f[0] / f[1];
                        const x1 = f[1] * randInt(-2, 4) || 2, y1 = randInt(-5, 9);
                        const b = +(y1 - a * x1).toFixed(10), b0 = randInt(-5, 6);
                        if (near(b, b0)) continue;
                        return buildP12(cat, { a, b, b0, ctx: null, pts: [[x1, y1], [x1 + 1, +(a * (x1 + 1) + b).toFixed(6)]] });
                    }
                    const s = C ? gen12Ctx(C, type) : gen12Kaal(type);
                    if (!s) continue;
                    return buildP12(cat, Object.assign({ ctx: C }, s));
                }
                return buildP12("Lijn door twee punten", { a: 2, b: 1, pts: [[2, 5], [6, 13]], ctx: null });
            }

            // ---------- Eigen opgave: twee punten (2, 5) en (6, 13) ----------
            function parseCustom12(raw) {
                const s = String(raw || "").replace(/\\left|\\right/g, "").replace(/\{,\}/g, ".").replace(/\\[;:,!]|\\ /g, " ").replace(/[−–]/g, "-");
                const nums = [...s.matchAll(/\(\s*(-?\d+(?:\.\d+)?)\s*[,;]\s*(-?\d+(?:\.\d+)?)\s*\)/g)].map(m => [parseFloat(m[1]), parseFloat(m[2])]);
                if (nums.length !== 2 || near(nums[0][0], nums[1][0])) return null;
                const [A, B] = nums;
                const a = (B[1] - A[1]) / (B[0] - A[0]), b = A[1] - a * A[0];
                if (!toFrac(a) || !toFrac(b)) return null;
                return buildP12("Lijn door twee punten", { a: +a.toFixed(10), b: +b.toFixed(10), pts: [A, B], ctx: null });
            }

            // ---------- Animatiescherm ----------
            function chip12(ctx, html, type, badge, anim) { return ctx.chipBox([{ html: `<span>${html}</span>`, type }], { badge, animCls: anim || "anim-enter" }); }
            function graph12(P) {
                if (P.graphOpt) return linGraph(Object.assign({}, P.graphOpt, { W: 300, H: 220 }));
                const C = P.ctx12;
                const xsAll = P.pts.map(p => p[0]).concat([0]);
                const x0 = C ? 0 : Math.min(-1, ...xsAll) - 1, x1 = Math.max(...xsAll) + (C ? 1 : 1);
                const w = autoWindow(P.a, P.b, x0, x1, P.pts.map(p => p[1]).concat(P.type === "par" ? [P.b0] : []));
                return linGraph(Object.assign(w, { W: 300, H: 210, xlab: C ? C.xHead : "x", ylab: C ? C.yHead : "y" }));
            }
            function render12Prev(P, k, ctx) {
                const html = k === 0 ? P.label : k === 1 ? `a = ${numHtml(P.a)}` : P.bHtml;
                ctx.row.appendChild(chip12(ctx, html, k === 0 ? "group" : "var1", null, "none"));
            }
            function render12Step(P, k, ctx) {
                const col = stageColumn();
                ctx.row.appendChild(col);
                const C = P.ctx12;
                const [A, B] = P.pts;
                if (k === 0) {
                    if (P.tableHtml) { const d = document.createElement("div"); d.className = "anim-enter math-font"; d.innerHTML = P.tableHtml; col.appendChild(d); }
                    else {
                        const g = graph12(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                        if (P.type === "par") { g.line(P.a, P.b0, { stroke: "#94a3b8" }, C ? 0 : undefined); g.dot(A[0], A[1], { fill: "#f59e0b" }); g.text(A[0], A[1], " A", { dx: 5, dy: -6 }); }
                        else if (P.type === "graph") { g.line(P.a, P.b, {}, C ? 0 : undefined); P.pts.forEach(p => g.dot(p[0], p[1])); }
                        else { g.dot(A[0], A[1]); g.dot(B[0], B[1]); g.text(A[0], A[1], " A", { dx: 5, dy: -6 }); g.text(B[0], B[1], " B", { dx: 5, dy: -6 }); }
                    }
                    col.appendChild(chipsRow(ctx, [chip12(ctx, P.label, "group", "gevraagd")]));
                    return;
                }
                if (k === 1) {
                    const g = graph12(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                    if (P.type === "par") {
                        g.line(P.a, P.b0, { stroke: "#94a3b8" }, C ? 0 : undefined);
                        g.dot(A[0], A[1], { fill: "#f59e0b" });
                        ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); g.line(P.a, P.b, { "stroke-dasharray": "6 4" }, C ? 0 : undefined); }, 600);
                        ctx.schedule(() => col.appendChild(chipsRow(ctx, [chip12(ctx, P.rcCalcHtml, "var2", "rc", "anim-flip")])), 1200);
                        return;
                    }
                    g.dot(A[0], A[1]); g.dot(B[0], B[1]);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(1); g.seg(A[0], A[1], B[0], A[1], { stroke: "#64748b", "stroke-width": 2.4 }); g.text((A[0] + B[0]) / 2, A[1], `Δ${P.xv} = ${fmt(B[0] - A[0])}`, { "text-anchor": "middle", dy: P.a > 0 ? 14 : -6, fill: "#475569" }); }, 500);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); g.seg(B[0], A[1], B[0], B[1], { stroke: "#f59e0b", "stroke-width": 2.8 }); g.text(B[0], (A[1] + B[1]) / 2, ` Δ${P.yv} = ${fmt(B[1] - A[1])}`, { dx: 4, dy: 4 }); }, 1200);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(3); col.appendChild(chipsRow(ctx, [chip12(ctx, P.rcCalcHtml, "var2", "rc = Δy / Δx", "anim-flip")])); }, 1900);
                    return;
                }
                if (k === 2) {
                    col.appendChild(chipsRow(ctx, [chip12(ctx, `${vHtml(P.yv)} = ${numHtml(P.a)}${vHtml(P.xv)} + ${vHtml("b")}`, "var1"), chip12(ctx, `punt ${ptHtml(A[0], A[1])}`, "num", "invullen")]));
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); col.appendChild(chip12(ctx, P.substHtml, "var2", `${P.xv} = ${fmt(A[0])}, ${P.yv} = ${fmt(A[1])}`, "anim-flip")); }, 600);
                    if (P.substHtml2) ctx.schedule(() => col.appendChild(chip12(ctx, P.substHtml2, "one")), 1200);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(3); col.appendChild(chip12(ctx, P.bHtml, "group", "startgetal", "anim-flip")); }, 1800);
                    return;
                }
                const g = graph12(P); g.svg.classList.add("anim-enter"); col.appendChild(g.svg);
                if (P.type === "rc") {
                    g.line(P.a, P.b, {}, C ? 0 : undefined); g.dot(A[0], A[1]); g.dot(B[0], B[1]);
                    ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip12(ctx, `a = ${numHtml(P.a)}`, "var1", "antwoord")); }, 600);
                    return;
                }
                if (P.type === "par") g.line(P.a, P.b0, { stroke: "#cbd5e1" }, C ? 0 : undefined);
                g.line(P.a, P.b, {}, C ? 0 : undefined);
                P.pts.forEach(p => g.dot(p[0], p[1]));
                ctx.schedule(() => { if (!ctx.silent) ctx.Sound.ping(2); g.dot(0, P.b, { r: 5.5, fill: "#16a34a" }); g.text(0, P.b, ` b = ${numText(P.b)}`, { dx: 7, dy: P.a > 0 ? -6 : 14, fill: "#15803d" }); }, 500);
                ctx.schedule(() => { if (!ctx.silent) ctx.Sound.success(); col.appendChild(chip12(ctx, P.formulaHtml, "var1", "formule")); }, 1100);
            }

            const kinds12 = q => q.steps.map(st => lineKind(st.latex, q.problem));
            const level12 = q => { if (q.solved) return 3; const k = kinds12(q); return k.includes("b") ? 2 : (k.includes("rc") || k.includes("formb")) ? 1 : 0; };
            const APP = {
                categories: [
                    { name: "Richtingscoëfficiënt", icon: "📐", cls: "bg-slate-50 border-slate-200" },
                    { name: "Lijn door twee punten", icon: "📍", cls: "bg-emerald-50/50 border-emerald-200" },
                    { name: "Twee punten uit een grafiek", icon: "📈", cls: "bg-amber-50/50 border-amber-200" },
                    { name: "Lineair verband in een tabel", icon: "📋", cls: "bg-indigo-50/50 border-indigo-200" },
                    { name: "Evenwijdige lijn", icon: "🟰", cls: "bg-purple-50/50 border-purple-200" }
                ],
                generate: generate12,
                parseCustom: parseCustom12,
                customError: "Voer twee punten in, bijvoorbeeld (2, 5) en (6, 13).",
                renderStep: render12Step,
                renderPrev: render12Prev,
                autoplayExtra: (P, k) => k === 0 ? 300 : k === 3 ? 1500 : 2200,
                checkStep: (raw, P, q) => checkTwoPointLine(raw, P, q),
                maxUnlocked: (P, q) => P.type === "rc" ? 0 : level12(q),
                animPos: q => q.solved ? 3 : q.problem.type === "rc" ? 0 : level12(q),
                stepLabels: P => P.type === "rc" ? ["Opgave", "Δx en Δy", "(niet nodig)", "Antwoord"] : ["Opgave", "Richtingscoëfficiënt", "Startgetal b", "Formule"],
                lockHint: (P, q, k) => k === 1 ? (P.type === "par" ? "Bedenk eerst zelf welke rc de lijn heeft." : "Bereken eerst zelf de rc: a = Δy / Δx.") : k === 2 ? "Vul eerst zelf een punt in en bereken b." : "Schrijf eerst zelf de formule op.",
                emptyMsg: "Begin met de rc, bijvoorbeeld a = (13 − 5) / (6 − 2) = 2.",
                solvedSuffix: "Dit is het juiste antwoord."
            };
            APP.EXAMPLES = [
                buildP12("Richtingscoëfficiënt", { a: 2, b: 1, pts: [[2, 5], [6, 13]], ctx: null }),
                buildP12("Richtingscoëfficiënt", { a: -1.5, b: 7, pts: [[-2, 10], [4, 1]], ctx: null }),
                buildP12("Richtingscoëfficiënt", { a: 45, b: 40, pts: [[2, 130], [5, 265]], ctx: CTX12[0] }),
                buildP12("Lijn door twee punten", { a: 2, b: 1, pts: [[2, 5], [6, 13]], ctx: null }),
                buildP12("Lijn door twee punten", { a: -2 / 3, b: 5, pts: [[3, 3], [9, -1]], ctx: null }),
                buildP12("Lijn door twee punten", { a: -5, b: 200, pts: [[4, 180], [10, 150]], ctx: CTX12[2] }),
                buildP12("Twee punten uit een grafiek", { a: 2 / 3, b: 1 / 3, pts: [[1, 1], [4, 3]], ctx: null, graph: { xmin: -2, xmax: 8, ymin: -6, ymax: 8, xstep: 1, ystep: 2, gridX: 1, gridY: 1, W: 300, H: 260, xlab: "x", ylab: "y" } }),
                buildP12("Twee punten uit een grafiek", { a: -1.5, b: 6.5, pts: [[1, 5], [5, -1]], ctx: null, graph: { xmin: -2, xmax: 8, ymin: -6, ymax: 8, xstep: 1, ystep: 2, gridX: 1, gridY: 1, W: 300, H: 260, xlab: "x", ylab: "y" } }),
                buildP12("Twee punten uit een grafiek", { a: 2, b: 15, pts: [[2, 19], [8, 31]], ctx: CTX12[1], graph: { xmin: 0, xmax: 10, ymin: 0, ymax: 40, xstep: 1, ystep: 5, gridX: 1, gridY: 1, W: 320, H: 230, xlab: "m (kg)", ylab: "L (cm)" } }),
                buildP12("Lineair verband in een tabel", { a: 3, b: -4, pts: [[2, 2], [5, 11]], xs: [2, 5, 7, 10], ctx: null }),
                buildP12("Lineair verband in een tabel", { a: -0.5, b: 8, pts: [[2, 7], [6, 5]], xs: [2, 6, 8, 12], ctx: null }),
                buildP12("Lineair verband in een tabel", { a: 25, b: 80, pts: [[2, 130], [3, 155]], xs: [2, 3, 6, 9], ctx: CTX12[4] }),
                buildP12("Evenwijdige lijn", { a: 3, b: -7, b0: 1, pts: [[4, 5], [5, 8]], ctx: null }),
                buildP12("Evenwijdige lijn", { a: -0.5, b: 6, b0: -2, pts: [[2, 5], [3, 4.5]], ctx: null }),
                buildP12("Evenwijdige lijn", { a: 45, b: 55, b0: 40, pts: [[3, 190], [4, 235]], ctx: CTX12[0] })
            ];
