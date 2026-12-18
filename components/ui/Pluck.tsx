// Plucked underline for a text link. Put the label inside <Pluck> and give the anchor the class "pluck":
//   <a href="/about" className="pluck"><Pluck>About us</Pluck></a>
// Server component. The behaviour comes from <PluckScript /> (mounted once in app/layout.tsx); the keyboard
// focus line is pure CSS. The line is absolutely placed, so it never moves layout. Styles: app/interactions.css.

export function Pluck({ children }: { children: React.ReactNode }) {
  return (
    <span className="pluck-text">
      {children}
      <svg className="pluck-line" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 6 Q50 16 100 6" />
      </svg>
    </span>
  );
}
