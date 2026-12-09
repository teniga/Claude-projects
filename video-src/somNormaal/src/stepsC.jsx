import React from 'react';
import {C, useSec, prog, lerp, Tex, Rich, Pos, Write, Fade, Boxed, Cap, Draw, Full, gauss} from './lib';
import {TitleCard, Bun, NumWorks, NormalPlot, RuleSlide} from './comps';

const GRID = Array.from({length: 9}, (_, i) => [330 + (i % 3) * 190, 320 + Math.floor(i / 3) * 170]);
const W1 = [58, 63, 61, 55, 66, 60, 59, 64, 57]; // som 543
const W2 = [61, 57, 59, 62, 54, 60, 58, 56, 63]; // som 530

/* 1. Het idee */
export const C1 = () => {
  const s = useSec();
  const sw = prog(s, 16.8, 0.8);
  return (
    <>
      <TitleCard title="Het steekproefgemiddelde" />
      {s > 5 && (
        <>
          <Full>{GRID.map(([x, y], i) => <Bun key={i} x={x} y={y} at={5.8 + i * 0.3} seed={'c' + i} />)}</Full>
          {GRID.map(([x, y], i) => (
            <Pos key={i} x={x} y={y + 74}>
              <div style={{position: 'relative'}}>
                <div style={{opacity: 1 - sw}}><Fade at={8.6 + i * 0.25}><Tex m={`${W1[i]}`} size={36} color={C.blue} /></Fade></div>
                <div style={{position: 'absolute', left: 0, top: 0, opacity: sw}}><Tex m={`${W2[i]}`} size={36} color={C.blue} /></div>
              </div>
            </Pos>
          ))}
          <Pos x={1180} y={360} a="l"><Write at={11.6} d={1.4}><Tex m="\frac{543}{9} \approx 60{,}3\ \text{g}" size={60} /></Write></Pos>
          <Pos x={1180} y={490} a="l"><Write at={17.2} d={1.4}><Tex m="\frac{530}{9} \approx 58{,}9\ \text{g}" size={60} /></Write></Pos>
          <Pos x={1180} y={680} a="l"><Fade at={21.8}><Boxed at={22.2}><Tex m="\bar{X} = \frac{S}{9}" size={70} color={C.green} /></Boxed></Fade></Pos>
        </>
      )}
      <Cap at={5.6} out={11} t="We nemen weer een zak met $9$ krentenbollen. Wat is het gemiddelde gewicht per bol?" />
      <Cap at={11.3} out={16.5} t="Tel alle gewichten op en deel door $9$: $543 / 9 \approx 60{,}3$ g." />
      <Cap at={16.8} out={21.3} t="Een andere zak geeft een ander gemiddelde: $530 / 9 \approx 58{,}9$ g." />
      <Cap at={21.6} out={25.7} t="Het steekproefgemiddelde $\bar{X} = S / 9$ is dus ook een toevalsvariabele." />
    </>
  );
};

/* 2. Het gemiddelde */
export const C2 = () => (
  <>
    <Pos x={960} y={330}><Write at={1} d={2}><Tex m="\mu_{\bar X} = \frac{\mu_S}{9} = \frac{9 \cdot \mu_X}{9} = \mu_X" size={76} /></Write></Pos>
    <Pos x={960} y={480}><Write at={7.4} d={1.2}><Tex m="\mu_{\bar X} = \frac{540}{9} = 60\ \text{g}" size={66} color={C.green} /></Write></Pos>
    <Pos x={960} y={640}><Fade at={12.6}><Boxed at={13}><Tex m="\mu_{\bar X} = \mu_X" size={64} /></Boxed></Fade></Pos>
    <Cap at={0.5} out={7} t="Het gemiddelde van $\bar X$: deel $\mu_S$ door $9$." />
    <Cap at={7.3} out={12.2} t="$\mu_{\bar X} = 540 / 9 = 60$ g: precies het gemiddelde van één bol." />
    <Cap at={12.5} out={17.5} t="Logisch: per bol is een zak gemiddeld niet zwaarder of lichter dan één losse bol." />
  </>
);

