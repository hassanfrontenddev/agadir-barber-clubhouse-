export const site = {
  name: "BarberClub Agadir",
  district: "Talborjt, Agadir",
  address: "Ave du 29 Février, Agadir 80000, Maroc",
  phoneDisplay: "+212 609 70 87 75",
  phoneHref: "tel:+212609708775",
  whatsapp:
    "https://wa.me/212609708775?text=" +
    encodeURIComponent("Bonjour BarberClub Agadir, je souhaite prendre rendez-vous."),
  instagram: "https://www.instagram.com/barberclubagadir/",
  tiktok: "https://www.tiktok.com/@barberclub.agadir",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("BarberClub Agadir, Ave du 29 Février, Agadir 80000"),
  mapEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("BarberClub Agadir, Ave du 29 Février, Agadir 80000") +
    "&output=embed",
  googleReviews:
    "https://www.google.com/maps/search/?api=1&query=BarberClub+Agadir+Ave+du+29+Fevrier",
  rating: "4.9",
  hours: [
    { days: "Lundi – Mercredi", time: "10:00 – 22:00" },
    { days: "Jeudi – Dimanche", time: "10:00 – 23:00" },
  ],
} as const;

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Galerie", href: "#galerie" },
  { label: "Notre équipe", href: "#equipe" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
] as const;
