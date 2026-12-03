export interface ProjectInfo {
  title: string;
  year: string;
  image: { src: string; alt: string };
}

export const projects: ProjectInfo[] = [
  {
    title: "Bentofolio",
    year: "2026",
    image: {
      src: "/media/bentofolio/Bentofolio_Hero.webp",
      alt: "Bentofolio hero screen",
    },
  },

  {
    title: "Afolki Beauty",
    year: "2025",
    image: {
      src: "/media/afolki/hero.jpg",
      alt: "Afolki Beauty storefront hero",
    },
  },
  {
    title: "Monch",
    year: "2025",
    image: {
      src: "/media/monch/monch_Hero.webp",
      alt: "Monch storefront hero",
    },
  },
  {
    title: "Lunelle",
    year: "2026",
    image: {
      src: "/media/lunellema/Lunellema_Hero.webp",
      alt: "Lunelle storefront hero",
    },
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
      href: "https://www.instagram.com/milcodestudio/",
    },
    { label: "X", tag: "Notes", href: "https://x.com/muhsench" },
  ],
};
