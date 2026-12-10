#!/usr/bin/env python3
"""Bouwt binomiaalLab.html, normaalLab.html en normaalToepassenLab.html.

De opmaak en de oefen-/animatie-engine komen uit ../eLab.html; de wiskunde
en de animaties per paragraaf staan in stats.js en app-*.js.
Gebruik:  python3 kanslab-src/build.py
"""
import html
import os

# Versie van de hele site: verhoog dit bij elke wijziging die je uploadt.
# Het nummer staat rechtsboven in elke pagina (labs, toets, docentoverzicht).
VERSION = "1.7.0"
VERSION_DATE = "10-12-2026"
VERSION_TAG = (f'<span class="ml-1 text-[10px] font-semibold text-slate-400 whitespace-nowrap" '
               f'title="Versie van de site. Staat hier een ouder nummer? Upload dan opnieuw.">v{VERSION} · {VERSION_DATE}</span>')

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = open(os.path.join(ROOT, "eLab.html"), encoding="utf-8").read()


def read(name):
    return open(os.path.join(HERE, name), encoding="utf-8").read()


def between(s, start, end, include_start=True):
    i = s.index(start)
    j = s.index(end, i + len(start))
    return s[i if include_start else i + len(start):j]


def rep(s, old, new, count=1):
    n = s.count(old)
    assert n == count, (old[:80], n)
    return s.replace(old, new)


BTN_CLS = "quick-insert px-2 py-1 text-xs font-semibold bg-white border border-slate-200 hover:bg-blue-50 hover:border-blue-300 rounded text-slate-800"
EBTN_CLS = "explore-quick px-2 py-1 text-xs font-semibold bg-white border border-slate-200 hover:bg-blue-50 rounded text-slate-800"


def buttons(spec, explore=False):
    out = []
    for insert, label, title in spec:
        ins = html.escape(insert, quote=True)
        if explore:
            out.append(f'                        <button type="button" data-explore-insert="{ins}" title="{title}" class="{EBTN_CLS}">{label}</button>')
        else:
            out.append(f'                                <button type="button" data-insert="{ins}" title="{title}" class="{BTN_CLS}">{label}</button>')
    return "\n".join(out)


# ---------------------------------------------------------------------------
# HTML-kop (opmaak blijft gelijk, alleen teksten / knoppen per paragraaf)
# ---------------------------------------------------------------------------
SRC = rep(SRC, "(^|[^a-zA-Z\ue000-\ue001])([a-zA-Z])(?![a-zA-Z0-9])/g", "(^|[^a-zA-Z\u00C0-\u024F\ue000-\ue001])([a-zA-Z])(?![a-zA-Z\u00C0-\u024F0-9])/g")
HEAD_END = "    <script>\n        (function () {"
head_src = SRC[:SRC.index(HEAD_END)]


def build_head(c):
    h = head_src.replace("<head>", f'<head>\n    <meta name="version" content="{VERSION}">', 1)
    h = rep(h, "<title>e-Lab — Differentiëren met e-machten: Kettingregel &amp; Productregel</title>", f"<title>{c['title']}</title>")
    h = rep(h, "(<span class=\"math-var\">e</span><sup>x</sup>)′", c["logo"])
    h = rep(h, ">e-Lab</span>", f">{c['brand']}</span>{VERSION_TAG}")
    h = rep(h, "                            Kettingregel &amp; Productregel\n", f"                            {c['badge']}\n")
    h = rep(h, "Stap-voor-stap regel herkennen, differentiëren en samenvoegen met live animatiehulp", c["subtitle"])
    h = rep(h, "                    Differentiëren van e-machten: Kettingregel &amp; Productregel\n", f"                    {c['h1']}\n")
    h = rep(h, "Stel het aantal vragen en het niveau in en werk stap voor stap toe naar de vereenvoudigde afgeleide f′(x). Rechts staat het animatiescherm klaar om je bij elke stap te helpen.", c["intro"])
    # niveaus
    sel_start = '<option value="mixed" selected>Gemengd (alle niveaus door elkaar)</option>'
    old_opts = between(h, sel_start, "                    </select>")
    new_opts = sel_start + "\n" + "\n".join(f'                        <option value="{v}">{html.escape(l)}</option>' for v, l in c["options"]) + "\n"
    h = rep(h, old_opts, new_opts)
    # keuze kaal / verhaaltjes
    h = rep(h, "                    </select>\n                </div>\n", f"""                    </select>
                </div>

                <!-- Soort opgaven -->
                <div>
                    <label for="story-select" class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                        Soort opgaven
                    </label>
                    <select
                        id="story-select"
                        class="w-full sm:w-[40rem] px-4 py-2.5 text-base bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="kaal" selected>{c.get("kaal_text", "Kale opgaven (alleen gegevens en kansnotatie)")}</option>
                        <option value="verhaal">Met verhaaltjes (contextopgaven)</option>
                        <option value="mixed">Gemengd (kaal en verhaaltjes door elkaar)</option>
                    </select>
                </div>
""")
    # verhaaltje in de opgaveregel
    h = rep(h, '<math-field id="current-equation-display" read-only class="math-display font-bold text-slate-900"></math-field>',
            '<math-field id="current-equation-display" read-only class="math-display font-bold text-slate-900"></math-field>\n'
            '                            <div id="opgave-story" class="hidden flex-1 text-sm text-slate-800 leading-snug"></div>')
    # snelknoppen
    tb_start = 'role="toolbar" aria-label="Wiskundige snelknoppen">\n'
    old_tb = between(h, tb_start, "\n                            </div>", include_start=False)
    h = rep(h, old_tb, buttons(c["toolbar"]))
    ex_start = '<div class="flex flex-wrap items-center gap-1">\n'
    old_ex = between(h, ex_start, "\n                    </div>", include_start=False)
    h = rep(h, old_ex, buttons(c["toolbar"], explore=True))
    # regel "X is aantal ..." boven de invoerregel
    h = rep(h, """                    <div class="px-4 py-3 bg-blue-50/40 border-t border-slate-200">
                        <div class="flex items-center gap-3">""", """                    <div class="px-4 py-3 bg-blue-50/40 border-t border-slate-200">
                        <div id="xdef-row" class="hidden mb-3 pb-3 border-b border-blue-100">
                            <div class="flex items-center gap-3">
                                <span class="w-16 shrink-0 text-xs font-bold text-blue-700 uppercase tracking-wide">Eerst</span>
                                <div class="flex-1 min-w-0 flex flex-wrap items-center gap-2">
                                    <span id="xdef-label" class="math-font text-lg text-slate-900"><span class="math-var">X</span> is aantal</span>
                                    <input id="xdef-input" type="text" autocomplete="off" placeholder="…………" class="flex-1 min-w-[160px] px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                                    <button id="xdef-btn" type="button" class="px-3.5 py-1 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm transition-colors">Controleer ↵</button>
                                </div>
                            </div>
                        </div>
                        <div id="form-row" class="hidden mb-3 pb-3 border-b border-blue-100"></div>
                        <div id="param-row" class="hidden mb-3 pb-3 border-b border-blue-100">
                            <div class="flex items-center gap-3">
                                <span id="param-tag" class="w-16 shrink-0 text-xs font-bold text-blue-700 uppercase tracking-wide">Daarna</span>
                                <div class="flex-1 min-w-0 flex flex-wrap items-center gap-2">
                                    <span id="param-lab-0" class="math-font text-lg text-slate-900"><span class="math-var">n</span> =</span>
                                    <input id="param-in-0" type="text" autocomplete="off" placeholder="…" class="w-24 px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                                    <span id="param-lab-1" class="math-font text-lg text-slate-900 ml-2"><span class="math-var">p</span> =</span>
                                    <input id="param-in-1" type="text" autocomplete="off" placeholder="…" class="w-24 px-3 py-1.5 text-base bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
                                    <button id="param-btn" type="button" class="px-3.5 py-1 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm transition-colors">Controleer ↵</button>
                                </div>
                            </div>
                        </div>
                        <div id="table-row" class="hidden mb-3 pb-3 border-b border-blue-100">
                            <div class="flex items-start gap-3">
                                <span class="w-16 shrink-0 text-xs font-bold text-blue-700 uppercase tracking-wide pt-2">Tabel</span>
                                <div class="flex-1 min-w-0 flex flex-col gap-2">
                                    <div id="table-wrap"></div>
                                    <div><button id="table-btn" type="button" class="px-3.5 py-1 text-xs sm:text-sm bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm transition-colors">Controleer tabel ↵</button>
                                    <span class="text-xs text-slate-500 ml-2">Breuk (bijv. 3/28) of kommagetal (bijv. 0,107)</span></div>
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">""")
    # stappenbalk
    for old, new in zip(["Opgave", "Regel herkennen", "Delen differentiëren", "Samenvoegen"], c["steps"]):
        h = rep(h, f'<span class="step-tab-label">{old}</span>', f'<span class="step-tab-label">{new}</span>')
    h = rep(h, "                                Stap 1: De functie\n", "                                Stap 1: De opgave\n")
    h = rep(h, "Bekijk de functie en herken uit welke delen hij bestaat.", c["explain_body"])
    h = rep(h, between(h, '<span id="explain-rule">', "</span>\n", include_start=False), c["explain_rule"])
    # verkenmodus
    h = rep(h, "Uitleg &amp; Eigen Functie", "Uitleg &amp; Eigen Opgave")
    h = rep(h, "Voorbeelden per niveau &amp; Eigen Functie", "Voorbeelden per niveau &amp; Eigen Opgave")
    h = rep(h, "Kies een voorbeeld uit een niveau of voer een eigen functie in van de vorm (veelterm) · e-macht.", c["explore_text"])
    h = rep(h, "🎲 Willekeurige functie", "🎲 Willekeurige opgave")
    h = rep(h, "Eigen functie invoeren (Formule Editor)", "Eigen opgave invoeren (Formule Editor)")
    h = rep(h, between(h, "Bijv. <code", "\n", include_start=True), c["explore_hint"])
    h = rep(h, "                            x\\cdot e^{2x}\n", f"                            {c['explore_default']}\n")
    h = rep(h, "Of bekijk voorbeelden / voer eigen functie in →", "Of bekijk voorbeelden / voer een eigen opgave in →")
    return h


# ---------------------------------------------------------------------------
# Script: generieke engine uit eLab + wiskunde/animaties per paragraaf
# ---------------------------------------------------------------------------
script = SRC[SRC.index(HEAD_END):]
part_sound = between(script, HEAD_END, "            /* =================================================================\n               2. WISKUNDIGE HULPFUNCTIES")
part_fmt = between(script, "            function formatMathText(str) {", "            function polyTrim(c) {")
part_engine = between(script, "            /* =================================================================\n               6. ANIMATIEPODIUM ENGINE", "            function polyChip(c, type, extra) {")
part_zoom = between(script, "            /* ---------- Vergrootglas", "            function renderAnimStepInner(silent) {")
part_zoom = rep(part_zoom, "const lines = p.banners[animStep] || [];", "const lines = currentBannerLines || [];")
part_play = between(script, "            function loadProblemIntoAnimation(problem, targetStep, silent) {", "            /* =================================================================\n               7. PARSER")
part_ui = script[script.index("            /* =================================================================\n               8. OEFENSTATUS"):]

part_engine = rep(part_engine, "6. ANIMATIEPODIUM ENGINE (4 STAPPEN: KETTINGREGEL & PRODUCTREGEL)", "7. ANIMATIEPODIUM ENGINE (4 STAPPEN)")
part_play = rep(part_play, "const extra = animStep === 2 ? 1300 : animStep === 3 ? 5000 : 300;", "const extra = APP.autoplayExtra(activeAnimProblem, animStep);")

