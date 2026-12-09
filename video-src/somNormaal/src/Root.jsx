import React from 'react';
import {Composition} from 'remotion';
import {makeVideo, totalOf} from './Video';
import TLA from './timeline.json';
import TLB from './timelineB.json';
import TLC from './timelineC.json';
import * as A from './steps';
import * as B from './stepsB';
import * as Cc from './stepsC';

const VA = makeVideo(TLA, [A.Step1, A.Step2, A.Step3, A.Step4, A.Step5, A.Step6, A.Step7, A.Step8]);
const VB = makeVideo(TLB, [B.B1, B.B2, B.B3, B.B4, B.B5, B.B6]);
const VC = makeVideo(TLC, [Cc.C1, Cc.C2, Cc.C3, Cc.C4, Cc.C5, Cc.C6]);
const comp = (id, V, TL) => <Composition id={id} component={V} durationInFrames={Math.round(totalOf(TL) * TL.fps)} fps={TL.fps} width={1920} height={1080} />;
export const Root = () => (
  <>
    {comp('SomNormaal', VA, TLA)}
    {comp('WortelNSom', VB, TLB)}
    {comp('WortelNGemiddelde', VC, TLC)}
  </>
);
