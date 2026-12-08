import React from 'react';
import {random} from 'remotion';
import {C, SERIF, useSec, prog, lerp, Tex, Rich, Pos, Write, Fade, Boxed, Cap, Draw, Arrow, Full, bellPts, toPath, toArea, rr, gauss} from './lib';

const cx = (c, s) => `\\textcolor{${c}}{${s}}`;
const X = cx(C.blue, 'X'), Y = cx(C.gold, 'Y'), S = cx(C.green, 'S');

/* ---------- pot pindakaas (lijntekening) ---------- */
const Jar = ({x, y, k = 1, at, fillAt, label = true}) => {
  const s = useSec();
  const g = (px, py, w, h, r) => rr(x + px * k, y + py * k, w * k, h * k, r * k);
  const fp = prog(s, fillAt ?? at + 1.2, 1.6);
  const top = y - 222 * k, bot = y - 12 * k, fy = lerp(bot, top + 30 * k, fp);
  const id = `jarclip${Math.round(x)}_${Math.round(y)}`;
  return (
    <g>
      <defs><clipPath id={id}><rect x={x - 100 * k} y={fy} width={200 * k} height={bot - fy + 2} /></clipPath></defs>
      <path d={g(-88, -222, 176, 210, 24)} fill={C.gold} fillOpacity={0.55} clipPath={`url(#${id})`} />
      <Draw d={g(-100, -250, 200, 250, 32)} at={at} dur={1} color={C.white} w={5} />
      <Draw d={g(-84, -292, 168, 42, 10)} at={at + 0.6} dur={0.6} color={C.white} w={5} fill={C.red} fillOp={0.45} />
      {label && <Draw d={g(-100, -165, 200, 56, 0)} at={at + 0.9} dur={0.5} color={C.grey} w={3} />}
    </g>
  );
};

/* ---------- 1. Het probleem ---------- */
export const Step1 = () => {
  const s = useSec();
  const reads = [['497,3', 9], ['503,8', 12], ['500,6', 15], ['494,9', 18]];
  let disp = '\\dots';
  for (const [v, t] of reads) {
    if (s >= t - 0.7 && s < t) disp = (495 + Math.floor(random('r' + Math.floor(s * 12)) * 100) / 10).toFixed(1).replace('.', '{,}');
    if (s >= t) disp = v.replace(',', '{,}');
  }
  return (
    <>
      {/* titel */}
      <Pos x={960} y={430} style={{textAlign: 'center'}}>
        <Write at={0.3} d={1.6} out={4.3}><div style={{fontFamily: SERIF, fontSize: 88, color: C.white, lineHeight: 1.15}}>De som van normaal verdeelde<br />toevalsvariabelen</div></Write>
      </Pos>
      <Full><Draw d="M560,560 H1360" at={1.6} dur={1} color={C.yellow} w={4} out={4.3} /></Full>
      <Pos x={960} y={620}><Fade at={2} out={4.3}><Rich t="Wiskunde A · 5 vwo · Hoofdstuk 11" size={40} color={C.grey} /></Fade></Pos>

      {s > 5 && (
        <>
          <Full>
            <Jar x={640} y={700} at={5.6} fillAt={7} />
            <Draw d="M440,702 H840" at={6.4} dur={0.6} w={5} />
            <Draw d="M640,702 V722" at={6.8} dur={0.2} w={5} />
            <Draw d={rr(520, 722, 240, 100, 16)} at={6.9} dur={0.8} w={4} fill={C.white} fillOp={0.06} />
            <Arrow x1={450} y1={440} x2={532} y2={500} at={23.6} dur={0.8} color={C.blue} w={5} />
            <Arrow x1={440} y1={735} x2={562} y2={640} at={25.4} dur={0.8} color={C.gold} w={5} />
          </Full>
          <Pos x={640} y={772}><Fade at={7.4}><Tex m={`${disp}\\ \\text{g}`} size={46} color={C.teal} /></Fade></Pos>
          <Pos x={640} y={563}><Fade at={6.8}><span style={{fontFamily: SERIF, fontSize: 30, letterSpacing: 6, color: C.grey}}>PINDA</span></Fade></Pos>
          <Pos x={1200} y={330} a="l"><Write at={8.4} d={0.8}><Rich t="metingen" size={40} color={C.grey} /></Write></Pos>
          {reads.map(([v, t], i) => (
            <Pos key={i} x={1220} y={400 + i * 70} a="l"><Fade at={t + 0.1} d={0.5}><Tex m={`${v.replace(',', '{,}')}\\ \\text{g}`} size={50} /></Fade></Pos>
          ))}
          <Pos x={430} y={420} a="r"><Write at={23.4} d={0.8}><Tex m={`${X} = \\text{lege pot}`} size={50} /></Write></Pos>
          <Pos x={420} y={750} a="r"><Write at={25.2} d={0.8}><Tex m={`${Y} = \\text{pindakaas}`} size={50} /></Write></Pos>
          <Pos x={1400} y={760}><Write at={29} d={1.2}><Tex m={`${S} = ${X} + ${Y}`} size={96} /></Write></Pos>
          <Pos x={1400} y={850}><Fade at={31}><Tex m={`\\text{verdeling van }${S}\\text{?}`} size={46} color={C.yellow} /></Fade></Pos>
        </>
      )}
      <Cap at={5.6} out={10.8} t="Een fabriek vult potten pindakaas. Elke volle pot wordt gewogen." />
      <Cap at={11.2} out={17.3} t="Een lege pot weegt niet altijd precies hetzelfde, en de machine schept niet steeds evenveel pindakaas." />
      <Cap at={17.7} out={22.9} t="Daardoor wisselt het totale gewicht van pot tot pot." />
      <Cap at={23.3} out={28.5} t={`Noem het gewicht van de lege pot $${X}$ en het gewicht van de pindakaas $${Y}$.`} />
      <Cap at={28.9} out={33.6} t={`Dan is het totale gewicht $${S} = ${X} + ${Y}$. Hoe is $${S}$ verdeeld?`} />
    </>
  );
};

