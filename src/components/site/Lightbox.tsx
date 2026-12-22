import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/data/media";

type Props = {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export function Lightbox({ photos, index, onChange }: Props) {
  const photo = index === null ? undefined : photos[index];
  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + photos.length) % photos.length);
  };

  return (
    <Dialog.Root open={photo !== undefined} onOpenChange={(open) => !open && onChange(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="fixed inset-0 z-[61] flex flex-col items-center justify-center p-4 outline-hidden sm:p-10 data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0"
        >
          {photo ? (
            <>
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="max-h-[80svh] w-auto max-w-full object-contain shadow-deep"
              />
              <Dialog.Title className="mt-5 font-display text-xl text-foreground">
                {photo.title}
              </Dialog.Title>
              <p className="mt-1 text-xs tracking-[0.25em] text-muted-foreground">
                {(index ?? 0) + 1} / {photos.length}
              </p>
            </>
          ) : null}

          <Dialog.Close
            aria-label="Fermer"
            className="absolute right-4 top-4 grid size-12 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary sm:right-8 sm:top-8"
          >
            <X className="size-5" />
          </Dialog.Close>
          {photos.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Photo précédente"
                className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-border bg-background/60 text-foreground transition-colors hover:border-primary hover:text-primary sm:left-8"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Photo suivante"
                className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-border bg-background/60 text-foreground transition-colors hover:border-primary hover:text-primary sm:right-8"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
