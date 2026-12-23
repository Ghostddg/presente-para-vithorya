import { Heart, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { letterParagraphs } from "./letter-content";

const celebrationPieces = Array.from({ length: 16 }, (_, index) => ({
  angle: `${index * 22.5}deg`,
  distance: `${78 + (index % 4) * 22}px`,
  delay: `${(index % 5) * 45}ms`,
}));

export function LetterScene() {
  const [isSaved, setIsSaved] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const celebrationTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (celebrationTimer.current !== null) window.clearTimeout(celebrationTimer.current);
    };
  }, []);

  function saveAffection() {
    setIsSaved(true);
    setIsCelebrating(true);

    if (celebrationTimer.current !== null) window.clearTimeout(celebrationTimer.current);
    celebrationTimer.current = window.setTimeout(() => setIsCelebrating(false), 2400);
  }

  return (
    <main className="scene letter-scene">
      <header className="letter-header">
        <span>para vithorya</span>
        <span aria-hidden="true">✦</span>
        <span>uma carta</span>
      </header>

      <article className="paper-sheet">
        <div className="paper-ornament" aria-hidden="true">
          <span />
          <i>✦</i>
          <span />
        </div>
        <h1>Oi, Vi.</h1>
        <div className="letter-body">
          {letterParagraphs.map((paragraph, index) => (
            <p
              key={paragraph}
              className={index === letterParagraphs.length - 1 ? "letter-emphasis" : undefined}
            >
              {paragraph}
            </p>
          ))}
        </div>
        <footer className="letter-signature">
          <p>Com carinho,</p>
          <p>Alguém que gostaria de te conhecer melhor.</p>
        </footer>
        <div className="paper-corner" aria-hidden="true" />
      </article>

      <section className="closing-section" aria-labelledby="closing-title">
        <div className="closing-flourish" aria-hidden="true">
          <span />
          <Heart size={17} strokeWidth={1.2} />
          <span />
        </div>
        <h2 id="closing-title">
          Às vezes, conhecer alguém já é uma experiência bonita por si só.
          <em>O resto a gente deixa acontecer naturalmente.</em>
        </h2>
        <div className="keepsake-wrap">
          <button type="button" className="keepsake-button" onClick={saveAffection}>
            {isSaved ? "Carinho guardado ♡" : "Guardar esse carinho ♡"}
          </button>
          {isCelebrating && (
            <div className="keepsake-celebration" aria-hidden="true">
              {celebrationPieces.map((piece, index) => (
                <span
                  className="keepsake-particle"
                  key={piece.angle}
                  style={
                    {
                      "--particle-angle": piece.angle,
                      "--particle-distance": piece.distance,
                      "--particle-delay": piece.delay,
                    } as CSSProperties
                  }
                >
                  {index % 3 === 0 ? (
                    <Sparkles size={13} />
                  ) : (
                    <Heart size={11} fill="currentColor" />
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
        <p className="saved-message" role="status" aria-live="polite">
          {isSaved ? "Que este cantinho guarde só a parte bonita deste momento." : ""}
        </p>
      </section>
    </main>
  );
}
