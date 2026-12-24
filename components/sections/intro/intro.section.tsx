"use client";

import { FC, useEffect, useRef, useState } from "react";
import sharedStyles from "../../shared/components/shared.module.scss";
import styles from "./intro.module.scss";

/** The title stays put while the memoji scrolls up through it; its two halves part to let it by. */
export const IntroSection: FC = () => {
  const start = useRef<HTMLDivElement>(null);
  const [parted, setParted] = useState(false);

  useEffect(() => {
    if (!start.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setParted(!entry.isIntersecting)
    );
    observer.observe(start.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-light"]}`}
    >
      <div ref={start} className={styles.start} />
      <div className={styles["intro-container"]}>
        <h1 className={`${styles.title} ${parted ? styles.parted : ""}`}>
          <span className={`${styles.lead} ${styles.left}`}>Hi there!</span>{" "}
          <span className={`${styles.lead} ${styles.right}`}>I am Tiago,</span>{" "}
          <span className={`${styles.word} ${styles.left}`}>Frontend</span>{" "}
          <span className={`${styles.word} ${styles.right}`}>Engineer</span>
        </h1>
      </div>
      <img
        src="/assets/memoji-mac.webp"
        alt=""
        width={369}
        height={361}
        className={styles.memoji}
      />
      <a href="#about" className={styles.cue} aria-label="Go to About me">
        <svg width="20" height="28" viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 1v26M1 18l9 9 9-9" />
        </svg>
      </a>
    </section>
  );
};
