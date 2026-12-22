import { team } from "@/data/team";
import { site } from "@/data/site";
import { Reveal, SectionHeading } from "./Reveal";

export function Team() {
  return (
    <section id="equipe" className="bg-background py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-12">
        <SectionHeading
          eyebrow="Notre équipe"
          title={
            <>
              Des barbiers, <span className="italic text-primary">une même exigence.</span>
            </>
          }
        >
          <p>
            Une équipe accueillante et précise, dont les clients citent les prénoms dans leurs avis.
            Demandez votre barbier au moment de réserver.
          </p>
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost mt-10">
            Réserver avec l'équipe
          </a>
        </SectionHeading>

        <ul className="border-t border-border">
          {team.map((member, i) => (
            <li key={member.name}>
              <Reveal
                delay={i * 0.1}
                className="group flex items-center gap-6 border-b border-border py-10 transition-colors hover:border-primary sm:gap-10 sm:py-14"
              >
                <span
                  aria-hidden="true"
                  className="grid size-20 shrink-0 place-items-center border border-primary/50 font-display text-4xl italic text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground sm:size-28 sm:text-5xl"
                >
                  {member.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-4xl text-foreground sm:text-6xl">{member.name}</h3>
                  <p className="eyebrow mt-3">{member.role}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
