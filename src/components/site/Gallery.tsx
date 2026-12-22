import { useState } from "react";
import { Expand } from "lucide-react";
import { photos, videos, type Photo } from "@/data/media";
import { Lightbox } from "./Lightbox";
import { Reveal, SectionHeading } from "./Reveal";
import { VideoPlayer } from "./VideoPlayer";

const photoList: Photo[] = [photos.aguerd, photos.akhomach];

function PhotoTile({ photo, onOpen, className }: { photo: Photo; onOpen: () => void; className: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Agrandir la photo : ${photo.title}`}
      className={`group relative block w-full overflow-hidden bg-card text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        className="size-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-linear-to-t from-background/85 via-transparent to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <span className="font-display text-xl text-foreground sm:text-2xl">{photo.title}</span>
        <span className="grid size-11 shrink-0 place-items-center border border-primary/60 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Expand className="size-4" />
        </span>
      </span>
    </button>
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="galerie" className="bg-background py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Galerie"
          title={
            <>
              L'œil, <span className="italic text-primary">puis la main.</span>
            </>
          }
        >
          <p>Photographies et vidéos tournées par BarberClub Agadir.</p>
        </SectionHeading>

        <div className="mt-20">
          <Reveal className="flex items-center gap-5">
            <h3 className="eyebrow">Photographies</h3>
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs tracking-[0.25em] text-muted-foreground">02</span>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-7">
              <PhotoTile photo={photos.aguerd} onOpen={() => setOpen(0)} className="aspect-[4/5] md:aspect-[5/6]" />
            </Reveal>
            <Reveal delay={0.15} className="md:col-span-5 md:mt-32">
              <PhotoTile photo={photos.akhomach} onOpen={() => setOpen(1)} className="aspect-[4/5] md:aspect-[3/4]" />
            </Reveal>
          </div>
        </div>

        <div className="mt-24 lg:mt-32">
          <Reveal className="flex items-center gap-5">
            <h3 className="eyebrow">Vidéos</h3>
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs tracking-[0.25em] text-muted-foreground">03</span>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {videos.map((video, i) => (
              <Reveal
                key={video.id}
                delay={i * 0.1}
                className={`mx-auto w-full max-w-sm sm:max-w-none ${i === 1 ? "lg:mt-20" : ""} ${i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:mt-8 lg:w-full" : ""}`}
              >
                <VideoPlayer video={video} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Lightbox photos={photoList} index={open} onChange={setOpen} />
    </section>
  );
}
