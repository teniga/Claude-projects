import React from 'react';
import {random} from 'remotion';
import {C, SERIF, useSec, prog, Tex, Rich, Pos, Write, Fade, Boxed, Draw, Full, rr} from './lib';

/* titelkaart (eerste 5 seconden) */
export const TitleCard = ({title}) => (
  <>
    <Pos x={960} y={450} style={{textAlign: 'center'}}>
      <Write at={0.3} d={1.4} out={4.3}><div style={{fontFamily: SERIF, fontSize: 92, color: C.white}}>{title}</div></Write>
    </Pos>
    <Full><Draw d="M560,540 H1360" at={1.5} dur={1} color={C.yellow} w={4} out={4.3} /></Full>
    <Pos x={960} y={600}><Fade at={1.9} out={4.3}><Rich t="Wiskunde A · 5 vwo · Hoofdstuk 11" size={40} color={C.grey} /></Fade></Pos>
  </>
);

/* krentenbol */
export const Bun = ({x, y, r = 58, at, seed = 'b'}) => {
  const s = useSec();
  const d = `M${x - r},${y} a${r},${r * 0.78} 0 1,0 ${2 * r},0 a${r},${r * 0.78} 0 1,0 ${-2 * r},0`;
  const ro = prog(s, at + 0.6, 0.5);
  return (
    <g>
      <Draw d={d} at={at} dur={0.7} color={C.gold} w={4} fill={C.gold} fillOp={0.4} />
      {[0, 1, 2, 3, 4].map((k) => {
        const a = random(seed + k) * Math.PI * 2, rad = r * 0.55 * Math.sqrt(random(seed + 'r' + k));
        return <ellipse key={k} cx={x + Math.cos(a) * rad} cy={y + Math.sin(a) * rad * 0.7} rx={6} ry={4} fill="#5a3418" opacity={ro} />;
      })}
    </g>
  );
};

/* NumWorks-scherm (Kansrekenen, normale verdeling) */
export const NumWorks = ({at, mu, sigma, res, resAt, x = 1420, y = 300}) => {
  const s = useSec();
  if (s < at) return null;
  const W = 420, H = 600;
  return (
    <>
      <Full>
        <Draw d={rr(x, y, W, H, 36)} at={at} dur={1} color={C.grey} w={4} fill="#2b2b2b" fillOp={1} />
        <rect x={x + 22} y={y + 24} width={W - 44} height={330} rx={6} fill="#fff" opacity={prog(s, at + 0.8, 0.5)} />
        <rect x={x + 22} y={y + 24} width={W - 44} height={50} fill="#FFB734" opacity={prog(s, at + 1, 0.5)} />
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={r + '' + c} cx={x + 105 + c * 105} cy={y + 430 + r * 52} r={16} fill="#555" opacity={prog(s, at + 1.2, 0.6)} />))}
      </Full>
      <Pos x={x + W / 2} y={y + 49}><Fade at={at + 1.1} dy={0}><span style={{fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 24, letterSpacing: 2, color: '#fff'}}>KANSREKENEN</span></Fade></Pos>
      <Pos x={x + 44} y={y + 118} a="l"><Fade at={at + 1.5}><span style={{fontFamily: 'Arial, sans-serif', fontSize: 26, color: '#555'}}>Normale verdeling</span></Fade></Pos>
      <Pos x={x + 44} y={y + 178} a="l"><Fade at={at + 2.2}><Tex m={`\\mu = ${mu}`} size={38} color="#111" /></Fade></Pos>
      <Pos x={x + 44} y={y + 232} a="l"><Fade at={at + 2.8}><Tex m={`\\sigma = ${sigma}`} size={38} color="#111" /></Fade></Pos>
      <Pos x={x + W / 2} y={y + 306}><Fade at={resAt}><div style={{background: '#fff3d6', border: '3px solid #FFB734', borderRadius: 8, padding: '6px 14px'}}><Tex m={res} size={28} color="#111" /></div></Fade></Pos>
    </>
  );
};

/* normale kromme met gekleurd gebied */
export const NormalPlot = ({x0, x1, v0, v1, base, h, mu, sd, at, shade, shadeAt, ticks, mark, color = C.green}) => {
  const s = useSec();
  const X = (v) => x0 + ((v - v0) / (v1 - v0)) * (x1 - x0);
  const Y = (v) => base - h * Math.exp(-(((v - mu) / sd) ** 2) / 2);
  let curve = '';
  for (let i = 0; i <= 140; i++) { const v = v0 + ((v1 - v0) * i) / 140; curve += (i ? 'L' : 'M') + X(v).toFixed(1) + ',' + Y(v).toFixed(1); }
  let sh = '';
  if (shade) {
    const [a, b] = shade;
    sh = `M${X(a)},${base}`;
    for (let i = 0; i <= 60; i++) { const v = a + ((b - a) * i) / 60; sh += `L${X(v).toFixed(1)},${Y(v).toFixed(1)}`; }
    sh += `L${X(b)},${base}Z`;
  }
  return (
    <>
      <Full>
        <Draw d={`M${x0 - 30},${base} H${x1 + 30}`} at={at} dur={0.8} color={C.grey} w={3} />
        <Draw d={ticks.map((v) => `M${X(v)},${base - 10} V${base + 10}`).join('')} at={at + 0.5} dur={0.5} color={C.grey} w={3} />
        {shade && <path d={sh} fill={C.red} fillOpacity={0.6 * prog(s, shadeAt, 1)} />}
        <Draw d={curve} at={at + 0.9} dur={1.8} color={color} w={5} />
        <Draw d={`M${X(mu)},${base} V${base - h}`} at={at + 2.3} dur={0.5} color={C.grey} w={2} dash="10 10" />
      </Full>
      {ticks.map((v) => (
        <Pos key={v} x={X(v)} y={base + 40}><Fade at={at + 0.7}><Tex m={String(v).replace('.', '{,}')} size={34} color={v === mark ? C.red : C.grey} /></Fade></Pos>
      ))}
    </>
  );
};

/* regelkaart voor de wortel-n-wet */
export const RuleSlide = ({intro, formula, name, extra}) => (
  <>
    <Pos x={960} y={300} style={{width: 1500, textAlign: 'center'}}><Write at={0.6} d={2}><Rich t={intro} size={48} /></Write></Pos>
    <Pos x={960} y={470}><Fade at={3}><Boxed at={3.4}><Tex m={formula} size={84} /></Boxed></Fade></Pos>
    <Pos x={960} y={630}><Write at={5.5} d={1.2}><Rich t={name} size={46} color={C.yellow} /></Write></Pos>
    {extra}
  </>
);
