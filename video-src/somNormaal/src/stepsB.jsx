import React from 'react';
import {C, useSec, prog, lerp, Tex, Rich, Pos, Write, Fade, Boxed, Cap, Draw, Arrow, Full} from './lib';
import {TitleCard, Bun, NumWorks, NormalPlot, RuleSlide} from './comps';

const GRID = Array.from({length: 9}, (_, i) => [360 + (i % 3) * 190, 330 + Math.floor(i / 3) * 170]);

/* 1. Het probleem */
export const B1 = () => {
  const s = useSec();
  return (
    <>
      <TitleCard title="Steekproef van lengte n" />
      {s > 5 && (
        <>
          <Full>{GRID.map(([x, y], i) => <Bun key={i} x={x} y={y} at={5.8 + i * 0.35} seed={'b' + i} />)}</Full>
          {GRID.map(([x, y], i) => (
            <Pos key={i} x={x} y={y + 72}><Fade at={6.4 + i * 0.35}><Tex m={`X_{${i + 1}}`} size={34} color={C.blue} /></Fade></Pos>
          ))}
          <Pos x={1200} y={360} a="l"><Write at={11.4} d={0.8}><Rich t="één bol:" size={44} color={C.grey} /></Write></Pos>
          <Pos x={1200} y={440} a="l"><Write at={12.2} d={1.2}><Tex m="\mu_X = 60\ \text{g},\quad \sigma_X = 4\ \text{g}" size={52} /></Write></Pos>
          <Pos x={1150} y={620} a="l"><Write at={17.6} d={1.6}><Tex m="S = X_1 + X_2 + \dots + X_9" size={56} color={C.green} /></Write></Pos>
        </>
      )}
      <Cap at={5.6} out={10.9} t="Een bakker verkoopt krentenbollen in zakken van $9$ stuks." />
      <Cap at={11.2} out={17} t="Het gewicht $X$ van één bol is normaal verdeeld met $\mu_X = 60$ g en $\sigma_X = 4$ g." />
      <Cap at={17.3} out={25.5} t="Het totale gewicht van een zak is $S = X_1 + X_2 + \dots + X_9$. Elke $X_i$ heeft dezelfde verdeling als $X$." />
    </>
  );
};

/* 2. Het gemiddelde */
export const B2 = () => {
  const x0 = 240, w = 160;
  return (
    <>
      <Pos x={960} y={240}><Write at={0.8} d={1.6}><Tex m="\mu_S = \mu_X + \mu_X + \dots + \mu_X" size={64} /></Write></Pos>
      <Pos x={960} y={340}><Write at={6.4} d={1.4}><Tex m="= 9 \cdot \mu_X = 9 \cdot 60 = 540\ \text{g}" size={64} color={C.green} /></Write></Pos>
      <Full>
        {Array.from({length: 9}, (_, i) => (
          <Draw key={i} d={`M${x0 + i * w + 4},600 h${w - 8} v60 h${-(w - 8)} Z`} at={1.6 + i * 0.4} dur={0.4} color={C.blue} w={3} fill={C.blue} fillOp={0.3} />
        ))}
        <Draw d={`M${x0},700 v14 H${x0 + 9 * w} v-14`} at={7} dur={0.8} color={C.green} w={4} />
      </Full>
      {Array.from({length: 9}, (_, i) => (
        <Pos key={i} x={x0 + i * w + w / 2} y={630}><Fade at={1.9 + i * 0.4}><Tex m="60" size={36} /></Fade></Pos>
      ))}
      <Pos x={960} y={760}><Fade at={7.6}><Tex m="540" size={44} color={C.green} /></Fade></Pos>
      <Pos x={960} y={450}><Fade at={12.4}><Boxed at={12.8}><Tex m="\mu_S = n \cdot \mu_X" size={60} /></Boxed></Fade></Pos>
      <Cap at={0.5} out={6} t="Het gemiddelde is eenvoudig: tel $9$ keer het gemiddelde van één bol op." />
      <Cap at={6.3} out={12} t="$\mu_S = 9 \cdot 60 = 540$ g." />
      <Cap at={12.3} out={17.5} t="Algemeen: bij $n$ stuks is $\mu_S = n \cdot \mu_X$." />
    </>
  );
};

