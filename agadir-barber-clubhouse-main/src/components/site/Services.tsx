import { services } from "@/data/services";
import { site } from "@/data/site";
import { Reveal, SectionHeading } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="bg-card py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Nos services"
            title={
              <>
                Le soin du <span className="italic text-primary">geste juste.</span>
              </>
            }
          />
          <Reveal delay={0.1} className="max-w-sm text-muted-foreground">
            <p>Six prestations, un même niveau d'exigence. Tarifs communiqués au salon ou sur WhatsApp.</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {services.map((service, i) => (
            <li key={service.name} className={i % 3 === 1 ? "lg:mt-16" : ""}>
              <Reveal delay={(i % 3) * 0.1}>
                <article className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-background">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={800}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-background/85 via-transparent to-transparent" />
                    <div className="absolute inset-4 border border-primary/0 transition-colors duration-700 group-hover:border-primary/50" />
                    <span className="absolute left-6 top-6 font-sans text-xs tracking-[0.25em] text-primary">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="mt-6 flex items-start gap-5">
                    <span className="mt-4 h-px w-8 shrink-0 bg-primary transition-all duration-500 group-hover:w-14" />
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl text-foreground sm:text-3xl">{service.name}</h3>
                      <p className="mt-3 text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-20 flex justify-center">
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-gold">
            Réserver sur WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
