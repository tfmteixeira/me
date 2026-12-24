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
    stack: "Javascript, CSS, Leaflet, Java, Python, GeoServer",
    startDate: "2017-09",
    endDate: "2018-07",
    companyName: "Siemens",
    companyLogo: "/assets/siemens.png",
    color: "#009999",
  },
  {
    title: "Vodafone TV",
    description:
      "Developed web apps for TV box. Integrated in a cross-functional team",
    stack: "Vue.js, TypeScript, Javascript, Sass, Docker, GIT",
    startDate: "2018-08",
    endDate: "2019-09",
    companyName: "Wit Software",
    companyLogo: "/assets/wit.png",
    color: "#3f63e0",
  },
  {
    title: "Internal Management System",
    description:
      "System to manage the company's financial and resources processes. Integrated in a cross-functional team.",
    stack: "Angular, Typescript, Sass, Java, Springboot, MongoDB, GIT",
    startDate: "2019-09",
    endDate: "2020-10",
    companyName: "Wit Software",
    companyLogo: "/assets/wit.png",
    color: "#3f63e0",
  },
  {
    title: "M-Pesa",
    description:
      "Develop the backoffice interface for a versatile financial platform targeting African markets. Cross-functional team using an Agile SAFE methodology.",
    stack: "React, Typescript, Styled Components, Storybook, Jenkins, GIT",
    startDate: "2020-10",
    endDate: "2022-04",
    companyName: "Wit Software",
    companyLogo: "/assets/wit.png",
    color: "#3f63e0",
  },
  {
    title: "Carlshop+",
    description:
      "Develop a B2B e-commerce platform for local beer sellers, collaborating as one of three frontend developers in an Agile SCRUM team.",
    stack: "React, Typescript, Sass, Jest, NextJS, AWS, GIT",
    startDate: "2022-04",
    endDate: "2024-11",
    companyName: "Carlsberg Group",
    companyLogo: "/assets/carlsberg.png",
    color: "#0b7a4b",
  },
  {
    title: "BioSites - Squarespace",
    description:
      "Develop one page website where you can bring together all of your social media profiles, and link to your content, socials, stores, services, blogs, newsletters, videos, music, and more... collaborating as one of four frontend developers in an Agile SCRUM team.",
    stack: "React, Typescript, Less, Jest, SSR, Google Cloud, GIT",
    startDate: "2024-11",
    endDate: "2026-01",
    companyName: "Squarespace",
    companyLogo: "/assets/squarespace.png",
    color: "#020d1f",
  },
  {
    title: "Acuity - Squarespace",
    description:
      "Develop client communications for Acuity Scheduling, Squarespace's online appointment booking product: email reminders and follow-ups, templates and SMS setup. Also moved older screens to the shared design system and fixed accessibility issues.",
    stack: "React, Typescript, PHP, Less, Jest, Cypress, GIT",
    startDate: "2026-01",
    endDate: "2026-06",
    companyName: "Squarespace",
    companyLogo: "/assets/squarespace.png",
    color: "#020d1f",
  },
  {
    title: "Websites - Squarespace",
    description:
      "Develop scheduling features for Squarespace's website platform, for the people who build the sites and for their visitors.",
    stack: "React, Typescript, SWR, React Router, Jest, Testing Library, GIT",
    startDate: "2026-06",
    companyName: "Squarespace",
    companyLogo: "/assets/squarespace.png",
    color: "#020d1f",
  },
];