/* ---------- 2. De som is weer normaal ---------- */
export const Step2 = () => {
  const s = useSec();
  const k = 24;
  const xp = bellPts(480, 420, 3.5 * 3 * k, 780 / 3 * 1.0);
  const yp = bellPts(1440, 420, 3.5 * 4 * k, 780 / 4);
  const sp = bellPts(960, 800, 3.5 * 5 * k, 780 / 5);
  const m = prog(s, 13.4, 2.2);
  const mix = (a) => a.map((p, i) => [lerp(p[0], sp[i][0], m), lerp(p[1], sp[i][1], m)]);
  const xm = mix(xp), ym = mix(yp);
  const lbl = 1 - prog(s, 13.2, 0.6);
  return (
    <>
      <Full>
        <Draw d="M180,420 H780" at={0.4} dur={0.5} color={C.grey} w={2} out={13.2} />
        <Draw d="M1080,420 H1800" at={6.8} dur={0.5} color={C.grey} w={2} out={13.2} />
        {s < 13.4 ? (
          <>
            <Draw d={toArea(xp, 420)} at={0.8} dur={0.01} color="none" w={0} fill={C.blue} fillOp={0.3} />
            <Draw d={toPath(xp)} at={0.8} dur={1.4} color={C.blue} w={5} />
            <Draw d={toArea(yp, 420)} at={7.2} dur={0.01} color="none" w={0} fill={C.gold} fillOp={0.3} />
            <Draw d={toPath(yp)} at={7.2} dur={1.4} color={C.gold} w={5} />
          </>
        ) : (
          <>
            <path d={toArea(xm, lerp(420, 800, m))} fill={C.blue} fillOpacity={0.3 * (1 - m)} />
            <path d={toArea(ym, lerp(420, 800, m))} fill={C.gold} fillOpacity={0.3 * (1 - m)} />
            <Draw d="M520,800 H1400" at={13.4} dur={1.4} color={C.grey} w={2} />
            <path d={toArea(sp, 800)} fill={C.green} fillOpacity={0.3 * prog(s, 15.2, 0.8)} />
            <path d={toPath(xm)} fill="none" stroke={m < 1 ? C.blue : C.green} strokeWidth={5} opacity={1 - prog(s, 15.4, 0.4)} />
            <path d={toPath(ym)} fill="none" stroke={m < 1 ? C.gold : C.green} strokeWidth={5} opacity={1 - prog(s, 15.4, 0.4)} />
            <path d={toPath(sp)} fill="none" stroke={C.green} strokeWidth={5} opacity={prog(s, 15.2, 0.5)} />
          </>
        )}
      </Full>
      <div style={{opacity: lbl}}>
        <Pos x={480} y={480}><Write at={2} d={0.8}><Tex m={`${X}:\\ \\text{lege pot}`} size={50} /></Write></Pos>
        <Pos x={480} y={550}><Write at={3.2} d={1}><Tex m="\mu_X = 40,\quad \sigma_X = 3" size={46} /></Write></Pos>
        <Pos x={1440} y={480}><Write at={8.4} d={0.8}><Tex m={`${Y}:\\ \\text{pindakaas}`} size={50} /></Write></Pos>
        <Pos x={1440} y={550}><Write at={9.6} d={1}><Tex m="\mu_Y = 460,\quad \sigma_Y = 4" size={46} /></Write></Pos>
      </div>
      <Pos x={960} y={320}><Fade at={12.9} out={14.6}><Tex m="+" size={90} color={C.grey} /></Fade></Pos>
      <Pos x={1520} y={700}><Write at={15.6} d={0.8}><Tex m={`${S} = ${X} + ${Y}`} size={60} /></Write></Pos>
      <Pos x={960} y={240}>
        <Fade at={19.2} d={0.6}>
          <Boxed at={19.6}><Rich t="De som van normaal verdeelde toevalsvariabelen is ook normaal verdeeld." size={46} /></Boxed>
        </Fade>
      </Pos>
      <Cap at={0.6} out={6.5} t={`Het gewicht $${X}$ van de lege pot is normaal verdeeld, met $\\mu_X = 40$ g en $\\sigma_X = 3$ g.`} />
      <Cap at={6.9} out={12.7} t={`Ook het gewicht $${Y}$ van de pindakaas is normaal verdeeld: $\\mu_Y = 460$ g en $\\sigma_Y = 4$ g.`} />
      <Cap at={13.1} out={18.5} t="Tel je de twee gewichten op, dan ontstaat er weer een klokvorm." />
      <Cap at={18.9} out={25.5} t="Onthoud: de som van normaal verdeelde toevalsvariabelen is zelf ook normaal verdeeld." />
    </>
  );
};

