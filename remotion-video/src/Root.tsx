import React from "react";
import { Composition } from "remotion";
import { AntigravityVideo } from "./AntigravityVideo";
import { ThumbnailIG } from "./ThumbnailIG";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./config/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AntigravitySurfaces"
        component={AntigravityVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThumbnailIG"
        component={ThumbnailIG}
        durationInFrames={1}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
