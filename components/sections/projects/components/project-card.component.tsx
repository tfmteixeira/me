import { CSSProperties } from "react";
import type { Project } from "../projects.data";
import { formatMonth } from "../projects.utils";
import styles from "./project-card.module.scss";

export const ProjectCard = ({ project }: { project: Project }) => (
  <li
    data-card
    className={`${styles.card} ${project.endDate ? "" : styles.current}`}
    style={{ "--company": project.color } as CSSProperties}
  >
    <img className={styles.logo} src={project.companyLogo} alt={project.companyName} />
    <h3 className={styles.title}>{project.title}</h3>
    <p className={styles.date}>
      {formatMonth(project.startDate)} - {formatMonth(project.endDate)}
    </p>
    <p className={styles.description}>{project.description}</p>
    <p className={styles.stack}>{project.stack}</p>
  </li>
);