/* ---------- 3. Gemiddelden optellen ---------- */
export const Step3 = () => {
  const px = (v) => 160 + (v * 1600) / 520;
  return (
    <>
      <Full>
        <Draw d={`M140,600 H1790`} at={0.5} dur={1} color={C.grey} w={3} />
        <Draw d={[0, 100, 200, 300, 400, 500].map((v) => `M${px(v)},588 V612`).join('')} at={1.2} dur={0.6} color={C.grey} w={3} />
        <Arrow x1={px(0)} y1={520} x2={px(40)} y2={520} at={3} dur={0.7} color={C.blue} w={8} />
        <Arrow x1={px(40)} y1={520} x2={px(500)} y2={520} at={5.6} dur={1.6} color={C.gold} w={8} />
        <Arrow x1={px(0)} y1={690} x2={px(500)} y2={690} at={8.6} dur={1.6} color={C.green} w={8} />
      </Full>
      {[0, 100, 200, 300, 400, 500].map((v, i) => (
        <Pos key={v} x={px(v)} y={645}><Fade at={1.4 + i * 0.08}><Tex m={String(v)} size={36} color={C.grey} /></Fade></Pos>
      ))}
      <Pos x={1810} y={645} a="l"><Fade at={1.9}><Tex m="\text{g}" size={36} color={C.grey} /></Fade></Pos>
      <Pos x={px(20)} y={465}><Write at={3.6} d={0.6}><Tex m="\mu_X = 40" size={42} color={C.blue} /></Write></Pos>
      <Pos x={px(270)} y={465}><Write at={6.6} d={0.8}><Tex m="\mu_Y = 460" size={42} color={C.gold} /></Write></Pos>
      <Pos x={px(250)} y={750}><Write at={9.8} d={0.8}><Tex m="\mu_S = 500" size={46} color={C.green} /></Write></Pos>
      <Pos x={960} y={230}>
        <Boxed at={16.8}><Write at={11.3} d={1.2}><Tex m="\mu_S = \mu_X + \mu_Y" size={72} /></Write></Boxed>
      </Pos>
      <Pos x={960} y={340}><Write at={13.2} d={1.4}><Tex m="\mu_S = 40 + 460 = 500\ \text{g}" size={56} color={C.green} /></Write></Pos>
      <Pos x={1300} y={230} a="l"><Fade at={17.4}><Rich t="geldt altijd" size={40} color={C.yellow} /></Fade></Pos>
      <Cap at={0.5} out={6} t="Eerst het gemiddelde. Een gemiddelde pot plus een gemiddelde portie pindakaas..." />
      <Cap at={6.3} out={10.9} t="... geeft een gemiddelde volle pot. Zet de pijlen achter elkaar." />
      <Cap at={11.3} out={16.4} t="Dus $\mu_S = \mu_X + \mu_Y = 40 + 460 = 500$ g." />
      <Cap at={16.8} out={21.5} t={`Deze regel geldt altijd, ook als $${X}$ en $${Y}$ van elkaar afhangen.`} />
    </>
  );
};

