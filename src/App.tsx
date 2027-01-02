
import { useState } from "react";
import type { FC } from "react";
import type { UserData } from "./logic/types";
import { Setup } from "./pages/Setup";

const App: FC = () => {
  // null = nothing submitted yet, so show Setup
  const [userData, setUserData] = useState<UserData | null>(null);

  if (!userData) {
    return <Setup onSubmit={setUserData} />;
  }

  return (
    <main style={{ padding: 32 }}>
      <h1>Hi, {userData.profile.name}</h1>

      <p>{userData.holidays.length} holidays loaded.</p>

      <p>
        Saturday working:{" "}
        {userData.profile.saturdayWorking ? "Yes" : "No"}
      </p>

      <button onClick={() => setUserData(null)}>
        Back to setup
      </button>
    </main>
  );
};

export default App;