/* 3. De standaardafwijking */
export const C3 = () => (
  <>
    <Pos x={150} y={300} a="l"><Write at={1} d={2}><Tex m="\sigma_{\bar X} = \frac{\sigma_S}{9} = \frac{\sqrt{9} \cdot \sigma_X}{9} = \frac{\sigma_X}{\sqrt{9}}" size={70} /></Write></Pos>
    <Pos x={1530} y={300}><Fade at={7.2}><Boxed at={7.4} color={C.grey}><Tex m="\frac{\sqrt{9}}{9} = \frac{\sqrt{9}}{\sqrt{9} \cdot \sqrt{9}} = \frac{1}{\sqrt{9}}" size={44} /></Boxed></Fade></Pos>
    <Pos x={420} y={470} a="l"><Write at={12.2} d={1.2}><Tex m="= \frac{4}{3} \approx 1{,}33\ \text{g}" size={70} color={C.green} /></Write></Pos>
    <Full>
      <Draw d="M560,650 H1160" at={18.2} dur={1} color={C.blue} w={22} />
      <Draw d="M560,740 H760" at={19.4} dur={0.6} color={C.green} w={22} />
    </Full>
    <Pos x={530} y={650} a="r"><Fade at={18.2}><Tex m="\sigma_X = 4" size={44} color={C.blue} /></Fade></Pos>
    <Pos x={530} y={740} a="r"><Fade at={19.4}><Tex m="\sigma_{\bar X} \approx 1{,}33" size={44} color={C.green} /></Fade></Pos>
    <Cap at={0.5} out={6.8} t="En de standaardafwijking? Deel $\sigma_S = \sqrt{9} \cdot \sigma_X$ door $9$." />
    <Cap at={7.1} out={11.8} t="Omdat $9 = \sqrt{9} \cdot \sqrt{9}$, houd je $\sigma_X / \sqrt{9}$ over." />
    <Cap at={12.1} out={17.8} t="$\sigma_{\bar X} = 4 / 3 \approx 1{,}33$ g." />
    <Cap at={18.1} out={25.5} t="Het gemiddelde van $9$ bollen schommelt dus veel minder dan het gewicht van één bol." />
  </>
);

/* 4. Simulatie */
const SINGLE = Array.from({length: 45}, (_, i) => 60 + 4 * gauss('s' + i));
const MEANS = Array.from({length: 45}, (_, i) => 60 + (4 / 3) * gauss('m' + i));
export const C4 = () => {
  const s = useSec();
  const X = (v) => 260 + ((v - 44) / 32) * 1400, base = 700;
  let sd = 4 / 3;
  sd = lerp(sd, 2, prog(s, 17, 1.5));
  sd = lerp(sd, 1, prog(s, 20, 1.5));
  sd = lerp(sd, 2 / 3, prog(s, 23, 1.5));
  const n = s < 18.2 ? 9 : s < 21.2 ? 4 : s < 24.2 ? 16 : 36;
  const sdTxt = {9: '1{,}33', 4: '2', 16: '1', 36: '0{,}67'}[n];
  const bell = (sig, h) => { let d = ''; for (let i = 0; i <= 160; i++) { const v = 44 + (32 * i) / 160; d += (i ? 'L' : 'M') + X(v).toFixed(1) + ',' + (base - h * Math.exp(-(((v - 60) / sig) ** 2) / 2)).toFixed(1); } return d; };
  const hX = 66;
  return (
    <>
      <Full>
        <Draw d={`M230,${base} H1700`} at={0.5} dur={0.8} color={C.grey} w={3} />
        <Draw d={[48, 52, 56, 60, 64, 68, 72].map((v) => `M${X(v)},${base - 10} V${base + 10}`).join('')} at={1} dur={0.5} color={C.grey} w={3} />
        {SINGLE.map((v, i) => <circle key={'s' + i} cx={X(v)} cy={785} r={8 * prog(s, 1.8 + i * 0.09, 0.3)} fill={C.blue} fillOpacity={0.75} />)}
        {MEANS.map((v, i) => <circle key={'m' + i} cx={X(v)} cy={830} r={8 * prog(s, 8.6 + i * 0.09, 0.3)} fill={C.green} fillOpacity={0.85} />)}
        <Draw d={bell(4, hX)} at={6.2} dur={1.4} color={C.blue} w={4} />
        {s > 12.8 && <path d={bell(sd, (hX * 4) / sd)} fill="none" stroke={C.green} strokeWidth={5} opacity={prog(s, 12.8, 0.8)} />}
      </Full>
      {[48, 52, 56, 60, 64, 68, 72].map((v) => <Pos key={v} x={X(v)} y={base + 38}><Fade at={1.1}><Tex m={String(v)} size={30} color={C.grey} /></Fade></Pos>)}
      <Pos x={1720} y={785} a="l"><Fade at={2}><Tex m="X" size={40} color={C.blue} /></Fade></Pos>
      <Pos x={1720} y={830} a="l"><Fade at={8.8}><Tex m="\bar X" size={40} color={C.green} /></Fade></Pos>
      <Pos x={1300} y={300} a="l"><Fade at={13.4}><Tex m={`n = ${n}`} size={60} color={C.yellow} /></Fade></Pos>
      <Pos x={1300} y={390} a="l"><Fade at={13.8}><Tex m={`\\sigma_{\\bar X} = \\frac{4}{\\sqrt{${n}}} ${n === 4 || n === 16 ? '=' : '\\approx'} ${sdTxt}`} size={52} color={C.green} /></Fade></Pos>
      <Cap at={0.5} out={6.3} t="Elke blauwe stip is het gewicht van één losse bol: die liggen ver uit elkaar." />
      <Cap at={6.6} out={13.2} t="Elke groene stip is het gemiddelde van een zak met $9$ bollen: die liggen veel dichter bij $60$." />
      <Cap at={13.5} out={22.8} t="Hoe groter de steekproef, hoe smaller de klokvorm van $\bar X$." />
      <Cap at={23.1} out={31.5} t="Bij $n = 36$ is $\sigma_{\bar X} = 4 / \sqrt{36} \approx 0{,}67$ g: het gemiddelde ligt bijna vast." />
    </>
  );
};

