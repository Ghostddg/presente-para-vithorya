import { ArrowRight } from "lucide-react";

interface IntroSceneProps {
  onOpen: () => void;
}

export function IntroScene({ onOpen }: IntroSceneProps) {
  return (
    <main className="scene intro-scene">
      <div className="intro-content">
        <div className="delicate-mark" aria-hidden="true">
          <span />
          <svg viewBox="0 0 32 32" role="presentation">
            <path d="M16 3v26M3 16h26M7 7l18 18M25 7L7 25" />
            <circle cx="16" cy="16" r="3" />
          </svg>
          <span />
        </div>
        <p className="eyebrow">um bilhete para vithorya</p>
        <h1>Vi, preparei uma coisinha pra você.</h1>
        <p className="intro-description">
          Não é nada grandioso, só algumas palavras que eu queria compartilhar.
        </p>
        <button type="button" className="primary-button" onClick={onOpen}>
          <span>Abrir</span>
          <ArrowRight size={17} strokeWidth={1.5} />
        </button>
      </div>
      <p className="scene-footnote">feito com calma, para ser lido sem pressa</p>
    </main>
  );
}