RENDER_INNER = r'''            let currentBannerLines = [];

            // Gesloten stap: eerst zelf proberen, met een hulpknop voor wie echt vastzit
            function renderLockedStep(q) {
                if (autoPlayTimer) stopAutoPlay();
                const P = activeAnimProblem;
                document.getElementById("explain-cat-badge").textContent = P.category;
                document.getElementById("explain-title").innerHTML = `Stap ${animStep + 1}: nog op slot 🔒`;
                document.getElementById("explain-body").innerHTML = formatMathText(APP.lockHint ? APP.lockHint(P, q, animStep) : "Probeer deze stap eerst zelf.");
                document.getElementById("explain-rule").innerHTML = "Probeer het eerst zelf. Lukt het echt niet? Gebruik dan de hulpknop.";
                elDecompBanner.classList.add("hidden");
                currentBannerLines = [];
                elStage.querySelectorAll(".prev-stage-row, .stage-arrow").forEach(n => n.remove());
                elStageRow.innerHTML = "";
                elStageRow.style.gap = "";
                const box = document.createElement("div");
                box.className = "anim-enter";
                Object.assign(box.style, { maxWidth: "340px", textAlign: "center", padding: "16px 18px", borderRadius: "14px", border: "1.5px dashed var(--border-medium)", background: "#ffffff" });
                box.innerHTML = `<div style="font-size:1.6rem; line-height:1;">🔒</div>
                    <div style="font-weight:800; margin-top:6px; color:var(--text-main);">Probeer dit eerst zelf</div>
                    <div style="font-size:0.82rem; color:var(--text-muted); margin-top:4px;">${formatMathText(APP.lockHint ? APP.lockHint(P, q, animStep) : "")}</div>`;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "mt-3 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors";
                btn.textContent = "Toch laten zien (hulp)";
                btn.addEventListener("click", () => {
                    q.helpSteps = (q.helpSteps || []).concat([animStep]);
                    q.usedHelp = true;
                    Sound.step();
                    renderAnimStep(false);
                });
                box.appendChild(btn);
                elStageRow.appendChild(box);
            }

            function renderAnimStepInner(silent) {
                clearAnimTimers();
                clearSvgLines();
                arcIds = [];

                // Oefenmodus: een stap gaat pas open als de leerling dat deel zelf goed heeft gedaan
                const curQ = questions[currentIndex];
                const practiceQ = (activeScreenMode === "practice" && Boolean(curQ) && curQ.problem === activeAnimProblem && !curQ.solved && !curQ.answerDone) ? curQ : null;
                const ownQ = (activeScreenMode === "practice" && Boolean(curQ) && curQ.problem === activeAnimProblem) ? curQ : null;
                const maxOpen = (practiceQ && APP.maxUnlocked) ? APP.maxUnlocked(activeAnimProblem, practiceQ) : 3;
                const isOpen = i => i <= maxOpen || Boolean(practiceQ && practiceQ.helpSteps && practiceQ.helpSteps.includes(i));

                for (let i = 0; i < 4; i++) {
                    const tab = document.getElementById(`step-tab-${i}`);
                    tab.classList.remove("active", "done");
                    if (i === animStep) tab.classList.add("active");
                    else if (i < animStep && isOpen(i)) tab.classList.add("done");
                    const num = tab.querySelector(".step-tab-num");
                    if (!num.dataset.base) num.dataset.base = num.textContent;
                    num.textContent = (isOpen(i) ? "" : "🔒 ") + num.dataset.base;
                    if (APP.stepLabels) { const lb = tab.querySelector(".step-tab-label"); if (lb) lb.textContent = APP.stepLabels(activeAnimProblem)[i]; }
                    tab.style.opacity = isOpen(i) ? "" : "0.55";
                    tab.title = isOpen(i) ? "" : "Op slot: probeer dit eerst zelf";
                }

                document.getElementById("btn-prev").disabled = animStep === 0;
                document.getElementById("btn-next").disabled = animStep === 3;
                document.getElementById("anim-current-label").innerHTML =
                    `Opgave: <strong class="math-font">${activeAnimProblem.label}</strong>`;

                if (!isOpen(animStep)) { renderLockedStep(practiceQ); return; }

                // In de oefenmodus blijven het afgeronde antwoord en nog niet ingevulde parameters verborgen
                // Met de hulpknop geopend: die stap volledig tonen (geforceerde uitleg)
                const helped = Boolean(practiceQ && practiceQ.helpSteps && practiceQ.helpSteps.includes(animStep));
                const hideAnswer = Boolean(practiceQ) && !helped;
                const hideCalc = hideAnswer && !practiceQ.valueFound;      // nog geen eigen uitkomst: alleen parameterscherm
                const hideParams = hideAnswer && Boolean(activeAnimProblem.paramSpec) && !practiceQ.params && !(activeAnimProblem.paramsKnownAfter && practiceQ.formsDone && practiceQ.formsDone[activeAnimProblem.paramsKnownAfter]);
                const exp0 = activeAnimProblem.explanations[animStep];
                let exp = exp0;
                if (hideCalc && exp0.hiddenBody) exp = Object.assign({}, exp0, { body: exp0.hiddenBody });
                else if (hideAnswer && (exp0.valueBody || exp0.hiddenBody)) exp = Object.assign({}, exp0, { body: exp0.valueBody || exp0.hiddenBody });
                if (hideParams && exp0.noParamsBody) exp = Object.assign({}, exp, { body: exp0.noParamsBody });
                document.getElementById("explain-cat-badge").textContent = activeAnimProblem.category;
                document.getElementById("explain-title").innerHTML = formatMathText(exp.title);
                document.getElementById("explain-body").innerHTML = formatMathText(exp.body);
                document.getElementById("explain-rule").innerHTML = formatMathText(exp.rule);

                const bannerLines = (hideParams && activeAnimProblem.bannersNoParams && activeAnimProblem.bannersNoParams[animStep])
                    || (hideCalc && activeAnimProblem.bannersHidden && activeAnimProblem.bannersHidden[animStep])
                    || (hideAnswer && activeAnimProblem.bannersValue && activeAnimProblem.bannersValue[animStep])
                    || (hideAnswer && activeAnimProblem.bannersHidden && activeAnimProblem.bannersHidden[animStep])
                    || activeAnimProblem.banners[animStep] || [];
                currentBannerLines = bannerLines;
                if (bannerLines.length > 0) {
                    elDecompLines.innerHTML = bannerLines.map(l => `<div>${formatMathText(l)}</div>`).join("");
                    elDecompBanner.classList.remove("hidden");
                } else {
                    elDecompBanner.classList.add("hidden");
                }

                elStage.querySelectorAll(".prev-stage-row, .stage-arrow").forEach(n => n.remove());
                elStageRow.innerHTML = "";
                elStageRow.style.gap = "";

                const ctx = {
                    silent, Sound, speed: speedMult, hideAnswer, hideCalc, hideParams,
                    // Invulrijen (H11): null = verkenmodus (alles tonen), anders de al goed ingevulde rijen
                    formsDone: ownQ ? Object.assign({}, ownQ.formsDone || {}) : null,
                    solved: ownQ ? Boolean(ownQ.solved) : true,
                    row: elStageRow,
                    schedule: scheduleAnim,
                    chipBox: buildChipBox,
                    dot: createDot,
                    op: opBadge,
                    push: pushStageRow,
                    // Tussenstappen regel voor regel tonen (alle regels eerst verborgen)
                    progressive: () => {
                        const lines = Array.from(elDecompLines.children);
                        lines.forEach(l => { l.style.display = "none"; });
                        let idx = 0;
                        return () => { const l = lines[idx++]; if (l) { l.style.display = ""; l.classList.add("anim-enter"); } };
                    }
                };

                // Eindbeeld van de vorige stap blijft (vervaagd) bovenaan zichtbaar
                if (animStep > 0 && APP.renderPrev) {
                    APP.renderPrev(activeAnimProblem, animStep - 1, ctx);
                    pushStageRow();
                }
                APP.renderStep(activeAnimProblem, animStep, ctx);
            }

'''

EVAL_STEP = r'''                function evaluateStudentStep() {
                    const q = questions[currentIndex];
                    if (!q || q.solved) return;

                    const raw = (formulaInput.value || "").trim();
                    if (!raw) {
                        setFeedback("error", APP.emptyMsg);
                        Sound.error();
                        return;
                    }
                    if (q.steps.length > 0) {
                        try {
                            if (normalizeFormulaLatex(raw) === normalizeFormulaLatex(q.steps[q.steps.length - 1].latex)) {
                                setFeedback("warning", "Dit is exact dezelfde stap als de vorige. Zet nu een volgende stap.");
                                return;
                            }
                        } catch (e) {}
                    }

                    if (q.problem.xCheck && !q.xdef) {
                        setFeedback("warning", "Vul eerst in wat X telt: X is aantal …");
                        Sound.error();
                        xdefInput.focus();
                        return;
                    }
                    if (pendingForm(q)) {
                        setFeedback("warning", "Vul eerst de rij hierboven in en controleer die.");
                        Sound.error();
                        return;
                    }
                    if (awaitingTable(q)) {
                        setFeedback("warning", "Vul eerst de tabel in en controleer hem.");
                        Sound.error();
                        return;
                    }
                    if (awaitingParams(q)) {
                        setFeedback("warning", "Vul eerst de parameters in: " + q.problem.paramSpec.fields.map(f => f.label + " = …").join(" en "));
                        Sound.error();
                        paramIns[0].focus();
                        return;
                    }
                    const res = APP.checkStep(raw, q.problem, q);
                    if (res.status === "warning" || res.status === "error") {
                        setFeedback(res.status, res.msg);
                        Sound.error();
                        return;
                    }

                    if (res.status === "solved" && q.problem.nextStage) {
                        // Opgave in twee delen: deel 1 afronden en doorgaan met deel 2
                        q.steps.push({ latex: raw, isSolution: true, note: "Deel 1 goed!" });
                        q.stages = (q.stages || []).concat([{ problem: q.problem, steps: q.steps, xdef: q.xdef, params: q.params }]);
                        q.problem = q.problem.nextStage;
                        q.steps = []; q.params = null; q.calcShown = false; q.valueFound = false; q.xdef = null; q.answerDone = false;
                        q.helpSteps = []; q.xdefDraft = ""; q.paramDraft = null; q.currentInput = "";
                        Sound.success();
                        setFeedback("step", q.problem.stageMsg || "Deel 1 goed! Ga verder met deel 2.");
                        loadProblemIntoAnimation(q.problem, 0, false);
                        renderCurrentQuestion();
                        return;
                    }
                    if (res.status === "solved" && (q.problem.forms || []).some(f => f.phase === "post")) {
                        // Antwoord goed; daarna nog de beslissing/conclusie in de invulrij
                        q.steps.push({ latex: raw, isSolution: true, answer: true, note: "Juist!" });
                        q.answerDone = true;
                        q.currentInput = "";
                        Sound.ping(3);
                        const nf = pendingForm(q);
                        setFeedback("step", (q.problem.answerMsg || "Goed, dit antwoord klopt!") + (nf && nf.askMsg ? " " + nf.askMsg : ""));
                        loadProblemIntoAnimation(q.problem, 3, false);
                        renderCurrentQuestion();
                        return;
                    }
                    if (res.status === "solved") {
                        q.steps.push({ latex: raw, isSolution: true, note: "Juist!" });
                        q.solved = true;
                        q.currentInput = "";
                        Sound.success();
                        setFeedback("solved", "Uitstekend! Dit is het juiste antwoord.");
                        loadProblemIntoAnimation(q.problem, 3, false);
                        renderCurrentQuestion();
                    } else {
                        q.steps.push({ latex: raw, isSolution: false, note: res.note || "Goede tussenstap!", calc: Boolean(res.calc), valueFound: Boolean(res.valueFound) });
                        if (res.valueFound) q.valueFound = true;
                        if (res.calc && !q.problem.paramSpec) q.calcShown = true;
                        q.currentInput = "";
                        Sound.ping(2);
                        setFeedback("step", (res.calc && q.problem.paramSpec) ? q.problem.paramSpec.askMsg : res.msg);
                        const nextAnimStep = APP.animPos ? APP.animPos(q) : (q.calcShown ? 3 : Math.min(2, q.steps.length));
                        loadProblemIntoAnimation(q.problem, nextAnimStep, false);
                        renderCurrentQuestion();
                    }
                }

'''

