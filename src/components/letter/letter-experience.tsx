import { useEffect, useState } from "react";

import { AmbientScene } from "./ambient-scene";
import { EnvelopeScene } from "./envelope-scene";
import { IntroScene } from "./intro-scene";
import { LetterScene } from "./letter-scene";
import { MusicToggle } from "./music-toggle";
import { ReadingProgress } from "./reading-progress";

type ExperienceStage = "intro" | "envelope" | "letter";

export function LetterExperience() {
  const [stage, setStage] = useState<ExperienceStage>("intro");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage]);

  return (
    <div className="experience-shell">
      <AmbientScene />
      <MusicToggle />
      {stage === "letter" && <ReadingProgress />}
      <div className="scene-transition" key={stage}>
        {stage === "intro" && <IntroScene onOpen={() => setStage("envelope")} />}
        {stage === "envelope" && <EnvelopeScene onRead={() => setStage("letter")} />}
        {stage === "letter" && <LetterScene />}
      </div>
    </div>
  );
}
