            /* =================================================================
               2. KANSREKENING: VERDELINGEN, GETALNOTATIE & NUMWORKS-FUNCTIES
               ================================================================= */
            function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
            function randChoice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
            function roundTo(x, d) { const f = Math.pow(10, d); return Math.round(x * f + (x >= 0 ? 1e-9 : -1e-9)) / f; }

            // Nederlandse notatie (komma) voor teksten, punt voor de NumWorks
            function nl(x, d) {
                let s = (d === undefined) ? String(+x.toFixed(10)) : x.toFixed(d);
                return s.replace("-", "−").replace(".", ",");
            }
            function pt(x, d) { return (d === undefined) ? String(+x.toFixed(10)) : x.toFixed(d); }
            function nlLatex(x, d) { return ((d === undefined) ? String(+x.toFixed(10)) : x.toFixed(d)).replace(".", "{,}"); }
            function pText(p) { return p.frac ? p.frac : nl(p.value); }          // p als breuk (1/6) of decimaal
            function pNum(p) { return p.frac ? p.frac : pt(p.value); }
            function pLatex(p) { return p.frac ? `\\frac{${p.frac.split("/")[0]}}{${p.frac.split("/")[1]}}` : nlLatex(p.value); }

            function logFact(n) { let s = 0; for (let i = 2; i <= n; i++) s += Math.log(i); return s; }
            function binomPmf(k, n, p) {
                if (k < 0 || k > n || k !== Math.floor(k)) return 0;
                if (p === 0) return k === 0 ? 1 : 0;
                if (p === 1) return k === n ? 1 : 0;
                return Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
            }
            function binomCdf(k, n, p) {
                k = Math.floor(k + 1e-9);
                if (k < 0) return 0;
                if (k >= n) return 1;
                let s = 0;
                for (let i = 0; i <= k; i++) s += binomPmf(i, n, p);
                return Math.min(1, s);
            }
            function invBinom(a, n, p) {
                for (let m = 0; m <= n; m++) if (binomCdf(m, n, p) >= a - 1e-12) return m;
                return n;
            }

            // erf met hoge nauwkeurigheid (reeks + kettingbreuk)
            function erfc(x) {
                const z = Math.abs(x);
                let r;
                if (z < 2.5) {
                    let sum = z, term = z, n = 0;
                    while (Math.abs(term) > 1e-17 * Math.abs(sum) && n < 200) {
                        n++;
                        term *= -z * z / n;
                        sum += term / (2 * n + 1);
                    }
                    r = 1 - 2 / Math.sqrt(Math.PI) * sum;
                } else {
                    // Lentz-kettingbreuk voor erfc
                    let f, C, D, delta, a, b = z * z + 0.5, tiny = 1e-300;
                    f = b; C = b; D = 0;
                    for (let i = 1; i < 300; i++) {
                        a = -i * (2 * i - 1) / 2;
                        b += 2;
                        D = b + a * D; if (Math.abs(D) < tiny) D = tiny;
                        C = b + a / C; if (Math.abs(C) < tiny) C = tiny;
                        D = 1 / D; delta = C * D; f *= delta;
                        if (Math.abs(delta - 1) < 1e-16) break;
                    }
                    r = z * Math.exp(-z * z) / Math.sqrt(Math.PI) / f;
                }
                return x >= 0 ? r : 2 - r;
            }
            function normCdf(x, mu, sigma) {
                if (x === Infinity) return 1;
                if (x === -Infinity) return 0;
                if (!(sigma > 0)) return NaN;
                return 0.5 * erfc(-(x - mu) / (sigma * Math.SQRT2));
            }
            function normPdf(x, mu, sigma) {
                return Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)) / (sigma * Math.sqrt(2 * Math.PI));
            }
            // Acklam + Halley-verfijning
            function invNormStd(p) {
                if (!(p > 0 && p < 1)) return NaN;
                const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
                const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
                const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
                const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
                const pl = 0.02425;
                let x;
                if (p < pl) {
                    const q = Math.sqrt(-2 * Math.log(p));
                    x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
                } else if (p <= 1 - pl) {
                    const q = p - 0.5, r = q * q;
                    x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
                } else {
                    const q = Math.sqrt(-2 * Math.log(1 - p));
                    x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
                }
                for (let i = 0; i < 2; i++) {
                    const e = normCdf(x, 0, 1) - p;
                    const u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2);
                    x = x - u / (1 + x * u / 2);
                }
                return x;
            }
            function invNorm(a, mu, sigma) { return mu + sigma * invNormStd(a); }

            /* =================================================================
               3. FORMULE-PARSER: KANSNOTATIE P(...), NUMWORKS-FUNCTIES, μ, σ
               ================================================================= */
            const FUNC_NAMES = ["binompdf", "binomcdf", "invbinom", "normcdfrange", "normalcdf", "normcdf", "normpdf", "invnorm"];

            function extractBraceGroup(str, startIdx) {
                if (str[startIdx] !== "{") return null;
                let depth = 0, i = startIdx;
                while (i < str.length) {
                    if (str[i] === "{") depth++;
                    else if (str[i] === "}") {
                        depth--;
                        if (depth === 0) return { content: str.slice(startIdx + 1, i), nextIdx: i + 1 };
                    }
                    i++;
                }
                throw new Error("Sluitaccolade '}' ontbreekt.");
            }

            function normalizeFracCommands(str) {
                let out = "", i = 0;
                while (i < str.length) {
                    if (str.startsWith("\\frac", i) && (i + 5 >= str.length || !/[a-zA-Z]/.test(str[i + 5]))) {
                        let cursor = i + 5;
                        const parts = [];
                        for (let k = 0; k < 2; k++) {
                            while (cursor < str.length && /\s/.test(str[cursor])) cursor++;
                            if (str[cursor] === "{") {
                                const grp = extractBraceGroup(str, cursor);
                                parts.push(grp.content); cursor = grp.nextIdx;
                            } else {
                                const m = str.slice(cursor).match(/^(\\[a-zA-Z]+|[0-9a-zA-Z])/);
                                parts.push(m ? m[1] : ""); cursor += m ? m[1].length : 0;
                            }
                        }
                        out += `\\frac{${parts[0]}}{${parts[1]}}`;
                        i = cursor;
                        continue;
                    }
                    out += str[i];
                    i++;
                }
                return out;
            }

            function normalizeFormulaLatex(raw) {
                let s = raw || "";
                if (/\\placeholder/.test(s)) throw new Error("Vul eerst alle lege vakjes in de formule in.");
                s = s.replace(/\\displaystyle|\\textstyle|\\scriptstyle|\\scriptscriptstyle/g, "");
                s = s.replace(/\\dfrac|\\tfrac/g, "\\frac");
                s = s.replace(/\\(?:operatorname|mathrm|text|mathit|mathbf|textrm)\{([^}]*)\}/g, "$1");
                s = s.replace(/\\left|\\right|\\bigl|\\bigr|\\Bigl|\\Bigr|\\big|\\Big/g, "");
                s = s.replace(/\\leqslant|\\leq|\\le(?![a-zA-Z])|⩽/g, "≤");
                s = s.replace(/\\geqslant|\\geq|\\ge(?![a-zA-Z])|⩾/g, "≥");
                s = s.replace(/\\lt(?![a-zA-Z])/g, "<").replace(/\\gt(?![a-zA-Z])/g, ">");
                s = s.replace(/\\approx|\\simeq|≈/g, "≈");
                s = s.replace(/\\cdot|\\times|×|·/g, "*");
                s = s.replace(/\\div/g, "/");
                s = s.replace(/\\mu(?![a-zA-Z])|µ/g, "μ").replace(/\\sigma(?![a-zA-Z])/g, "σ");
                s = s.replace(/[−–]/g, "-");
                s = s.replace(/\\,|\\;|\\:|\\>|\\!|\\quad|\\qquad|\\ |~/g, "");
                s = s.replace(/\{,\}/g, ".");
                s = s.replace(/\[/g, "(").replace(/\]/g, ")");
                s = s.replace(/_\s*\{\s*\}/g, "");
                while (/\{\}/.test(s)) s = s.replace(/\{\}/g, "");
                s = normalizeFracCommands(s);
                return s.replace(/\s+/g, "").trim();
            }

            function tokenizeFormula(str) {
                const tokens = [];
                const stack = [];   // 'f' = functie-haakje, 'p' = gewoon haakje
                let i = 0;
                const inFunc = () => stack.length > 0 && stack[stack.length - 1] === "f";
                while (i < str.length) {
                    const ch = str[i];
                    if (/[0-9.]/.test(ch) || (ch === "," && !inFunc() && tokens.length && tokens[tokens.length - 1].type === "NUMBER" && false)) {
                        let numStr = "";
                        while (i < str.length) {
                            const c = str[i];
                            if (/[0-9.]/.test(c)) { numStr += c; i++; continue; }
                            // decimale komma buiten functies: 0,350
                            if (c === "," && !inFunc() && /[0-9]/.test(str[i + 1] || "") && !numStr.includes(".")) { numStr += "."; i++; continue; }
                            break;
                        }
                        if ((numStr.match(/\./g) || []).length > 1) throw new Error(`Ongeldig getal: ${numStr}`);
                        const dec = numStr.includes(".") ? numStr.split(".")[1].length : 0;
                        tokens.push({ type: "NUMBER", value: parseFloat(numStr), decimals: dec });
                        continue;
                    }
                    if (/[a-zA-Z]/.test(ch)) {
                        let run = "";
                        let j = i;
                        while (j < str.length && /[a-zA-Z]/.test(str[j])) { run += str[j]; j++; }
                        const lower = run.toLowerCase();
                        if (str[j] === "(" && FUNC_NAMES.includes(lower)) {
                            tokens.push({ type: "FUNC", name: lower });
                            i = j;
                            continue;
                        }
                        // Functienaam aan het eind van een reeks letters (bijv. "1-binomcdf(")
                        const fn = FUNC_NAMES.find(f => str[j] === "(" && lower.endsWith(f) && lower.length > f.length);
                        if (fn) {
                            const pre = run.slice(0, run.length - fn.length);
                            for (const c of pre) tokens.push({ type: "VAR", name: c });
                            tokens.push({ type: "FUNC", name: fn });
                            i = j;
                            continue;
                        }
                        if (ch === "P" && str[i + 1] === "(") {
                            tokens.push({ type: "PROB" });
                            i++;
                            continue;
                        }
                        tokens.push({ type: "VAR", name: ch });
                        i++;
                        continue;
                    }
                    if (ch === "μ" || ch === "σ") { tokens.push({ type: "VAR", name: ch }); i++; continue; }
                    if (ch === "\\") {
                        let cmd = "\\";
                        i++;
                        while (i < str.length && /[a-zA-Z]/.test(str[i])) { cmd += str[i]; i++; }
                        if (cmd === "\\frac") { tokens.push({ type: "FRAC" }); continue; }
                        throw new Error(`Onbekend symbool: ${cmd}`);
                    }
                    if (ch === "(") {
                        const prev = tokens[tokens.length - 1];
                        stack.push(prev && prev.type === "FUNC" ? "f" : "p");
                        tokens.push({ type: "LPAREN" }); i++; continue;
                    }
                    if (ch === ")") { stack.pop(); tokens.push({ type: "RPAREN" }); i++; continue; }
                    const simpleMap = {
                        "+": "PLUS", "-": "MINUS", "*": "MUL", "/": "DIV", "^": "POW",
                        "{": "LBRACE", "}": "RBRACE", ",": "COMMA", ";": "COMMA",
                        "=": "EQ", "≈": "APPROX", "<": "REL", ">": "REL", "≤": "REL", "≥": "REL"
                    };
                    if (simpleMap[ch]) {
                        const t = { type: simpleMap[ch] };
                        if (t.type === "REL") t.op = ch;
                        tokens.push(t);
                        i++;
                        continue;
                    }
                    throw new Error(`Ongeldig teken: "${ch}"`);
                }
                return tokens;
            }

            // Parseert één deel (zonder = of ≈ op het hoogste niveau)
            function parseTokens(tokens) {
                let pos = 0;
                const peek = () => tokens[pos] || null;
                const consume = () => tokens[pos++];
                const expect = (type, msg) => { if (!peek() || peek().type !== type) throw new Error(msg); return consume(); };

                function parseExpr() {
                    let left = parseTerm();
                    while (peek() && (peek().type === "PLUS" || peek().type === "MINUS")) {
                        const op = consume().type === "PLUS" ? "+" : "-";
                        left = { op, left, right: parseTerm() };
                    }
                    return left;
                }
                function canImplicit(t) { return t && ["NUMBER", "VAR", "FRAC", "LPAREN", "LBRACE", "FUNC", "PROB"].includes(t.type); }
                function parseTerm() {
                    let left = parseUnary();
                    while (peek()) {
                        const t = peek();
                        if (t.type === "MUL" || t.type === "DIV") {
                            const op = consume().type === "MUL" ? "*" : "/";
                            left = { op, left, right: parseUnary() };
                        } else if (canImplicit(t)) {
                            left = { op: "*", left, right: parseUnary() };
                        } else break;
                    }
                    return left;
                }
                function parseUnary() {
                    const t = peek();
                    if (!t) throw new Error("Onvolledige uitdrukking.");
                    if (t.type === "PLUS") { consume(); return parseUnary(); }
                    if (t.type === "MINUS") { consume(); return { op: "neg", expr: parseUnary() }; }
                    return parsePower();
                }
                function parsePower() {
                    const base = parsePrimary();
                    if (peek() && peek().type === "POW") {
                        consume();
                        return { op: "^", base, exp: parseBraceOrPrimary() };
                    }
                    return base;
                }
                function parseBraceOrPrimary() {
                    if (peek() && peek().type === "LBRACE") {
                        consume();
                        const inner = parseExpr();
                        expect("RBRACE", "Sluitaccolade '}' ontbreekt.");
                        return inner;
                    }
                    if (peek() && peek().type === "MINUS") { consume(); return { op: "neg", expr: parsePrimary() }; }
                    return parsePrimary();
                }
                function parseEvent() {
                    const items = [parseExpr()];
                    const ops = [];
                    while (peek() && (peek().type === "REL" || peek().type === "EQ")) {
                        const t = consume();
                        ops.push(t.type === "EQ" ? "=" : t.op);
                        items.push(parseExpr());
                    }
                    const isX = n => n && n.op === "var" && (n.name === "X" || n.name === "x");
                    const xi = items.findIndex(isX);
                    if (xi < 0 || ops.length === 0 || ops.length > 2) throw new Error("Schrijf de kans als P(X ≤ 3), P(X = 2) of P(2 ≤ X ≤ 5).");
                    const ev = { lo: null, loIncl: false, hi: null, hiIncl: false, eq: null };
                    const flip = { "<": ">", ">": "<", "≤": "≥", "≥": "≤", "=": "=" };
                    const apply = (op, bound) => {          // op zoals in "X op bound"
                        if (op === "=") ev.eq = bound;
                        else if (op === "<" || op === "≤") { ev.hi = bound; ev.hiIncl = op === "≤"; }
                        else { ev.lo = bound; ev.loIncl = op === "≥"; }
                    };
                    if (xi > 0) apply(flip[ops[xi - 1]], items[xi - 1]);
                    if (xi < items.length - 1) apply(ops[xi], items[xi + 1]);
                    if (ops.length === 2 && (xi !== 1)) throw new Error("Zet X in het midden: P(2 ≤ X ≤ 5).");
                    if (ev.eq && (ev.lo || ev.hi)) throw new Error("Gebruik bij P(X = k) geen tweede grens.");
                    return ev;
                }
                function parsePrimary() {
                    const t = peek();
                    if (!t) throw new Error("Onvolledige uitdrukking.");
                    if (t.type === "NUMBER") { consume(); return { op: "num", value: t.value, decimals: t.decimals }; }
                    if (t.type === "VAR") { consume(); return { op: "var", name: t.name }; }
                    if (t.type === "PROB") {
                        consume();
                        expect("LPAREN", "Na P hoort een haakje: P(X ≤ 3).");
                        const ev = parseEvent();
                        expect("RPAREN", "Haakje ')' ontbreekt bij P(...).");
                        return { op: "prob", event: ev };
                    }
                    if (t.type === "FUNC") {
                        consume();
                        expect("LPAREN", "Haakje '(' ontbreekt.");
                        const args = [parseExpr()];
                        while (peek() && peek().type === "COMMA") { consume(); args.push(parseExpr()); }
                        expect("RPAREN", "Haakje ')' ontbreekt bij " + t.name + "(...).");
                        return { op: "func", name: t.name, args };
                    }
                    if (t.type === "LPAREN") {
                        consume();
                        const inner = parseExpr();
                        expect("RPAREN", "Haakje ')' ontbreekt.");
                        return inner;
                    }
                    if (t.type === "LBRACE") {
                        consume();
                        const inner = parseExpr();
                        expect("RBRACE", "Sluitaccolade '}' ontbreekt.");
                        return inner;
                    }
                    if (t.type === "FRAC") {
                        consume();
                        return { op: "/", left: parseBraceOrPrimary(), right: parseBraceOrPrimary() };
                    }
                    if (t.type === "REL") throw new Error("Een ≤, ≥, < of > hoort binnen P( ... ), bijvoorbeeld P(X ≤ 3).");
                    throw new Error("Onverwacht symbool.");
                }

                const ast = parseExpr();
                if (pos < tokens.length) {
                    const t = tokens[pos];
                    if (t.type === "REL") throw new Error("Een ≤, ≥, < of > hoort binnen P( ... ), bijvoorbeeld P(X ≤ 3).");
                    if (t.type === "COMMA") throw new Error("Gebruik binnen een functie een komma tussen de getallen en een punt als decimaalteken, zoals op de NumWorks: binomcdf(3, 10, 0.3).");
                    throw new Error("Controleer de haakjes en tekens.");
                }
                return ast;
            }

            // Splitst een regel op = en ≈ (buiten haakjes) en parseert elk deel
            function parseChain(raw) {
                const s = normalizeFormulaLatex(raw);
                if (!s) throw new Error("Lege invoer.");
                const tokens = tokenizeFormula(s);
                const parts = [];
                let cur = [], depth = 0, sep = null;
                tokens.forEach(t => {
                    if (t.type === "LPAREN" || t.type === "LBRACE") depth++;
                    if (t.type === "RPAREN" || t.type === "RBRACE") depth--;
                    if (depth === 0 && (t.type === "EQ" || t.type === "APPROX")) {
                        if (!cur.length) throw new Error("Er staat niets vóór het = of ≈ teken.");
                        parts.push({ tokens: cur, sep });
                        cur = [];
                        sep = t.type === "EQ" ? "=" : "≈";
                    } else cur.push(t);
                });
                if (!cur.length) throw new Error("Er staat niets achter het = of ≈ teken.");
                parts.push({ tokens: cur, sep });
                return parts.map(pp => ({ ast: parseTokens(pp.tokens), sep: pp.sep }));
            }

            function literalInfo(ast) {
                if (ast.op === "num") return { value: ast.value, decimals: ast.decimals };
                if (ast.op === "neg" && ast.expr.op === "num") return { value: -ast.expr.value, decimals: ast.expr.decimals };
                return null;
            }

            // ctx: { dist: {type:'binom', n, p} | {type:'norm'}, vars: { μ, σ, g, z, ... } }
            function evalAst(node, ctx) {
                const ev = n => evalAst(n, ctx);
                switch (node.op) {
                    case "num": return node.value;
                    case "var": {
                        if (Object.prototype.hasOwnProperty.call(ctx.vars || {}, node.name)) return ctx.vars[node.name];
                        if (node.name === "X" || node.name === "x") throw new Error("X mag alleen binnen P( ... ) staan.");
                        throw new Error(`Onbekende letter: ${node.name}`);
                    }
                    case "neg": return -ev(node.expr);
                    case "+": return ev(node.left) + ev(node.right);
                    case "-": return ev(node.left) - ev(node.right);
                    case "*": return ev(node.left) * ev(node.right);
                    case "/": return ev(node.left) / ev(node.right);
                    case "^": return Math.pow(ev(node.base), ev(node.exp));
                    case "prob": return evalProb(node.event, ctx);
                    case "func": return evalFunc(node.name, node.args.map(ev));
                    default: return NaN;
                }
            }

            function evalProb(e, ctx) {
                const ev = n => evalAst(n, ctx);
                const d = ctx.dist;
                const lo = e.lo ? ev(e.lo) : -Infinity, hi = e.hi ? ev(e.hi) : Infinity;
                if (d.type === "binom") {
                    let s = 0;
                    for (let k = 0; k <= d.n; k++) {
                        let ok;
                        if (e.eq) ok = Math.abs(k - ev(e.eq)) < 1e-9;
                        else ok = (e.loIncl ? k >= lo - 1e-9 : k > lo + 1e-9) && (e.hiIncl ? k <= hi + 1e-9 : k < hi - 1e-9);
                        if (ok) s += binomPmf(k, d.n, d.p);
                    }
                    return s;
                }
                const mu = ctx.vars["μ"], sigma = ctx.vars["σ"];
                if (e.eq) return 0;
                return normCdf(hi, mu, sigma) - normCdf(lo, mu, sigma);
            }

            function evalFunc(name, a) {
                const need = (k, form) => { if (a.length !== k) throw new Error(`Gebruik ${form}.`); };
                // binompdf/binomcdf: NumWorks-volgorde (m, n, p); TI-volgorde (n, p, m) wordt ook herkend
                const binomArgs = () => {
                    if (a.length === 4) throw new Error("Gebruik een punt als decimaalteken binnen de functie, zoals op de NumWorks: 0.3 in plaats van 0,3.");
                    need(3, `${name}(m, n, p), bijvoorbeeld ${name}(3, 10, 0.3)`);
                    let [m, n, p] = a;
                    if (a[1] > 0 && a[1] < 1 && !(a[2] > 0 && a[2] < 1)) { n = a[0]; p = a[1]; m = a[2]; }
                    if (!(p >= 0 && p <= 1)) throw new Error("De kans p moet tussen 0 en 1 liggen.");
                    return { m, n: Math.round(n), p };
                };
                switch (name) {
                    case "binompdf": { const b = binomArgs(); return binomPmf(b.m, b.n, b.p); }
                    case "binomcdf": { const b = binomArgs(); return binomCdf(b.m, b.n, b.p); }
                    case "invbinom": { need(3, "invbinom(a, n, p)"); return invBinom(a[0], Math.round(a[1]), a[2]); }
                    case "normcdf":
                        if (a.length === 4) return normCdf(a[1], a[2], a[3]) - normCdf(a[0], a[2], a[3]);
                        need(3, "normcdf(a, μ, σ), bijvoorbeeld normcdf(45, 50, 4)");
                        return normCdf(a[0], a[1], a[2]);
                    case "normcdfrange":
                    case "normalcdf":
                        need(4, `${name}(a, b, μ, σ), bijvoorbeeld ${name}(45, 55, 50, 4)`);
                        return normCdf(a[1], a[2], a[3]) - normCdf(a[0], a[2], a[3]);
                    case "normpdf": need(3, "normpdf(x, μ, σ)"); return normPdf(a[0], a[1], a[2]);
                    case "invnorm":
                        if (a.length === 1) return invNormStd(a[0]);
                        need(3, "invnorm(a, μ, σ), bijvoorbeeld invnorm(0.05, 50, 4)");
                        if (!(a[0] > 0 && a[0] < 1)) throw new Error("Bij invnorm moet de kans tussen 0 en 1 liggen.");
                        return invNorm(a[0], a[1], a[2]);
                    default: throw new Error("Onbekende functie.");
                }
            }

            function containsNode(node, pred) {
                if (!node) return false;
                if (pred(node)) return true;
                if (node.op === "prob") return ["lo", "hi", "eq"].some(k => containsNode(node.event[k], pred));
                if (node.op === "func") return node.args.some(x => containsNode(x, pred));
                return containsNode(node.left, pred) || containsNode(node.right, pred) || containsNode(node.expr, pred) || containsNode(node.base, pred) || containsNode(node.exp, pred);
            }

            // Tolerantie: een afgerond getal mag 0,5 eenheid van de laatste decimaal afwijken
            function partTolerance(ast, rel) {
                const lit = literalInfo(ast);
                if (lit) return 0.5 * Math.pow(10, -lit.decimals) * 1.0001 + 1e-12;
                return rel;
            }

            /* =================================================================
               4. TEKENINGEN: STAAFDIAGRAM, NORMAALKROMME & NUMWORKS-SCHERM
               ================================================================= */
            const SVGNS = "http://www.w3.org/2000/svg";
            function svgEl(tag, attrs, parent) {
                const el = document.createElementNS(SVGNS, tag);
                Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, v));
                if (parent) parent.appendChild(el);
                return el;
            }

            // Staafdiagram van B(n, p). Geeft { svg, bars[] } terug.
            function buildBinomChart(n, p, opts = {}) {
                const W = opts.width || 360, H = opts.height || 150;
                const padL = 8, padR = 8, padT = 10, padB = 22;
                const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", style: `max-width:${W}px; display:block; overflow:visible` });
                const vals = [];
                for (let k = 0; k <= n; k++) vals.push(binomPmf(k, n, p));
                const maxV = Math.max(...vals);
                const slot = (W - padL - padR) / (n + 1);
                const bw = Math.max(3, slot * 0.78);
                svgEl("line", { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: "#94a3b8", "stroke-width": 1 }, svg);
                const bars = [];
                const step = n <= 15 ? 1 : n <= 30 ? 2 : 5;
                vals.forEach((v, k) => {
                    const h = (H - padT - padB) * v / maxV;
                    const x = padL + k * slot + (slot - bw) / 2;
                    const r = svgEl("rect", { x, y: H - padB - h, width: bw, height: Math.max(0.5, h), rx: 1.5, fill: "#cbd5e1" }, svg);
                    r.style.transition = "fill 0.25s ease, opacity 0.25s ease";
                    bars.push(r);
                    if (k % step === 0) {
                        const t = svgEl("text", { x: x + bw / 2, y: H - padB + 13, "text-anchor": "middle", "font-size": 10, fill: "#475569", "font-family": "Georgia, serif" }, svg);
                        t.textContent = k;
                    }
                });
                return { svg, bars, slot, padL, H, padB };
            }

            // Normaalkromme met schaal μ ± 3,5σ. Geeft helpers terug voor arceren en markeren.
            function buildNormalChart(mu, sigma, opts = {}) {
                const W = opts.width || 360, H = opts.height || 150;
                const padL = 10, padR = 10, padT = 12, padB = 24;
                const xmin = mu - 3.5 * sigma, xmax = mu + 3.5 * sigma;
                const X = v => padL + (Math.max(xmin, Math.min(xmax, v)) - xmin) / (xmax - xmin) * (W - padL - padR);
                const ymax = normPdf(mu, mu, sigma);
                const Y = v => H - padB - (H - padT - padB) * v / ymax;
                const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%", style: `max-width:${W}px; display:block; overflow:visible` });
                const shadeLayer = svgEl("g", {}, svg);
                let d = "";
                for (let i = 0; i <= 160; i++) {
                    const v = xmin + (xmax - xmin) * i / 160;
                    d += (i ? " L " : "M ") + X(v).toFixed(2) + " " + Y(normPdf(v, mu, sigma)).toFixed(2);
                }
                svgEl("path", { d, fill: "none", stroke: "#334155", "stroke-width": 2 }, svg);
                svgEl("line", { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: "#94a3b8", "stroke-width": 1 }, svg);
                const labels = opts.labels || [{ v: mu, txt: opts.muLabel || nl(mu) }];
                labels.forEach(l => {
                    svgEl("line", { x1: X(l.v), y1: H - padB, x2: X(l.v), y2: H - padB + 4, stroke: "#64748b" }, svg);
                    const t = svgEl("text", { x: X(l.v), y: H - padB + 15, "text-anchor": "middle", "font-size": 10, fill: l.color || "#475569", "font-weight": l.bold ? 700 : 400, "font-family": "Georgia, serif" }, svg);
                    t.textContent = l.txt;
                });

                function shadePath(a, b) {
                    const lo = Math.max(xmin, a), hi = Math.min(xmax, b);
                    if (hi <= lo) return "";
                    let p = `M ${X(lo).toFixed(2)} ${H - padB} `;
                    for (let i = 0; i <= 80; i++) {
                        const v = lo + (hi - lo) * i / 80;
                        p += `L ${X(v).toFixed(2)} ${Y(normPdf(v, mu, sigma)).toFixed(2)} `;
                    }
                    return p + `L ${X(hi).toFixed(2)} ${H - padB} Z`;
                }
                // Arceer [a, b]; met animate=true groeit het gebied van links naar rechts (of vanaf een grens)
                function shade(a, b, color, animateMs, fromRight) {
                    const path = svgEl("path", { d: "", fill: color || "rgba(79,70,229,0.35)", stroke: "none" }, shadeLayer);
                    const lo = Math.max(xmin, a), hi = Math.min(xmax, b);
                    if (!animateMs) { path.setAttribute("d", shadePath(lo, hi)); return path; }
                    const t0 = performance.now();
                    const tick = (now) => {
                        if (!path.isConnected && now - t0 > 50) return;
                        const f = Math.min(1, (now - t0) / animateMs);
                        const e = 1 - Math.pow(1 - f, 3);
                        if (fromRight) path.setAttribute("d", shadePath(hi - (hi - lo) * e, hi));
                        else path.setAttribute("d", shadePath(lo, lo + (hi - lo) * e));
                        if (f < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                    return path;
                }
                function marker(v, txt, color) {
                    const c = color || "#dc2626";
                    svgEl("line", { x1: X(v), y1: padT - 4, x2: X(v), y2: H - padB, stroke: c, "stroke-width": 1.6, "stroke-dasharray": "4 3" }, svg);
                    if (txt) {
                        const t = svgEl("text", { x: X(v), y: padT - 6, "text-anchor": "middle", "font-size": 11, fill: c, "font-weight": 700, "font-family": "Georgia, serif" }, svg);
                        t.textContent = txt;
                    }
                }
                function areaLabel(a, b, txt, color) {
                    const lo = Math.max(xmin, a), hi = Math.min(xmax, b);
                    const mid = (lo + hi) / 2;
                    const yv = Math.min(H - padB - 10, Y(normPdf(mid, mu, sigma)) + (H - padB - Y(normPdf(mid, mu, sigma))) * 0.55);
                    const t = svgEl("text", { x: X(mid), y: yv, "text-anchor": "middle", "font-size": 11, fill: color || "#3730a3", "font-weight": 800, "font-family": "-apple-system, Segoe UI, sans-serif" }, svg);
                    t.textContent = txt;
                    return t;
                }
                return { svg, shade, marker, areaLabel, xmin, xmax };
            }

            // Vereenvoudigd rekenmachinescherm in de stijl van de NumWorks
            function nwFrame(title, bodyHtml) {
                const wrap = document.createElement("div");
                wrap.className = "anim-enter";
                Object.assign(wrap.style, {
                    width: "250px", flexShrink: "0", borderRadius: "16px", padding: "10px",
                    background: "linear-gradient(180deg,#e2e8f0,#cbd5e1)", boxShadow: "0 4px 14px rgba(15,23,42,0.18)",
                    fontFamily: "-apple-system, Segoe UI, Roboto, sans-serif"
                });
                const screen = document.createElement("div");
                Object.assign(screen.style, { background: "#ffffff", borderRadius: "4px", overflow: "hidden", border: "1px solid #94a3b8", minHeight: "170px" });
                const bar = document.createElement("div");
                Object.assign(bar.style, { background: "#FFB734", color: "#ffffff", fontWeight: "800", fontSize: "10px", letterSpacing: "0.06em", padding: "3px 6px", textAlign: "center" });
                bar.textContent = title;
                const body = document.createElement("div");
                Object.assign(body.style, { padding: "6px 7px", fontSize: "11.5px", color: "#1e293b" });
                body.innerHTML = bodyHtml;
                screen.append(bar, body);
                const cap = document.createElement("div");
                Object.assign(cap.style, { textAlign: "center", fontSize: "9px", fontWeight: "800", color: "#475569", marginTop: "5px", letterSpacing: "0.08em" });
                cap.textContent = "REKENMACHINE (NUMWORKS)";
                wrap.append(screen, cap);
                return wrap;
            }
            function nwListHtml(items, sel) {
                return items.map((it, i) => `<div style="padding:4px 6px; border-bottom:1px solid #e2e8f0; ${i === sel ? "background:#fde9c3; font-weight:800;" : ""}">${i === sel ? "▸ " : ""}${it}</div>`).join("");
            }
            function nwParamsHtml(params, btn) {
                return params.map(pp => `<div style="display:flex; justify-content:space-between; padding:5px 6px; border-bottom:1px solid #e2e8f0;"><span style="font-family:Georgia,serif; font-style:italic;">${pp[0]}</span><span style="font-weight:800;">${pp[1]}</span></div>`).join("") +
                    `<div style="margin:8px auto 2px; width:70%; text-align:center; background:#FFB734; color:#fff; border-radius:4px; padding:3px; font-weight:800; font-size:10.5px;">${btn || "Volgende"}</div>`;
            }
            function nwBox(txt, hl) {
                return `<span style="display:inline-block; min-width:30px; text-align:center; padding:1px 5px; border:1.5px solid ${hl ? "#d97706" : "#94a3b8"}; border-radius:3px; background:${hl ? "#fff7e6" : "#fff"}; font-weight:800;">${txt}</span>`;
            }
            const NW_DISTS = ["Binomiaal", "Uniform", "Exponentieel", "Normaal", "Chi-kwadraat", "Student"];

            /* =================================================================
               5. CONTROLE VAN EEN LEERLINGSTAP
               ================================================================= */
            // 9.2 / 9.3: elke stap is "P(...) = ... = ... ≈ getal"
            function checkProbStep(raw, P) {
                let parts;
                try { parts = parseChain(raw); } catch (e) { return { status: "error", msg: e.message }; }
                if (parts[0].ast.op !== "prob") {
                    return { status: "warning", msg: `Begin elke stap met de kansnotatie, bijvoorbeeld ${P.notationHtml} = … Anders is je uitwerking niet volledig.` };
                }
                if (parts.length < 2) {
                    return { status: "warning", msg: `Zet achter de kansnotatie een = en je volgende stap, bijvoorbeeld ${P.notationHtml} = …` };
                }
                let vals;
                try { vals = parts.map(pp => evalAst(pp.ast, P.ctx)); } catch (e) { return { status: "error", msg: e.message }; }
                if (vals.some(v => !Number.isFinite(v))) return { status: "error", msg: "Deze uitdrukking kan niet worden uitgerekend. Controleer de getallen." };
                const T = P.target, D = P.decimals;

                if (Math.abs(vals[0] - T) > 1e-9) {
                    return { status: "error", msg: "Je kansnotatie past niet bij de vraag. " + (P.eventHint ? P.eventHint(vals[0]) : "") };
                }
                for (let i = 1; i < parts.length; i++) {
                    const tol = partTolerance(parts[i].ast, 1e-7);
                    if (Math.abs(vals[i] - T) > tol) {
                        const lit = literalInfo(parts[i].ast);
                        let hint = P.valueHint ? P.valueHint(vals[i], tol) : "";
                        if (!hint && lit) hint = `Klopt het getal? De kans is niet ${nl(lit.value)}. Controleer wat je op de NumWorks hebt ingevuld.`;
                        if (!hint) hint = "Deze uitdrukking heeft niet dezelfde waarde als de gevraagde kans. Controleer de getallen en de volgorde in de functie.";
                        return { status: "error", msg: hint };
                    }
                }
                const lastLit = literalInfo(parts[parts.length - 1].ast);
                if (lastLit) {
                    if (lastLit.decimals <= D && Math.abs(lastLit.value - roundTo(T, D)) < 1e-9) return { status: "solved" };
                    if (lastLit.decimals < D) return { status: "warning", msg: `Rond af op ${D} decimalen (${D} cijfers achter de komma).` };
                    return { status: "step", msg: `Goede tussenstap! Rond nu af op ${D} decimalen.` };
                }
                return { status: "step", msg: `Goede tussenstap! Bereken de kans nu met de NumWorks en rond af op ${D} decimalen.` };
            }

            // 9.4: vergelijkingen met een onbekende (g, μ of σ)
            function checkEqStep(raw, P, isFirst) {
                let parts;
                try { parts = parseChain(raw); } catch (e) { return { status: "error", msg: e.message }; }
                if (parts.length < 2) return { status: "warning", msg: `Schrijf je stap als vergelijking, bijvoorbeeld ${P.exampleEqHtml}.` };
                if (isFirst && parts[0].ast.op !== "prob") {
                    return { status: "warning", msg: `Begin met de kansvergelijking, bijvoorbeeld ${P.exampleEqHtml}. Anders is je uitwerking niet volledig.` };
                }
                const U = P.unknown;
                const evalAll = (ctx) => parts.map(pp => evalAst(pp.ast, ctx));
                let vals;
                try { vals = evalAll(P.ctx); } catch (e) {
                    return { status: "error", msg: /Onbekende letter|X mag alleen/.test(e.message) ? `${e.message} Gebruik voor de onbekende de letter ${U}${U === "g" ? "" : " (knop " + U + ")"}.` : e.message };
                }
                if (vals.some(v => !Number.isFinite(v))) return { status: "error", msg: "Deze uitdrukking kan niet worden uitgerekend. Controleer de getallen." };

                const isFinalShape = parts.length === 2 && parts[0].ast.op === "var" && parts[0].ast.name === U && literalInfo(parts[1].ast);
                const D = P.decimals, trueU = P.ctx.vars[U];

                for (let i = 1; i < parts.length; i++) {
                    const ref = vals[0];
                    const tol = Math.max(partTolerance(parts[i].ast, 0), partTolerance(parts[0].ast, 0), 1e-4 * Math.max(1, Math.abs(ref)));
                    if (Math.abs(vals[i] - ref) > tol) {
                        if (isFinalShape) {
                            const lit = literalInfo(parts[1].ast);
                            const w = (P.wrongFinals || []).find(wf => Math.abs(wf.value - lit.value) <= partTolerance(parts[1].ast, 0) + 1e-9);
                            if (w) return { status: "error", msg: w.msg };
                            if (Math.abs(lit.value - trueU) < 0.01 * Math.max(1, Math.abs(trueU))) {
                                return { status: "error", msg: "Bijna goed! Reken door met de exacte waarde op de NumWorks en rond pas aan het eind af." };
                            }
                            return { status: "error", msg: `Dit is niet de juiste waarde van ${U}. Controleer je vergelijking en de oplossing op de NumWorks.` };
                        }
                        return { status: "error", msg: P.eqHint ? P.eqHint(parts, vals) : "Deze vergelijking klopt niet. Controleer of je de juiste kant (links of rechts van de grens) en de juiste kans gebruikt." };
                    }
                }
                // Geen nieuwe informatie? (blijft kloppen als de onbekende verandert)
                try {
                    const vals2 = evalAll(P.perturbCtx);
                    const still = vals2.every((v, i) => i === 0 || Math.abs(v - vals2[0]) <= 1e-9 * Math.max(1, Math.abs(v)));
                    if (still && !isFinalShape) return { status: "warning", msg: `Deze vergelijking klopt altijd en helpt niet om ${U} te vinden. Gebruik de gegeven kans.` };
                } catch (e) {}

                if (isFinalShape) {
                    const lit = literalInfo(parts[1].ast);
                    if (lit.decimals <= D && Math.abs(lit.value - roundTo(trueU, D)) < 1e-9) return { status: "solved" };
                    if (lit.decimals < D) return { status: "warning", msg: `Rond af op ${D} ${D === 1 ? "decimaal" : "decimalen"}.` };
                    return { status: "step", msg: `Goede tussenstap! Rond nu af op ${D} ${D === 1 ? "decimaal" : "decimalen"}.` };
                }
                return { status: "step", msg: `Goede tussenstap! Los de vergelijking op met de NumWorks en schrijf ${U} ≈ … (afgerond op ${D} ${D === 1 ? "decimaal" : "decimalen"}).` };
            }

            /* Hulpjes voor het animatiepodium */
            function stageColumn() {
                const col = document.createElement("div");
                Object.assign(col.style, { display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", width: "100%" });
                return col;
            }
            function chipsRow(ctx, boxes) {
                const r = document.createElement("div");
                Object.assign(r.style, { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "8px" });
                boxes.forEach(b => r.appendChild(b));
                return r;
            }
