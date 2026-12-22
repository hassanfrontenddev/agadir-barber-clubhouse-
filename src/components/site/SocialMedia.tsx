import { ArrowUpRight, Instagram } from "lucide-react";
import { site } from "@/data/site";
import { TikTokIcon } from "./icons";
import { Reveal } from "./Reveal";

const networks = [
  { name: "Instagram", handle: "@barberclubagadir", href: site.instagram, Icon: Instagram, line: "Coupes, finitions et coulisses du salon." },
  { name: "TikTok", handle: "@barberclub.agadir", href: site.tiktok, Icon: TikTokIcon, line: "Les transformations, en vidéo." },
];

export function SocialMedia() {
  return (
    <section id="reseaux" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow">Suivez-nous</p>
        </Reveal>
        <ul className="mt-8 border-t border-border">
          {networks.map(({ name, handle, href, Icon, line }, i) => (
            <li key={name}>
              <Reveal delay={i * 0.1}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${name} de BarberClub Agadir (${handle})`}
                  className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 overflow-hidden border-b border-border py-10 sm:py-14"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-700 ease-out group-hover:scale-y-100" />
                  <span className="relative flex min-w-0 flex-col gap-4 px-2 sm:flex-row sm:items-center sm:gap-10 sm:px-6">
                    <Icon className="size-9 shrink-0 text-primary transition-colors duration-500 group-hover:text-primary-foreground sm:size-12" />
                    <span className="min-w-0">
                      <span className="block font-display text-5xl text-foreground transition-colors duration-500 group-hover:text-primary-foreground sm:text-7xl lg:text-8xl">
                        {name}
                      </span>
                      <span className="mt-2 block truncate text-sm text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/80">
                        {handle} — {line}
                      </span>
                    </span>
                  </span>
                  <span className="relative mr-2 grid size-14 shrink-0 place-items-center border border-border text-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-primary-foreground group-hover:text-primary-foreground sm:mr-6 sm:size-20">
                    <ArrowUpRight className="size-6" />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
