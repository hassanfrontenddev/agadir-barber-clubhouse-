import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, Star } from "lucide-react";
import { photos } from "@/data/media";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const photo = photos.aguerd;

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative grid min-h-svh grid-cols-1 overflow-hidden bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
    >
      <div className="relative z-10 flex flex-col justify-center px-5 pb-14 pt-32 sm:px-8 lg:px-12 lg:pb-20 xl:pl-[max(3rem,calc((100vw-1500px)/2+3rem))]">
        <motion.p
          className="eyebrow flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <span className="h-px w-10 bg-primary" />
          BarberClub Agadir — Men's Grooming
        </motion.p>

        <h1 className="mt-8 font-display text-[clamp(2.9rem,7.2vw,6.6rem)] leading-[1.02] text-foreground">
          <Line delay={0.15}>Votre style.</Line>
          <span className="italic text-gold-gradient">
            <Line delay={0.3}>Notre signature.</Line>
          </span>
        </h1>

        <motion.p
          className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease }}
        >
          Au cœur de Talborjt, un salon où chaque coupe se travaille avec précision, du premier
          coup de ciseaux à la dernière finition.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease }}
        >
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-gold">
            Prendre rendez-vous
          </a>
          <a href="#services" className="btn-ghost">
            Découvrir nos services
            <ArrowDownRight className="size-4" />
          </a>
        </motion.div>

        <motion.a
          href="#avis"
          className="mt-12 inline-flex w-fit items-center gap-4 border-t border-border pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <span className="font-display text-4xl text-foreground">
            {site.rating}
            <span className="text-lg text-muted-foreground">/5</span>
          </span>
          <span>
            <span className="flex gap-1 text-primary" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-3.5 fill-current" />
              ))}
            </span>
            <span className="mt-1.5 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Note des clients
            </span>
          </span>
        </motion.a>
      </div>

      <div className="relative min-h-[70svh] overflow-hidden lg:min-h-svh">
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
        >
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            style={{ y: imageY }}
            initial={{ scale: 1.18 }}
            animate={{ scale: 1.06 }}
            transition={{ duration: 2, delay: 0.2, ease }}
            className="size-full object-cover object-[50%_18%]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/10 to-background/40 lg:bg-linear-to-r lg:from-background lg:via-transparent lg:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/90 to-transparent" />
        <div className="pointer-events-none absolute inset-5 border border-primary/35 sm:inset-8" />

        <motion.figcaption
          className="absolute bottom-10 left-10 right-10 flex max-w-xs flex-col gap-2 border-l-2 border-primary bg-background/70 p-5 backdrop-blur-md sm:bottom-14 sm:left-14"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.9, delay: 1.2 },
            y: { duration: 6, delay: 1.2, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <span className="eyebrow">Moment BarberClub</span>
          <span className="font-display text-xl text-foreground">{photo.title}</span>
        </motion.figcaption>
      </div>
    </section>
  );
}
