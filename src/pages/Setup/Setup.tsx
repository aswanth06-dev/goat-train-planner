
import { useId, useRef, useState } from "react";
import type { ChangeEvent, FC, SubmitEvent } from "react";
import {
  HOLIDAY_FILE_ACCEPT,
  MAX_NAME_LENGTH,
  SETUP_ERRORS,
  SETUP_TEXT,
} from "../../constants/appConstants";
import type { UserData } from "../../logic/types";
import { BrandPanel } from "./components/BrandPanel";
import { parseHolidayJson, readHolidayFile, validateName } from "./setupUtils";
import styles from "./Setup.module.css";

interface SetupProps {
  onSubmit: (data: UserData) => void;
}

export const Setup: FC<SetupProps> = ({ onSubmit }) => {
  // ---------- 1. What the user has entered ----------
  const [name, setName] = useState("");
  const [saturdayWorking, setSaturdayWorking] = useState(false);
  const [jsonText, setJsonText] = useState("");
  const [fileName, setFileName] = useState("");
  const [showPaste, setShowPaste] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameId = useId();
  const pasteId = useId();

  // ---------- 2. What happens when the user acts ----------
  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    const file = files?.[0];
    event.target.value = ""; // lets the same file be chosen again later

    if (files && files.length > 1) {
      // The picker only allows one file; this is a safety net
      setError(SETUP_ERRORS.tooManyFiles);
      return;
    }

    if (!file) return;

    try {
      const text = await readHolidayFile(file);

      // Check the content now, so a wrong file is rejected at once (no tick)
      const result = parseHolidayJson(text);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setJsonText(text);
      setFileName(file.name);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : SETUP_ERRORS.fileReadFailed,
      );
    }
  };

  // Removes the uploaded file so the user can choose a different one
  const handleRemoveFile = () => {
    setJsonText("");
    setFileName("");
    setError("");
  };

  const handlePasteChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setJsonText(event.target.value);
    setFileName("");
  };

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (value.length > MAX_NAME_LENGTH) {
      // Block the extra letters and tell the user why
      setName(value.slice(0, MAX_NAME_LENGTH));
      setError(SETUP_ERRORS.nameTooLong);
      return;
    }

    setName(value);

    // The user is back under the limit, so remove that message
    if (error === SETUP_ERRORS.nameTooLong) setError("");
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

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

    // Temporary: check the data in the browser console (F12), remove later
    console.log("Setup submitted. Profile:", userData.profile);
    console.log(`Holidays received: ${userData.holidays.length}`);
    console.table(userData.holidays);
  };
   console.log("Form now:", { name, saturdayWorking, jsonText });

  // ---------- 3. What the user sees ----------
  return (
    <main className={styles.setupPage}>
      {/* Brand header (left side on laptop, top on phone) */}
      <BrandPanel />

      {/* The form */}
      <section className={styles.formPanel}>
        <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
          <h2 className={styles.formTitle}>{SETUP_TEXT.formTitle}</h2>

          {/* Name */}
          <label className={styles.fieldLabel} htmlFor={nameId}>
            {SETUP_TEXT.nameLabel}
          </label>

          <input
            id={nameId}
            className={styles.textInput}
            type="text"
            placeholder={SETUP_TEXT.namePlaceholder}
            autoComplete="off"
            value={name}
            onChange={handleNameChange}
          />

          {/* Saturday Yes / No */}
          <fieldset className={styles.fieldset}>
            <legend className={styles.fieldLabel}>
              {SETUP_TEXT.saturdayQuestion}
            </legend>

            <div className={styles.choiceRow}>
              <label
                className={`${styles.choiceButton} ${saturdayWorking ? styles.choiceSelected : ""}`}
              >
                <input
                  className={styles.hiddenRadio}
                  type="radio"
                  name="saturday"
                  checked={saturdayWorking}
                  onChange={() => setSaturdayWorking(true)}
                />
                <span className={styles.radioDot} aria-hidden="true" />
                {SETUP_TEXT.yes}
              </label>

              <label
                className={`${styles.choiceButton} ${!saturdayWorking ? styles.choiceSelected : ""}`}
              >
                <input
                  className={styles.hiddenRadio}
                  type="radio"
                  name="saturday"
                  checked={!saturdayWorking}
                  onChange={() => setSaturdayWorking(false)}
                />
                <span className={styles.radioDot} aria-hidden="true" />
                {SETUP_TEXT.no}
              </label>
            </div>
          </fieldset>

          {/* Holiday file: upload or paste */}
          <p className={styles.fieldLabel}>{SETUP_TEXT.fileLabel}</p>

          <div className={styles.uploadBox}>
            <p className={styles.uploadTitle}>{SETUP_TEXT.uploadTitle}</p>
            <p className={styles.uploadHint}>{SETUP_TEXT.uploadHint}</p>

            <div className={styles.uploadActions}>
              <button
                type="button"
                className={styles.chooseFileButton}
                onClick={() => fileInputRef.current?.click()}
              >
                {SETUP_TEXT.chooseFile}
              </button>

              <button
                type="button"
                className={styles.pasteToggleButton}
                onClick={() => setShowPaste((open) => !open)}
                aria-expanded={showPaste}
                aria-controls={pasteId}
              >
                {showPaste ? SETUP_TEXT.hidePaste : SETUP_TEXT.showPaste}
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept={HOLIDAY_FILE_ACCEPT}
              hidden
              onChange={handleFileChange}
            />

            {fileName && (
              <div className={styles.uploadedFileRow}>
                <p className={styles.uploadedFileName}>
                  {SETUP_TEXT.fileLoaded(fileName)}
                </p>

                <button
                  type="button"
                  className={styles.removeFileButton}
                  onClick={handleRemoveFile}
                  aria-label={SETUP_TEXT.removeFile(fileName)}
                  title={SETUP_TEXT.removeFile(fileName)}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
                  </svg>
                </button>
              </div>
            )}

            {showPaste && (
              <textarea
                id={pasteId}
                className={styles.pasteBox}
                aria-label={SETUP_TEXT.pasteLabel}
                placeholder={SETUP_TEXT.pastePlaceholder}
                value={jsonText}
                onChange={handlePasteChange}
              />
            )}
          </div>

          {/* Error message + submit button. On phones this bar stays pinned to
              the bottom of the screen, so the button and any error are always visible. */}
          <div className={styles.submitBar}>
            {error && (
              <p className={styles.errorMessage} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className={styles.submitButton}>
              {SETUP_TEXT.submit}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};