/* ---------- 4. De valkuil ---------- */
const U = 60, A = [700, 620], Bp = [880, 620], Cp = [700, 380];
const ux = [-0.6, -0.8], nx = [0.8, -0.6]; // assen van het vierkant op de schuine zijde
const hypCell = (i, j) => [Bp[0] + (30 + 60 * i) * ux[0] + (30 + 60 * j) * nx[0], Bp[1] + (30 + 60 * i) * ux[1] + (30 + 60 * j) * nx[1]];
const legCells = [
  ...Array.from({length: 9}, (_, n) => ({c: C.blue, p: [A[0] + 30 + 60 * (n % 3), A[1] + 30 + 60 * Math.floor(n / 3)], t: 10.4 + n * 0.08})),
  ...Array.from({length: 16}, (_, n) => ({c: C.gold, p: [460 + 30 + 60 * (n % 4), 380 + 30 + 60 * Math.floor(n / 4)], t: 13 + n * 0.06})),
];
export const Step4 = () => {
  const s = useSec();
  const ang = (-126.87 * Math.PI) / 180;
  return (
    <>
      <Pos x={960} y={300}><Write at={0.5} d={1.4} out={8.6}><Tex m="\sigma_S = 3 + 4 = 7\ ?" size={96} /></Write></Pos>
      <Full>
        <Draw d="M720,220 L1200,380" at={5.2} dur={0.4} color={C.red} w={10} out={8.6} />
        <Draw d="M720,380 L1200,220" at={5.5} dur={0.4} color={C.red} w={10} out={8.6} />
        {s > 8.5 && (
          <>
            <Draw d={`M${A[0]},${A[1]} L${Bp[0]},${Bp[1]} L${Cp[0]},${Cp[1]} Z`} at={8.8} dur={1} w={4} />
            <Draw d={`M${A[0]},${A[1] - 24} h24 v24`} at={9.6} dur={0.3} w={3} />
            <Draw d={rr(A[0], A[1], 3 * U, 3 * U, 0)} at={10} dur={0.7} color={C.blue} w={4} />
            <Draw d={rr(460, 380, 4 * U, 4 * U, 0)} at={12.6} dur={0.7} color={C.gold} w={4} />
            <g transform={`translate(${Bp[0]},${Bp[1]}) rotate(-126.87)`}>
              <Draw d={rr(0, 0, 5 * U, 5 * U, 0)} at={16.6} dur={1} color={C.green} w={4} />
            </g>
            {legCells.map((c, n) => {
              const a = prog(s, c.t, 0.35);
              if (a <= 0) return null;
              const fly = prog(s, 18 + n * 0.12, 1.1);
              const [hx, hy] = hypCell(n % 5, Math.floor(n / 5));
              const x = lerp(c.p[0], hx, fly), y = lerp(c.p[1], hy, fly), r = lerp(0, -126.87, fly);
              return (
                <g key={n}>
                  {fly > 0 && <rect x={c.p[0] - 27} y={c.p[1] - 27} width={54} height={54} fill={c.c} fillOpacity={0.12} />}
                  <rect x={-27} y={-27} width={54} height={54} rx={4} fill={c.c} fillOpacity={0.55 * a} stroke={c.c} strokeWidth={2}
                    transform={`translate(${x},${y}) rotate(${r}) scale(${0.6 + 0.4 * a})`} />
                </g>
              );
            })}
          </>
        )}
      </Full>
      {s > 8.5 && (
        <>
          <Pos x={790} y={835}><Fade at={10.2}><Tex m="3" size={44} color={C.blue} /></Fade></Pos>
          <Pos x={425} y={500}><Fade at={12.8}><Tex m="4" size={44} color={C.gold} /></Fade></Pos>
          <Pos x={1300} y={300} a="l"><Write at={10.8} d={1}><Tex m="\sigma_X^2 = 3^2 = 9" size={54} color={C.blue} /></Write></Pos>
          <Pos x={1300} y={390} a="l"><Write at={13.4} d={1}><Tex m="\sigma_Y^2 = 4^2 = 16" size={54} color={C.gold} /></Write></Pos>
          <Pos x={1300} y={480} a="l"><Write at={22.4} d={1.2}><Tex m="\sigma_S^2 = 9 + 16 = 25" size={54} color={C.green} /></Write></Pos>
          <Pos x={1280} y={590} a="l"><Boxed at={27.8}><Write at={25} d={1.2}><Tex m="\sigma_S = \sqrt{25} = 5" size={60} /></Write></Boxed></Pos>
          <Pos x={1280} y={740} a="l"><Boxed at={32.2} color={C.yellow}><Write at={31} d={1.4}><Tex m="\sigma_S = \sqrt{\sigma_X^2 + \sigma_Y^2}" size={60} /></Write></Boxed></Pos>
        </>
      )}
      <Cap at={0.5} out={5} t="En de standaardafwijking? Je zou denken: $3 + 4 = 7$." />
      <Cap at={5.3} out={9.5} t="Maar dat klopt niet! Standaardafwijkingen mag je niet zomaar optellen." />
      <Cap at={9.8} out={16.3} t="Wat je wel mag optellen, zijn de kwadraten: de varianties $\sigma_X^2 = 9$ en $\sigma_Y^2 = 16$." />
      <Cap at={16.6} out={22.9} t="Samen precies $25$ hokjes: het vierkant op de schuine zijde. De stelling van Pythagoras!" />
      <Cap at={23.3} out={30.4} t="Dus $\sigma_S = \sqrt{25} = 5$ g. Minder dan $7$: afwijkingen van pot en pindakaas heffen elkaar deels op." />
      <Cap at={30.8} out={37.5} t="In het algemeen: $\sigma_S = \sqrt{\sigma_X^2 + \sigma_Y^2}$." />
    </>
  );
};

