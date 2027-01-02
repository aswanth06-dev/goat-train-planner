
import { useState } from "react";
import type { ChangeEvent, FC, SubmitEvent } from "react";
import {
  APP_NAME,
  HOLIDAY_FILE_ACCEPT,
  SETUP_ERRORS,
  SETUP_TEXT,
} from "../../constants/appConstants";
import type { UserData } from "../../logic/types";
import { parseHolidayJson, readHolidayFile, validateName } from "./setupUtils";
import styles from "./Setup.module.css";

interface SetupProps {
  onSubmit: (data: UserData) => void;
}

export const Setup: FC<SetupProps> = ({ onSubmit }) => {
  // State: what the user has entered, and the error to show
  const [name, setName] = useState("");
  const [saturdayWorking, setSaturdayWorking] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [error, setError] = useState("");

  // Events: what happens when the user acts
  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await readHolidayFile(file);
      setJsonText(text);
      // Check at once, so a wrong file is reported immediately
      const result = parseHolidayJson(text);
      setError(result.ok ? "" : result.error);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : SETUP_ERRORS.fileReadFailed,
      );
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault(); // stops the page from reloading

    const nameError = validateName(name);
    if (nameError) {
      setError(nameError);
      return;
    }

    const result = parseHolidayJson(jsonText);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError("");
    const userData: UserData = {
      profile: { name: name.trim(), saturdayWorking },
      holidays: result.holidays,
    };
    onSubmit(userData);

    // Temporary: check the checked data in the console (F12)
    console.log("Profile:", userData.profile);
    console.table(userData.holidays);
  };

  // Temporary: shows the current form values after every change
  console.log("Form now:", { name, saturdayWorking, jsonText });

  return (
    <main className={styles.setupPage}>
      <header className={styles.header}>
        <h1>{APP_NAME}</h1>
        <p>Get Our Advance Tickets</p>
      </header>

      <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
        <h2>{SETUP_TEXT.formTitle}</h2>

        <label className={styles.fieldLabel} htmlFor="name">
          {SETUP_TEXT.nameLabel}
        </label>
        <input
          id="name"
          className={styles.textInput}
          type="text"
          placeholder={SETUP_TEXT.namePlaceholder}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <p className={styles.fieldLabel}>{SETUP_TEXT.saturdayQuestion}</p>
        <div className={styles.choiceRow}>
          <label>
            <input
              type="radio"
              name="saturday"
              checked={saturdayWorking}
              onChange={() => setSaturdayWorking(true)}
            />{" "}
            {SETUP_TEXT.yes}
          </label>
          <label>
            <input
              type="radio"
              name="saturday"
              checked={!saturdayWorking}
              onChange={() => setSaturdayWorking(false)}
            />{" "}
            {SETUP_TEXT.no}
          </label>
        </div>

        <label className={styles.fieldLabel} htmlFor="file">
          {SETUP_TEXT.fileLabel}
        </label>
        <input
          id="file"
          type="file"
          accept={HOLIDAY_FILE_ACCEPT}
          onChange={handleFileChange}
        />

        <label className={styles.fieldLabel} htmlFor="paste">
          {SETUP_TEXT.showPaste}
        </label>
        <textarea
          id="paste"
          className={styles.pasteBox}
          value={jsonText}
          onChange={(event) => setJsonText(event.target.value)}
        />

        {error && (
          <p className={styles.errorMessage} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.submitButton}>
          {SETUP_TEXT.submit}
        </button>
      </form>
    </main>
  );
};
