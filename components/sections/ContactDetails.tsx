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
        <p className="inner-kicker">Visit</p>
        <a href={details.mapHref} target="_blank" rel="noreferrer" className="contact-link">
          {details.location}
          <span className="sr-only"> (opens in Google Maps in a new tab)</span>
        </a>
      </div>
      <div className="contact-row">
        <p className="inner-kicker">Email</p>
        <a href={`mailto:${details.email}`} className="contact-link contact-email">
          {details.email}
        </a>
      </div>
      <div className="contact-row">
        <p className="inner-kicker">Call</p>
        {details.phones.map((phone) => (
          <a key={phone.href} href={phone.href} className="contact-link tabular-nums">
            {phone.label}
          </a>
        ))}
      </div>
      <div className="contact-row">
        <p className="inner-kicker">Hours</p>
        <p>{details.hours}</p>
      </div>
    </aside>
  );
}