/* ---------- 5. Voorwaarde: onafhankelijk ---------- */
const PTS = Array.from({length: 130}, (_, i) => {
  const x = 40 + 3 * gauss('x' + i);
  return {x, yi: 460 + 4 * gauss('y' + i), yd: 500 - x};
});
const Plot = ({ox, at, dep, title, color, dotsAt, lineAt}) => {
  const s = useSec();
  const W = 600, H = 440, top = 300;
  const mx = (x) => ox + ((x - 30) / 20) * W, my = (y) => top + H - ((y - 446) / 28) * H;
  return (
    <>
      <Full>
        <Draw d={`M${ox},${top - 10} V${top + H} H${ox + W + 10}`} at={at} dur={0.8} color={C.grey} w={3} />
        {lineAt && <Draw d={`M${mx(30)},${my(470)} L${mx(50)},${my(450)}`} at={lineAt} dur={1} color={C.red} w={3} />}
        {PTS.map((p, i) => {
          const a = prog(s, dotsAt + (i / PTS.length) * 3.6, 0.3);
          if (a <= 0) return null;
          const y = dep ? p.yd : p.yi;
          if (p.x < 30 || p.x > 50 || y < 446 || y > 474) return null;
          return <circle key={i} cx={mx(p.x)} cy={my(y)} r={7 * a} fill={color} fillOpacity={0.8} />;
        })}
      </Full>
      <Pos x={ox + W / 2} y={top - 70}><Write at={at} d={0.8}><Rich t={title} size={44} color={color} /></Write></Pos>
      <Pos x={ox + W + 30} y={top + H + 2} a="l"><Fade at={at + 0.5}><Tex m={X} size={44} /></Fade></Pos>
      <Pos x={ox - 20} y={top - 30} a="r"><Fade at={at + 0.5}><Tex m={Y} size={44} /></Fade></Pos>
    </>
  );
};
export const Step5 = () => (
  <>
    <Plot ox={180} at={1} dotsAt={6.6} title="onafhankelijk" color={C.green} />
    <Plot ox={1120} at={13.8} dotsAt={14.4} lineAt={18.4} dep title="afhankelijk" color={C.red} />
    <Pos x={480} y={815}><Write at={10.6} d={1}><Tex m="\sigma_S = 5" size={50} color={C.green} /></Write></Pos>
    <Pos x={1420} y={815}><Write at={21.6} d={1.4}><Tex m="S = 500\ \text{altijd}\ \Rightarrow\ \sigma_S = 0" size={50} color={C.red} /></Write></Pos>
    <Pos x={1420} y={872}><Fade at={24}><Rich t="de wortelformule geldt hier niet" size={36} color={C.red} /></Fade></Pos>
    <Pos x={960} y={110}><Fade at={27.4}><Boxed at={27.8}><Tex m="\mu_S = \mu_X + \mu_Y \ \text{ geldt wel}" size={48} /></Boxed></Fade></Pos>
    <Cap at={0.5} out={6} t={`Voor de formule van $\\sigma_S$ geldt één voorwaarde: $${X}$ en $${Y}$ moeten onafhankelijk zijn.`} />
    <Cap at={6.3} out={13.4} t={`Hier klopt dat: de machine schept pindakaas zonder naar de pot te kijken. Elke stip is één pot.`} />
    <Cap at={13.8} out={20.9} t="Maar stel dat de machine bijvult tot de pot precies $500$ g weegt. Een zware pot krijgt dan minder pindakaas." />
    <Cap at={21.3} out={26.9} t={`Dan hangt $${Y}$ af van $${X}$: $S$ is altijd $500$, dus $\\sigma_S = 0$ en niet $5$.`} />
    <Cap at={27.3} out={31.5} t="Het gemiddelde optellen mag wel: die regel blijft altijd gelden." />
  </>
);