ui = part_ui
ui = rep(ui, "const inputParts = Array.from(inputRow.children).filter(el => el !== feedbackBox);", """const inputParts = Array.from(inputRow.children).filter(el => el !== feedbackBox && el.id !== "xdef-row" && el.id !== "param-row" && el.id !== "table-row" && el.id !== "form-row");
                const tableRow = document.getElementById("table-row");
                const tableWrap = document.getElementById("table-wrap");
                const awaitingTable = q => Boolean(q.problem.tableSpec) && !q.solved && !q.tableDone && (!q.problem.xCheck || Boolean(q.xdef));
                function drawTableEditor(q, results) {
                    const spec = q.problem.tableSpec;
                    if (!q.tableDraft) q.tableDraft = spec.rows.map(r0 => r0.exact.map(() => ""));
                    tableWrap.innerHTML = "";
                    tableWrap.appendChild(buildTableEditor(spec, q.tableDraft, { results, onEnter: checkTableNow }));
                }
                function checkTableNow() {
                    const q = questions[currentIndex];
                    if (!q || !awaitingTable(q)) return;
                    const res = checkTable(q.problem.tableSpec, q.tableDraft);
                    if (!res.ok) { drawTableEditor(q, res.results); setFeedback("error", res.msg); Sound.error(); return; }
                    q.tableDone = true;
                    Sound.ping(3);
                    if (q.problem.tableSpec.solveOnDone) {
                        q.steps.push({ latex: "\\text{Tabel ingevuld}", isSolution: true, note: "Tabel goed!" });
                        q.solved = true;
                        Sound.success();
                        setFeedback("solved", "Uitstekend! De kansverdeling klopt.");
                        loadProblemIntoAnimation(q.problem, 3, false);
                    } else {
                        setFeedback("step", `Tabel goed! Bereken nu ${q.problem.notationHtml} met de tabel.`);
                        loadProblemIntoAnimation(q.problem, 2, false);
                    }
                    renderCurrentQuestion();
                }
                document.getElementById("table-btn").addEventListener("click", checkTableNow);
                const paramRow = document.getElementById("param-row");
                const paramIns = [document.getElementById("param-in-0"), document.getElementById("param-in-1")];
                const paramLabs = [document.getElementById("param-lab-0"), document.getElementById("param-lab-1")];
                const paramBtn = document.getElementById("param-btn");
                const awaitingParams = q => Boolean(q.problem.paramSpec) && !q.solved && !q.params && (Boolean(q.problem.paramSpec.first) || q.steps.some(st => st.calc));

                // "n = …  p = …": de parameters die je op de NumWorks invult
                function checkParams() {
                    const q = questions[currentIndex];
                    if (!q || !awaitingParams(q)) return;
                    const vals = paramIns.map(inp => (inp.value || "").trim());
                    if (!q.problem.paramSpec.allowEmpty && vals.some(v => !v)) { setFeedback("warning", "Vul beide parameters in."); Sound.error(); return; }
                    const res = q.problem.paramSpec.check(vals);
                    if (res.status === "wrong") { setFeedback("error", res.msg); Sound.error(); return; }
                    q.params = { text: q.problem.paramSpec.fields.map((f, i) => `${f.label} = ${vals[i] || "?"}`).join(", "), note: res.msg || "" };
                    q.calcShown = !q.problem.paramSpec.first;
                    Sound.ping(3);
                    setFeedback("step", (res.msg ? res.msg + " " : "Goed! ") + q.problem.paramSpec.nextMsg);
                    loadProblemIntoAnimation(q.problem, APP.animPos ? APP.animPos(q) : 3, false);
                    renderCurrentQuestion();
                    formulaInput.focus();
                }
                paramBtn.addEventListener("click", checkParams);
                paramIns.forEach((inp, i) => {
                    inp.addEventListener("keydown", (e) => {
                        if (e.key !== "Enter") return;
                        e.preventDefault();
                        if (i === 0 && !paramIns[1].value.trim()) paramIns[1].focus(); else checkParams();
                    });
                    inp.addEventListener("input", () => { const q = questions[currentIndex]; if (q) { q.paramDraft = q.paramDraft || ["", ""]; q.paramDraft[i] = inp.value; } });
                });
                const xdefRow = document.getElementById("xdef-row");
                const xdefInput = document.getElementById("xdef-input");
                const xdefBtn = document.getElementById("xdef-btn");

                // "X is aantal ...": eerst benoemen wat X telt (tikfouten worden benoemd, niet fout gerekend)
                function checkXdef() {
                    const q = questions[currentIndex];
                    if (!q || !q.problem.xCheck || q.xdef) return;
                    const txt = (xdefInput.value || "").trim();
                    if (!txt) { setFeedback("warning", "Vul in wat X telt: X is aantal …"); Sound.error(); return; }
                    const res = q.problem.xCheck(txt);
                    if (res.status === "wrong") { setFeedback("error", res.msg); Sound.error(); return; }
                    q.xdef = { text: txt.replace(/^\\s*(x\\s+is\\s+)?(het\\s+)?aantal\\s+/i, ""), note: res.status === "typo" ? res.msg : "" };
                    Sound.ping(2);
                    setFeedback("step", res.status === "typo" ? `Goed! ${res.msg} Schrijf nu de kansnotatie op.` : "Goed! Schrijf nu de kansnotatie op.");
                    renderCurrentQuestion();
                    renderAnimStep(true);
                    formulaInput.focus();
                }
                xdefBtn.addEventListener("click", checkXdef);
                xdefInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); checkXdef(); } });
                xdefInput.addEventListener("input", () => { const q = questions[currentIndex]; if (q) q.xdefDraft = xdefInput.value; });""")
ui = rep(ui, '''                xdefInput.addEventListener("input", () => { const q = questions[currentIndex]; if (q) q.xdefDraft = xdefInput.value; });''',
         '''                xdefInput.addEventListener("input", () => { const q = questions[currentIndex]; if (q) q.xdefDraft = xdefInput.value; });
''' + read("engine-forms.js"))
ui = rep(ui, 'status.textContent = `✓ Opgelost (${q.steps.length} ${q.steps.length === 1 ? "stap" : "stappen"})`;',
         'status.textContent = `✓ Opgelost (${q.steps.length} ${q.steps.length === 1 ? "stap" : "stappen"})${q.usedHelp ? " · met hulp" : ""}`;')
ui = rep(ui, """                inputRow.insertBefore(solvedBar, inputRow.firstChild);""", """                inputRow.insertBefore(solvedBar, inputRow.firstChild);
                // "Zo staat het in je schrift": complete uitwerking na het juiste antwoord
                const notebookBox = document.createElement("div");
                notebookBox.className = "hidden mt-2.5 px-4 py-3 rounded-lg border border-slate-300 bg-white";
                inputRow.insertBefore(notebookBox, solvedBar.nextSibling);""")
ui = rep(ui, """                        solvedNextBtn.textContent = nextBtn.textContent;
""", """                        solvedNextBtn.textContent = nextBtn.textContent;
                        if (q.problem.notebook) {
                            const parts0 = (q.stages || []).map(st => st.problem).concat([q.problem]);
                            notebookBox.innerHTML = `<div class="text-xs font-extrabold uppercase tracking-wide text-slate-500 mb-1.5">📓 Zo staat het in je schrift</div>` +
                                parts0.map((pp, i) => (parts0.length > 1 ? `<div class="text-xs font-bold text-indigo-700 mt-1">Deel ${i + 1}</div>` : "") +
                                    (pp.notebook || []).map(l => `<div class="math-font text-base sm:text-lg text-slate-900 leading-relaxed">${formatMathText(l)}</div>`).join("")).join("");
                        }
""")
ui = rep(ui, "solvedBar.classList.toggle(\"hidden\", !q.solved);", "solvedBar.classList.toggle(\"hidden\", !q.solved);\n                    notebookBox.classList.toggle(\"hidden\", !q.solved || !q.problem.notebook);")
ui = rep(ui, "q.solved ? 3 : Math.min(2, q.steps.length)", "(APP.animPos ? APP.animPos(q) : ((q.solved || q.calcShown) ? 3 : Math.min(2, q.steps.length)))", 2)
ui = rep(ui, """                                q.solved = q.steps.some(s => s.isSolution);
                                q.lastFeedback = { type: "info", message: "Laatste stap verwijderd." };
                                loadProblemIntoAnimation(q.problem, Math.min(2, q.steps.length), true);""", """                                q.solved = q.steps.some(s => s.isSolution);
                                const pFirst = Boolean(q.problem.paramSpec && q.problem.paramSpec.first);
                                if (!q.steps.some(s => s.calc) && !pFirst) q.params = null;
                                q.valueFound = q.steps.some(s => s.valueFound);
                                q.calcShown = q.steps.some(s => s.calc) && (!q.problem.paramSpec || Boolean(q.params)) && !pFirst;
                                q.lastFeedback = { type: "info", message: "Laatste stap verwijderd." };
                                loadProblemIntoAnimation(q.problem, APP.animPos ? APP.animPos(q) : (q.calcShown ? 3 : Math.min(2, q.steps.length)), true);""")
cats_block = between(ui, "                    const cats = [", "                    cats.forEach(cat => {")
ui = rep(ui, cats_block, "                    const cats = APP.categories;\n\n")
ui = rep(ui, "btn.innerHTML = `<span>${ex.fHtml}</span>`;", "btn.innerHTML = `<span>${ex.btnHtml}</span>`;")
ui = rep(ui, "const prob = generatePracticeProblem(diff);", "const prob = APP.generate(diff, storySelect.value);")
ui = rep(ui, 'const prob = generatePracticeProblem("mixed");', 'const prob = APP.generate("mixed", storySelect.value);')
ui = rep(ui, 'const rnd = generatePracticeProblem("mixed");', 'const rnd = APP.generate("mixed", "mixed");')
ui = rep(ui, "const customProb = parseCustomEFunction(exploreFormulaInput.value || \"\");", "const customProb = APP.parseCustom(exploreFormulaInput.value || \"\");")
ui = rep(ui, between(ui, "exploreError.textContent = ", ";\n", include_start=True), "exploreError.textContent = APP.customError")
ui = rep(ui, between(ui, "                function evaluateStudentStep() {", "                function setFeedback(type, message) {"), EVAL_STEP)
ui = rep(ui, "                    currentEquationDisplay.value = q.problem.equationLatex;\n", """                    if (q.problem.storyHtml) {
                        currentEquationDisplay.style.display = "none";
                        storyEl.innerHTML = formatMathText(q.problem.storyHtml);
                        storyEl.classList.remove("hidden");
                    } else {
                        storyEl.classList.add("hidden");
                        currentEquationDisplay.style.display = "";
                        currentEquationDisplay.value = q.problem.equationLatex;
                    }
""")
ui = rep(ui, """                    if (!q.solved && activeScreenMode === "practice") {
                        formulaInput.focus();
                    }""", """                    const needX = Boolean(q.problem.xCheck) && !q.xdef && !q.solved;
                    xdefRow.classList.toggle("hidden", !needX);
                    if (needX) {
                        xdefInput.value = q.xdefDraft || "";
                        document.getElementById("xdef-label").innerHTML = `<span class="math-var">${q.problem.xVar || "X"}</span> is aantal`;
                    }
                    const needT = awaitingTable(q);
                    tableRow.classList.toggle("hidden", !needT);
                    if (needT) drawTableEditor(q, null);
                    const needF = pendingForm(q);
                    formRow.classList.toggle("hidden", !needF);
                    const formTexts = needF ? drawForm(q, needF) : [];
                    const needP = awaitingParams(q);
                    paramRow.classList.toggle("hidden", !needP);
                    if (needP) {
                        q.problem.paramSpec.fields.forEach((f, i) => { paramLabs[i].innerHTML = f.labelHtml + " ="; paramIns[i].value = (q.paramDraft && q.paramDraft[i]) || ""; });
                        document.getElementById("param-tag").textContent = q.problem.paramSpec.first ? "Eerst" : "Daarna";
                    }
                    if (!q.solved && activeScreenMode === "practice") {
                        if (needX) xdefInput.focus(); else if (needF) { if (formTexts.length && !formTexts[0].value) formTexts[0].focus(); } else if (needP) paramIns[0].focus(); else formulaInput.focus();
                    }""")
