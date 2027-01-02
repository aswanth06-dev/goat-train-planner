
import { useState } from "react";
import type { ChangeEvent, FC, SubmitEvent } from "react";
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
        err instanceof Error ? err.message : "Could not read that file.",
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
        <h1>GOAT</h1>
        <p>Get Our Advance Tickets</p>
      </header>

      <form
        className={styles.formCard}
        onSubmit={handleSubmit}
        noValidate
      >
        <h2>Set up your plan</h2>

        <label className={styles.fieldLabel} htmlFor="name">
          Your name
        </label>

        <input
          id="name"
          className={styles.textInput}
          type="text"
          placeholder="e.g. Aswanth"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <p className={styles.fieldLabel}>
          Is Saturday a working day for you?
        </p>

        <div className={styles.choiceRow}>
          <label>
            <input
              type="radio"
              name="saturday"
              checked={saturdayWorking}
              onChange={() => setSaturdayWorking(true)}
            />{" "}
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="saturday"
              checked={!saturdayWorking}
              onChange={() => setSaturdayWorking(false)}
            />{" "}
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
          onChange={handleFileChange}
        />

        <label className={styles.fieldLabel} htmlFor="paste">
          Or paste JSON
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
          Create my plan
        </button>
      </form>
    </main>
  );
};
