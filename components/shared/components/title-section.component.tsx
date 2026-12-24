"use client";

import { FC, useEffect, useRef, useState } from "react";
import styles from "./shared.module.scss";

interface TitleSectionProps {
  title: string;
  theme?: "light" | "dark";
}

/** Letters rise one by one when the title is well into the screen. Visible from the start without JS. */
export const TitleSection: FC<TitleSectionProps> = ({ title, theme = "light" }) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (!heading.current) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setShown(entry.isIntersecting || entry.boundingClientRect.top < 0),
      { rootMargin: "0px 0px -40% 0px" }
    );
    observer.observe(heading.current);
    return () => observer.disconnect();
  }, []);

  return (
    <h2
      ref={heading}
      aria-label={title}
      className={`${styles.title} ${styles[`title-${theme}`]} ${shown ? "" : styles["title-hidden"]}`}
    >
      <span aria-hidden="true">
        {Array.from(title).map((char, index) => (
          <span
            key={index}
            className={styles.char}
            style={{ transitionDelay: `${index * 0.03}s` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </h2>
  );
};