ui = rep(ui, """                    stepsContainer.innerHTML = "";
                    q.steps.forEach((step, idx) => {""", """                    stepsContainer.innerHTML = "";
                    const stageHead = (txt, done) => {
                        const h = document.createElement("div");
                        h.className = "px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide " + (done ? "bg-emerald-50 text-emerald-800" : "bg-indigo-50 text-indigo-800");
                        h.textContent = txt;
                        stepsContainer.appendChild(h);
                    };
                    (q.stages || []).forEach((st, si) => {
                        stageHead(`Deel ${si + 1} · ${st.problem.stageName || ""} ✓`, true);
                        st.steps.forEach((step, idx) => {
                            const r = document.createElement("div");
                            r.className = "px-4 py-1.5 bg-white flex items-center justify-between gap-2";
                            const left = document.createElement("div");
                            left.className = "flex items-center gap-3 min-w-0";
                            left.innerHTML = `<span class="w-16 shrink-0 text-xs font-bold text-slate-400 uppercase">Stap ${idx + 1}</span>`;
                            const mf = document.createElement("math-field");
                            mf.setAttribute("read-only", "");
                            mf.className = "math-display font-semibold text-slate-900";
                            mf.value = step.latex;
                            left.appendChild(mf);
                            r.appendChild(left);
                            r.insertAdjacentHTML("beforeend", `<span class="px-2 py-0.5 rounded-full text-xs font-bold ${step.isSolution ? "bg-emerald-600 text-white" : "bg-green-100 text-green-800"}">${step.isSolution ? "★" : "✓"} ${step.note}</span>`);
                            stepsContainer.appendChild(r);
                            if (step.calc && st.params) {
                                stepsContainer.insertAdjacentHTML("beforeend", `<div class="px-4 py-1.5 bg-white flex items-center justify-between gap-2"><div class="flex items-center gap-3 min-w-0"><span class="w-16 shrink-0 text-xs font-bold text-slate-400">${st.problem.paramSpec.fields.map(f => f.label).join(" en ")}</span><span class="math-font text-base font-semibold text-slate-900">${st.params.text.replace(/[<>&]/g, "")}</span></div><span class="px-2 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">✓ parameters</span></div>`);
                            }
                        });
                    });
                    if (q.stages && q.stages.length) stageHead(`Deel ${q.stages.length + 1} · ${q.problem.stageName || ""}`, false);
                    if (q.xdef) {
                        const xr = document.createElement("div");
                        xr.className = "px-4 py-1.5 bg-white flex items-center justify-between gap-2";
                        xr.innerHTML = `<div class="flex items-center gap-3 min-w-0"><span class="w-16 shrink-0 text-xs font-bold text-slate-400 uppercase">${q.problem.xVar || "X"}</span><span class="math-font text-base font-semibold text-slate-900"><span class="math-var">${q.problem.xVar || "X"}</span> is aantal ${q.xdef.text.replace(/[<>&]/g, "")}</span></div>` +
                            `<span class="px-2 py-0.5 rounded-full text-xs font-bold ${q.xdef.note ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}" title="${q.xdef.note.replace(/"/g, "")}">${q.xdef.note ? "✓ let op spelling" : "✓ " + (q.problem.xVar || "X") + " benoemd"}</span>`;
                        stepsContainer.appendChild(xr);
                    }
                    if (q.params && q.problem.paramSpec && q.problem.paramSpec.first) {
                        stepsContainer.insertAdjacentHTML("beforeend", `<div class="px-4 py-1.5 bg-white flex items-center justify-between gap-2"><div class="flex items-center gap-3 min-w-0"><span class="w-16 shrink-0 text-xs font-bold text-slate-400 uppercase">Eerst</span><span class="math-font text-base font-semibold text-slate-900">${q.params.text.replace(/[<>&]/g, "")}</span></div><span class="px-2 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">✓ ${q.problem.paramSpec.doneLabel || "ingevuld"}</span></div>`);
                    }
                    if (q.tableDone && q.problem.tableHtml) {
                        stepsContainer.insertAdjacentHTML("beforeend", `<div class="px-4 py-2 bg-white flex items-start justify-between gap-2"><div class="flex items-start gap-3 min-w-0"><span class="w-16 shrink-0 text-xs font-bold text-slate-400 uppercase pt-1">Tabel</span><div class="math-font text-slate-900 overflow-x-auto">${q.problem.tableHtml}</div></div><span class="shrink-0 px-2 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">✓ tabel</span></div>`);
                    }
                    q.steps.forEach((step, idx) => {""")
ui = rep(ui, "solvedText.textContent = `★ Opgelost in ${q.steps.length} ${q.steps.length === 1 ? \"stap\" : \"stappen\"}! Dit is de vereenvoudigde afgeleide.`;",
         "const nSteps = q.steps.length + (q.stages || []).reduce((a0, st) => a0 + st.steps.length, 0);\n                        solvedText.textContent = `★ Opgelost in ${nSteps} ${nSteps === 1 ? \"stap\" : \"stappen\"}! ${APP.solvedSuffix}`;")
ui = rep(ui, '                const restartNewBtn = document.getElementById("restart-new-btn");\n',
         '                const restartNewBtn = document.getElementById("restart-new-btn");\n'
         '                const storySelect = document.getElementById("story-select");\n'
         '                const storyEl = document.getElementById("opgave-story");\n')

ui = rep(ui, """                        row.appendChild(leftSide);
                        row.appendChild(rightSide);
                        stepsContainer.appendChild(row);""", """                        row.appendChild(leftSide);
                        row.appendChild(rightSide);
                        stepsContainer.appendChild(row);
                        if (step.calc && q.params) {
                            const pr = document.createElement("div");
                            pr.className = "px-4 py-1.5 bg-white flex items-center justify-between gap-2";
                            pr.innerHTML = `<div class="flex items-center gap-3 min-w-0"><span class="w-16 shrink-0 text-xs font-bold text-slate-400">${q.problem.paramSpec.fields.map(f => f.label).join(" en ")}</span><span class="math-font text-base font-semibold text-slate-900">${q.params.text.replace(/[<>&]/g, "")}</span></div>` +
                                `<span class="px-2 py-0.5 rounded-full text-xs font-bold ${q.params.note ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}" title="${q.params.note.replace(/"/g, "")}">✓ parameters</span>`;
                            stepsContainer.appendChild(pr);
                        }""")

# Invulrijen (H11): formuleregel verbergen zolang een rij open staat, rijen in het stappenoverzicht, ongedaan maken
ui = rep(ui, 'inputParts.forEach(el => el.classList.toggle("hidden", q.solved));',
         'inputParts.forEach(el => el.classList.toggle("hidden", q.solved || Boolean(pendingForm(q))));')
ui = rep(ui, """                        stepsContainer.appendChild(xr);
                    }""", """                        stepsContainer.appendChild(xr);
                    }
                    formSummaryRows(q.problem, q, "pre");""")
ui = rep(ui, """                        stageHead(`Deel ${si + 1} · ${st.problem.stageName || ""} ✓`, true);""",
         """                        stageHead(`Deel ${si + 1} · ${st.problem.stageName || ""} ✓`, true);
                        formSummaryRows(st.problem, q, "pre");""")
ui = rep(ui, "                    stepsContainer.scrollTop = stepsContainer.scrollHeight;",
         "                    formSummaryRows(q.problem, q, \"post\");\n                    stepsContainer.scrollTop = stepsContainer.scrollHeight;")
ui = rep(ui, """                                q.valueFound = q.steps.some(s => s.valueFound);""", """                                q.valueFound = q.steps.some(s => s.valueFound);
                                q.answerDone = q.steps.some(s => s.answer);
                                if (!q.answerDone && q.formsDone) (q.problem.forms || []).filter(f => f.phase === "post").forEach(f => { delete q.formsDone[f.id]; });""")


def module_wrappers(names):
    spec = {"MOD91": ("app-91.js", "buildP91"), "MOD92": ("app-binom.js", "buildBinomProblem"), "MOD93": ("app-normaal.js", "buildNormProblem"), "MOD94": ("app-toepassen.js", "buildApplProblem"),
            "MOD11": ("app-11.js", "buildP11"), "MOD12": ("app-12.js", "buildP12"), "MOD13": ("app-13.js", "buildP13, checkInterp, checkEven"),
            "MOD14": ("app-14.js", "buildP14, checkLinTable, checkModel, checkDom, checkCmp"),
            "MOD111": ("app-wortel.js", ""), "MOD112": ("app-beslissen.js", ""), "MOD113": ("app-zijdig.js", ""), "MOD114": ("app-binomtoets.js", "")}
    out = ""
    for name in names:
        js, builder = spec[name]
        names_ = [x.strip() for x in builder.split(",") if x.strip()]
        extra = ", ".join(["build: " + names_[0]] + names_[1:]) if names_ else ""
        out += f"            const {name} = (function () {{\n{read(js)}\n                return Object.assign({{}}, APP, {{ {extra} }});\n            }})();\n\n"
    return out


def build_script(app_js, deps=(), core=("stats.js",), shared=()):
    return (part_sound
            + "            /* =================================================================\n"
            + "               1b. TEKSTOPMAAK\n"
            + "               ================================================================= */\n"
            + part_fmt
            + "".join(read(f) + "\n" for f in core)
            + "".join(read(f) + "\n" for f in shared)
            + module_wrappers(deps)
            + app_js + "\n"
            + "            const EXAMPLES = APP.EXAMPLES;\n\n"
            + part_engine
            + part_zoom
            + RENDER_INNER
            + part_play
            + ui)


TB_COMMON = [
    ("P\\left(#?\\right)", "P( )", "Kansnotatie P( )"),
    ("\\le", "≤", "Kleiner dan of gelijk aan"),
    ("\\ge", "≥", "Groter dan of gelijk aan"),
    ("<", "&lt;", "Kleiner dan"),
    (">", "&gt;", "Groter dan"),
    ("\\approx", "≈", "Afgerond gelijk aan"),
]

