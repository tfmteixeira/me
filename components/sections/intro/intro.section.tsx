import React, { FC } from "react";
import { Scene } from "react-scrollmagic";
import styles from "./intro.module.scss";
import sharedStyles from "../../shared/components/shared.module.scss";

export const IntroSection: FC = () => {
  return (
    <section
      className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-light"]}`}
    >
      <Scene pin>
        <section id="trigger" className={styles["intro-container"]}>
          <h1
            className={styles["title-container"]}
            aria-label="Hi there! I am Tiago, Frontend Engineer"
          >
            <span className={styles["left-title"]}>
              <span className={styles["lead"]}>Hi there!</span>
              <span>Frontend</span>
            </span>
            <Scene
              duration={"10%"}
              classToggle={styles["grow"]}
              triggerElement="#trigger"
            >
              <span className={styles["moving-space"]}></span>
            </Scene>
            <span className={styles["right-title"]}>
              <span className={styles["lead"]}>I am Tiago, </span>
              <span>Engineer</span>
            </span>
          </h1>
        </section>
      </Scene>
      <img src="/assets/memoji-mac.png" alt="" className={styles["memoji"]} />
    </section>
  );
};
