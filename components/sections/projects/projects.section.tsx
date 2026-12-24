"use client";

import { CSSProperties, FC, useRef } from "react";
import { TitleSection } from "../../shared/components/title-section.component";
import sharedStyles from "../../shared/components/shared.module.scss";
import { ProjectCard } from "./components/project-card.component";
import { PROJECTS } from "./projects.data";
import styles from "./projects.module.scss";
import { useWalk } from "./use-walk.hook";

export const ProjectsSection: FC = () => {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const date = useRef<HTMLDivElement>(null);
  useWalk({ section, stage, canvas, date }, PROJECTS);

  return (
    <section
      ref={section}
      className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-light"]} ${styles.section}`}
      style={{ "--steps": PROJECTS.length } as CSSProperties}
    >
      <div ref={stage} className={styles.stage}>
        <TitleSection title="Projects" theme="light" />
        <a href="#today" className={styles.jump}>
          Jump to today
        </a>
        <canvas ref={canvas} className={styles.road} aria-hidden="true" />
        <div ref={date} className={styles.date} aria-hidden="true">
          <span />
          <span />
        </div>
        <ol className={styles.cards}>
          {PROJECTS.map((project, i) => (
            // earlier projects are nearer, so they sit in front
            <ProjectCard key={project.title} project={project} zIndex={PROJECTS.length - i} />
          ))}
        </ol>
      </div>
      <span id="today" className={styles.today} />
    </section>
  );
};