APPS = [
    {
        "file": "kansLab91.html", "js": "app-91.js",
        "title": "KansLab — 9.1 Toevalsvariabelen en verwachtingswaarde",
        "logo": "<span class=\"math-var\">E</span>(<span class=\"math-var\">X</span>)",
        "brand": "KansLab", "badge": "9.1 Toevalsvariabelen en verwachtingswaarde",
        "subtitle": "Stap voor stap: Laplace, zonder terugleggen, kansverdeling en E(X)",
        "h1": "9.1 Toevalsvariabelen en verwachtingswaarde",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Schrijf elke stap op met de kansnotatie, bijvoorbeeld P(rood, blauw) = 5/8 · 3/7, en geef het antwoord als vereenvoudigde breuk of afgerond op 3 decimalen. Bij kansverdelingen vul je een tabel in en bereken je E(X).",
        "options": [
            ("Laplace", "Niveau 1: Laplace – aantal gunstig / aantal mogelijk"),
            ("Vaste volgorde", "Niveau 2: Zonder terugleggen, vaste volgorde – breuken vermenigvuldigen"),
            ("Volgorde maakt niet uit", "Niveau 3: Zonder terugleggen, volgorde maakt niet uit – (n boven k) · breuken, of Laplace met combinaties"),
            ("Kansverdeling", "Niveau 4: Kansverdeling opstellen in een tabel"),
            ("Verwachtingswaarde", "Niveau 5: Verwachtingswaarde E(X), ook bij spellen (eerlijk spel?)"),
        ],
        "toolbar": [
            ("P\\left(#?\\right)", "P( )", "Kansnotatie P( )"),
            ("\\frac{#?}{#?}", "Breuk a/b", "Breuk invoeren"),
            ("\\cdot", "·", "Maalpunt"),
            ("\\left(#?\\right)", "( )", "Haakjes"),
            ("\\binom{#?}{#?}", "( <sup>n</sup><sub>k</sub> )", "n boven k: aantal combinaties"),
            ("\\operatorname{binomial}\\left(#?\\right)", "binomial(", "binomial(n, k) = n boven k, zoals op de NumWorks"),
            ("E\\left(X\\right)=", "E(X) =", "Verwachtingswaarde"),
            ("\\approx", "≈", "Afgerond gelijk aan"),
        ],
        "steps": ["Opgave", "Uitkomsten", "Kansen", "Antwoord"],
        "explain_body": "Lees de opgave: wat zit er in de vaas en hoe vaak trek je zonder terugleggen?",
        "explain_rule": "Laplace: P = aantal gunstig / aantal mogelijk. Zonder terugleggen: breuken vermenigvuldigen.",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">P(rood, blauw) = 5/8 · 3/7</code>',
        "explore_default": "P(rood,\\ blauw)=\\frac{5}{8}\\cdot\\frac{3}{7}",
    },
    {
        "file": "binomiaalLab.html", "js": "app-binom.js",
        "title": "BinomiaalLab — 9.2 De binomiale verdeling",
        "logo": "B(<span class=\"math-var\">n</span>,<span class=\"math-var\">p</span>)",
        "brand": "BinomiaalLab", "badge": "9.2 De binomiale verdeling",
        "subtitle": "Stap voor stap: binomiaal herkennen, kansnotatie en de NumWorks",
        "h1": "9.2 De binomiale verdeling",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Schrijf eerst de kansnotatie op zonder antwoord, bijvoorbeeld P(X < 4) = P(X ≤ 3) =. Reken het daarna uit met de NumWorks en schrijf dan het antwoord op, afgerond op 3 decimalen. Rechts staat het animatiescherm klaar, inclusief de stappen op de NumWorks.",
        "options": [
            ("P(X = k)", "Niveau 1: P(X = k) – precies k successen (bijv. P(X = 3))"),
            ("P(X ≤ k)", "Niveau 2: P(X ≤ k) – hoogstens k successen (bijv. P(X ≤ 3))"),
            ("Omzetten", "Niveau 3: Omzetten – P(X < k), P(X ≥ k) en P(X > k)"),
            ("Tussen twee grenzen", "Niveau 4: Tussen twee grenzen – bijv. P(3 ≤ X ≤ 7) of P(2 < X < 8)"),
            ("In woorden", "Niveau 5: In woorden – hoogstens, minstens, meer dan, minder dan, precies"),
        ],
        "toolbar": TB_COMMON + [
            ("\\operatorname{binompdf}\\left(#?\\right)", "binompdf(", "binompdf(m, n, p) = P(X = m)"),
            ("\\operatorname{binomcdf}\\left(#?\\right)", "binomcdf(", "binomcdf(m, n, p) = P(X ≤ m)"),
            ("1-", "1 −", "Complement: 1 − …"),
        ],
        "steps": ["Opgave", "Binomiaal herkennen", "Kansnotatie", "NumWorks &amp; antwoord"],
        "explain_body": "Lees de opgave en zoek uit wat n, p en de gevraagde kans zijn.",
        "explain_rule": "Binomiaal: n keer hetzelfde experiment, steeds succes of mislukking, met vaste kans p.",
        "explore_text": "Kies een voorbeeld uit een niveau of voer zelf n, p en een kans in.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">n=10, p=0.3, P(X≥4)</code> of <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">n=12, p=1/6, P(2≤X≤5)</code>',
        "explore_default": "n=10,\\ p=0.3,\\ P(X\\ge4)",
    },
    {
        "file": "normaalLab.html", "js": "app-normaal.js",
        "title": "NormaalLab — 9.3 De normale verdeling",
        "logo": "N(<span class=\"math-var\">μ</span>,<span class=\"math-var\">σ</span>)",
        "brand": "NormaalLab", "badge": "9.3 De normale verdeling",
        "subtitle": "Stap voor stap: schetsen, kansnotatie en de NumWorks",
        "h1": "9.3 De normale verdeling",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Schrijf eerst de kansnotatie op zonder antwoord, bijvoorbeeld P(X < 45) =. Reken het daarna uit met de NumWorks en schrijf dan het antwoord op, afgerond op 3 decimalen. Rechts staat het animatiescherm klaar, inclusief de stappen op de NumWorks.",
        "options": [
            ("Links van een grens", "Niveau 1: Links van een grens – P(X < g)"),
            ("Rechts van een grens", "Niveau 2: Rechts van een grens – P(X > g)"),
            ("Tussen twee grenzen", "Niveau 3: Tussen twee grenzen – P(a < X < b)"),
            ("In woorden", "Niveau 4: In woorden – minder dan, meer dan, tussen"),
            ("Gemengd+", "Niveau 5: Uitdaging – grenzen ver van μ en kommagetallen"),
        ],
        "toolbar": TB_COMMON + [
            ("\\operatorname{normcdf}\\left(#?\\right)", "normcdf(", "normcdf(a, μ, σ) = P(X ≤ a)"),
            ("\\operatorname{normcdfrange}\\left(#?\\right)", "normcdfrange(", "normcdfrange(a, b, μ, σ) = P(a ≤ X ≤ b)"),
            ("1-", "1 −", "Complement: 1 − …"),
        ],
        "steps": ["Opgave", "Schets", "Kansnotatie", "NumWorks &amp; antwoord"],
        "explain_body": "Lees de opgave en zoek uit wat μ, σ en de grens of grenzen zijn.",
        "explain_rule": "Bij een normale verdeling is de kans de oppervlakte onder de kromme. P(X < g) = P(X ≤ g).",
        "explore_text": "Kies een voorbeeld uit een niveau of voer zelf μ, σ en een kans in.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">μ=50, σ=4, P(X&lt;45)</code> of <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">μ=182, σ=7, P(175&lt;X&lt;190)</code>',
        "explore_default": "\\mu=50,\\ \\sigma=4,\\ P(X<45)",
    },
    {
        "file": "normaalToepassenLab.html", "js": "app-toepassen.js", "deps": ("MOD92", "MOD93"),
        "title": "NormaalLab+ — 9.4 De normale verdeling toepassen",
        "logo": "<span class=\"math-var\">g</span>=?",
        "brand": "NormaalLab+", "badge": "9.4 De normale verdeling toepassen",
        "subtitle": "Stap voor stap: onbekende grens, μ of σ met de NumWorks",
        "h1": "9.4 De normale verdeling toepassen",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Schrijf eerst de kansvergelijking op, bijvoorbeeld P(X < g) = 0,05. Los die daarna op met de NumWorks en schrijf dan het antwoord op, afgerond zoals gevraagd. Rechts staat het animatiescherm klaar, inclusief de stappen op de NumWorks.",
        "options": [
            ("Grens links", "Niveau 1: Onbekende grens links – P(X < g) = p"),
            ("Grens rechts", "Niveau 2: Onbekende grens rechts – P(X > g) = p"),
            ("Onbekende μ", "Niveau 3: Onbekende μ – σ en een kans zijn gegeven"),
            ("Onbekende σ", "Niveau 4: Onbekende σ – μ en een kans zijn gegeven"),
            ("Gemengd+", "Niveau 5: Gemengd – grens, μ of σ door elkaar"),
            ("Normaal + binomiaal", "Niveau 6: Normaal + binomiaal – eerst kans p met de normale verdeling, dan binomiaal"),
        ],
        "toolbar": TB_COMMON + [
            ("\\operatorname{normcdf}\\left(#?\\right)", "normcdf(", "normcdf(a, μ, σ) = P(X ≤ a)"),
            ("\\operatorname{invnorm}\\left(#?\\right)", "invnorm(", "invnorm(p, μ, σ): grens bij linkerkans p"),
            ("\\mu", "μ", "Gemiddelde μ"),
            ("\\sigma", "σ", "Standaardafwijking σ"),
            ("g", "<span class=\"math-var\">g</span>", "Onbekende grens g"),
        ],
        "steps": ["Opgave", "Schets", "Vergelijking", "NumWorks &amp; oplossen"],
        "explain_body": "Lees de opgave: wat is gegeven en wat is onbekend (een grens g, μ of σ)?",
        "explain_rule": "Maak een schets, stel de kansvergelijking op en los die op met de NumWorks.",
        "explore_text": "Kies een voorbeeld uit een niveau of voer zelf een kansvergelijking in.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">μ=50, σ=4, P(X&lt;g)=0.05</code> of <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">σ=4, P(X&lt;1000)=0.02</code>',
        "explore_default": "\\mu=50,\\ \\sigma=4,\\ P(X<g)=0.05",
    },    {
        "file": "wortelNLab.html", "js": "app-wortel.js", "shared": ("shared-h11.js",),
        "title": "WortelLab — 11.1 De wortel-n-wet",
        "logo": "√<span class=\"math-var\">n</span>",
        "brand": "WortelLab", "badge": "11.1 De wortel-n-wet",
        "subtitle": "Stap voor stap: som en gemiddelde, verschillende variabelen, kansen en de steekproefgrootte",
        "h1": "11.1 De wortel-n-wet",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Bij een som S van n onafhankelijke waarnemingen geldt E(S) = n · E(X) en σ(S) = √n · σ(X). Bij het gemiddelde X̄ geldt E(X̄) = E(X) en σ(X̄) = σ(X) / √n. Bij kansen schrijf je eerst de kansnotatie op, bijvoorbeeld P(S > 820) =, en reken je daarna met de NumWorks.",
        "options": [
            ("Som S", "Niveau 1: Som S – E(S) = n · E(X), σ(S) = √n · σ(X)"),
            ("Gemiddelde X̄", "Niveau 2: Gemiddelde X̄ – E(X̄) = E(X), σ(X̄) = σ(X) / √n"),
            ("Verschillende variabelen", "Niveau 3: Som van verschillende variabelen – varianties optellen"),
            ("Kans met S of X̄", "Niveau 4: Kans berekenen met een som of gemiddelde"),
            ("Steekproefgrootte n", "Niveau 5: Steekproefgrootte n bepalen"),
        ],
        "toolbar": TB_COMMON + [
            ("\\overline{X}", "X̄", "Steekproefgemiddelde X̄"),
            ("S", "<span class=\"math-var\">S</span>", "Som S"),
            ("\\operatorname{normcdf}\\left(#?\\right)", "normcdf(", "normcdf(a, μ, σ) = P(X ≤ a)"),
            ("1-", "1 −", "Complement: 1 − …"),
        ],
        "steps": ["Opgave", "Wortel-n-wet", "Kansnotatie", "NumWorks &amp; antwoord"],
        "explain_body": "Lees de opgave: gaat het om één waarneming, een som S of een gemiddelde X̄?",
        "explain_rule": "Som: E × n en σ × √n. Gemiddelde: E blijft gelijk en σ / √n.",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": "Eigen opgaven invoeren kan in dit lab niet.",
        "explore_default": "",
    },
    {
        "file": "beslissenLab.html", "js": "app-beslissen.js", "shared": ("shared-h11.js",),
        "title": "ToetsLab — 11.2 Beslissen op grond van een steekproef",
        "logo": "H<sub>0</sub>",
        "brand": "ToetsLab", "badge": "11.2 Beslissen op grond van een steekproef",
        "subtitle": "Stap voor stap: hypothesen, overschrijdingskans of kritiek gebied, besluit en conclusie",
        "h1": "11.2 Beslissen op grond van een steekproef",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Je stelt eerst de hypothesen op (H₀, H₁ en α). Daarna schrijf je de overschrijdingskans op als kansnotatie, bijvoorbeeld P(X̄ ≥ 503,5) =, of de vergelijking voor de grens van het kritieke gebied, bijvoorbeeld P(X̄ ≥ g) = 0,05. Reken met de NumWorks en neem tot slot een besluit met een conclusie in de context.",
        "options": [
            ("Hypothesen opstellen", "Niveau 1: Hypothesen opstellen – H₀, H₁ en α uit de tekst"),
            ("Overschrijdingskans: één waarneming", "Niveau 2: Overschrijdingskans bij één waarneming X"),
            ("Overschrijdingskans: gemiddelde", "Niveau 3: Overschrijdingskans bij een steekproefgemiddelde X̄ (wortel-n-wet)"),
            ("Kritiek gebied", "Niveau 4: Kritiek gebied bepalen en beslissen"),
        ],
        "toolbar": TB_COMMON + [
            ("\\overline{X}", "X̄", "Steekproefgemiddelde X̄"),
            ("g", "<span class=\"math-var\">g</span>", "Grens g van het kritieke gebied"),
            ("\\operatorname{normcdf}\\left(#?\\right)", "normcdf(", "normcdf(a, μ, σ) = P(X ≤ a)"),
            ("\\operatorname{invnorm}\\left(#?\\right)", "invnorm(", "invnorm(p, μ, σ): grens bij linkerkans p"),
            ("1-", "1 −", "Complement: 1 − …"),
        ],
        "steps": ["Opgave", "Hypothesen", "Kansnotatie", "NumWorks &amp; besluit"],
        "explain_body": "Lees de opgave: wat wordt er beweerd (H₀) en wat wordt er vermoed (H₁)?",
        "explain_rule": "Ga uit van H₀. Is de waarneming onder H₀ erg onwaarschijnlijk, dan verwerp je H₀.",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": "Eigen opgaven invoeren kan in dit lab niet.",
        "explore_default": "",
    },
    {
        "file": "zijdigLab.html", "js": "app-zijdig.js", "shared": ("shared-h11.js",),
        "title": "ToetsLab — 11.3 Eenzijdig en tweezijdig toetsen",
        "logo": "½α",
        "brand": "ToetsLab", "badge": "11.3 Eenzijdig en tweezijdig toetsen",
        "subtitle": "Stap voor stap: eenzijdig of tweezijdig, ½α, kritiek gebied aan twee kanten",
        "h1": "11.3 Eenzijdig en tweezijdig toetsen",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Bepaal eerst of de toets eenzijdig (H₁ met < of >) of tweezijdig (H₁ met ≠) is. Bij een tweezijdige toets vergelijk je de overschrijdingskans met ½α, en ligt het kritieke gebied aan beide kanten (½α per kant). Reken met de NumWorks en neem tot slot een besluit met een conclusie in de context.",
        "options": [
            ("Eenzijdig of tweezijdig", "Niveau 1: Eenzijdig of tweezijdig? – hypothesen uit de tekst"),
            ("Tweezijdig: overschrijdingskans", "Niveau 2: Tweezijdig toetsen met de overschrijdingskans (½α)"),
            ("Tweezijdig: kritiek gebied", "Niveau 3: Tweezijdig kritiek gebied – linker- en rechtergrens"),
            ("Gemengd: een- of tweezijdig", "Niveau 4: Gemengd – eenzijdig of tweezijdig, overschrijdingskans of kritiek gebied"),
        ],
        "toolbar": TB_COMMON + [
            ("\\overline{X}", "X̄", "Steekproefgemiddelde X̄"),
            ("g", "<span class=\"math-var\">g</span>", "Grens g van het kritieke gebied"),
            ("\\operatorname{normcdf}\\left(#?\\right)", "normcdf(", "normcdf(a, μ, σ) = P(X ≤ a)"),
            ("\\operatorname{invnorm}\\left(#?\\right)", "invnorm(", "invnorm(p, μ, σ): grens bij linkerkans p"),
            ("1-", "1 −", "Complement: 1 − …"),
        ],
        "steps": ["Opgave", "Hypothesen", "Kansnotatie", "NumWorks &amp; besluit"],
        "explain_body": "Lees de opgave: wat wordt er beweerd (H₀) en wat wordt er vermoed (H₁)?",
        "explain_rule": "Tweezijdig (≠): α wordt verdeeld over beide kanten, dus ½α per kant.",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": "Eigen opgaven invoeren kan in dit lab niet.",
        "explore_default": "",
    },
    {
        "file": "binomToetsLab.html", "js": "app-binomtoets.js", "shared": ("shared-h11.js",),
        "title": "ToetsLab — 11.4 Binomiale toetsen",
        "logo": "p₀",
        "brand": "ToetsLab", "badge": "11.4 Binomiale toetsen",
        "subtitle": "Stap voor stap: hypothesen over p, overschrijdingskans en kritiek gebied",
        "h1": "11.4 Binomiale toetsen",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Bij een binomiale toets telt X het aantal successen en gaan de hypothesen over de kans p. Onder H₀ is X binomiaal verdeeld. Bereken de overschrijdingskans (de waarneming hoort er zelf bij) of bepaal het kritieke gebied met P(X ≥ g) ≤ α, en neem een besluit met een conclusie in de context.",
        "options": [
            ("Hypothesen en X", "Niveau 1: X benoemen en de hypothesen over p opstellen"),
            ("Overschrijdingskans", "Niveau 2: Eenzijdig toetsen met de overschrijdingskans"),
            ("Tweezijdig toetsen", "Niveau 3: Tweezijdig toetsen – vergelijk met ½α"),
            ("Kritiek gebied", "Niveau 4: Het kritieke gebied bepalen met P(X ≥ g) ≤ α"),
        ],
        "toolbar": TB_COMMON + [
            ("g", "<span class=\"math-var\">g</span>", "Grens g van het kritieke gebied"),
            ("\\operatorname{binomcdf}\\left(#?\\right)", "binomcdf(", "binomcdf(m, n, p) = P(X ≤ m)"),
            ("\\operatorname{binompdf}\\left(#?\\right)", "binompdf(", "binompdf(m, n, p) = P(X = m)"),
            ("1-", "1 −", "Complement: 1 − …"),
        ],
        "steps": ["Opgave", "Hypothesen", "Kansnotatie", "NumWorks &amp; besluit"],
        "explain_body": "Lees de opgave: wat telt X, wat wordt er beweerd (H₀) en wat wordt er vermoed (H₁)?",
        "explain_rule": "Bij een binomiale toets hoort de waarneming zelf bij de overschrijdingskans.",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": "Eigen opgaven invoeren kan in dit lab niet.",
        "explore_default": "",
    },
    # ---------------- H1 Formules en grafieken (4 vwo) ----------------
    {
        "file": "lineairLab11.html", "js": "app-11.js", "core": ("stats.js", "lin.js"),
        "title": "FormuleLab — 1.1 Lineaire formules",
        "logo": "<span style=\"font-size:0.72em\"><span class=\"math-var\">ax</span>+<span class=\"math-var\">b</span></span>",
        "brand": "FormuleLab", "badge": "4 vwo · 1.1 Lineaire formules",
        "subtitle": "Stap voor stap: startgetal, richtingscoëfficiënt, formule, invullen en oplossen",
        "h1": "1.1 Lineaire formules",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Bij het opstellen van een formule vul je eerst het startgetal en de richtingscoëfficiënt (rc) in, en schrijf je daarna de formule op, bijvoorbeeld K = 2,5t + 15. Een breuk of een kommagetal mag allebei. Bij een vergelijking schrijf je eerst de vergelijking op en los je die daarna op met de balansmethode of de NumWorks. Rechts staat het animatiescherm klaar.",
        "kaal_text": "Kale opgaven (met x en y)",
        "options": [
            ("Formule opstellen", "Niveau 1: Formule opstellen bij een beschrijving of verhaal"),
            ("Formule bij een tabel", "Niveau 2: Formule opstellen bij een tabel"),
            ("Formule bij een grafiek", "Niveau 3: Formule opstellen bij een grafiek (roosterpunten)"),
            ("Formule gebruiken", "Niveau 4: Formule gebruiken – invullen en uitrekenen"),
            ("Vergelijking oplossen", "Niveau 5: Vergelijking oplossen – balansmethode of NumWorks"),
        ],
        "toolbar": [
            ("\\frac{#?}{#?}", "Breuk a/b", "Breuk invoeren"),
            ("\\cdot", "·", "Maalpunt"),
            ("\\left(#?\\right)", "( )", "Haakjes"),
            ("-", "−", "Min"),
            ("=", "=", "Is-teken"),
            ("\\approx", "≈", "Afgerond gelijk aan"),
        ],
        "steps": ["Opgave", "Startgetal en rc", "Formule", "Grafiek"],
        "explain_body": "Lees de opgave: wat is het startgetal en hoeveel verandert de grootheid per 1?",
        "explain_rule": "Lineaire formule: y = a · x + b, met a de richtingscoëfficiënt en b het startgetal.",
        "explore_text": "Kies een voorbeeld uit een niveau of voer zelf een lineaire formule in.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">y = 2x + 3</code> of <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">K = 2,5t + 15</code>',
        "explore_default": "K=2{,}5t+15",
    },
    {
        "file": "lijnLab12.html", "js": "app-12.js", "core": ("stats.js", "lin.js"),
        "title": "FormuleLab — 1.2 Een lijn door twee gegeven punten",
        "logo": "<span style=\"font-size:0.72em\">Δ<span class=\"math-var\">y</span>/Δ<span class=\"math-var\">x</span></span>",
        "brand": "FormuleLab", "badge": "4 vwo · 1.2 Lijn door twee punten",
        "subtitle": "Stap voor stap: rc = Δy/Δx, een punt invullen, b berekenen en de formule",
        "h1": "1.2 Een lijn door twee gegeven punten",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Schrijf elke stap op een eigen regel: eerst de richtingscoëfficiënt (a = Δy / Δx = …), dan een punt invullen (bijvoorbeeld 5 = 2 · 2 + b), dan b = … en tot slot de formule. Een breuk of een kommagetal mag allebei. Rechts staat het animatiescherm klaar.",
        "kaal_text": "Kale opgaven (met punten, x en y)",
        "options": [
            ("Richtingscoëfficiënt", "Niveau 1: Richtingscoëfficiënt berekenen – a = Δy / Δx"),
            ("Lijn door twee punten", "Niveau 2: Formule van de lijn door twee punten"),
            ("Twee punten uit een grafiek", "Niveau 3: Twee punten aflezen uit een grafiek"),
            ("Lineair verband in een tabel", "Niveau 4: Lineair verband in een tabel (kies twee kolommen)"),
            ("Evenwijdige lijn", "Niveau 5: Evenwijdige lijn door een punt"),
        ],
        "toolbar": [
            ("a=\\frac{#?}{#?}", "a = Δy/Δx", "Richtingscoëfficiënt als breuk"),
            ("\\frac{#?}{#?}", "Breuk a/b", "Breuk invoeren"),
            ("\\cdot", "·", "Maalpunt"),
            ("\\left(#?\\right)", "( )", "Haakjes"),
            ("b", "b", "Letter b"),
            ("=", "=", "Is-teken"),
        ],
        "steps": ["Opgave", "Richtingscoëfficiënt", "Startgetal b", "Formule"],
        "explain_body": "Lees de opgave: welke twee punten liggen op de lijn?",
        "explain_rule": "a = Δy / Δx. Vul daarna een punt in y = ax + b in om b te vinden.",
        "explore_text": "Kies een voorbeeld uit een niveau of voer zelf twee punten in.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">(2, 5) en (6, 13)</code>',
        "explore_default": "(2;5)\\text{ en }(6;13)",
    },
    {
        "file": "evenredigLab13.html", "js": "app-13.js", "core": ("stats.js", "lin.js"),
        "title": "FormuleLab — 1.3 Interpoleren, extrapoleren en evenredigheid",
        "logo": "<span style=\"font-size:0.72em\"><span class=\"math-var\">y</span>∝<span class=\"math-var\">x</span></span>",
        "brand": "FormuleLab", "badge": "4 vwo · 1.3 Interpoleren en evenredigheid",
        "subtitle": "Stap voor stap: toename per 1, interpoleren en extrapoleren, recht en omgekeerd evenredig",
        "h1": "1.3 Interpoleren, extrapoleren en evenredigheid",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Bij interpoleren en extrapoleren bereken je eerst de toename per 1 (a = Δy / Δx = …) en daarna de gevraagde waarde. Bij evenredigheid laat je eerst zien dat het quotiënt y / x of het product x · y constant is (a = …) en schrijf je daarna de formule op: y = a · x of y = a / x. Rechts staat het animatiescherm klaar.",
        "kaal_text": "Kale opgaven (met x en y)",
        "options": [
            ("Interpoleren", "Niveau 1: Lineair interpoleren – een waarde tussen twee waarnemingen"),
            ("Extrapoleren", "Niveau 2: Lineair extrapoleren – een waarde buiten de waarnemingen"),
            ("Recht evenredig", "Niveau 3: Recht evenredig – y / x constant, y = a · x"),
            ("Omgekeerd evenredig", "Niveau 4: Omgekeerd evenredig – x · y constant, y = a / x"),
            ("Welk verband?", "Niveau 5: Welk verband? Recht, omgekeerd evenredig of lineair"),
        ],
        "toolbar": [
            ("a=\\frac{#?}{#?}", "a = …/…", "Constante of toename als breuk"),
            ("\\frac{#?}{#?}", "Breuk a/b", "Breuk invoeren (ook voor y = a / x)"),
            ("\\cdot", "·", "Maalpunt"),
            ("\\left(#?\\right)", "( )", "Haakjes"),
            ("=", "=", "Is-teken"),
            ("\\approx", "≈", "Afgerond gelijk aan"),
        ],
        "steps": ["Opgave", "Toename per 1", "Invullen", "Antwoord"],
        "explain_body": "Lees de opgave: welke waarden zijn gegeven en wat wordt er gevraagd?",
        "explain_rule": "Interpoleren: tussen de waarnemingen. Extrapoleren: erbuiten (minder betrouwbaar).",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">y = 24 / x</code>',
        "explore_default": "y=\\frac{24}{x}",
    },
    {
        "file": "modelLab14.html", "js": "app-14.js", "core": ("stats.js", "lin.js"),
        "title": "FormuleLab — 1.4 Wiskundige modellen",
        "logo": "<span style=\"font-size:0.72em\">model</span>",
        "brand": "FormuleLab", "badge": "4 vwo · 1.4 Wiskundige modellen",
        "subtitle": "Stap voor stap: lineair of niet, een model opstellen, geldigheid en twee modellen vergelijken",
        "h1": "1.4 Wiskundige modellen",
        "intro": "Stel het aantal vragen, het niveau en het soort opgaven in. Bij een tabel met ongelijke stappen reken je per stuk Δy / Δx uit en trek je een conclusie (typ bijvoorbeeld: niet lineair). Bij een model stel je eerst de formule op en gebruik je hem daarna. Bij geldigheid los je eerst een vergelijking op en schrijf je daarna het domein op, zoals 0 ≤ t ≤ 30. Bij twee modellen stel je de formules aan elkaar gelijk. Rechts staat het animatiescherm klaar.",
        "kaal_text": "Kale opgaven (met x en y, waar het kan)",
        "options": [
            ("Lineair of niet?", "Niveau 1: Lineair of niet? – tabel met ongelijke stappen"),
            ("Model opstellen", "Niveau 2: Een lineair model opstellen en gebruiken"),
            ("Geldigheid", "Niveau 3: Voor welke waarden is het model geldig?"),
            ("Twee modellen", "Niveau 4: Twee modellen vergelijken – snijpunt"),
        ],
        "toolbar": [
            ("a=\\frac{#?}{#?}", "a = …/…", "Δy / Δx als breuk"),
            ("\\frac{#?}{#?}", "Breuk a/b", "Breuk invoeren"),
            ("\\cdot", "·", "Maalpunt"),
            ("\\left(#?\\right)", "( )", "Haakjes"),
            ("\\le", "≤", "Kleiner dan of gelijk aan (voor het domein)"),
            ("\\text{niet lineair}", "niet lineair", "Conclusie: het verband is niet lineair"),
        ],
        "steps": ["Opgave", "Stap 1", "Stap 2", "Stap 3"],
        "explain_body": "Lees de opgave: welke gegevens heb je en wat wordt er gevraagd?",
        "explain_rule": "Een wiskundig model is een formule die een situatie beschrijft, meestal maar voor een deel van de waarden.",
        "explore_text": "Kies een voorbeeld uit een niveau of laat een willekeurige opgave maken.",
        "explore_hint": 'Bijv. <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded">K = 0,25m + 15</code>',
        "explore_default": "K=0{,}25m+15",
    },
]

