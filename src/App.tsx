
import { useState } from "react";
import type { FC } from "react";
import { Setup } from "./pages/Setup";
import type { SetupValues } from "./pages/Setup";

const App: FC = () => {
  // null = nothing submitted yet, so show Setup
  const [values, setValues] = useState<SetupValues | null>(null);

  if (!values) {
    return <Setup onSubmit={setValues} />;
  }

  return (
    <main style={{ padding: 32 }}>
      <h1>Hi, {values.name}</h1>

      <p>
        Saturday working: {values.saturdayWorking ? "Yes" : "No"}
      </p>

      <button onClick={() => setValues(null)}>
        Back to setup
      </button>
    </main>
  );
};

export default App;
