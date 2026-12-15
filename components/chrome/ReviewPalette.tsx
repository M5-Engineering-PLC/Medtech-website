"use client";

import { useState } from "react";

// Review only. Remove this control and its palette overrides before launch.
const palettes = { lab: "Lab green", clinic: "Clinic teal", ink: "Ink and green" };

export function ReviewPalette() {
  const [current, setCurrent] = useState("lab");
  return (
    <div className="review-palette" role="group" aria-label="Review palette">
      {Object.entries(palettes).map(([key, name]) => (
        <button key={key} type="button" aria-pressed={current === key} onClick={() => {
          document.documentElement.dataset.pal = key;
          setCurrent(key);
        }}>{name}</button>
      ))}
    </div>
  );
}