DOCENT_BODY = r"""<body class="py-3 px-3 sm:px-6 flex flex-col items-center">
    <div class="max-w-7xl w-full space-y-3">
        <header class="lab-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-700 to-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0" aria-hidden="true">▦</div>
                <div>
                    <div class="flex items-center gap-2">
                        <span class="font-extrabold text-slate-900 text-base tracking-tight">DocentLab</span>
                        <span class="px-2 py-0.5 rounded-full text-[0.68rem] font-bold bg-slate-100 text-slate-700">Klassenoverzicht · alle hoofdstukken</span>{VERSION_TAG}
                    </div>
                    <div class="text-xs text-slate-500">Resultaten van de diagnostische toetsen per klas, per hoofdstuk en per vaardigheid</div>
                </div>
            </div>
            <div class="flex gap-2 no-print">
                <button id="print-btn" type="button" class="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl">🖨 Afdrukken / pdf</button>
            </div>
        </header>

        <section class="lab-card p-4 space-y-2 no-print">
            <div class="text-sm font-extrabold text-slate-800">Resultaten plakken</div>
            <p class="text-sm text-slate-600">Open in Forms de antwoorden in Excel. Selecteer alle rijen (klik op de rijnummers, of <strong>Ctrl+A</strong>), kopieer met <strong>Ctrl+C</strong> en plak hieronder met <strong>Ctrl+V</strong>. De kopregel mag mee. De gegevens blijven alleen in deze browser.</p>
            <textarea id="paste-input" rows="3" class="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500" placeholder="Plak hier de rijen uit Excel"></textarea>
            <div class="flex flex-wrap items-center gap-2">
                <button id="paste-btn" type="button" class="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-lg text-sm">Inlezen</button>
                <button id="demo-btn" type="button" class="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-sm">Voorbeeld bekijken</button>
                <button id="clear-btn" type="button" class="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-sm">Wissen</button>
                <span id="paste-msg" class="text-sm font-semibold"></span>
            </div>
        </section>

        <section id="empty" class="lab-card p-8 text-center text-slate-500">Nog geen resultaten. Plak de rijen uit Excel, of klik op <strong>Voorbeeld bekijken</strong>.</section>

        <section id="overview" class="hidden space-y-3">
            <div class="lab-card px-4 py-2.5 flex flex-wrap items-center gap-2 no-print">
                <select id="f-klas" class="px-2 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg font-semibold"></select>
                <select id="f-hfd" class="px-2 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg font-semibold"></select>
                <select id="f-code" class="px-2 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg"></select>
                <select id="f-onderdeel" class="px-2 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg"></select>
                <input id="f-search" type="search" placeholder="Zoek leerling" class="px-2 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg w-40">
                <label class="flex items-center gap-1.5 text-sm text-slate-700"><input id="f-latest" type="checkbox" checked> alleen laatste inzending per leerling</label>
                <label class="flex items-center gap-1.5 text-sm text-slate-700" title="Alle toetsen van één leerling in één rij; per vaardigheid de meest recente uitslag"><input id="f-merge" type="checkbox" checked> per leerling samenvoegen</label>
                <span class="ml-auto flex items-center gap-1.5 text-xs text-slate-600">
                    <span class="inline-block w-3 h-3 rounded bg-emerald-500"></span>≥ 80%
                    <span class="inline-block w-3 h-3 rounded bg-amber-400 ml-1"></span>50–80%
                    <span class="inline-block w-3 h-3 rounded bg-red-500 ml-1"></span>&lt; 50%
                    <span class="inline-block w-3 h-3 rounded bg-slate-200 ml-1"></span>niet getoetst
                </span>
            </div>
            <div id="summary" class="grid grid-cols-2 lg:grid-cols-4 gap-3"></div>
            <div class="lab-card p-2 sm:p-3">
                <div class="text-xs text-slate-500 px-1 pb-1 no-print">Klik op een kolomkop om te sorteren, klik op een leerling voor details en advies.</div>
                <div id="grid" class="overflow-x-auto"></div>
            </div>
            <div id="detail" class="hidden lab-card p-4 print-avoid-break"></div>
        </section>
    </div>
"""