/* 3. De standaardafwijking */
export const B3 = () => (
  <>
    <Pos x={180} y={230} a="l"><Write at={0.8} d={1.8}><Tex m="\sigma_S = \sqrt{\sigma_X^2 + \sigma_X^2 + \dots + \sigma_X^2}" size={62} /></Write></Pos>
    <Pos x={330} y={345} a="l"><Write at={6.2} d={1.2}><Tex m="= \sqrt{9 \cdot \sigma_X^2}" size={62} /></Write></Pos>
    <Pos x={330} y={455} a="l"><Write at={11.8} d={1.6}><Tex m="= \sqrt{9} \cdot \sqrt{\sigma_X^2} = \sqrt{9} \cdot \sigma_X" size={62} /></Write></Pos>
    <Pos x={330} y={565} a="l"><Write at={17.7} d={1.2}><Tex m="= 3 \cdot 4 = 12\ \text{g}" size={66} color={C.green} /></Write></Pos>
    <Pos x={1520} y={420}><Fade at={12.4}><Boxed at={12.6} color={C.grey}><Tex m="\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}" size={46} /></Boxed></Fade></Pos>
    <Pos x={960} y={730}><Fade at={23.4}><Tex m="\text{niet}\quad 9 \cdot 4 = 36" size={56} color={C.red} /></Fade></Pos>
    <Full><Draw d="M1010,735 H1240" at={24.4} dur={0.4} color={C.red} w={6} /></Full>
    <Cap at={0.5} out={5.8} t="Voor de standaardafwijking tel je de varianties op: $9$ keer $\sigma_X^2$." />
    <Cap at={6} out={11.4} t="Onder de wortel staat dus $9 \cdot \sigma_X^2$." />
    <Cap at={11.7} out={17.3} t="De wortel uit een product mag je splitsen: $\sqrt{9 \cdot \sigma_X^2} = \sqrt{9} \cdot \sigma_X$." />
    <Cap at={17.6} out={23} t="Dus $\sigma_S = 3 \cdot 4 = 12$ g." />
    <Cap at={23.3} out={29.5} t="Let op: niet $9 \cdot 4 = 36$. De spreiding van het totaal groeit maar met $\sqrt{9} = 3$." />
  </>
);

/* 4. De wortel-n-wet */
export const B4 = () => (
  <>
    <RuleSlide intro="Bij een steekproef van lengte $n$ uit een normaal verdeelde $X$ is $S = X_1 + \dots + X_n$ normaal verdeeld met"
      formula="\mu_S = n \cdot \mu_X \qquad \sigma_S = \sqrt{n} \cdot \sigma_X" name="de wortel-$n$-wet voor de som" />
    <Cap at={0.5} out={8.2} t="Dit geldt voor elke steekproef van $n$ onafhankelijke stuks uit dezelfde normale verdeling." />
    <Cap at={8.5} out={17.5} t="Het totaal is normaal verdeeld met $\mu_S = n \cdot \mu_X$ en $\sigma_S = \sqrt{n} \cdot \sigma_X$." />
  </>
);

