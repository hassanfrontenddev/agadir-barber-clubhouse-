import { useEffect, useState } from "react";
import { Instagram, Menu } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks, site } from "@/data/site";
import { Logo, TikTokIcon } from "./icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/85 py-3 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="#accueil" aria-label="BarberClub Agadir, retour en haut de page">
          <Logo />
        </a>

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-[0.72rem] uppercase tracking-[0.22em] text-foreground/80 transition-colors hover:text-primary"
                >
                  {link.label}
                  <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-1 md:flex">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de BarberClub Agadir"
              className="p-2 text-foreground/75 transition-colors hover:text-primary"
            >
              <Instagram className="size-[18px]" />
            </a>
            <a
              href={site.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok de BarberClub Agadir"
              className="p-2 text-foreground/75 transition-colors hover:text-primary"
            >
              <TikTokIcon className="size-[18px]" />
            </a>
          </div>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn-gold hidden px-5 py-3 text-[0.68rem] sm:inline-flex"
          >
            Rendez-vous
          </a>

          <Sheet>
            <SheetTrigger
              aria-label="Ouvrir le menu"
              className="grid size-11 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary xl:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full flex-col border-l border-border bg-background p-8 sm:max-w-md"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <nav aria-label="Navigation mobile" className="mt-12">
                <ul className="space-y-1">
                  {navLinks.map((link, i) => (
                    <li key={link.href} className="border-b border-border">
                      <SheetClose asChild>
                        <a
                          href={link.href}
                          className="flex items-baseline gap-4 py-4 font-display text-3xl text-foreground transition-colors hover:text-primary"
                        >
                          <span className="font-sans text-xs tracking-[0.2em] text-primary">
                            0{i + 1}
                          </span>
                          {link.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto space-y-5 pt-10">
                <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-gold w-full">
                  Prendre rendez-vous
                </a>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <a href={site.phoneHref} className="hover:text-primary">
                    {site.phoneDisplay}
                  </a>
                  <div className="flex gap-2">
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="p-2 hover:text-primary"
                    >
                      <Instagram className="size-5" />
                    </a>
                    <a
                      href={site.tiktok}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="TikTok"
                      className="p-2 hover:text-primary"
                    >
                      <TikTokIcon className="size-5" />
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
