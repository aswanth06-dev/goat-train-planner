
import { useState } from "react";
import type { ChangeEvent, FC, SubmitEvent } from "react";
import styles from "./Setup.module.css";

// What the form hands to App when submitted
export interface SetupValues {
  name: string;
  saturdayWorking: boolean;
  jsonText: string;
}

interface SetupProps {
  onSubmit: (values: SetupValues) => void;
}

export const Setup: FC<SetupProps> = ({ onSubmit }) => {
  // State: what the user has entered
  const [name, setName] = useState("");
  const [saturdayWorking, setSaturdayWorking] = useState(false);
  const [jsonText, setJsonText] = useState("");

  // Events: what happens when the user acts
  const handleFileChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setJsonText(await file.text());
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault(); // stops the page from reloading

    onSubmit({ name, saturdayWorking, jsonText });

    // Temporary: check the captured data in the console (F12)
    console.log("Name:", name);
    console.log("Saturday working:", saturdayWorking);
    console.log("Holiday JSON:", jsonText);
  };

  console.log("Form data:",{name,saturdayWorking,jsonText});

  return (
    <main className={styles.setupPage}>
      <header className={styles.header}>
        <h1>GOAT</h1>
        <p>Get Our Advance Tickets</p>
      </header>

      <form className={styles.formCard} onSubmit={handleSubmit}>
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
            />
            {" "}Yes
          </label>

          <label>
            <input
              type="radio"
              name="saturday"
              checked={!saturdayWorking}
              onChange={() => setSaturdayWorking(false)}
            />
            {" "}No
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

        <button type="submit" className={styles.submitButton}>
          Create my plan
        </button>
      </form>
    </main>
  );
};