DOCENT_CSS = """
        @media print {
            @page { size: A4 landscape; margin: 10mm; }
            .no-print { display: none !important; }
            body { background: #ffffff !important; padding: 0 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .lab-card { box-shadow: none !important; border-color: #cbd5e1 !important; }
            .print-avoid-break { break-inside: avoid; }
            #grid { overflow: visible !important; }
        }
"""


def build_docent():
    head = SRC[:SRC.index("<body")]
    head = rep(head, "<title>e-Lab — Differentiëren met e-machten: Kettingregel &amp; Productregel</title>",
               "<title>DocentLab — Klassenoverzicht alle hoofdstukken</title>")
    head = rep(head, "    </style>", DOCENT_CSS + "    </style>")
    script = ("    <script>\n        (function () {\n            \"use strict\";\n\n"
              + read("shared-toets.js") + "\n" + read("docent.js")
              + "        })();\n    </script>\n</body>\n</html>\n")
    out = head + DOCENT_BODY.replace("{VERSION_TAG}", VERSION_TAG) + script
    # docentLab.html is het overzicht; docentH9.html blijft bestaan (zelfde pagina) zodat oude links werken
    for name in ("docentLab.html", "docentH9.html"):
        with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
            f.write(out)
        print("gebouwd:", name, len(out), "tekens")


if __name__ == "__main__":
    import sys
    only = sys.argv[1:]
    for c in APPS:
        if only and c["file"] not in only:
            continue
        if not os.path.exists(os.path.join(HERE, c["js"])):
            print("overslaan (nog niet gebouwd):", c["file"])
            continue
        out = build_head(c) + build_script(read(c["js"]), c.get("deps", ()), c.get("core", ("stats.js",)), c.get("shared", ()))
        with open(os.path.join(ROOT, c["file"]), "w", encoding="utf-8") as f:
            f.write(out)
        print("gebouwd:", c["file"], len(out), "tekens")


