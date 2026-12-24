import type { Metadata } from "next";
import { AboutMeSection } from "../components/sections/aboutMe";
import { EducationSection } from "../components/sections/education";
import { FooterSection } from "../components/sections/footer";
import { HowIWorkSection } from "../components/sections/howIWork";
import { IntroSection } from "../components/sections/intro";
import { ProjectsSection } from "../components/sections/projects";
import styles from "./page.module.scss";
import { SITE_URL } from "./site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const PROFILE = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Tiago Teixeira",
    jobTitle: "Senior Frontend Engineer",
    url: SITE_URL,
    image: `${SITE_URL}/assets/profile-photo.jpeg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Aveiro",
      addressCountry: "PT",
    },
    worksFor: { "@type": "Organization", name: "Squarespace" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade de Aveiro" },
    sameAs: [
      "https://www.linkedin.com/in/tfmteixeira",
      "https://github.com/tfmteixeira",
    ],
  },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE) }}
      />
      <main>
        <IntroSection />
        <AboutMeSection />
        <HowIWorkSection />
        <EducationSection />
        <ProjectsSection />
      </main>
      <FooterSection />
    </div>
  );
}
