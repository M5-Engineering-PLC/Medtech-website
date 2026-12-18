// A wide column and a narrow one, stacked on a phone. Used by Contact: the form, then the details.
// On wide screens the narrow column stays in view while the form scrolls.

import type { ReactNode } from "react";

export function TwoColumn({ main, aside }: { main: ReactNode; aside: ReactNode }) {
  return (
    <div className="shell contact-entry two-col">
      {main}
      {aside}
    </div>
  );
}
