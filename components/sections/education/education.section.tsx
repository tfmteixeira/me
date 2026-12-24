"use client";

import { FC, useRef } from "react";
import { TitleSection } from "../../shared/components/title-section.component";
import sharedStyles from "../../shared/components/shared.module.scss";
import styles from "./education.module.scss";
import { useBook } from "./use-book.hook";

export const EducationSection: FC = () => {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useBook(section, canvas);

  return (
    <section
      ref={section}
      className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-dark"]} ${styles.section}`}
    >
      <div className={styles.stage}>
        <canvas
          ref={canvas}
          width={1280}
          height={720}
          className={styles.book}
          aria-hidden="true"
        />
        <div className={styles["filter-layer"]} />
        <div className={styles["content-container"]}>
          <TitleSection title="Education" theme="dark" />
          <div className={styles["roll-down-container"]}>
            <div className={styles["list-container"]}>
              <p className={styles["text"]}>
                Bachelor’s degree in Computer Engineering
              </p>
              <p className={styles["middle-note"]}>and</p>
              <div className={styles["text-with-footnote-container"]}>
                <p className={styles["text"]}>
                  Master’s degree in Computer Engineering
                </p>
                <p className={styles["footnote"]}>
                  (with Curricular Internship at Siemens)
                </p>
              </div>
            </div>
            <div className={styles["text-with-footnote-container"]}>
              <p className={`${styles["middle-note"]} ${styles.at}`}>At:</p>
              <div className={styles["icon-text-container"]}>
                <img src="/assets/ua.webp" alt="" width={32} height={35} loading="lazy" />
                <p className={styles["text"]}>Universidade de Aveiro</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
