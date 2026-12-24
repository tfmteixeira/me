import { FC } from "react";
import { TitleSection } from "../../shared/components/title-section.component";
import sharedStyles from "../../shared/components/shared.module.scss";
import styles from "./footer.module.scss";

const EMAIL = "tiagomaioteixeira@gmail.com";

const PROFILES = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/tfmteixeira" },
  { name: "GitHub", href: "https://github.com/tfmteixeira" },
];

export const FooterSection: FC = () => (
  <footer
    className={`${sharedStyles["section-container"]} ${sharedStyles["section-container-dark"]} ${styles.footer}`}
  >
    <TitleSection title="Say hello" theme="dark" />
    <div className={styles.contacts}>
      <a href={`mailto:${EMAIL}`} className={styles.email}>
        {EMAIL}
      </a>
      <ul className={styles.profiles}>
        {PROFILES.map(({ name, href }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
    <p className={styles.credit}>
      Made with ❤️ by Tiago Teixeira.{" "}
      <a href="https://www.buymeacoffee.com/tfmteixeira" target="_blank" rel="noopener">
        Buy me a coffee
      </a>
    </p>
    <img src="/assets/memoji-mac.webp" alt="" width={369} height={361} loading="lazy" className={styles.memoji} />
  </footer>
);