/* 5. De wortel-n-wet */
export const C5 = () => (
  <>
    <RuleSlide intro="Bij steekproeflengte $n$ uit een normaal verdeelde $X$ is het steekproefgemiddelde $\bar X$ normaal verdeeld met"
      formula="\mu_{\bar X} = \mu_X \qquad \sigma_{\bar X} = \frac{\sigma_X}{\sqrt{n}}" name="de wortel-$n$-wet voor het steekproefgemiddelde"
      extra={<Pos x={960} y={780}><Fade at={9.6}><Tex m="\text{som: } \sigma_S = \sqrt{n} \cdot \sigma_X \qquad\quad \text{gemiddelde: } \sigma_{\bar X} = \frac{\sigma_X}{\sqrt{n}}" size={46} color={C.grey} /></Fade></Pos>} />
    <Cap at={0.5} out={9} t="Dit is de wortel-$n$-wet voor het steekproefgemiddelde." />
    <Cap at={9.3} out={17.5} t="Vergelijk: bij de som vermenigvuldig je met $\sqrt{n}$, bij het gemiddelde deel je door $\sqrt{n}$." />
  </>
);

/* 6. Voorbeeld: flesjes */
export const C6 = () => {
  const s = useSec();
  const sw = prog(s, 26, 0.6);
  return (
    <>
      <Pos x={960} y={200} style={{textAlign: 'center'}}>
        <Write at={0.5} d={1.6}><Rich t="Een machine vult flesjes met frisdrank: $\mu = 330$ ml en $\sigma = 6$ ml." size={46} /></Write>
        <Write at={2.4} d={1.6}><Rich t="Een controleur meet de inhoud van $36$ flesjes." size={46} /></Write>
        <Write at={4.4} d={1.4}><Rich t="Hoe groot is de kans dat het gemiddelde hoogstens $329$ ml is?" size={46} color={C.yellow} /></Write>
      </Pos>
      <Pos x={110} y={380} a="l"><Write at={7.4} d={1.2}><Tex m="\bar X = \text{gemiddelde inhoud (ml)}" size={46} /></Write></Pos>
      <Pos x={110} y={460} a="l"><Write at={9.6} d={1}><Tex m="\mu_{\bar X} = 330" size={46} /></Write></Pos>
      <Pos x={110} y={550} a="l"><Write at={11.4} d={1.2}><Tex m="\sigma_{\bar X} = \frac{6}{\sqrt{36}} = 1" size={46} /></Write></Pos>
      <Pos x={110} y={660} a="l"><Write at={26.2} d={1.2}><Tex m="P(\bar X \le 329) \approx 0{,}159" size={50} color={C.green} /></Write></Pos>
      <NormalPlot x0={800} x1={1360} v0={326.5} v1={333.5} base={760} h={290} mu={330} sd={1} at={13.6} shade={[326.5, 329]} shadeAt={17} ticks={[328, 329, 330, 332]} mark={329} />
      <Pos x={900} y={560}>
        <div style={{position: 'relative'}}>
          <div style={{opacity: 1 - sw}}><Fade at={17.4}><Tex m="\text{opp} = \ ?" size={42} color={C.red} /></Fade></div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: sw}}><Tex m="\approx 0{,}159" size={42} color={C.red} /></div>
        </div>
      </Pos>
      <NumWorks at={19.2} mu="330" sigma="1" res="P(X \le 329) = 0{,}1587" resAt={23.4} />
      <Pos x={110} y={760} a="l"><Fade at={27.2}><Boxed at={27.6} color={C.green}><Rich t="ongeveer $16\%$ kans" size={44} color={C.green} /></Boxed></Fade></Pos>
      <Cap at={0.5} out={7} t="Tot slot een voorbeeld: een controle van $36$ flesjes frisdrank." />
      <Cap at={7.3} out={13.3} t="Met de wortel-$n$-wet: $\mu_{\bar X} = 330$ en $\sigma_{\bar X} = 6 / \sqrt{36} = 1$." />
      <Cap at={13.6} out={18.9} t="$\bar X$ is normaal verdeeld. Schets de klokvorm en kleur het deel links van $329$." />
      <Cap at={19.2} out={25.7} t="Op de NumWorks: Kansrekenen, Normale verdeling, $\mu = 330$, $\sigma = 1$. Bereken $P(\bar X \le 329)$." />
      <Cap at={26} out={31} t="De kans is ongeveer $0{,}159$, dus ongeveer $16\%$." />
      <Cap at={31.3} out={33.5} t="Test jezelf met de vragen onder de video." />
    </>
  );
};
