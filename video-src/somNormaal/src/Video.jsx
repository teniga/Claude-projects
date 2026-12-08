import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, useVideoConfig, delayRender, continueRender} from 'remotion';
import 'katex/dist/katex.min.css';
import TL from './timeline.json';
import {C, SERIF, useSec, prog, Write} from './lib';
import {Step1, Step2, Step3, Step4, Step5, Step6, Step7, Step8} from './steps';

const STEPS = [Step1, Step2, Step3, Step4, Step5, Step6, Step7, Step8];
export const starts = TL.steps.reduce((a, st, i) => (a.push(i ? a[i - 1] + TL.steps[i - 1].dur : 0), a), []);
export const TOTAL = TL.steps.reduce((s, st) => s + st.dur, 0);

const Wrap = ({dur, i, children}) => {
  const s = useSec();
  const o = Math.min(prog(s, 0, 0.5), 1 - prog(s, dur - 0.6, 0.6));
  const st = TL.steps[i];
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

export const Video = () => {
  const {fps} = useVideoConfig();
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(['40px KaTeX_Main', 'italic 40px KaTeX_Math', '40px KaTeX_Size1', '40px KaTeX_Size2'].map((f) => document.fonts.load(f)))
      .then(() => document.fonts.ready).then(() => continueRender(h));
  }, [h]);
  return (
    <AbsoluteFill style={{background: C.bg, color: C.white}}>
      {STEPS.map((Comp, i) => (
        <Sequence key={i} from={Math.round(starts[i] * fps)} durationInFrames={Math.round(TL.steps[i].dur * fps)}>
          <Wrap dur={TL.steps[i].dur} i={i}><Comp /></Wrap>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
