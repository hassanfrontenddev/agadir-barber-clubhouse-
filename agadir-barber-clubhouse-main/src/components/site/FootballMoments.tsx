import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { photos } from "@/data/media";
import { Reveal, SectionHeading } from "./Reveal";

export function FootballMoments() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const down = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id="rencontres" className="relative overflow-hidden bg-card py-24 sm:py-32 lg:py-44">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-0 select-none whitespace-nowrap font-display text-[22vw] italic leading-none text-foreground/[0.03]"
      >
        Rencontres
      </span>

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:px-12">
        <div>
          <SectionHeading
            eyebrow="Moments football"
            title={
              <>
                Des rencontres <span className="italic text-primary">qui marquent.</span>
              </>
            }
          >
            <p>
              Certains rendez-vous restent en mémoire. Nayef Aguerd, Ilias Akhomach, Ismael Saibari :
              des moments simples, partagés autour d'une coupe et d'un sourire.
            </p>
          </SectionHeading>
          <Reveal delay={0.15}>
            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
              <div>
                <dt className="eyebrow">Photographie</dt>
                <dd className="mt-3 font-display text-2xl text-foreground">Nayef Aguerd</dd>
              </div>
              <div>
                <dt className="eyebrow">Photographie</dt>
                <dd className="mt-3 font-display text-2xl text-foreground">Ilias Akhomach</dd>
              </div>
            </dl>
            <a href="#galerie" className="btn-ghost mt-10">
              Voir les vidéos
            </a>
            <p className="mt-8 max-w-sm text-xs leading-relaxed text-muted-foreground">
              Souvenirs personnels du salon. Ils ne constituent ni un partenariat ni un parrainage
              officiel.
            </p>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-12 items-start">
          <motion.figure
            style={{ y: up }}
            className="relative col-span-8 aspect-[4/5] overflow-hidden shadow-deep"
          >
            <img
              src={photos.akhomach.src}
              alt={photos.akhomach.alt}
              width={photos.akhomach.width}
              height={photos.akhomach.height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top"
            />
            <figcaption className="absolute bottom-0 left-0 bg-background/80 px-5 py-3 text-xs uppercase tracking-[0.25em] text-primary backdrop-blur-sm">
              Ilias Akhomach
            </figcaption>
          </motion.figure>
          <motion.figure
            style={{ y: down }}
            className="relative col-span-7 col-start-6 -mt-[38%] aspect-[4/5] overflow-hidden border-8 border-card shadow-deep"
          >
            <img
              src={photos.aguerd.src}
              alt={photos.aguerd.alt}
              width={photos.aguerd.width}
              height={photos.aguerd.height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top"
            />
            <figcaption className="absolute bottom-0 left-0 bg-background/80 px-5 py-3 text-xs uppercase tracking-[0.25em] text-primary backdrop-blur-sm">
              Nayef Aguerd
            </figcaption>
          </motion.figure>
          <span aria-hidden="true" className="absolute -left-4 top-10 hidden h-40 w-px bg-primary lg:block" />
        </div>
      </div>
    </section>
  );
}
