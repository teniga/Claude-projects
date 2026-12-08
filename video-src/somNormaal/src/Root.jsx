import React from 'react';
import {Composition} from 'remotion';
import TL from './timeline.json';
import {Video, TOTAL} from './Video';
export const Root = () => (
  <Composition id="SomNormaal" component={Video} durationInFrames={Math.round(TOTAL * TL.fps)} fps={TL.fps} width={1920} height={1080} />
);
