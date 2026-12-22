import { Instagram } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { Logo, TikTokIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.address}
              <br />
              <a href={site.phoneHref} className="hover:text-primary">
                {site.phoneDisplay}
              </a>
            </p>
          </div>
          <nav aria-label="Liens de pied de page">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-xs uppercase tracking-[0.22em] text-foreground/80 hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-3">
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-12 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary">
              <Instagram className="size-5" />
            </a>
            <a href={site.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="grid size-12 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary">
              <TikTokIcon className="size-5" />
            </a>
          </div>
        </div>
        <p className="mt-14 border-t border-border pt-8 text-xs tracking-[0.15em] text-muted-foreground">
          © {new Date().getFullYear()} BarberClub Agadir. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
