import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/data/media";

const PLAY_EVENT = "barberclub:video-play";

/** Native browser controls provide playback, sound, seeking and fullscreen support. */
export function VideoPlayer({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Starting one video pauses the others.
  useEffect(() => {
    const onOtherPlay = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== video.id) ref.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(PLAY_EVENT, onOtherPlay);
  }, [video.id]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.muted = false;
      void el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  };

  return (
    <figure className="group relative aspect-[9/16] overflow-hidden bg-card" data-testid={`video-${video.id}`}>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        preload="metadata"
        controls
        playsInline
        aria-label={video.title}
        className="size-full object-cover"
        onPlay={() => {
          setPlaying(true);
          window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: video.id }));
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />

      {!playing ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={`Lire la vidéo : ${video.title}`}
          className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-primary bg-background/65 text-primary backdrop-blur-sm transition-all duration-500 hover:scale-110 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Play className="ml-1 size-7 fill-current" />
        </button>
      ) : null}

      <figcaption className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-background/85 to-transparent p-5">
        <p className="font-display text-xl text-foreground">{video.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{video.caption}</p>
      </figcaption>
    </figure>
  );
}
