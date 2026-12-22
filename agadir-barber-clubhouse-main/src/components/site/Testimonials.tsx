import { ArrowUpRight, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { site } from "@/data/site";
import { Reveal, SectionHeading } from "./Reveal";

function Stars() {
  return (
    <span className="flex gap-1 text-primary" role="img" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-3.5 fill-current" />
      ))}
    </span>
  );
}

export function Testimonials() {
  return (
    <section id="avis" className="bg-card py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Avis de nos clients"
            title={
              <>
                Ils en parlent <span className="italic text-primary">mieux que nous.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="flex items-center gap-6">
            <p className="font-display text-7xl leading-none text-gold-gradient sm:text-8xl">
              {site.rating}
              <span className="text-2xl text-muted-foreground">/5</span>
            </p>
            <div>
              <Stars />
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Note globale communiquée
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="mt-16 columns-1 gap-6 md:columns-2 lg:mt-24 xl:columns-3">
          {testimonials.map((review, i) => (
            <li key={review.author} className="mb-6 break-inside-avoid">
              <Reveal delay={(i % 3) * 0.08}>
                <figure className="group border border-border bg-background p-8 transition-colors duration-500 hover:border-primary/60 sm:p-10">
                  <span aria-hidden="true" className="block font-display text-6xl leading-none text-primary/40">
                    “
                  </span>
                  <blockquote className="-mt-3 font-display text-xl leading-relaxed text-foreground">
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-6">
                    <span className="min-w-0 truncate text-sm font-medium uppercase tracking-[0.18em] text-foreground">
                      {review.author}
                    </span>
                    <Stars />
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-14 flex flex-col items-center gap-6 text-center">
          <a href={site.googleReviews} target="_blank" rel="noreferrer" className="btn-gold">
            Voir tous les avis Google
            <ArrowUpRight className="size-4" />
          </a>
          <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
            Traductions et adaptations de commentaires laissés par de vrais clients.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
