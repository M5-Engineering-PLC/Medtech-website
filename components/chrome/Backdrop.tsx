// Revamp config `blobs: true`: soft, still colour fields behind every page. Decorative only.

export function Backdrop({ blobs }: { blobs: boolean }) {
  return blobs ? <div aria-hidden="true" className="backdrop-blobs" /> : null;
}
