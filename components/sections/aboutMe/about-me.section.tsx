import { FC } from "react";
import { TitleSection } from "../../shared/components/title-section.component";
import sharedStyles from "../../shared/components/shared.module.scss";
import styles from "./about-me.module.scss";

export const AboutMeSection: FC = () => (
  <section
    id="about"
    className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-dark"]}`}
  >
    <TitleSection title="About me" theme="dark" />
    <div className={styles.columns}>
      <div className={styles.text}>
        <p className={styles.lead}>
          I&apos;m a Frontend Developer located in Aveiro, Portugal.
        </p>
        <p>
          I have a passion for creating beautiful and functional web
          applications.
        </p>
        <p>
          Well organized, detail-oriented and a team player, I am always looking
          for challenging opportunities to learn and grow.
        </p>
        <p>
          Aside from work, I love sports, traveling and spending time with my
          sons and girlfriend.
        </p>
      </div>
      <img
        src="/assets/profile-photo.webp"
        alt="Tiago Teixeira"
        width={743}
        height={743}
        className={styles.photo}
      />
    </div>
  </section>
);