/* 5. Waarom de wortel? */
const DEV = [3, -5, 2, 6, -1, -4, 1, -2, 3];
export const B5 = () => {
  const s = useSec();
  const gx = (n) => 200 + (n / 36) * 800, gy = (v) => 760 - (v / 150) * 480;
  let lin = '', sq = '';
  for (let i = 0; i <= 72; i++) { const n = i / 2; lin += (i ? 'L' : 'M') + gx(n).toFixed(1) + ',' + gy(4 * n).toFixed(1); sq += (i ? 'L' : 'M') + gx(n).toFixed(1) + ',' + gy(4 * Math.sqrt(n)).toFixed(1); }
  const sum = DEV.reduce((a, b) => a + b, 0);
  return (
    <>
      <Full>
        <Draw d={`M200,250 V760 H1030`} at={0.6} dur={0.8} color={C.grey} w={3} />
        <Draw d={[9, 18, 27, 36].map((n) => `M${gx(n)},752 V768`).join('')} at={1.2} dur={0.4} color={C.grey} w={3} />
        <Draw d={lin} at={3} dur={1.6} color={C.red} w={4} dash="14 10" />
        <Draw d={sq} at={6.8} dur={1.8} color={C.green} w={5} />
        <Draw d={`M${gx(9)},760 V${gy(36)}`} at={10.6} dur={0.6} color={C.grey} w={2} dash="6 8" />
        <circle cx={gx(9)} cy={gy(36)} r={9 * prog(s, 11, 0.3)} fill={C.red} />
        <circle cx={gx(9)} cy={gy(12)} r={9 * prog(s, 11.3, 0.3)} fill={C.green} />
        <Draw d="M1200,560 H1820" at={14.8} dur={0.6} color={C.grey} w={2} />
        {DEV.map((d, i) => {
          const p = prog(s, 15.2 + i * 0.3, 0.4), x = 1230 + i * 66, hgt = d * 24 * p;
          return <rect key={i} x={x} y={d > 0 ? 560 - hgt : 560} width={44} height={Math.abs(hgt)} fill={d > 0 ? C.blue : C.gold} fillOpacity={0.8} />;
        })}
      </Full>
      {[9, 18, 27, 36].map((n, i) => <Pos key={n} x={gx(n)} y={800}><Fade at={1.3 + i * 0.1}><Tex m={String(n)} size={32} color={C.grey} /></Fade></Pos>)}
      <Pos x={1050} y={800} a="l"><Fade at={1.6}><Tex m="n" size={38} color={C.grey} /></Fade></Pos>
      <Pos x={210} y={225} a="l"><Fade at={1.4}><Tex m="\text{spreiding van } S\ (\text{g})" size={32} color={C.grey} /></Fade></Pos>
      <Pos x={gx(32)} y={gy(128) - 40}><Write at={4.4} d={0.8}><Tex m="n \cdot \sigma_X" size={40} color={C.red} /></Write></Pos>
      <Pos x={gx(32)} y={gy(4 * Math.sqrt(32)) - 40}><Write at={8.4} d={0.8}><Tex m="\sqrt{n} \cdot \sigma_X" size={40} color={C.green} /></Write></Pos>
      <Pos x={gx(9) + 20} y={gy(36)} a="l"><Fade at={11.2}><Tex m="36" size={36} color={C.red} /></Fade></Pos>
      <Pos x={gx(9) + 20} y={gy(12) - 4} a="l"><Fade at={11.5}><Tex m="12" size={36} color={C.green} /></Fade></Pos>
      <Pos x={1510} y={300}><Fade at={14.8}><Rich t="afwijking per bol (g)" size={36} color={C.grey} /></Fade></Pos>
      {DEV.map((d, i) => <Pos key={i} x={1252 + i * 66} y={d > 0 ? 560 - d * 24 - 26 : 560 - d * 24 + 26}><Fade at={15.5 + i * 0.3}><Tex m={(d > 0 ? '+' : '') + d} size={28} /></Fade></Pos>)}
      <Pos x={1510} y={780}><Write at={19.6} d={1.2}><Tex m={`\\text{samen: } +${sum}\\ \\text{g}`} size={50} color={C.green} /></Write></Pos>
      <Cap at={0.5} out={6.3} t="Waarom groeit de spreiding met $\sqrt{n}$ en niet met $n$?" />
      <Cap at={6.6} out={14.4} t="Bij $9$ bollen zou je met $9 \cdot 4 = 36$ g rekenen, maar het is maar $12$ g." />
      <Cap at={14.7} out={22} t="De afwijkingen heffen elkaar deels op: de ene bol is te zwaar, de andere te licht." />
      <Cap at={22.3} out={29.5} t="Het totaal is daardoor relatief steeds nauwkeuriger naarmate $n$ groter wordt." />
    </>
  );
};

