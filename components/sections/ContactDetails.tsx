// The contact details beside the form: where we are, the inbox, the phones and the hours. Shown once.

type Details = {
  email: string;
  phones: readonly { label: string; href: string }[];
  hours: string;
  location: string;
  mapHref: string;
};

export function ContactDetails({ details }: { details: Details }) {
  return (
    <aside className="contact-panel">
      <div className="contact-row">
        <div className="contact-heading">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <p className="inner-kicker">Visit</p>
        </div>
        <a href={details.mapHref} target="_blank" rel="noreferrer" className="contact-link">
          {details.location}
          <span className="sr-only"> (opens in Google Maps in a new tab)</span>
        </a>
      </div>
      <div className="contact-row">
        <div className="contact-heading">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <p className="inner-kicker">Email</p>
        </div>
        <a href={`mailto:${details.email}`} className="contact-link contact-email">
          {details.email}
        </a>
      </div>
      <div className="contact-row">
        <div className="contact-heading">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
            <path d="M21 16.5v3a1.5 1.5 0 0 1-1.65 1.5A18.5 18.5 0 0 1 11.3 18a18.2 18.2 0 0 1-5.65-5.65A18.5 18.5 0 0 1 3.5 4.65 1.5 1.5 0 0 1 5 3h3a1.5 1.5 0 0 1 1.5 1.3c.1.9.32 1.78.65 2.62a1.5 1.5 0 0 1-.34 1.58L8.54 9.77a14.5 14.5 0 0 0 5.69 5.69l1.27-1.27a1.5 1.5 0 0 1 1.58-.34c.84.33 1.72.55 2.62.65A1.5 1.5 0 0 1 21 16.5Z" />
          </svg>
          <p className="inner-kicker">Call</p>
        </div>
        {details.phones.map((phone) => (
          <a key={phone.href} href={phone.href} className="contact-link tabular-nums">
            {phone.label}
          </a>
        ))}
      </div>
      <div className="contact-row">
        <div className="contact-heading">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.5 2" />
          </svg>
          <p className="inner-kicker">Hours</p>
        </div>
        <p>{details.hours}</p>
      </div>
    </aside>
  );
}
