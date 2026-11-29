import { useState, type FormEvent, type ReactNode } from "react";
import { asset } from "../asset";
import {
  event,
  SITE_PASSWORD,
  SITE_UNLOCK_KEY,
} from "../site";
import { readStore, writeStore } from "../storage";

function isUnlocked() {
  return readStore(SITE_UNLOCK_KEY) === "yes";
}

export function SiteGate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(isUnlocked);
  const [guess, setGuess] = useState("");
  const [wrong, setWrong] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (guess.trim().toLowerCase() === SITE_PASSWORD) {
      writeStore(SITE_UNLOCK_KEY, "yes");
      setOpen(true);
      return;
    }
    setWrong(true);
  }

  if (open) return children;

  return (
    <div className="gate" style={{ backgroundImage: `linear-gradient(rgba(37, 31, 45, .57), rgba(37, 31, 45, .57)), url("${asset("/rooms/house-exterior.jpeg")}")` }}>
      <form className="invite" onSubmit={onSubmit}>
        <span className="lock gate-lock" aria-hidden="true" />
        <h1>{event.title}</h1>
        <p className="gate-welcome">we can’t wait to celebrate with you!</p>
        <div className="gate-entry">
          <input
            aria-label="Password"
            type="password"
            autoComplete="current-password"
            value={guess}
            onChange={(e) => {
              setGuess(e.target.value);
              setWrong(false);
            }}
            placeholder="password"
          />
          <button type="submit" aria-label="Enter site">→</button>
        </div>
        {wrong ? <p className="err">Not that one — try again.</p> : null}
      </form>
    </div>
  );
}
