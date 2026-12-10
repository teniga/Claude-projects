            /* =================================================================
               2b. H1 FORMULES EN GRAFIEKEN: LINEAIRE FORMULES, NAKIJKEN,
                   ASSENSTELSEL EN DE NUMWORKS (GRAFIEKEN-APP)
               ================================================================= */
            const near = (x, y, tol) => Math.abs(x - y) <= (tol === undefined ? 1e-9 : tol);
            function fmt(x) { return nl(+(+x).toFixed(6)); }                 // 2,5  −3  (tekst)
            function fmtPt(x) { return String(+(+x).toFixed(6)); }           // 2.5  -3  (NumWorks)
            function fmtMoney(x) { return Number.isInteger(+(+x).toFixed(6)) ? fmt(x) : nl(x, 2); }
            function fmtLatex(x) { return String(+(+x).toFixed(6)).replace(".", "{,}"); }

            // Breuk die bij een kommagetal hoort (noemer t/m 12), anders null
            function toFrac(x) {
                for (let q = 1; q <= 12; q++) { const p = Math.round(x * q); if (near(p / q, x, 1e-9)) return simplifyFrac(p, q); }
                return null;
            }
            // Eindigt het kommagetal? (noemer alleen factoren 2 en 5)
            function isTerminating(x) {
                const f = toFrac(x);
                if (!f) return true;
                let d = f[1];
                while (d % 2 === 0) d /= 2;
                while (d % 5 === 0) d /= 5;
                return d === 1;
            }
            // Getal in tekst: 2,5 of de breuk 2/3 (als het kommagetal niet eindigt)
            function numHtml(x) {
                if (isTerminating(x)) return fmt(x);
                const f = toFrac(x);
                return fracHtml(f[0], f[1]);
            }
            function numText(x) {                     // zonder opmaak: 2,5 of 2/3
                if (isTerminating(x)) return fmt(x);
                const f = toFrac(x);
                return (f[0] < 0 ? "−" : "") + Math.abs(f[0]) + "/" + f[1];
            }
            function numLatex(x) {
                if (isTerminating(x)) return fmtLatex(x);
                const f = toFrac(x);
                return (f[0] < 0 ? "-" : "") + `\\frac{${Math.abs(f[0])}}{${f[1]}}`;
            }
            const vHtml = v => `<span class="math-var">${v}</span>`;

            // a·x als tekst: "2,5t", "t", "−t", "⅔t"
            function termHtml(a, v) {
                if (near(a, 1)) return vHtml(v);
                if (near(a, -1)) return "−" + vHtml(v);
                return numHtml(a) + vHtml(v);
            }
            // y = ax + b (order "ba": y = b + ax, zoals het vaak in een verhaal staat)
            function linRhsHtml(a, b, xv, order) {
                if (near(b, 0)) return termHtml(a, xv);
                if (order === "ba") return `${numHtml(b)} ${a < 0 ? "−" : "+"} ${termHtml(Math.abs(a), xv)}`;
                return `${termHtml(a, xv)} ${b < 0 ? "−" : "+"} ${numHtml(Math.abs(b))}`;
            }
            function linHtml(a, b, yv, xv, order) { return `${vHtml(yv)} = ${linRhsHtml(a, b, xv, order)}`; }
            function linLatex(a, b, yv, xv) {
                const t = near(a, 1) ? xv : near(a, -1) ? "-" + xv : numLatex(a) + xv;
                return `${yv}=${t}${near(b, 0) ? "" : (b < 0 ? "-" : "+") + numLatex(Math.abs(b))}`;
            }
            // NumWorks-invoer: f(x)=2.5x+15 (altijd met x, punt als decimaalteken)
            function nwExpr(a, b) {
                const fa = isTerminating(a) ? fmtPt(a) : (() => { const f = toFrac(a); return `${f[0]}/${f[1]}`; })();
                const t = near(a, 1) ? "x" : near(a, -1) ? "-x" : (isTerminating(a) ? `${fa}x` : `(${fa})x`);
                return `${t}${near(b, 0) ? "" : (b < 0 ? "-" : "+") + fmtPt(Math.abs(b))}`;
            }

            // Getal uit een gewoon invulvak: 2,5  −3  5/2  € 3,50
            function parseNumLoose(str) {
                const t = String(str || "").replace(/\s+/g, "").replace(/€/g, "").replace(/[−–]/g, "-").replace(/,/g, ".");
                let m = t.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);
                if (m) { const d = parseFloat(m[2]); if (!d) return null; return { value: parseFloat(m[1]) / d, decimals: 0, frac: true }; }
                m = t.match(/^-?\d*\.?\d+$/);
                if (!m) return null;
                return { value: parseFloat(t), decimals: t.includes(".") ? t.split(".")[1].length : 0, frac: false };
            }

            function collectVars(node, set) {
                set = set || new Set();
                if (!node || typeof node !== "object") return set;
                if (node.op === "var") set.add(node.name);
                ["left", "right", "expr", "base", "exp"].forEach(k => collectVars(node[k], set));
                (node.args || []).forEach(a => collectVars(a, set));
                return set;
            }
            // Lineair in de letter v? Geeft { a, b } of null
            function linOf(ast, v) {
                const f = t => evalAst(ast, { vars: { [v]: t } });
                const y0 = f(0), y1 = f(1), y2 = f(2.5), y3 = f(-3.7);
                if (![y0, y1, y2, y3].every(Number.isFinite)) return null;
                const a = y1 - y0;
                if (!near(y2, y0 + 2.5 * a, 1e-7) || !near(y3, y0 - 3.7 * a, 1e-7)) return null;
                return { a: +a.toFixed(10), b: +y0.toFixed(10) };
            }
            function caseHint(got, want) {
                return got.toLowerCase() === want.toLowerCase() ? ` Let op: in de opgave staat een ${want === want.toUpperCase() ? "hoofdletter" : "kleine letter"} ${want}.` : "";
            }
            function stripEnd(raw) { return String(raw || "").trim().replace(/(?:=|\\approx|≈)\s*$/, "").trim(); }

            /* ---------- Startgetal en rc vergelijken (formule én invulvakken) ---------- */
            // got: { a, b } van de leerling; P: { a, b, yv, xv, step, aHint, bHint }
            function linDiffMsg(got, P, inFormula) {
                const okA = near(got.a, P.a), okB = near(got.b, P.b);
                if (okA && okB) return null;
                const exactA = numText(P.a);
                if (okB && !isTerminating(P.a) && near(got.a, P.a, 0.006)) return { status: "warning", msg: `Rond de richtingscoëfficiënt niet af. Gebruik de breuk ${exactA}: die is precies.` };
                if (!okA && !okB && near(got.a, P.b) && near(got.b, P.a)) return { status: "error", msg: `Je hebt het startgetal en de richtingscoëfficiënt omgewisseld. Het startgetal is de waarde van ${P.yv} bij ${P.xv} = 0; de rc is de verandering van ${P.yv} per 1 ${P.xUnit1 || "naar rechts"}.` };
                if (okB && near(got.a, -P.a)) return { status: "error", msg: `Let op het teken van de richtingscoëfficiënt: ${P.yv} ${P.a > 0 ? "neemt toe, dus de rc is positief" : "neemt af, dus de rc is negatief"}.` };
                if (okB && P.step && P.step !== 1 && near(got.a, P.a * P.step)) return { status: "error", msg: `Dat is de toename per stap van ${fmt(P.step)}. De richtingscoëfficiënt is de toename per 1: deel nog door ${fmt(P.step)}.` };
                if (okB && P.dyDx && near(got.a, 1 / P.a)) return { status: "error", msg: "Je hebt Δx / Δy gedaan. De richtingscoëfficiënt is Δy / Δx: hoeveel omhoog (of omlaag) per 1 naar rechts." };
                if (okA && near(got.b, -P.b)) return { status: "error", msg: "Let op het teken van het startgetal." };
                if (okA) return { status: "error", msg: "Het startgetal klopt niet. " + (P.bHint || `Het startgetal is de waarde van ${P.yv} als ${P.xv} = 0.`) };
                if (okB) return { status: "error", msg: "De richtingscoëfficiënt klopt niet. " + (P.aHint || `De rc is de toename van ${P.yv} als ${P.xv} met 1 toeneemt.`) };
                return { status: "error", msg: `${inFormula ? "In je formule kloppen" : "Er kloppen"} het startgetal en de richtingscoëfficiënt allebei nog niet. ${P.bHint || ""}` };
            }

            // Invulvakken "startgetal = …" en "rc = …" (komen vóór de formule)
            function linParamSpec(P) {
                return {
                    first: true,
                    fields: [{ label: "startgetal", labelHtml: "startgetal" }, { label: "rc", labelHtml: "rc" }],
                    askMsg: "Vul eerst het startgetal en de richtingscoëfficiënt (rc) in.",
                    nextMsg: `Schrijf nu de formule op: ${P.yv} = …`,
                    check: (vals) => {
                        const b = parseNumLoose(vals[0]), a = parseNumLoose(vals[1]);
                        if (!b) return { status: "wrong", msg: "Vul bij startgetal een getal in, bijvoorbeeld 15 of 3,5." };
                        if (!a) return { status: "wrong", msg: "Vul bij rc een getal in, bijvoorbeeld 2,5 of −3 of 2/3." };
                        const d = linDiffMsg({ a: a.value, b: b.value }, P, false);
                        if (d) return { status: "wrong", msg: d.msg };
                        return { status: "ok" };
                    }
                };
            }

            /* ---------- Een formule nakijken: K = 2,5t + 15 ---------- */
            function checkFormulaLine(raw, P) {
                const { yv, xv } = P;
                let parts;
                try { parts = parseChain(stripEnd(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                if (parts.length === 1) {
                    const vs = collectVars(parts[0].ast);
                    return { status: "warning", msg: vs.size ? `Begin met ${yv} = … Een formule heeft links de letter ${yv}.` : `Schrijf een formule op: ${yv} = … met de letter ${xv}.` };
                }
                if (parts.length > 2) return { status: "warning", msg: `Schrijf één formule op met één =-teken: ${yv} = …` };
                if (parts[1].sep === "≈") return { status: "warning", msg: "Gebruik in een formule een =-teken, geen ≈." };
                const L = parts[0].ast, R = parts[1].ast;
                if (L.op !== "var") {
                    if (R.op === "var" && R.name === yv) return { status: "warning", msg: `Zet ${yv} links: ${yv} = …` };
                    return { status: "warning", msg: `Links van het =-teken staat alleen de letter ${yv}: ${yv} = …` };
                }
                if (L.name !== yv) {
                    if (L.name === xv) return { status: "warning", msg: `${yv} hangt af van ${xv}. Begin dus met ${yv} = … en zet ${xv} rechts.` };
                    return { status: "warning", msg: `Gebruik de letters uit de opgave: links ${yv}, rechts ${xv}.${caseHint(L.name, yv)}` };
                }
                const vs = collectVars(R);
                for (const v of vs) {
                    if (v !== xv) return { status: "warning", msg: `Gebruik rechts alleen de letter ${xv}${v === "x" && xv !== "x" ? " (niet x; x gebruik je pas op de NumWorks)" : ""}.${caseHint(v, xv)}` };
                }
                if (!vs.has(xv)) return { status: "error", msg: `In je formule staat de letter ${xv} niet. ${yv} hangt af van ${xv}: ${yv} = … · ${xv} + …` };
                let lin;
                try { lin = linOf(R, xv); } catch (e) { return { status: "error", msg: e.message }; }
                if (!lin) return { status: "error", msg: `Dit is geen lineaire formule. Een lineaire formule heeft de vorm ${yv} = getal · ${xv} + getal.` };
                const d = linDiffMsg(lin, P, true);
                return d || { status: "solved" };
            }

            /* ---------- Invullen: K = 2,5 · 12 + 15 = 45 ---------- */
            function checkSubstLine(raw, P) {
                const { yv, xv } = P;
                let parts;
                try { parts = parseChain(stripEnd(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                const first = parts[0].ast;
                if (!(first.op === "var" && first.name === yv)) {
                    if (first.op === "var" && first.name === xv && parts.length === 2 && literalInfo(parts[1].ast)) return { status: "warning", msg: `${xv} = ${fmt(P.x0)} is gegeven. Gevraagd is ${yv}. Schrijf op: ${yv} = … en vul ${fmt(P.x0)} in op de plaats van ${xv}.` };
                    return { status: "warning", msg: `Begin met ${yv} = … en vul ${fmt(P.x0)} in op de plaats van ${xv}.${first.op === "var" ? caseHint(first.name, yv) : ""}` };
                }
                if (parts.length < 2) return { status: "warning", msg: `Zet achter ${yv} = de formule met ${fmt(P.x0)} ingevuld.` };
                const T = P.target;
                for (let i = 1; i < parts.length; i++) {
                    const vs = collectVars(parts[i].ast);
                    if (vs.has(xv)) return { status: "warning", msg: `Vul ${xv} = ${fmt(P.x0)} in: schrijf ${fmt(P.x0)} op de plaats van ${xv}${P.x0 < 0 ? ", met haakjes eromheen" : ""}.` };
                    if (vs.size) return { status: "warning", msg: `Achter het =-teken horen alleen getallen: vul ${fmt(P.x0)} in op de plaats van ${xv}.` };
                    let v;
                    try { v = evalAst(parts[i].ast, { vars: {} }); } catch (e) { return { status: "error", msg: e.message }; }
                    const lit = literalInfo(parts[i].ast);
                    if (!near(v, T, 1e-9)) {
                        if (P.x0 < 0 && near(v, P.a * Math.abs(P.x0) + P.b, 1e-9)) return { status: "error", msg: `Let op het minteken: ${xv} = ${fmt(P.x0)}. Zet negatieve getallen tussen haakjes: ${numHtml(P.a)} · (${fmt(P.x0)}).` };
                        if (near(v, P.a + P.x0 + P.b, 1e-9) || near(v, (P.a + P.b) * P.x0, 1e-9)) return { status: "error", msg: `Eerst vermenigvuldigen, dan optellen: ${numHtml(P.a)} · ${fmt(P.x0)} en daarna ${P.b < 0 ? "−" : "+"} ${numHtml(Math.abs(P.b))}.` };
                        return { status: "error", msg: lit ? "Dat getal klopt niet. Reken het nog eens na (op je NumWorks)." : `Dit is niet de formule met ${xv} = ${fmt(P.x0)} ingevuld. Kijk nog eens naar de formule.` };
                    }
                }
                const last = literalInfo(parts[parts.length - 1].ast);
                if (last) return { status: "solved" };
                return { status: "step", msg: `Goed ingevuld! Reken het nu uit: ${yv} = …` };
            }

            /* ---------- Vergelijking oplossen: 2,5t + 15 = 50 → 2,5t = 35 → t = 14 ---------- */
            // Oplossing van één lineaire vergelijking in v; null = geen lineaire vergelijking met precies één oplossing
            function solveLinEq(Last, Rast, v) {
                const L = linOf(Last, v), R = linOf(Rast, v);
                if (!L || !R) return null;
                const a = L.a - R.a, b = R.b - L.b;
                if (near(a, 0)) return null;
                return b / a;
            }
            function checkEquationLine(raw, P, q) {
                const { yv, xv } = P;
                const s = P.solution;
                let parts;
                try { parts = parseChain(stripEnd(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                const eqHtml = `${linRhsHtml(P.a, P.b, xv)} = ${fmt(P.y0)}`;
                const hasEq = q.steps.length > 0;
                if (parts.length === 1) return { status: "warning", msg: `Schrijf een vergelijking op, met een =-teken: ${hasEq ? "…" : eqHtml}` };
                const vsAll = new Set();
                parts.forEach(pp => collectVars(pp.ast, vsAll));
                if (vsAll.has(yv) && yv !== xv) {
                    if (parts.length === 2 && parts[0].ast.op === "var" && literalInfo(parts[1].ast)) return { status: "warning", msg: `Dat ${yv} = ${fmt(P.y0)} is gegeven. Vul het in de formule in: ${eqHtml}` };
                    return { status: "warning", msg: `Vul ${yv} = ${fmt(P.y0)} in de formule in. Dan staat er een vergelijking met alleen ${xv}: ${eqHtml}` };
                }
                for (const v of vsAll) if (v !== xv) return { status: "warning", msg: `Gebruik alleen de letter ${xv}.${caseHint(v, xv)}` };
                if (parts.length > 2) return { status: "warning", msg: "Schrijf per regel één vergelijking op (één =-teken). Zet de volgende stap op een nieuwe regel." };
                if (parts[1].sep === "≈" && !(parts[0].ast.op === "var")) return { status: "warning", msg: "Gebruik in een vergelijking een =-teken." };
                const Lt = parts[0].ast, Rt = parts[1].ast;
                const isAnswer = Lt.op === "var" && Lt.name === xv && literalInfo(Rt);
                if (isAnswer) {
                    const lit = literalInfo(Rt);
                    if (!hasEq) {
                        if (near(lit.value, s, 0.5 * Math.pow(10, -lit.decimals) + 1e-9)) return { status: "warning", msg: `Het antwoord klopt, maar schrijf eerst de vergelijking op (zonder antwoord): ${eqHtml}. Los die daarna op.` };
                        return { status: "warning", msg: `Schrijf eerst de vergelijking op: ${eqHtml}` };
                    }
                    if (near(lit.value, s)) return { status: "solved" };
                    const D = P.decimals;
                    if (D && lit.decimals >= D && near(lit.value, s, 0.5 * Math.pow(10, -lit.decimals) + 1e-9)) return { status: "solved" };
                    if (D && near(lit.value, s, 0.5 * Math.pow(10, -lit.decimals) + 1e-9)) return { status: "warning", msg: `Rond af op ${D} ${D === 1 ? "decimaal" : "decimalen"}.` };
                    if (near(lit.value, -s, 1e-6)) return { status: "error", msg: "Let op het minteken. Controleer de laatste stap van de balansmethode." };
                    return { status: "error", msg: `${xv} = ${fmt(lit.value)} klopt niet. Vul het in ter controle: dan komt er niet ${fmt(P.y0)} uit.` };
                }
                if (!collectVars(Lt).has(xv) && !collectVars(Rt).has(xv)) return { status: "warning", msg: `In je vergelijking staat de letter ${xv} niet.` };
                let sol;
                try { sol = solveLinEq(Lt, Rt, xv); } catch (e) { return { status: "error", msg: e.message }; }
                if (sol === null) return { status: "error", msg: `Dit is geen vergelijking die ik kan oplossen. Schrijf een lineaire vergelijking op, bijvoorbeeld ${eqHtml}` };
                if (!near(sol, s, 1e-7)) {
                    if (!hasEq) return { status: "error", msg: `Deze vergelijking past niet bij de vraag. Vul ${yv} = ${fmt(P.y0)} in de formule in: ${eqHtml}` };
                    // veelgemaakte fouten bij de balansmethode
                    if (near(sol, (P.y0 + P.b) / P.a, 1e-7)) return { status: "error", msg: `Let op: ${P.b >= 0 ? "+" : "−"} ${numHtml(Math.abs(P.b))} weghalen doe je door aan beide kanten ${P.b >= 0 ? "−" : "+"} ${numHtml(Math.abs(P.b))} te doen.` };
                    if (near(sol, (P.y0 - P.b) * P.a, 1e-7)) return { status: "error", msg: `Let op: de ${numHtml(P.a)} voor ${xv} weghalen doe je door aan beide kanten te delen door ${numHtml(P.a)}.` };
                    if (near(sol, -s, 1e-7)) return { status: "error", msg: "Let op het minteken. Wat je aan de ene kant doet, doe je ook aan de andere kant." };
                    return { status: "error", msg: "Deze stap klopt niet: de vergelijking heeft nu een andere oplossing. Doe aan beide kanten precies hetzelfde." };
                }
                // dezelfde stap twee keer? (de engine vangt exact dezelfde invoer al af)
                if (!hasEq) return { status: "step", note: "Vergelijking", msg: `Goed! Los de vergelijking op met de balansmethode (of met de NumWorks) en schrijf op: ${xv} = …` };
                return { status: "step", msg: `Goede stap! Ga door tot er staat: ${xv} = …` };
            }

            /* ---------- Assenstelsel (SVG) ---------- */
            // Letters in svg-tekst als entiteit, zodat de tekstopmaak er niets aan verandert
            const svgTxt = s => String(s).replace(/[a-zA-Z]/g, c => `&#${c.charCodeAt(0)};`);
            function niceStep(range, target) {
                const raw = range / (target || 8), mag = Math.pow(10, Math.floor(Math.log10(raw)));
                return [1, 2, 2.5, 5, 10].map(f => f * mag).find(st => st >= raw * 0.999) || 10 * mag;
            }
            // opt: { xmin, xmax, ymin, ymax, xstep, ystep, xlab, ylab, W, H }
            function linGraph(opt) {
                const W = opt.W || 300, H = opt.H || 220;
                const padL = 34, padR = 14, padT = 14, padB = 26;
                const { xmin, xmax, ymin, ymax } = opt;
                const xstep = opt.xstep || niceStep(xmax - xmin), ystep = opt.ystep || niceStep(ymax - ymin);
                const X = x => padL + (x - xmin) / (xmax - xmin) * (W - padL - padR);
                const Y = y => H - padB - (y - ymin) / (ymax - ymin) * (H - padT - padB);
                const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, style: `max-width:100%; height:auto; display:block; overflow:visible; background:#fff; border-radius:8px` });
                const grid = svgEl("g", {}, svg);
                const lab = (x, y, t, anchor, extra) => { const el = svgEl("text", Object.assign({ x, y, "text-anchor": anchor || "middle", "font-size": 10.5, fill: "#475569", "font-family": "-apple-system, Segoe UI, sans-serif" }, extra || {}), svg); el.innerHTML = svgTxt(t); return el; };
                const eps = 1e-9;
                const fineX = opt.gridX || xstep, fineY = opt.gridY || ystep;
                for (let x = Math.ceil(xmin / fineX - eps) * fineX; x <= xmax + eps; x += fineX) svgEl("line", { x1: X(x), y1: Y(ymin), x2: X(x), y2: Y(ymax), stroke: "#e2e8f0", "stroke-width": 1 }, grid);
                for (let y = Math.ceil(ymin / fineY - eps) * fineY; y <= ymax + eps; y += fineY) svgEl("line", { x1: X(xmin), y1: Y(y), x2: X(xmax), y2: Y(y), stroke: "#e2e8f0", "stroke-width": 1 }, grid);
                const ax = Math.min(Math.max(0, xmin), xmax), ay = Math.min(Math.max(0, ymin), ymax);
                svgEl("line", { x1: X(xmin), y1: Y(ay), x2: X(xmax) + 6, y2: Y(ay), stroke: "#334155", "stroke-width": 1.4 }, svg);
                svgEl("line", { x1: X(ax), y1: Y(ymin), x2: X(ax), y2: Y(ymax) - 6, stroke: "#334155", "stroke-width": 1.4 }, svg);
                svgEl("path", { d: `M ${X(xmax) + 8} ${Y(ay)} l -6 -3.5 l 0 7 z`, fill: "#334155" }, svg);
                svgEl("path", { d: `M ${X(ax)} ${Y(ymax) - 8} l -3.5 6 l 7 0 z`, fill: "#334155" }, svg);
                for (let x = Math.ceil(xmin / xstep - eps) * xstep; x <= xmax + eps; x += xstep) {
                    if (Math.abs(x) < eps && xmin < 0) continue;
                    svgEl("line", { x1: X(x), y1: Y(ay) - 2.5, x2: X(x), y2: Y(ay) + 2.5, stroke: "#334155" }, svg);
                    lab(X(x), Y(ay) + 13, fmt(x));
                }
                for (let y = Math.ceil(ymin / ystep - eps) * ystep; y <= ymax + eps; y += ystep) {
                    if (Math.abs(y) < eps && (ymin < 0 || xmin < 0)) { if (xmin < 0) lab(X(ax) - 5, Y(0) + 12, "0", "end"); continue; }
                    svgEl("line", { x1: X(ax) - 2.5, y1: Y(y), x2: X(ax) + 2.5, y2: Y(y), stroke: "#334155" }, svg);
                    lab(X(ax) - 5, Y(y) + 3.5, fmt(y), "end");
                }
                lab(X(xmax) + 2, Y(ay) - 7, opt.xlab || "x", "end", { "font-weight": 700, "font-style": "italic", fill: "#1e293b" });
                lab(X(ax) + 7, Y(ymax) + 2, opt.ylab || "y", "start", { "font-weight": 700, "font-style": "italic", fill: "#1e293b" });
                const layer = svgEl("g", {}, svg);
                // lijn y = ax + b, binnen het venster afgekapt
                const clipLine = (a, b) => {
                    let pts = [];
                    [[xmin, a * xmin + b], [xmax, a * xmax + b]].forEach(p => pts.push(p));
                    if (!near(a, 0)) [[(ymin - b) / a, ymin], [(ymax - b) / a, ymax]].forEach(p => pts.push(p));
                    pts = pts.filter(p => p[0] >= xmin - eps && p[0] <= xmax + eps && p[1] >= ymin - eps && p[1] <= ymax + eps);
                    pts.sort((p, r) => p[0] - r[0]);
                    return pts.length >= 2 ? [pts[0], pts[pts.length - 1]] : null;
                };
                return {
                    svg, X, Y, layer,
                    line(a, b, attrs, from) {
                        const seg = clipLine(a, b);
                        if (!seg) return null;
                        if (from !== undefined) seg[0] = [Math.max(seg[0][0], from), a * Math.max(seg[0][0], from) + b];
                        const el = svgEl("line", Object.assign({ x1: X(seg[0][0]), y1: Y(seg[0][1]), x2: X(seg[1][0]), y2: Y(seg[1][1]), stroke: "#2563eb", "stroke-width": 2.4, "stroke-linecap": "round" }, attrs || {}), layer);
                        return el;
                    },
                    seg(x1, y1, x2, y2, attrs) { return svgEl("line", Object.assign({ x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), stroke: "#f59e0b", "stroke-width": 2 }, attrs || {}), layer); },
                    // kromme y = f(x), alleen binnen het venster (bijv. een hyperbool)
                    curve(f, attrs, from, to) {
                        let d = "", pen = false;
                        const x0 = from === undefined ? xmin : from, x1 = to === undefined ? xmax : to;
                        for (let i = 0; i <= 240; i++) {
                            const x = x0 + (x1 - x0) * i / 240, y = f(x);
                            if (!Number.isFinite(y) || y < ymin - (ymax - ymin) * 0.02 || y > ymax + (ymax - ymin) * 0.02) { pen = false; continue; }
                            d += (pen ? " L " : " M ") + X(x).toFixed(1) + " " + Y(Math.max(ymin, Math.min(ymax, y))).toFixed(1);
                            pen = true;
                        }
                        return svgEl("path", Object.assign({ d, fill: "none", stroke: "#2563eb", "stroke-width": 2.4, "stroke-linecap": "round" }, attrs || {}), layer);
                    },
                    dot(x, y, attrs) { return svgEl("circle", Object.assign({ cx: X(x), cy: Y(y), r: 4.2, fill: "#2563eb", stroke: "#fff", "stroke-width": 1.5 }, attrs || {}), layer); },
                    text(x, y, t, attrs) { const el = svgEl("text", Object.assign({ x: X(x), y: Y(y), "font-size": 11, "font-weight": 700, fill: "#b45309", "font-family": "-apple-system, Segoe UI, sans-serif" }, attrs || {}), layer); el.innerHTML = svgTxt(t); return el; }
                };
            }
            // Ronde vensterwaarden rond een lijn: { xmin, xmax, ymin, ymax, xstep, ystep }
            function autoWindow(a, b, x0, x1, extraYs) {
                const ys = [a * x0 + b, a * x1 + b, b].concat(extraYs || []);
                let lo = Math.min(0, ...ys), hi = Math.max(0, ...ys);
                const ystep = niceStep(hi - lo || 1, 6);
                lo = Math.floor(lo / ystep + 1e-9) * ystep; hi = Math.ceil(hi / ystep - 1e-9) * ystep;
                if (lo < 0 && lo > -ystep * 0.6) lo = -ystep;
                return { xmin: x0, xmax: x1, ymin: lo, ymax: hi, xstep: niceStep(x1 - x0, 8), ystep };
            }
            // De leerling ziet het assenstelsel als plaatje in de opgave
            function graphHtml(opt, draw) {
                const g = linGraph(opt);
                if (draw) draw(g);
                const svgHtml = g.svg.outerHTML.replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, o, t, c) => o + svgTxt(t) + c);
                return `<div style="margin:6px 0 2px">${svgHtml}</div>`;
            }
            // Tabel als html (voor de opgave en het schrift)
            function valueTableHtml(xv, yv, xs, ys, opts) {
                const td = "border:1px solid #cbd5e1; padding:2px 10px; text-align:center; min-width:34px;";
                const head = (opts && opts.xHead) || xv, head2 = (opts && opts.yHead) || yv;
                return `<table style="border-collapse:collapse; margin:4px 0; background:#fff;"><tr><th style="${td} background:#f1f5f9">${head}</th>${xs.map(x => `<td style="${td} background:#f1f5f9">${fmt(x)}</td>`).join("")}</tr>` +
                    `<tr><th style="${td}">${head2}</th>${ys.map(y => `<td style="${td}">${opts && opts.money ? fmtMoney(y) : fmt(y)}</td>`).join("")}</tr></table>`;
            }

            /* ---------- NumWorks: Grafieken-app (uitdrukkingen, grafiek, tabel) ---------- */
            const NW_FN_COLORS = ["#c0392b", "#2f6fd6", "#2a9d48"];
            function nwGrapher(funcs, win) {
                const body = document.createElement("div");
                Object.assign(body.style, { minHeight: "176px", display: "flex", flexDirection: "column", background: "#fff" });
                const tabs = document.createElement("div");
                Object.assign(tabs.style, { display: "flex", background: "#666a70", fontSize: "10px" });
                const tabEls = ["Uitdrukkingen", "Grafiek", "Tabel"].map(t => {
                    const el = document.createElement("div");
                    Object.assign(el.style, { flex: "1", textAlign: "center", color: "#d9dbe0", padding: "2px 0", borderBottom: "2px solid transparent" });
                    el.textContent = t;
                    tabs.appendChild(el);
                    return el;
                });
                const content = document.createElement("div");
                Object.assign(content.style, { flex: "1", position: "relative" });
                body.append(tabs, content);
                const el = nwDevice(null, null, body, "GRAFIEKEN");
                const setTab = i => tabEls.forEach((t, k) => { t.style.color = k === i ? "#fff" : "#d9dbe0"; t.style.fontWeight = k === i ? "800" : "400"; t.style.borderBottomColor = k === i ? "#FFB531" : "transparent"; });
                const names = ["f", "g", "h"];
                const api = {
                    el,
                    showList(sel) {
                        setTab(0);
                        content.innerHTML = "";
                        funcs.forEach((f, i) => {
                            const r = document.createElement("div");
                            Object.assign(r.style, { display: "flex", alignItems: "center", gap: "6px", padding: "9px 7px", borderBottom: "1px solid #e3e5ea", fontSize: "12px", color: "#222", background: i === sel ? "#d5d8e6" : "#fff", whiteSpace: "nowrap", overflow: "hidden" });
                            r.innerHTML = `<span style="width:4px; align-self:stretch; background:${NW_FN_COLORS[i]}"></span><span>${names[i]}(x)=${f.expr}</span>`;
                            content.appendChild(r);
                        });
                        const add = document.createElement("div");
                        Object.assign(add.style, { padding: "9px 7px", fontSize: "11px", color: "#9aa0a6" });
                        add.textContent = "Een uitdrukking toevoegen";
                        content.appendChild(add);
                    },
                    showGraph() {
                        setTab(1);
                        content.innerHTML = "";
                        const W = 246, H = 142;
                        const { xmin, xmax, ymin, ymax } = win;
                        const X = x => (x - xmin) / (xmax - xmin) * W, Y = y => H - (y - ymin) / (ymax - ymin) * H;
                        const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", style: "display:block" });
                        const ax = Math.min(Math.max(0, xmin), xmax), ay = Math.min(Math.max(0, ymin), ymax);
                        svgEl("line", { x1: 0, y1: Y(ay), x2: W, y2: Y(ay), stroke: "#222", "stroke-width": 1 }, svg);
                        svgEl("line", { x1: X(ax), y1: 0, x2: X(ax), y2: H, stroke: "#222", "stroke-width": 1 }, svg);
                        const xs = win.xstep || niceStep(xmax - xmin, 5), ys = win.ystep || niceStep(ymax - ymin, 5);
                        for (let x = Math.ceil(xmin / xs) * xs; x <= xmax; x += xs) {
                            if (Math.abs(x) < 1e-9) continue;
                            svgEl("line", { x1: X(x), y1: Y(ay) - 2, x2: X(x), y2: Y(ay) + 2, stroke: "#222" }, svg);
                            const t = svgEl("text", { x: X(x), y: Math.min(H - 2, Y(ay) + 11), "text-anchor": "middle", "font-size": 8.5, fill: "#222", "font-family": NW_FONT }, svg);
                            t.textContent = fmtPt(x);
                        }
                        for (let y = Math.ceil(ymin / ys) * ys; y <= ymax; y += ys) {
                            if (Math.abs(y) < 1e-9) continue;
                            svgEl("line", { x1: X(ax) - 2, y1: Y(y), x2: X(ax) + 2, y2: Y(y), stroke: "#222" }, svg);
                            const t = svgEl("text", { x: X(ax) + 4, y: Y(y) + 3, "font-size": 8.5, fill: "#222", "font-family": NW_FONT }, svg);
                            t.textContent = fmtPt(y);
                        }
                        funcs.forEach((f, i) => {
                            svgEl("line", { x1: X(xmin), y1: Y(f.a * xmin + f.b), x2: X(xmax), y2: Y(f.a * xmax + f.b), stroke: NW_FN_COLORS[i], "stroke-width": 1.8 }, svg);
                        });
                        const marks = svgEl("g", {}, svg);
                        content.appendChild(svg);
                        const bar = document.createElement("div");
                        Object.assign(bar.style, { display: "none", justifyContent: "space-around", fontSize: "11.5px", color: "#222", borderTop: "1px solid #d6d9e0", padding: "3px 0", background: "#f7f9fd" });
                        content.appendChild(bar);
                        const menu = document.createElement("div");
                        Object.assign(menu.style, { position: "absolute", right: "4px", top: "4px", background: "#fff", border: "1px solid #c4c7cf", fontSize: "10.5px", display: "none", zIndex: "2" });
                        content.appendChild(menu);
                        api.graph = {
                            menu(items, sel) {
                                menu.innerHTML = items.map((t, k) => `<div style="padding:3px 8px; ${k === sel ? "background:#d5d8e6; font-weight:700;" : ""}">${t}</div>`).join("");
                                menu.style.display = items.length ? "block" : "none";
                            },
                            point(x, y, txtX, txtY) {
                                svgEl("line", { x1: X(x), y1: 0, x2: X(x), y2: H, stroke: "#9aa0a6", "stroke-dasharray": "2 2" }, marks);
                                svgEl("circle", { cx: X(x), cy: Y(y), r: 3.6, fill: "#FFB531", stroke: "#222", "stroke-width": 1 }, marks);
                                bar.style.display = "flex";
                                bar.innerHTML = `<span>x=${txtX}</span><span>y=${txtY}</span>`;
                            },
                            hideValues(x, y) {
                                svgEl("circle", { cx: X(x), cy: Y(y), r: 3.6, fill: "#FFB531", stroke: "#222", "stroke-width": 1 }, marks);
                                bar.style.display = "flex";
                                bar.innerHTML = `<span>x=?</span><span>y=?</span>`;
                            }
                        };
                    },
                    showTable(xs, hl, hide) {
                        setTab(2);
                        content.innerHTML = "";
                        const td = "border:1px solid #d6d9e0; padding:3px 6px; text-align:right; font-size:11px;";
                        const f = funcs[0];
                        content.innerHTML = `<table style="border-collapse:collapse; width:100%;"><tr><th style="${td} background:#eef0f4; text-align:center;">x</th><th style="${td} background:#eef0f4; text-align:center;">f(x)</th></tr>` +
                            xs.map(x => `<tr style="${near(x, hl) ? "background:#fde9c3;" : ""}"><td style="${td}">${fmtPt(x)}</td><td style="${td}">${hide && near(x, hl) ? "?" : fmtPt(+(f.a * x + f.b).toFixed(6))}</td></tr>`).join("") + `</table>`;
                    }
                };
                return api;
            }
            // Venster voor de NumWorks rond de belangrijke punten
            function nwWindow(xs, ys) {
                let x0 = Math.min(0, ...xs), x1 = Math.max(...xs);
                let y0 = Math.min(0, ...ys), y1 = Math.max(...ys);
                const dx = (x1 - x0) || 1, dy = (y1 - y0) || 1;
                x0 -= dx * 0.08; x1 += dx * 0.12; y0 -= dy * 0.1; y1 += dy * 0.12;
                return { xmin: x0, xmax: x1, ymin: y0, ymax: y1, xstep: niceStep(x1 - x0, 4), ystep: niceStep(y1 - y0, 4) };
            }

            /* ---------- 1.2: lijn door twee punten (a = Δy/Δx, punt invullen, b, formule) ---------- */
            function ptHtml(x, y) { const sep = (Number.isInteger(+(+x).toFixed(6)) && Number.isInteger(+(+y).toFixed(6))) ? ", " : "; "; return `(${fmt(x)}${sep}${fmt(y)})`; }
            // Voorbewerking: "rc = …" telt als "a = …", en Δy/Δx mag erin staan
            function prepTwoPoint(raw) {
                let s = String(raw || "");
                if (/^\s*(?:\\frac\{\s*\\Delta|\\Delta)/.test(s)) s = "a=" + s;
                s = s.replace(/\\frac\{\s*\\Delta\s*[a-zA-Z]\s*\}\{\s*\\Delta\s*[a-zA-Z]\s*\}\s*=?/g, "");
                s = s.replace(/\\Delta\s*[a-zA-Z]\s*(?:\/|\\div)\s*\\Delta\s*[a-zA-Z]\s*=?/g, "");
                s = s.replace(/^\s*(?:\\mathrm\{rc\}|\\text\{rc\}|\\operatorname\{rc\}|rc)\s*=/, "a=");
                return stripEnd(s);
            }
            // Soort regel: "rc", "b", "subst" (punt ingevuld), "formb" (y = ax + b met b nog open), "formula", of null
            function lineKind(raw, P) {
                let parts;
                try { parts = parseChain(prepTwoPoint(raw)); } catch (e) { return null; }
                if (parts.length < 2) return null;
                const vs = new Set(); parts.forEach(pp => collectVars(pp.ast, vs));
                const L = parts[0].ast;
                if (L.op === "var" && L.name === "a" && !vs.has(P.xv) && !vs.has(P.yv)) return "rc";
                if (L.op === "var" && L.name === "b" && parts.length >= 2 && [...vs].every(v => v === "b")) return "b";
                if (L.op === "var" && L.name === P.yv && vs.has(P.xv)) return vs.has("b") ? "formb" : "formula";
                if (vs.has("b") && !vs.has(P.xv) && !vs.has(P.yv)) return "subst";
                return null;
            }
            // Eindwaarde: heel getal, kommagetal of vereenvoudigde breuk
            function finalNum(ast, target, what) {
                const lit = literalInfo(ast);
                if (lit) {
                    if (near(lit.value, target)) return { ok: true };
                    if (!isTerminating(target) && near(lit.value, target, 0.006)) return { warn: `Rond ${what} niet af: gebruik de breuk ${numText(target)}.` };
                    return { bad: true };
                }
                const node = ast.op === "neg" ? ast.expr : ast;
                if (node.op === "/" && literalInfo(node.left) && literalInfo(node.right) && literalInfo(node.left).decimals === 0 && literalInfo(node.right).decimals === 0) {
                    const g = gcdInt(literalInfo(node.left).value, literalInfo(node.right).value);
                    if (literalInfo(node.right).value / g === 1) return { more: `Reken de breuk uit: dat is een heel getal.` };
                    return g === 1 ? { ok: true } : { more: `Vereenvoudig de breuk nog: deel teller en noemer door ${g}.` };
                }
                return { more: "Reken het verder uit." };
            }
            // P: { a, b, xv, yv, pts: [[x1,y1],[x2,y2]], needRc, rcOnly }
            function checkTwoPointLine(raw, P, q) {
                const kinds = q.steps.map(st => lineKind(st.latex, P));
                const hasRc = kinds.includes("rc") || kinds.includes("formb");
                const kind = lineKind(raw, P);
                let parts;
                try { parts = parseChain(prepTwoPoint(raw)); } catch (e) { return { status: "error", msg: e.message }; }
                const [A, B] = P.pts;
                const rcHint = `a = Δ${P.yv} / Δ${P.xv} = (${fmt(B[1])} − ${fmt(A[1])}) / (${fmt(B[0])} − ${fmt(A[0])})`;
                if (!kind) {
                    if (parts.length === 1) return { status: "warning", msg: P.rcOnly ? `Schrijf op: ${rcHint} = …` : (hasRc ? `Schrijf een vergelijking of de formule op, bijvoorbeeld ${P.yv} = … · ${P.xv} + b.` : `Begin met de richtingscoëfficiënt: ${rcHint} = …`) };
                    return { status: "warning", msg: hasRc ? `Vul een punt in: ${fmt(A[1])} = ${numHtml(P.a)} · ${fmt(A[0])} + b, en reken b uit.` : `Begin met de richtingscoëfficiënt: ${rcHint} = …` };
                }
                if (kind === "rc") {
                    let vals;
                    try { vals = parts.map((pp, i) => i === 0 ? null : evalAst(pp.ast, { vars: {} })); } catch (e) { return { status: "error", msg: e.message }; }
                    for (let i = 1; i < parts.length; i++) {
                        const v = vals[i];
                        if (!Number.isFinite(v)) return { status: "error", msg: "Delen door 0 kan niet. Controleer Δx." };
                        if (near(v, P.a)) continue;
                        const lit = literalInfo(parts[i].ast);
                        if (lit && !isTerminating(P.a) && near(v, P.a, 0.006)) return { status: "warning", msg: `Rond de rc niet af: gebruik de breuk ${numText(P.a)}.` };
                        if (near(v, 1 / P.a)) return { status: "error", msg: `Je hebt Δ${P.xv} / Δ${P.yv} gedaan. De rc is Δ${P.yv} / Δ${P.xv}: de verandering van ${P.yv} gedeeld door de verandering van ${P.xv}.` };
                        if (near(v, -P.a)) return { status: "error", msg: "Let op de volgorde: trek in de teller en de noemer in dezelfde volgorde af (punt B min punt A, allebei)." };
                        if (P.fromLine) return { status: "error", msg: `Evenwijdige lijnen hebben dezelfde richtingscoëfficiënt. Kijk naar de formule van de gegeven lijn.` };
                        return { status: "error", msg: `Dat klopt niet. ${rcHint}.` };
                    }
                    const f = finalNum(parts[parts.length - 1].ast, P.a, "de rc");
                    if (f.warn) return { status: "warning", msg: f.warn };
                    if (f.ok && P.rcOnly) return { status: "solved" };
                    if (f.ok) return { status: "step", note: "rc", msg: `Goed, de rc is ${numHtml(P.a)}. Vul nu een punt in: ${P.yv} = ${numHtml(P.a)}${P.xv} + b, met bijvoorbeeld ${P.xv} = ${fmt(A[0])} en ${P.yv} = ${fmt(A[1])}.` };
                    return { status: "step", msg: `Goede tussenstap! ${f.more}` };
                }
                if (P.rcOnly) return { status: "warning", msg: `Hier is alleen de richtingscoëfficiënt gevraagd: ${rcHint} = …` };
                if (P.needRc && !hasRc && kind !== "formb") return { status: "warning", msg: `Bereken eerst de richtingscoëfficiënt: ${rcHint} = …` };
                if (kind === "formb") {
                    const R = parts[1].ast;
                    let a0;
                    try { a0 = evalAst(R, { vars: { [P.xv]: 1, b: 0 } }) - evalAst(R, { vars: { [P.xv]: 0, b: 0 } }); } catch (e) { return { status: "error", msg: e.message }; }
                    if (!near(a0, P.a)) return { status: "error", msg: `De rc in ${P.yv} = … · ${P.xv} + b klopt niet. ${P.fromLine ? "Evenwijdig betekent: dezelfde rc." : ""}` };
                    return { status: "step", note: "rc ingevuld", msg: `Goed! Vul nu een punt in om b te berekenen: ${fmt(A[1])} = ${numHtml(P.a)} · ${fmt(A[0])} + b.` };
                }
                if (kind === "subst") {
                    if (parts.length !== 2) return { status: "warning", msg: "Schrijf één vergelijking per regel op." };
                    let sol;
                    try { sol = solveLinEq(parts[0].ast, parts[1].ast, "b"); } catch (e) { return { status: "error", msg: e.message }; }
                    if (sol === null) return { status: "error", msg: "Deze vergelijking kan ik niet oplossen voor b." };
                    if (near(sol, P.b, 1e-7)) return { status: "step", note: "punt ingevuld", msg: "Goed ingevuld! Los nu b op: b = …" };
                    const swapped = P.pts.some(p => near(sol, p[0] - P.a * p[1], 1e-7));
                    if (swapped) return { status: "error", msg: `Je hebt ${P.xv} en ${P.yv} omgedraaid. Het eerste getal van een punt is ${P.xv}, het tweede is ${P.yv}.` };
                    return { status: "error", msg: `Dit klopt niet. Vul ${P.xv} en ${P.yv} van hetzelfde punt in: ${fmt(A[1])} = ${numHtml(P.a)} · ${fmt(A[0])} + b.` };
                }
                if (kind === "b") {
                    const f = finalNum(parts[parts.length - 1].ast, P.b, "b");
                    let v;
                    try { v = evalAst(parts[parts.length - 1].ast, { vars: {} }); } catch (e) { return { status: "error", msg: e.message }; }
                    if (!near(v, P.b) && !f.warn) return { status: "error", msg: `b = ${fmt(v)} klopt niet. Controleer de balansmethode: ${fmt(A[1])} = ${numHtml(P.a)} · ${fmt(A[0])} + b.` };
                    if (f.warn) return { status: "warning", msg: f.warn };
                    if (!f.ok) return { status: "step", msg: f.more };
                    return { status: "step", note: "b", msg: `Goed, b = ${numHtml(P.b)}. Schrijf nu de formule op: ${P.yv} = …` };
                }
                // formule
                const res = checkFormulaLine(raw, Object.assign({}, P, { step: null, dyDx: true }));
                if (res.status === "solved") return res;
                if (res.status === "error" && /startgetal klopt niet/.test(res.msg)) return { status: "error", msg: `Het startgetal b klopt niet. Vul een punt in en reken b uit: ${fmt(A[1])} = ${numHtml(P.a)} · ${fmt(A[0])} + b.` };
                return res;
            }
