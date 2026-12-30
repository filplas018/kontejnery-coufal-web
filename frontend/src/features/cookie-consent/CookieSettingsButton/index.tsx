"use client";

import { OPEN_SETTINGS_EVENT } from "../consent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="underline underline-offset-4 hover:decoration-2"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
    >
      Nastavení cookies
    </button>
  );
}
