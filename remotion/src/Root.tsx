import React from "react";
import { Composition } from "remotion";
import { TutPalera1n, TutDopamine, TFPS, DUR_P, DUR_D } from "./tut/Tut";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TutPalera1n" component={TutPalera1n} width={1920} height={1080} fps={TFPS} durationInFrames={Math.round(DUR_P * TFPS)} />
    <Composition id="TutDopamine" component={TutDopamine} width={1920} height={1080} fps={TFPS} durationInFrames={Math.round(DUR_D * TFPS)} />
  </>
);