# ---------------------------------------------------------------------------
# Diagnostische toets (toetsH9.html)
# ---------------------------------------------------------------------------
TOETS_BODY = r'''<body class="py-3 px-3 sm:px-6 flex flex-col items-center">
    <div class="max-w-5xl w-full space-y-3">
        <header class="lab-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 no-print">
            <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0" aria-hidden="true">✓?</div>
                <div>
                    <div class="flex items-center gap-2">
                        <span class="font-extrabold text-slate-900 text-base tracking-tight">ToetsLab</span>
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">Diagnostische toets · {CH_ID}</span>{VERSION_TAG}
                    </div>
                    <p class="text-xs text-slate-500 hidden sm:block">Eerst alles maken, dan feedback, verbeteren en een scoreoverzicht</p>
                </div>
            </div>
            <span id="timer" class="hidden text-lg font-extrabold text-slate-800 tabular-nums"></span>
        </header>

        <!-- INSTELLINGEN -->
        <section id="setup-screen" class="lab-card p-6 sm:p-8 max-w-3xl mx-auto w-full">
            <div class="mb-5">
                <div class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 mb-2 tracking-wide uppercase">{CH_TAG}</div>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Diagnostische toets</h1>
                <p class="text-slate-600 mt-1 text-sm sm:text-base">Maak eerst de hele toets, zonder feedback. Daarna zie je per onderdeel wat goed en fout is, zonder het antwoord. Je mag de foute onderdelen verbeteren en opnieuw inleveren. Een verbeterd onderdeel telt voor ¾ punt. Aan het eind krijg je een scoreoverzicht dat je kunt afdrukken of als pdf kunt opslaan. Gebruik je NumWorks.</p>
            </div>
            <div class="space-y-5">
                <div>
                    <label for="name-input" class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Naam</label>
                    <input id="name-input" type="text" autocomplete="off" class="w-full sm:w-96 px-4 py-2 text-base bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" placeholder="Voor- en achternaam">
                </div>
                <div>
                    <label for="klas-input" class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Klas</label>
                    <input id="klas-input" type="text" autocomplete="off" class="w-40 px-4 py-2 text-base bg-slate-50 border border-slate-300 rounded-xl uppercase focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200" placeholder="bijv. 4V1">
                    <p id="klas-note" class="text-xs text-slate-500 mt-1"></p>
                </div>
                <div>
                    <label for="section-select" class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Hoofdstuk / onderdeel</label>
                    <select id="section-select" class="w-full sm:w-[30rem] px-4 py-2.5 text-base bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
{CH_OPTIONS}
                    </select>
                </div>
                <div>
                    <div class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Soort toets</div>
                    <div class="flex flex-col gap-2 text-slate-800">
                        <label class="flex flex-wrap items-center gap-2"><input type="radio" name="mode" id="mode-aantal" checked> Vast aantal vragen:
                            <input id="count-input" type="number" min="3" max="30" value="{CH_COUNT}" class="w-20 px-2 py-1 bg-slate-50 border border-slate-300 rounded-lg"> vragen</label>
                        <label class="flex flex-wrap items-center gap-2"><input type="radio" name="mode" id="mode-tijd"> Op tijd: zoveel vragen als je kunt in
                            <input id="minutes-input" type="number" min="5" max="120" value="20" class="w-20 px-2 py-1 bg-slate-50 border border-slate-300 rounded-lg"> minuten</label>
                    </div>
                </div>
                <div>
                    <div class="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Vragen</div>
                    <div class="flex flex-col gap-2 text-slate-800">
                        <label class="flex items-center gap-2"><input type="radio" name="seed" id="seed-random" checked> Geen toetscode: je krijgt je eigen, willekeurige vragen</label>
                        <label class="flex flex-wrap items-center gap-2"><input type="radio" name="seed" id="seed-code"> Ik heb een toetscode van mijn docent:
                            <input id="code-input" type="text" autocomplete="off" placeholder="code" class="w-36 px-2 py-1 bg-slate-50 border border-slate-300 rounded-lg uppercase"></label>
                    </div>
                </div>
                <div id="setup-error" class="hidden px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm font-semibold"></div>
                <button id="start-btn" type="button" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-colors text-base">Start toets</button>
            </div>
        </section>

        <!-- RONDE 1: MAKEN -->
        <section id="exam-screen" class="hidden space-y-2.5">
            <div class="lab-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2.5">
                    <span id="exam-name" class="text-sm font-extrabold text-slate-900"></span>
                    <span id="exam-phase" class="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-md"></span>
                    <div id="exam-pills" class="flex flex-wrap gap-1"></div>
                </div>
                <button id="submit-1" type="button" class="px-4 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:pointer-events-none text-white font-bold rounded-lg shadow-sm transition-colors">Toets inleveren</button>
            </div>
            <div id="exam-card" class="lab-card overflow-hidden"></div>
            <div class="flex items-center justify-between">
                <button id="prev-q" type="button" class="px-4 py-1.5 text-sm bg-white hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none text-slate-800 font-semibold rounded-lg border border-slate-300 shadow-sm">← Vorige vraag</button>
                <button id="next-q" type="button" class="px-4 py-1.5 text-sm bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none text-white font-semibold rounded-lg shadow-sm">Volgende vraag →</button>
            </div>
        </section>

        <!-- FEEDBACK RONDE 1 + VERBETEREN -->
        <section id="review-screen" class="hidden space-y-3">
            <div class="lab-card p-4 sm:p-5 space-y-3">
                <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Feedback ronde 1 · verbeteren</div>
                <div id="review-intro" class="text-sm sm:text-base text-slate-700"></div>
                <div id="review-skills" class="p-3 rounded-xl bg-slate-50 border border-slate-200"></div>
            </div>
            <div id="review-list" class="space-y-3"></div>
            <div class="lab-card px-3 sm:px-4 py-2.5 flex flex-col gap-2 sticky bottom-2 z-20 shadow-lg">
                <div class="flex flex-wrap items-center gap-1.5">
                    <span class="text-xs font-bold uppercase tracking-wide text-slate-500 mr-1">Vragen</span>
                    <div id="review-nav" class="flex flex-wrap gap-1"></div>
                    <span class="ml-auto flex items-center gap-2 text-[0.7rem] text-slate-500">
                        <span class="inline-flex items-center gap-1"><span class="inline-block w-3 h-3 rounded bg-emerald-200 border border-emerald-400"></span>goed</span>
                        <span class="inline-flex items-center gap-1"><span class="inline-block w-3 h-3 rounded bg-red-200 border border-red-400"></span>verbeteren</span>
                        <span class="inline-flex items-center gap-1"><span class="inline-block w-3 h-3 rounded bg-sky-200 border border-sky-400"></span>aangepast</span>
                    </span>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                <span id="review-status" class="text-sm font-semibold text-slate-700"></span>
                <span class="flex flex-wrap gap-2">
                <button id="next-fix" type="button" class="px-3 py-1.5 text-sm bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-sm">Volgende om te verbeteren →</button>
                <button id="submit-2" type="button" class="px-4 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:pointer-events-none text-white font-bold rounded-lg shadow-sm">Verbeteringen inleveren</button>
                </span>
                </div>
            </div>
        </section>

        <!-- SCOREOVERZICHT -->
        <section id="result-screen" class="hidden space-y-3">
            <div class="lab-card p-4 sm:p-5 space-y-4">
                <div id="result-head"></div>
                <div id="result-skills" class="p-3 rounded-xl bg-slate-50 border border-slate-200"></div>
                <div id="result-advice"></div>
                <div class="flex flex-wrap gap-2 no-print">
                    <button id="send-btn" type="button" class="px-4 py-2 text-sm bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm">📨 Resultaat insturen naar docent</button>
                    <button id="print-btn" type="button" class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm">🖨 Afdrukken / opslaan als pdf</button>
                    <button id="restart-btn" type="button" class="px-4 py-2 text-sm bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl">Nieuwe toets</button>
                </div>
                <div id="send-note" class="hidden no-print text-sm p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">Er is een nieuw tabblad met het formulier geopend. Je gegevens zijn al ingevuld: <strong>klik daar onderaan op Verzenden</strong>. Pas niets aan in het formulier: met de controlecode ziet je docent of er na het openen iets is veranderd. Geen tabblad gezien? Klik nog een keer op de groene knop.</div>
            </div>
            <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">Uitwerking per vraag</div>
            <div id="result-list" class="space-y-3"></div>
        </section>
    </div>
'''

PRINT_CSS = '''
        /* Afdrukken / pdf */
        @media print {
            .no-print { display: none !important; }
            body { background: #ffffff !important; padding: 0 !important; }
            .lab-card { box-shadow: none !important; border-color: #cbd5e1 !important; }
            .print-avoid-break { break-inside: avoid; page-break-inside: avoid; }
            #result-screen { display: block !important; }
        }
'''


TOETSEN = [
    {"file": "toetsH9.html", "chapter": "toets-h9.js", "mods": ["MOD91", "MOD92", "MOD93", "MOD94"], "core": ("stats.js",),
     "title": "ToetsLab — Diagnostische toets Hoofdstuk 9 Kansverdelingen", "id": "H9", "tag": "Getal &amp; Ruimte · 5 vwo", "count": 8,
     "options": [("H9", "Hoofdstuk 9 Kansverdelingen – compleet (9.1 t/m 9.4)"), ("9.1", "9.1 Toevalsvariabelen en verwachtingswaarde"),
                 ("9.2", "9.2 De binomiale verdeling"), ("9.3", "9.3 De normale verdeling"), ("9.4", "9.4 De normale verdeling toepassen")]},
    {"file": "toetsH11.html", "chapter": "toets-h11.js", "mods": ["MOD111", "MOD112", "MOD113", "MOD114"], "core": ("stats.js", "shared-h11.js"),
     "title": "ToetsLab — Diagnostische toets Hoofdstuk 11 Toetsen", "id": "H11", "tag": "Getal &amp; Ruimte · 5 vwo", "count": 8,
     "options": [("H11", "Hoofdstuk 11 Toetsen – compleet (11.1 t/m 11.4)"), ("11.1", "11.1 De wortel-n-wet"),
                 ("11.2", "11.2 Beslissen op grond van een steekproef"), ("11.3", "11.3 Eenzijdig en tweezijdig toetsen"), ("11.4", "11.4 Binomiale toetsen")]},
    {"file": "toetsH1.html", "chapter": "toets-h1.js", "mods": ["MOD11", "MOD12", "MOD13", "MOD14"], "core": ("stats.js", "lin.js"),
     "title": "ToetsLab — Diagnostische toets Hoofdstuk 1 Formules en grafieken", "id": "H1", "tag": "4 vwo · wiskunde A", "count": 12,
     "options": [("H1", "Hoofdstuk 1 Formules en grafieken – compleet (1.1 t/m 1.4)"), ("1.1", "1.1 Lineaire formules"),
                 ("1.2", "1.2 Een lijn door twee gegeven punten"), ("1.3", "1.3 Interpoleren, extrapoleren en evenredigheid"), ("1.4", "1.4 Wiskundige modellen")]},
]


def build_toets(t):
    head = SRC[:SRC.index("<body")]
    head = rep(head, "<title>e-Lab — Differentiëren met e-machten: Kettingregel &amp; Productregel</title>",
               f"<title>{t['title']}</title>")
    head = rep(head, "    </style>", PRINT_CSS + "    </style>")
    mods = module_wrappers(t["mods"])
    script = ("    <script>\n        (function () {\n            \"use strict\";\n\n"
              + part_fmt + "".join(read(f) + "\n" for f in t["core"]) + mods + read("shared-toets.js") + read(t["chapter"]) + read("toets.js")
              + "        })();\n    </script>\n</body>\n</html>\n")
    opts = "\n".join(f'                        <option value="{v}"{" selected" if i == 0 else ""}>{lab}</option>' for i, (v, lab) in enumerate(t["options"]))
    body = (TOETS_BODY.replace("{VERSION_TAG}", VERSION_TAG).replace("{CH_ID}", t["id"]).replace("{CH_TAG}", t["tag"])
            .replace("{CH_OPTIONS}", opts).replace("{CH_COUNT}", str(t["count"])))
    out = head + body + script
    with open(os.path.join(ROOT, t["file"]), "w", encoding="utf-8") as f:
        f.write(out)
    print("gebouwd:", t["file"], len(out), "tekens")


if __name__ == "__main__":
    import sys as _sys
    for _t in TOETSEN:
        if not _sys.argv[1:] or _t["file"] in _sys.argv[1:]:
            build_toets(_t)
    if not _sys.argv[1:] or "docentLab.html" in _sys.argv[1:] or "toetsH9.html" in _sys.argv[1:]:
        build_docent()
