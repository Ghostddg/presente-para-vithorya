import { useEffect, useState } from "react";
import { MailOpen } from "lucide-react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface EnvelopeSceneProps {
  onRead: () => void;
}

export function EnvelopeScene({ onRead }: EnvelopeSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const openTimer = window.setTimeout(() => setIsOpen(true), prefersReducedMotion ? 0 : 350);
    const readyTimer = window.setTimeout(() => setIsReady(true), prefersReducedMotion ? 0 : 2300);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(readyTimer);
    };
  }, [prefersReducedMotion]);

  return (
    <main className="scene envelope-scene">
      <div className="envelope-content">
        <p className="eyebrow">algumas palavras, só suas</p>
        <h1 className="envelope-title">Uma carta para você</h1>

        <div
          className={`envelope ${isOpen ? "is-open" : ""}`}
          data-testid="envelope"
          aria-hidden="true"
        >
          <div className="envelope-shadow" />
          <div className="envelope-back" />
          <div className="envelope-letter">
            <span className="preview-greeting">Oi, Vi.</span>
            <span className="preview-line preview-line-long" />
            <span className="preview-line" />
            <span className="preview-line preview-line-short" />
          </div>
          <div className="envelope-front" />
          <div className="envelope-fold envelope-fold-left" />
          <div className="envelope-fold envelope-fold-right" />
          <div className="envelope-flap" />
          <div className="wax-seal">
            <span>V</span>
          </div>
        </div>

        <div className="read-button-slot">
          {isReady && (
            <button type="button" className="primary-button read-button" onClick={onRead}>
              <MailOpen size={17} strokeWidth={1.5} />
              <span>Ler minha carta</span>
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
