export const siteConfig = {
  serverName: "Metin2 Armonia",
  shortName: "Armonia",
  tagline: "Server privat classic · echilibru · comunitate",
  description:
    "Metin2 Armonia — server privat Metin2 classic, echilibrat, cu comunitate activă, evenimente și progresie oldschool.",
  activePlayers: 127,
  year: 2026,
  serverStatus: "online" as "online" | "maintenance",

  /** Trailer în hero: pune fișierul în public/videos/trailer.mp4 */
  heroVideo: null as string | null,

  opening: {
    label: "GRAND OPENING",
    date: "15 Iunie 2026",
    live: false,
  },

  links: {
    home: "/",
    register: "/register",
    installation: "/installation",
    ranking: "/ranking",
    promotion: "/promotion",
    shop: "/shop",
    discord: "https://discord.gg/",
    facebook: "https://facebook.com/",
    login: "/login",
  },

  /** Client download & server — înlocuiește example.com când ai link-urile reale */
  download: {
    version: "1.0.0",
    size: "~2.4 GB",
    updatedAt: "Mai 2026",
    primary: {
      label: "Descarcă clientul",
      href: "https://www.example.com/download",
    },
    mirrors: [
      { label: "Google Drive", href: "https://www.example.com/mirror-1" },
      { label: "MEGA", href: "https://www.example.com/mirror-2" },
    ],
  },

  server: {
    host: "www.example.com",
    port: 13000,
  },

  systemRequirements: [
    "Windows 10 sau mai nou (64-bit)",
    "4 GB RAM minim (8 GB recomandat)",
    "~3 GB spațiu liber pe disc",
    "Placă video cu suport DirectX 9",
  ],

  installSteps: [
    {
      title: "Descarcă arhiva",
      desc: "Apasă butonul de download și salvează fișierul .zip sau installer-ul pe PC.",
    },
    {
      title: "Extrage clientul",
      desc: "Dezarhivează într-un folder simplu, ex. C:\\Metin2Armonia — evită diacritice în cale.",
    },
    {
      title: "Excepție antivirus",
      desc: "Adaugă folderul clientului la excepțiile Windows Defender / antivirus.",
    },
    {
      title: "Pornește launcher-ul",
      desc: "Rulează metin2client.exe sau launcher-ul ca Administrator, dacă e necesar.",
    },
    {
      title: "Creează cont & intră",
      desc: "Înregistrează-te pe site, apoi loghează-te în client cu datele contului.",
    },
  ],

  installFaq: [
    {
      q: "Clientul nu pornește sau se închide imediat",
      a: "Verifică excepția la antivirus, instalează Visual C++ Redistributable (x86) și rulează ca Administrator.",
    },
    {
      q: "Nu mă pot conecta la server",
      a: "Asigură-te că ai ultima versiune a clientului, dezactivează temporar firewall-ul pentru test și verifică IP/port.",
    },
    {
      q: "Eroare la patch / versiune veche",
      a: "Descarcă din nou arhiva completă de pe site sau folosește un mirror alternativ.",
    },
  ],

  nav: [
    { label: "ACASĂ", href: "/" },
    { label: "ÎNREGISTRARE", href: "/register" },
    { label: "INSTALARE", href: "/installation" },
    { label: "RANKING", href: "/ranking" },
    { label: "PROMOȚII", href: "/promotion" },
    { label: "SHOP", href: "/shop" },
  ],

  /** De ce să joci — mai util decât știri pe landing */
  highlights: [
    {
      icon: "⚔",
      title: "Rate classic",
      desc: "EXP & drop echilibrate — progresie oldschool, fără rush absurd.",
    },
    {
      icon: "🛡",
      title: "Anti-cheat activ",
      desc: "Mediu corect pentru PvM și PvP — fără avantaje nedrepte.",
    },
    {
      icon: "🏰",
      title: "Evenimente & dungeon-uri",
      desc: "Boss-uri, evenimente săptămânale și recompense pentru guild-uri.",
    },
    {
      icon: "◆",
      title: "Fără pay-to-win",
      desc: "Item Shop echilibrat — puterea vine din joc, nu din portofel.",
    },
  ],

  features: [
    { label: "Classic", desc: "Progresie oldschool" },
    { label: "Echilibrat", desc: "Rate moderate" },
    { label: "Global", desc: "Comunitate internațională" },
  ],

  images: {
    hero: "/images/heroes-wallhaven.jpg",
    feature: "/images/feature.jpg",
    warrior: "/images/warrior.jpg",
    sura: "/images/sura.jpg",
    shaman: "/images/shaman.jpg",
    werewolf: "/images/hero.jpg",
  },

  classes: [
    { name: "Warrior", image: "/images/warrior.jpg" },
    { name: "Ninja", image: "/images/ninja.jpg" },
    { name: "Sura", image: "/images/sura.jpg" },
    { name: "Shaman", image: "/images/shaman.jpg" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
