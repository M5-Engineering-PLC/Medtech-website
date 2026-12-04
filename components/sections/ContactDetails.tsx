// The contact details beside the form: where we are, the inbox, the phones and the hours. Shown once.

type Details = {
  email: string;
  phones: readonly { label: string; href: string }[];
  hours: string;
  location: string;
  mapHref: string;
};

export function ContactDetails({ details }: { details: Details }) {
  const row = "flex flex-col gap-1 border-b border-line-soft pb-4 last:border-0 last:pb-0";
  return (
    <aside className="flex flex-col gap-4 rounded-card bg-green-deep p-7 text-surface md:p-8">
      <div className={row}>
        <p className="kicker text-green-wash!">Visit</p>
        <a href={details.mapHref} target="_blank" rel="noreferrer" className="text-surface hover:text-green-wash">
          {details.location}
          <span className="sr-only"> (opens in Google Maps in a new tab)</span>
        </a>
      </div>
      <div className={row}>
        <p className="kicker text-green-wash!">Email</p>
        <a href={`mailto:${details.email}`} className="break-all text-surface hover:text-green-wash">
          {details.email}
        </a>
      </div>
      <div className={row}>
        <p className="kicker text-green-wash!">Call</p>
        {details.phones.map((phone) => (
          <a key={phone.href} href={phone.href} className="text-surface hover:text-green-wash">
            {phone.label}
          </a>
        ))}
      </div>
      <div className={row}>
        <p className="kicker text-green-wash!">Hours</p>
        <p>{details.hours}</p>
      </div>
    </aside>
  );
}
