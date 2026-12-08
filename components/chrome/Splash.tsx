// The logo shown once when the site first opens. Pure CSS: no script holds the page back.

import { Wordmark, type WordmarkProps } from "./Wordmark";

export function Splash({ name, institution, logo, copy }: Omit<WordmarkProps, "size">) {
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-mark">
        <Wordmark name={name} institution={institution} logo={logo} size="splash" copy={copy} />
      </div>
    </div>
  );
}
