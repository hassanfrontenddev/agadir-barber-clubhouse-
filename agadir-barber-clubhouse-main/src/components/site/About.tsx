import { Reveal, SectionHeading } from "./Reveal";

const values = [
  { title: "Expertise", text: "Des gestes sûrs, appris et répétés jusqu'à devenir naturels." },
  { title: "Précision", text: "Chaque ligne, chaque fondu, chaque contour est vérifié." },
  { title: "Style", text: "Une coupe qui vous ressemble, pas une coupe de catalogue." },
  { title: "Accueil professionnel", text: "On vous reçoit à l'heure, avec attention et respect." },
  { title: "Attention aux détails", text: "La finition fait la différence, on y passe le temps qu'il faut." },
];

export function About() {
  return (
    <section id="maison" className="relative border-t border-border bg-background py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24 lg:px-12">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="La maison"
            title={
              <>
                Bien plus <span className="italic text-primary">qu'une coupe.</span>
              </>
            }
          >
            <p>
              Chez BarberClub Agadir, on prend le temps de regarder, d'écouter, puis de couper. Vous
              repartez avec une coupe nette, et l'envie de revenir.
            </p>
          </SectionHeading>
        </div>

        <ol className="border-t border-border">
          {values.map((value, i) => (
            <li key={value.title}>
              <Reveal
                delay={i * 0.06}
                className="group grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-4 border-b border-border py-8 transition-colors hover:border-primary sm:grid-cols-[5rem_minmax(0,1fr)] sm:py-10"
              >
                <span className="font-sans text-xs tracking-[0.25em] text-primary">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-3xl text-foreground transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">
                    {value.title}
                  </h3>
                  <p className="mt-3 max-w-md text-muted-foreground">{value.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
