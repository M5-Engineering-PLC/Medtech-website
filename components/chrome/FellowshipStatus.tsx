import { BrandMark } from "./BrandMark";

export function FellowshipStatus({ message }: { message: string }) {
  return (
    <>
      <span className="sr-only" role="status" data-fellowship-message={message} />
      <div className="fellowship-status" aria-hidden="true">
        <BrandMark sizes="min(42vw, 32dvh, 14rem)" />
        <p>{message}</p>
      </div>
    </>
  );
}
