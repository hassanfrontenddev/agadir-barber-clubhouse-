import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/data/site";
import { WhatsAppIcon } from "./icons";
import { Reveal, SectionHeading } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-card py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <div>
          <SectionHeading
            eyebrow="Nous trouver"
            title={
              <>
                Passez <span className="italic text-primary">nous voir.</span>
              </>
            }
          >
            <p>Réservez par WhatsApp ou par téléphone, on vous confirme le créneau directement.</p>
          </SectionHeading>

          <Reveal delay={0.1}>
            <dl className="mt-12 divide-y divide-border border-y border-border">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
                <MapPin className="mt-1 size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className="eyebrow">Adresse</dt>
                  <dd className="mt-2 text-lg text-foreground">
                    {site.name}
                    <br />
                    {site.address}
                    <span className="mt-1 block text-sm text-muted-foreground">Quartier {site.district}</span>
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
                <Phone className="mt-1 size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className="eyebrow">Téléphone</dt>
                  <dd className="mt-2">
                    <a href={site.phoneHref} className="font-display text-3xl text-foreground transition-colors hover:text-primary">
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
                <Clock className="mt-1 size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className="eyebrow">Horaires</dt>
                  <dd className="mt-2 space-y-2">
                    {site.hours.map((slot) => (
                      <p key={slot.days} className="flex justify-between gap-6 text-lg text-foreground">
                        <span>{slot.days}</span>
                        <span className="text-muted-foreground">{slot.time}</span>
                      </p>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-gold">
                <WhatsAppIcon className="size-4" />
                Réserver sur WhatsApp
              </a>
              <a href={site.phoneHref} className="btn-ghost">
                <Phone className="size-4" />
                Appeler
              </a>
              <a href={site.directions} target="_blank" rel="noreferrer" className="btn-ghost">
                <Navigation className="size-4" />
                Itinéraire
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative min-h-[420px] lg:min-h-full">
          <div className="absolute inset-0 overflow-hidden border border-border">
            <iframe
              title="Plan d'accès à BarberClub Agadir"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0 grayscale invert-[0.92] contrast-[0.9]"
            />
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3 size-24 border-b border-r border-primary" />
        </Reveal>
      </div>
    </section>
  );
}
