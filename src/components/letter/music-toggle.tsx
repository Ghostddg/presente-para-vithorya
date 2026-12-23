import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      setHasError(false);
      audio.volume = 0.3;
      await audio.play();
    } catch {
      setHasError(true);
    }
  }

  return (
    <div className="music-control">
      <audio
        ref={audioRef}
        src="/audio/carta-vithorya.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      />
      <button
        type="button"
        className="music-button"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Desativar música" : "Ativar música"}
        aria-pressed={isPlaying}
        title={isPlaying ? "Desativar música" : "Ouvir uma música suave"}
      >
        {isPlaying ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span className="music-label">{isPlaying ? "Som ligado" : "Ouvir música"}</span>
        <span className={`sound-indicator ${isPlaying ? "is-playing" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      {hasError && (
        <p className="music-error" role="alert">
          A música não pôde ser carregada. Você ainda pode ler a carta com calma.
        </p>
      )}
    </div>
  );
}
