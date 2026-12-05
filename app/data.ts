export interface ProjectInfo {
  title: string;
  year: string;
  image: { src: string; alt: string };
  url?: string;
}

export const projects: ProjectInfo[] = [
  {
    title: "Bentofolio",
    year: "2026",
    image: {
      src: "/media/bentofolio/Bentofolio_Hero.webp",
      alt: "Bentofolio hero screen",
    },
    url: "https://bentofolio.dev/",
  },

  {
    title: "Afolki Beauty",
    year: "2025",
    image: {
      src: "/media/afolki/hero.jpg",
      alt: "Afolki Beauty storefront hero",
    },
    url: "https://www.afolki.store/",
  },
  {
    title: "Monch",
    year: "2025",
    image: {
      src: "/media/monch/monch_Hero.webp",
      alt: "Monch storefront hero",
    },
    url: "https://monchcafe.vercel.app/",
  },
  {
    title: "Lunelle",
    year: "2026",
    image: {
      src: "/media/lunellema/Lunellema_Hero.webp",
      alt: "Lunelle storefront hero",
    },
    url: "https://lunellema.vercel.app/",
  },
  {
    title: "Milcodeuni",
    year: "2026",
    image: {
      src: "/media/milcodeuni/Milcodeuni_Hero.webp",
      alt: "Milcodeuni Academy hero",
    },
  },
  {
    title: "Vocaflow",
    year: "2026",
    image: {
      src: "/media/vocaflow/Vocaflow_Hero.webp",
      alt: "Vocaflow ai tool hero",
    },
    url: "https://vocaflow.vercel.app/",
  },
];

export const site = {
  email: "chedganemouhssine@gmail.com",
  phone: "+212 713 086047",
  call: "https://cal.com/muhsench/45minconsultation?duration=45&overlayCalendar=true",
  socials: [
    {
      label: "LinkedIn",
      tag: "Work",
      href: "https://www.linkedin.com/in/mohssine-chedgane/",
    },
    { label: "GitHub", tag: "Code", href: "https://github.com/Mohsinech" },
    {
      label: "Instagram",
      tag: "Studio",
      href: "https://www.instagram.com/muhsench/",
    },
    { label: "X", tag: "Notes", href: "https://x.com/muhsench" },
  ],
};
