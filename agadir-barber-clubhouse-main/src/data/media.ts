/**
 * All user-supplied media lives in public/assets.
 * Vite serves files in public from the site root, so keep these paths absolute.
 */
export type Photo = { id: string; src: string; alt: string; title: string; width: number; height: number };
export type Video = { id: string; src: string; poster: string; title: string; caption: string };

export const photos = {
  aguerd: {
    id: "aguerd",
    src: "/assets/rencontre-nayef-aguerd.webp",
    alt: "Le barbier de BarberClub Agadir avec Nayef Aguerd, maillot dédicacé en main",
    title: "Rencontre avec Nayef Aguerd",
    width: 1170,
    height: 1328,
  },
  akhomach: {
    id: "akhomach",
    src: "/assets/rencontre-ilias-akhomach.webp",
    alt: "Le barbier de BarberClub Agadir avec Ilias Akhomach",
    title: "Rencontre avec Ilias Akhomach",
    width: 1440,
    height: 1800,
  },
} satisfies Record<string, Photo>;

export const videos: Video[] = [
  {
    id: "ambiance",
    src: "/assets/ambiance-barberclub.mp4",
    poster: "/assets/ambiance-barberclub-poster.webp",
    title: "Ambiance BarberClub",
    caption: "Une coupe en cours, dans le calme.",
  },
  {
    id: "saibari",
    src: "/assets/moment-avec-ismael-saibari.mp4",
    poster: "/assets/moment-avec-ismael-saibari-poster.webp",
    title: "Moment avec Ismael Saibari",
    caption: "Dégradé et barbe, finitions nettes.",
  },
  {
    id: "joueurs",
    src: "/assets/rencontre-avec-les-joueurs-tiktok.mp4",
    poster: photos.aguerd.src,
    title: "Rencontre avec les joueurs",
    caption: "Une journée aux côtés des joueurs.",
  },
];