/* ---------- 6. Meer dan twee ---------- */
export const Step6 = () => (
  <>
    <Full>
      {[560, 800, 1040, 1280].map((x, i) => <Jar key={x} x={x} y={640} k={0.55} at={0.8 + i * 0.5} fillAt={1.4 + i * 0.5} label={false} />)}
    </Full>
    {[680, 920, 1160].map((x, i) => <Pos key={x} x={x} y={560}><Fade at={3.4 + i * 0.15}><Tex m="+" size={60} color={C.grey} /></Fade></Pos>)}
    <Pos x={920} y={700}><Fade at={4}><Tex m="\text{elke pot: }\mu = 500,\ \sigma = 5" size={42} color={C.grey} /></Fade></Pos>
    <Pos x={960} y={200}><Write at={6.6} d={1.6}><Tex m="\mu_S = 500 + 500 + 500 + 500 = 2000\ \text{g}" size={56} color={C.green} /></Write></Pos>
    <Pos x={960} y={300}><Write at={11.2} d={1.8}><Tex m="\sigma_S = \sqrt{25 + 25 + 25 + 25} = \sqrt{100} = 10\ \text{g}" size={56} color={C.green} /></Write></Pos>
    <Pos x={960} y={815}>
      <Fade at={16.6}><Boxed at={17.2}><Tex m="\mu_S = \mu_1 + \mu_2 + \dots + \mu_n \qquad \sigma_S = \sqrt{\sigma_1^2 + \sigma_2^2 + \dots + \sigma_n^2}" size={52} /></Boxed></Fade>
    </Pos>
    <Cap at={0.5} out={6.2} t="Werkt dit ook met meer dan twee variabelen? Neem een doos met $4$ volle potten." />
    <Cap at={6.6} out={10.8} t="De gemiddelden tel je op: $\mu_S = 2000$ g." />
    <Cap at={11.2} out={16.2} t="De varianties tel je op: $25 + 25 + 25 + 25 = 100$, dus $\sigma_S = \sqrt{100} = 10$ g." />
    <Cap at={16.6} out={25.5} t="Voor $n$ onafhankelijke variabelen: tel de gemiddelden op, en neem de wortel uit de som van de varianties." />
  </>
);

