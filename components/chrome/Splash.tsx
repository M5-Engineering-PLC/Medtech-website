// The logo shown once when the site first opens. Pure CSS: no script holds the page back.

import type { Photo } from "@/content/types";

import { Wordmark } from "./Wordmark";

export function Splash({ name, institution, logo }: { name: string; institution: string; logo?: Photo }) {
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-mark">
        <Wordmark name={name} institution={institution} logo={logo} size="splash" />
      </div>
    </div>
  );
}
