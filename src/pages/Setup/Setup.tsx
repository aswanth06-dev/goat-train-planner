
import type { FC } from "react";
import styles from "./Setup.module.css";

export const Setup: FC = () => {
  return (
    <main className={styles.setupPage}>
      <header className={styles.header}>
        <h1>GOAT</h1>
        <p>Get Our Advance Tickets</p>
      </header>

      <form className={styles.formCard}>
        <h2>Set up your plan</h2>

        <label className={styles.fieldLabel} htmlFor="name">
          Your name
        </label>

        <input
          id="name"
          className={styles.textInput}
          type="text"
          placeholder="e.g. Aswanth"
        />

        <p className={styles.fieldLabel}>
          Is Saturday a working day for you?
        </p>

        <div className={styles.choiceRow}>
          <label>
            <input type="radio" name="saturday" />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="saturday"
              defaultChecked
            />
            No
          </label>
        </div>

        <label className={styles.fieldLabel} htmlFor="file">
          Holiday plan file
        </label>

        <input
          id="file"
          type="file"
          accept=".json"
        />

        <button
          type="button"
          className={styles.submitButton}
        >
          Create my plan
        </button>
      </form>
    </main>
  );
};