/* ---------- 7. Rekenvoorbeeld ---------- */
export const Step7 = () => {
  const s = useSec();
  const Xv = (v) => 160 + (v - 475) * 20, base = 780, yv = (v) => base - 380 * Math.exp(-(((v - 500) / 5) ** 2) / 2);
  let curve = '';
  for (let i = 0; i <= 120; i++) { const v = 475 + (i * 50) / 120; curve += (i ? 'L' : 'M') + Xv(v).toFixed(1) + ',' + yv(v).toFixed(1); }
  let shade = `M${Xv(475)},${base}`;
  for (let i = 0; i <= 40; i++) { const v = 475 + (i * 15) / 40; shade += `L${Xv(v).toFixed(1)},${yv(v).toFixed(1)}`; }
  shade += `L${Xv(490)},${base}Z`;
  const sw = prog(s, 23.2, 0.6);
  return (
    <>
      <Pos x={960} y={150} style={{textAlign: 'center'}}>
        <Write at={0.5} d={1.6}><Rich t="Een volle pot moet minstens $490$ g wegen." size={50} /></Write>
        <Write at={2.4} d={1.4}><Rich t="Hoeveel procent van de potten is te licht?" size={50} color={C.yellow} /></Write>
      </Pos>
      <Full>
        <Draw d={`M120,${base} H1200`} at={7.2} dur={0.8} color={C.grey} w={3} />
        <Draw d={[480, 490, 500, 510, 520].map((v) => `M${Xv(v)},${base - 10} V${base + 10}`).join('')} at={7.8} dur={0.5} color={C.grey} w={3} />
        <path d={shade} fill={C.red} fillOpacity={0.6 * prog(s, 12.6, 1)} />
        <Draw d={curve} at={8.2} dur={1.8} color={C.green} w={5} />
        <Draw d={`M${Xv(500)},${base} V${base - 380}`} at={9.6} dur={0.5} color={C.grey} w={2} dash="10 10" />
        <Draw d={`M330,600 L${Xv(486)},${base - 20}`} at={13.2} dur={0.5} color={C.red} w={3} />
        {s > 15.4 && (
          <g>
            <Draw d={rr(1300, 300, 440, 600, 36)} at={15.6} dur={1} color={C.grey} w={4} fill="#2b2b2b" fillOp={1} />
            <rect x={1324} y={326} width={392} height={330} rx={6} fill="#ffffff" opacity={prog(s, 16.4, 0.5)} />
            <rect x={1324} y={326} width={392} height={50} fill="#FFB734" opacity={prog(s, 16.6, 0.5)} />
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={r + '' + c} cx={1410 + c * 110} cy={730 + r * 52} r={16} fill="#555" opacity={prog(s, 16.8, 0.6)} />))}
          </g>
        )}
      </Full>
      {[480, 490, 500, 510, 520].map((v) => (
        <Pos key={v} x={Xv(v)} y={base + 40}><Fade at={8}><Tex m={String(v)} size={36} color={v === 490 ? C.red : C.grey} /></Fade></Pos>
      ))}
      <Pos x={1010} y={470} a="l"><Write at={10.4} d={0.8}><Tex m="\mu = 500" size={44} /></Write></Pos>
      <Pos x={1010} y={530} a="l"><Write at={11} d={0.8}><Tex m="\sigma = 5" size={44} /></Write></Pos>
      <Pos x={300} y={575}>
        <div style={{position: 'relative'}}>
          <div style={{opacity: 1 - sw}}><Write at={13.4} d={0.7}><Tex m="\text{opp} = \ ?" size={48} color={C.red} /></Write></div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: sw}}><Tex m="\text{opp} \approx 0{,}023" size={48} color={C.red} /></div>
        </div>
      </Pos>
      {s > 16.6 && (
        <>
          <Pos x={1520} y={351}><Fade at={16.8} dy={0}><span style={{fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 24, letterSpacing: 2, color: '#fff'}}>KANSREKENEN</span></Fade></Pos>
          <Pos x={1350} y={420} a="l"><Fade at={17.2}><span style={{fontFamily: 'Arial, sans-serif', fontSize: 26, color: '#555'}}>Normale verdeling</span></Fade></Pos>
          <Pos x={1350} y={480} a="l"><Fade at={18}><Tex m="\mu = 500" size={38} color="#111" /></Fade></Pos>
          <Pos x={1350} y={535} a="l"><Fade at={18.6}><Tex m="\sigma = 5" size={38} color="#111" /></Fade></Pos>
          <Pos x={1520} y={610}><Fade at={20}><div style={{background: '#fff3d6', border: '3px solid #FFB734', borderRadius: 8, padding: '6px 14px'}}><Tex m="P(X \le 490) = 0{,}02275" size={36} color="#111" /></div></Fade></Pos>
        </>
      )}
      <Pos x={660} y={290}><Fade at={24}><Boxed at={24.4} color={C.green}><Tex m="\approx 2{,}3\%\ \text{van de potten is te licht}" size={50} color={C.green} /></Boxed></Fade></Pos>
      <Cap at={0.5} out={6.8} t="Tijd voor een vraag. Een volle pot moet minstens $490$ g wegen. Hoeveel procent is te licht?" />
      <Cap at={7.2} out={12.2} t={`$${S}$ is normaal verdeeld met $\\mu = 500$ en $\\sigma = 5$. Schets de klokvorm.`} />
      <Cap at={12.6} out={15.2} t="Kleur het deel links van $490$: dat is de gevraagde kans." />
      <Cap at={15.6} out={22.7} t="Op de NumWorks: Kansrekenen, Normale verdeling, $\mu = 500$, $\sigma = 5$. Bereken $P(S \le 490)$." />
      <Cap at={23.1} out={28.8} t="$P(S \le 490) \approx 0{,}023$. Dus ongeveer $2{,}3\%$ van de potten is te licht." />
      <Cap at={29.2} out={33.6} t="Schrijf in je schrift eerst: $S$ is normaal verdeeld met $\mu = 500$ en $\sigma = 5$." />
    </>
  );
};

