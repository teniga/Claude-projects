import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, useVideoConfig, delayRender, continueRender} from 'remotion';
import 'katex/dist/katex.min.css';
import {C, SERIF, useSec, prog, Write} from './lib';

export const totalOf = (TL) => TL.steps.reduce((s, st) => s + st.dur, 0);
const startsOf = (TL) => TL.steps.reduce((a, st, i) => (a.push(i ? a[i - 1] + TL.steps[i - 1].dur : 0), a), []);

const Wrap = ({TL, i, children}) => {
  const s = useSec();
  const st = TL.steps[i];
  const o = Math.min(prog(s, 0, 0.5), 1 - prog(s, st.dur - 0.6, 0.6));
  return (
    <AbsoluteFill style={{opacity: o}}>
      {children}
      <div style={{position: 'absolute', left: 64, top: 40, display: 'flex', alignItems: 'baseline', gap: 18}}>
        <Write at={i === 0 ? 5.4 : 0.3} d={0.8}>
          <span style={{fontFamily: SERIF, fontSize: 34}}>
            <span style={{color: C.yellow}}>{i + 1}</span>
            <span style={{color: C.grey, marginLeft: 16}}>{st.title}</span>
          </span>
        </Write>
      </div>
    </AbsoluteFill>
  );
};

// maakt een video uit een tijdlijn en een rij scènes
export const makeVideo = (TL, STEPS) => () => {
  const {fps} = useVideoConfig();
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['40px KaTeX_Main', 'italic 40px KaTeX_Math', '40px KaTeX_Size1', '40px KaTeX_Size2'].map((f) => document.fonts.load(f)))
      .then(() => document.fonts.ready).then(() => continueRender(h));
  }, [h]);
  const starts = startsOf(TL);
  return (
    <AbsoluteFill style={{background: C.bg, color: C.white}}>
      {STEPS.map((Comp, i) => (
        <Sequence key={i} from={Math.round(starts[i] * fps)} durationInFrames={Math.round(TL.steps[i].dur * fps)}>
          <Wrap TL={TL} i={i}><Comp /></Wrap>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
