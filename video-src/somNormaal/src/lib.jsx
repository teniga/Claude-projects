import React, {useMemo} from 'react';
import {useCurrentFrame, useVideoConfig, interpolate, Easing, random} from 'remotion';
import katex from 'katex';

// Kleuren in de stijl van 3Blue1Brown / Manim
export const C = {
  bg: '#000000', white: '#FFFFFF', grey: '#888888', dim: '#444444',
  blue: '#58C4DD', gold: '#F0AC5F', green: '#83C167', red: '#FC6255',
  yellow: '#FFFF00', teal: '#5CD0B3',
};
export const SERIF = 'KaTeX_Main, "Latin Modern Roman", Georgia, serif';

export const useSec = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};
const smooth = Easing.inOut(Easing.cubic);
export const prog = (s, at, d = 1, ease = smooth) =>
  interpolate(s, [at, at + Math.max(d, 0.001)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const lerp = (a, b, p) => a + (b - a) * p;

// LaTeX met KaTeX
export const Tex = ({m, size = 56, color = C.white, style}) => {
  const html = useMemo(() => katex.renderToString(m, {throwOnError: false}), [m]);
  return <span style={{fontSize: size, color, whiteSpace: 'nowrap', ...style}} dangerouslySetInnerHTML={{__html: html}} />;
};
// tekst met $...$ voor formules
export const Rich = ({t, size = 46, color = C.white}) => {
  const parts = t.split(/\$([^$]+)\$/g);
  return (
    <span style={{fontFamily: SERIF, fontSize: size, color, lineHeight: 1.35}}>
      {parts.map((p, i) => (i % 2 ? <Tex key={i} m={p} size={size * 1.02} color={color} /> : <span key={i}>{p}</span>))}
    </span>
  );
};

// plaatsing: midden (c), links (l) of rechts (r) op (x, y)
export const Pos = ({x, y, a = 'c', children, style}) => {
  const tx = a === 'c' ? '-50%' : a === 'r' ? '-100%' : '0';
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx},-50%)`, width: 'max-content', ...style}}>{children}</div>;
};

// "Write": van links naar rechts verschijnen, zoals in Manim
export const Write = ({at, d = 1, out, children, style}) => {
  const s = useSec();
  const p = prog(s, at, d, Easing.inOut(Easing.quad));
  if (p <= 0) return null;
  const o = out != null ? 1 - prog(s, out, 0.5) : 1;
  if (o <= 0) return null;
  const x = p * 118 - 18;
  const m = `linear-gradient(90deg, #000 ${x}%, transparent ${x + 18}%)`;
  return <div style={{WebkitMaskImage: m, maskImage: m, opacity: o, ...style}}>{children}</div>;
};
export const Fade = ({at, d = 0.6, out, dy = 24, children, style}) => {
  const s = useSec();
  const p = prog(s, at, d);
  if (p <= 0) return null;
  const o = out != null ? 1 - prog(s, out, 0.5) : 1;
  if (o <= 0) return null;
  return <div style={{opacity: p * o, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};
// omkaderen (SurroundingRectangle)
export const Boxed = ({at, d = 0.8, color = C.yellow, pad = 22, children, out}) => {
  const s = useSec();
  const p = prog(s, at, d);
  const o = out != null ? 1 - prog(s, out, 0.5) : 1;
  return (
    <div style={{position: 'relative', padding: `${pad * 0.6}px ${pad}px`}}>
      {children}
      {p > 0 && (
        <svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', opacity: o}}>
          <rect x="0" y="0" width="100%" height="100%" rx="10" fill="none" stroke={color} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - p} />
        </svg>
      )}
    </div>
  );
};
// ondertitel onderaan
export const Cap = ({at, out, t}) => (
  <Pos x={960} y={968} style={{width: 1640, textAlign: 'center'}}>
    <Fade at={at} out={out} d={0.5} dy={14}>
      <Rich t={t} size={44} />
    </Fade>
  </Pos>
);

// SVG: een lijn tekenen (Create) met optionele vulling achteraf
export const Draw = ({d, at, dur = 1, color = C.white, w = 4, fill, fillOp = 0.35, out, dash}) => {
  const s = useSec();
  const p = prog(s, at, dur);
  if (p <= 0) return null;
  const o = out != null ? 1 - prog(s, out, 0.5) : 1;
  if (o <= 0) return null;
  const fo = fill ? prog(s, at + dur * 0.7, 0.7) * fillOp : 0;
  return (
    <g opacity={o}>
      {fill && <path d={d} fill={fill} fillOpacity={fo} stroke="none" />}
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
        pathLength={dash ? undefined : 1} strokeDasharray={dash || 1} strokeDashoffset={dash ? 0 : 1 - p}
        opacity={dash ? p : 1} />
    </g>
  );
};
// pijl die groeit
export const Arrow = ({x1, y1, x2, y2, at, dur = 1, color = C.white, w = 6, out}) => {
  const s = useSec();
  const p = prog(s, at, dur);
  if (p <= 0) return null;
  const o = out != null ? 1 - prog(s, out, 0.5) : 1;
  const ex = lerp(x1, x2, p), ey = lerp(y1, y2, p);
  const a = Math.atan2(y2 - y1, x2 - x1), h = 22;
  const pt = (da) => `${ex - h * Math.cos(a + da)},${ey - h * Math.sin(a + da)}`;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={ex - Math.cos(a) * h * 0.6} y2={ey - Math.sin(a) * h * 0.6} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${ex},${ey} ${pt(0.45)} ${pt(-0.45)}`} fill={color} />
    </g>
  );
};
export const Full = ({children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>{children}</svg>
);

// normale kromme als punten
export const bellPts = (cx, base, hw, h, n = 90) => {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const z = -3.5 + (7 * i) / n;
    pts.push([cx + (z / 3.5) * hw, base - h * Math.exp(-(z * z) / 2)]);
  }
  return pts;
};
export const toPath = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
export const toArea = (pts, base) => toPath(pts) + `L${pts[pts.length - 1][0].toFixed(1)},${base}L${pts[0][0].toFixed(1)},${base}Z`;
export const rr = (x, y, w, h, r) =>
  `M${x + r},${y}H${x + w - r}A${r},${r} 0 0 1 ${x + w},${y + r}V${y + h - r}A${r},${r} 0 0 1 ${x + w - r},${y + h}H${x + r}A${r},${r} 0 0 1 ${x},${y + h - r}V${y + r}A${r},${r} 0 0 1 ${x + r},${y}Z`;

// normaal verdeelde trekking met vaste zaadjes (elke render hetzelfde)
export const gauss = (seed) => {
  const u = Math.max(1e-9, random(seed + 'a')), v = random(seed + 'b');
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
