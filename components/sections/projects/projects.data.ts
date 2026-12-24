export interface Project {
  title: string;
  description: string;
  stack: string;
  /** YYYY-MM */
  startDate: string;
  /** YYYY-MM, exclusive; omitted for the current job */
  endDate?: string;
  companyName: string;
  companyLogo: string;
  /** company colour: road markers of its months and the card's edge */
  color: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Curricular Internship",
    description:
      "As part of my master's degree, I developed a POC for a project aimed at analyzing mobile network data.",
    stack: "JavaScript, CSS, Leaflet, Java, Python, GeoServer",
    startDate: "2017-09",
    endDate: "2018-07",
    companyName: "Siemens",
    companyLogo: "/assets/siemens.webp",
    color: "#007f7f",
  },
  {
    title: "Vodafone TV",
    description:
      "Developed web apps for TV boxes. Integrated in a cross-functional team.",
    stack: "Vue.js, TypeScript, JavaScript, Sass, Docker, Git",
    startDate: "2018-08",
    endDate: "2019-09",
    companyName: "Wit Software",
    companyLogo: "/assets/wit.webp",
    color: "#3f63e0",
  },
  {
    title: "Internal Management System",
    description:
      "System to manage the company's financial and resources processes. Integrated in a cross-functional team.",
    stack: "Angular, TypeScript, Sass, Java, Spring Boot, MongoDB, Git",
    startDate: "2019-09",
    endDate: "2020-10",
    companyName: "Wit Software",
    companyLogo: "/assets/wit.webp",
    color: "#3f63e0",
  },
  {
    title: "M-Pesa",
    description:
      "Developed the back office interface for a versatile financial platform targeting African markets. Cross-functional team using an Agile SAFe methodology.",
    stack: "React, TypeScript, Styled Components, Storybook, Jenkins, Git",
    startDate: "2020-10",
    endDate: "2022-04",
    companyName: "Wit Software",
    companyLogo: "/assets/wit.webp",
    color: "#3f63e0",
  },
  {
    title: "Carlshop+",
    description:
      "Developed a B2B e-commerce platform for local beer sellers, collaborating as one of three frontend developers in an Agile Scrum team.",
    stack: "React, TypeScript, Sass, Jest, Next.js, AWS, Git",
    startDate: "2022-04",
    endDate: "2024-11",
    companyName: "Carlsberg Group",
    companyLogo: "/assets/carlsberg.webp",
    color: "#0b7a4b",
  },
  {
    title: "BioSites - Squarespace",
    description:
      "Developed a one-page website builder that brings together all of your social media profiles and links to your content, stores, newsletters, videos, music and more, collaborating as one of four frontend developers in an Agile Scrum team.",
    stack: "React, TypeScript, Less, Jest, SSR, Google Cloud, Git",
    startDate: "2024-11",
    endDate: "2026-01",
    companyName: "Squarespace",
    companyLogo: "/assets/squarespace.webp",
    color: "#020d1f",
  },
  {
    title: "Acuity - Squarespace",
    description:
      "Developed client communications for Acuity Scheduling, Squarespace's online appointment booking product: email reminders and follow-ups, templates and SMS setup. Also moved older screens to the shared design system and fixed accessibility issues.",
    stack: "React, TypeScript, PHP, Less, Jest, Cypress, Git",
    startDate: "2026-01",
    endDate: "2026-06",
    companyName: "Squarespace",
    companyLogo: "/assets/squarespace.webp",
    color: "#020d1f",
  },
  {
    title: "Websites - Squarespace",
    description:
      "Develop scheduling features for Squarespace's website platform, for the people who build the sites and for their visitors.",
    stack: "React, TypeScript, SWR, React Router, Jest, Testing Library, Git",
    startDate: "2026-06",
    companyName: "Squarespace",
    companyLogo: "/assets/squarespace.webp",
    color: "#020d1f",
  },
];
