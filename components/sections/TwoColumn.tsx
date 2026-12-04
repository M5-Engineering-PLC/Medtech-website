// A wide column and a narrow one, stacked on a phone. Used by Contact: the form, then the details.

import type { ReactNode } from "react";

export function TwoColumn({ main, aside }: { main: ReactNode; aside: ReactNode }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
      {main}
      {aside}
    </div>
  );
}
