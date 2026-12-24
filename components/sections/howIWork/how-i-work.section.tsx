import { CSSProperties, FC, ReactNode } from "react";
import { TitleSection } from "../../shared/components/title-section.component";
import sharedStyles from "../../shared/components/shared.module.scss";
import {
  AgentsLayer,
  CodeLayer,
  ComponentsLayer,
  InterfaceLayer,
  TestsLayer,
} from "./components/layers.component";
import styles from "./how-i-work.module.scss";

interface Layer {
  name: string;
  text: string;
  tools: string;
  drawing: ReactNode;
}

// top layer first
const LAYERS: Layer[] = [
  {
    name: "Interface",
    text: "What people see and touch. It has to feel right, and work with a keyboard and a screen reader too.",
    tools: "HTML, CSS, Sass, Less",
    drawing: <InterfaceLayer />,
  },
  {
    name: "Components",
    text: "Small pieces from a shared design system, so one fix reaches every screen.",
    tools: "React, Vue.js, Angular, Storybook",
    drawing: <ComponentsLayer />,
  },
  {
    name: "Code",
    text: "Typed, simple and easy for the next person to change.",
    tools: "TypeScript, JavaScript, Next.js, Node",
    drawing: <CodeLayer />,
  },
  {
    name: "Tests",
    text: "Every feature ships with the checks that keep it working.",
    tools: "Jest, Testing Library, Cypress",
    drawing: <TestsLayer />,
  },
  {
    name: "AI agents",
    text: "Under all of it. I brief them, read what they write and answer for the result. I also build my own.",
    tools: "Claude Code, Codex, Copilot",
    drawing: <AgentsLayer />,
  },
];

/** One page of this site taken apart as you scroll. CSS scroll-driven; without support it is a labelled still. */
export const HowIWorkSection: FC = () => (
  <section
    className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-light"]} ${styles.section}`}
    style={{ "--n": LAYERS.length } as CSSProperties}
  >
    <div className={styles.stage}>
      <TitleSection title="How I work" theme="light" />
      <div className={styles.columns}>
        <div className={styles.view} aria-hidden="true">
          <div className={styles.object}>
            {LAYERS.map((layer, i) => (
              <div key={layer.name} className={styles.layer} style={{ "--i": i } as CSSProperties}>
                <div className={styles.plane}>{layer.drawing}</div>
              </div>
            ))}
          </div>
        </div>
        <ol className={styles.list}>
          {LAYERS.map((layer, i) => (
            <li key={layer.name} className={styles.item} style={{ "--i": i } as CSSProperties}>
              <h3>{layer.name}</h3>
              <p>{layer.text}</p>
              <p className={styles.tools}>{layer.tools}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