/* ---------- 8. Samenvatting ---------- */
export const Step8 = () => {
  const rules = [
    [<Rich t="De som van normaal verdeelde toevalsvariabelen is normaal verdeeld." size={44} />, ''],
    [<Tex m="\mu_S = \mu_X + \mu_Y" size={54} />, 'altijd'],
    [<Tex m="\sigma_S = \sqrt{\sigma_X^2 + \sigma_Y^2}" size={54} />, 'alleen als X en Y onafhankelijk zijn'],
    [<Tex m="\sigma_S = \sqrt{\sigma_1^2 + \dots + \sigma_n^2}" size={54} />, 'bij n onafhankelijke variabelen'],
  ];
  return (
    <>
      <Pos x={960} y={140}><Write at={0.5} d={1} out={17.6}><Tex m="\text{Samenvatting}" size={72} color={C.yellow} /></Write></Pos>
      {rules.map(([el, note], i) => (
        <Pos key={i} x={960} y={300 + i * 150}>
          <Fade at={2 + i * 3} out={17.6}>
            <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
              <Boxed at={2.3 + i * 3} color={C.grey}>{el}</Boxed>
              {note && <Rich t={note} size={38} color={C.grey} />}
            </div>
          </Fade>
        </Pos>
      ))}
      <Pos x={960} y={500}><Write at={18.4} d={1.4}><Tex m="\text{Nu zelf oefenen!}" size={96} color={C.green} /></Write></Pos>
      <Pos x={960} y={620}><Fade at={19.6}><Rich t="Onder de video: de uitwerking in je schrift en drie vragen." size={40} color={C.grey} /></Fade></Pos>
    </>
  );
};
