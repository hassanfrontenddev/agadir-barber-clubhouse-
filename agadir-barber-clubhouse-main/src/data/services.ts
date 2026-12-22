import coupe from "@/assets/services/coupe-homme.webp";
import fade from "@/assets/services/skin-fade.webp";
import barbe from "@/assets/services/taille-de-barbe.webp";
import rasage from "@/assets/services/rasage-traditionnel.webp";
import soin from "@/assets/services/soin-du-visage.webp";
import coloration from "@/assets/services/coloration-soins.webp";

export type Service = { name: string; description: string; image: string; alt: string };

// No prices on purpose: the salon has not published a price list.
export const services: Service[] = [
  {
    name: "Coupe homme",
    description:
      "Une coupe pensée pour votre visage et votre quotidien, travaillée aux ciseaux et à la tondeuse.",
    image: coupe,
    alt: "Ciseaux et peigne pendant une coupe homme",
  },
  {
    name: "Skin Fade",
    description:
      "Un dégradé à blanc net et progressif, fondu avec précision de la nuque jusqu'au sommet.",
    image: fade,
    alt: "Dégradé à blanc réalisé à la tondeuse",
  },
  {
    name: "Taille de barbe",
    description:
      "Contours dessinés, volumes équilibrés et finitions soignées pour une barbe à votre image.",
    image: barbe,
    alt: "Taille d'une barbe à la tondeuse de précision",
  },
  {
    name: "Rasage traditionnel",
    description:
      "Le rituel du barbier : mousse chaude, coupe-chou et gestes maîtrisés pour une peau nette.",
    image: rasage,
    alt: "Coupe-chou, blaireau et mousse à raser",
  },
  {
    name: "Soin du visage",
    description:
      "Serviette chaude et soin adapté pour une peau reposée, propre et confortable.",
    image: soin,
    alt: "Serviette chaude et soin du visage",
  },
  {
    name: "Coloration et soins capillaires",
    description:
      "Couleur sur mesure et soins pour des cheveux plus forts, plus brillants, plus faciles à coiffer.",
    image: coloration,
    alt: "Bol de coloration, pinceau et soins capillaires",
  },
];
