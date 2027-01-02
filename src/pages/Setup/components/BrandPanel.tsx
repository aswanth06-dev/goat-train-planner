
import type { FC } from "react";
import goatLogo from "../../../assets/goat-logo.svg";
import {
  APP_NAME,
  APP_PRIVACY_NOTE,
  APP_SUBTITLE,
  APP_TAGLINE,
  SETUP_FEATURES,
} from "../../../constants/appConstants";
import styles from "./BrandPanel.module.css";

// Brand header of the Setup page (left side on laptop, top on phone).
// It takes no props: everything it shows comes from appConstants.ts.
export const BrandPanel: FC = () => {
  return (
    <section className={styles.brandPanel}>
      <div className={styles.brandContent}>
        <div className={styles.brandHeader}>
          <img
            src={goatLogo}
            alt=""
            className={styles.brandLogo}
            width={54}
            height={54}
          />
          <div className={styles.brandText}>
            <h1 className={styles.brandName}>{APP_NAME}</h1>
            <p className={styles.brandSubtitle}>{APP_SUBTITLE}</p>
          </div>
        </div>
        <div className={styles.goldDivider} />
        <p className={styles.acronymPill}>
          <b>G</b>et <b>O</b>ur <b>A</b>dvance <b>T</b>ickets
        </p>
        <p className={styles.brandTagline}>
          {APP_TAGLINE}
          <br />
          {APP_PRIVACY_NOTE}
        </p>
        <ul className={styles.benefitList}>
          {SETUP_FEATURES.map((text) => (
            <li key={text}>
              <span aria-hidden="true">✓</span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
