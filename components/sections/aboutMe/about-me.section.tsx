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
          Hi! 👋 I&apos;m Tiago Teixeira, a Senior Frontend Engineer in Aveiro,
          Portugal.
        </p>
        <p>
          Since 2018 I&apos;ve built very different things: apps for TV boxes, a
          back office for mobile money in Africa, an online shop for beer
          sellers, and now, at Squarespace, the tools people use to make their
          websites.
        </p>
        <p>
          What stays the same is the care. I look after the small things in an
          interface: the spacing, the motion, the cases nobody drew. I keep the
          code simple and tested, so the next person can change it. And I use AI
          agents to go faster without letting go of either.
        </p>
        <p>
          Away from the screen it&apos;s sports, travel, and time with my son and
          girlfriend.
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