/* 6. Voorbeeld: de lift */
export const B6 = () => {
  const s = useSec();
  const sw = prog(s, 26, 0.6);
  return (
    <>
      <Pos x={960} y={200} style={{textAlign: 'center'}}>
        <Write at={0.5} d={1.6}><Rich t="Een lift mag maximaal $1350$ kg vervoeren. Er stappen $16$ personen in." size={46} /></Write>
        <Write at={2.4} d={1.6}><Rich t="Het gewicht van één persoon is normaal verdeeld met $\mu = 80$ kg en $\sigma = 12$ kg." size={46} /></Write>
        <Write at={4.4} d={1.2}><Rich t="Hoe groot is de kans op overbelasting?" size={46} color={C.yellow} /></Write>
      </Pos>
      <Pos x={110} y={380} a="l"><Write at={7.4} d={1.2}><Tex m="S = \text{totaal gewicht (kg)}" size={46} /></Write></Pos>
      <Pos x={110} y={460} a="l"><Write at={9.6} d={1.2}><Tex m="\mu_S = 16 \cdot 80 = 1280" size={46} /></Write></Pos>
      <Pos x={110} y={540} a="l"><Write at={11.6} d={1.2}><Tex m="\sigma_S = \sqrt{16} \cdot 12 = 48" size={46} /></Write></Pos>
      <Pos x={110} y={640} a="l"><Write at={26.2} d={1.2}><Tex m="P(S \ge 1350) \approx 0{,}072" size={50} color={C.green} /></Write></Pos>
      <NormalPlot x0={780} x1={1360} v0={1120} v1={1440} base={760} h={290} mu={1280} sd={48} at={13.6} shade={[1350, 1440]} shadeAt={17} ticks={[1200, 1280, 1350]} mark={1350} />
      <Pos x={1250} y={560}>
        <div style={{position: 'relative'}}>
          <div style={{opacity: 1 - sw}}><Fade at={17.4}><Tex m="\text{opp} = \ ?" size={42} color={C.red} /></Fade></div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: sw}}><Tex m="\approx 0{,}072" size={42} color={C.red} /></div>
        </div>
      </Pos>
      <NumWorks at={19.2} mu="1280" sigma="48" res="P(X \ge 1350) = 0{,}07237" resAt={23.4} />
      <Pos x={110} y={740} a="l"><Fade at={27.2}><Boxed at={27.6} color={C.green}><Rich t="ruim $7\%$ kans op overbelasting" size={44} color={C.green} /></Boxed></Fade></Pos>
      <Cap at={0.5} out={7} t="Tot slot een voorbeeld: een lift met $16$ personen. Mag dat?" />
      <Cap at={7.3} out={13.3} t="Met de wortel-$n$-wet: $\mu_S = 16 \cdot 80 = 1280$ en $\sigma_S = \sqrt{16} \cdot 12 = 48$." />
      <Cap at={13.6} out={18.9} t="$S$ is normaal verdeeld. Schets de klokvorm en kleur het deel rechts van $1350$." />
      <Cap at={19.2} out={25.7} t="Op de NumWorks: Kansrekenen, Normale verdeling, $\mu = 1280$, $\sigma = 48$. Bereken $P(S \ge 1350)$." />
      <Cap at={26} out={31} t="De kans op overbelasting is ongeveer $0{,}072$, dus ruim $7\%$." />
      <Cap at={31.3} out={35.5} t="Test jezelf met de vragen onder de video." />
    </>
  );
};
