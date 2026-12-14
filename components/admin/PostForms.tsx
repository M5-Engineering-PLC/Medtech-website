// The two ways in: paste LinkedIn's embed code, or write a card for a post that cannot be embedded.

type FormProps = { action: (form: FormData) => void; disabled: boolean };

const panel = "flex flex-col gap-4 rounded-card border border-border-soft bg-bg-raised p-6";

function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}

export function EmbedForm({ action, disabled }: FormProps) {
  return (
    <form action={action} className={panel}>
      <h2 className="text-sub text-fg">Embed a post</h2>
      <p className="text-fine text-fg-muted">On the post, open the More menu, choose Embed this post, then Copy code. Paste it here.</p>
      <Labelled label="Embed code or post address">
        <textarea name="embed" rows={4} required maxLength={2000} disabled={disabled} className="field" />
      </Labelled>
      <button type="submit" name="intent" value="embed" disabled={disabled} className="button button-green">Add the post</button>
    </form>
  );
}

export function CardForm({ action, disabled }: FormProps) {
  return (
    <form action={action} className={panel}>
      <h2 className="text-sub text-fg">Write a card</h2>
      <p className="text-fine text-fg-muted">For reposts and posts that LinkedIn will not embed. Use your own words and your own pictures.</p>
      <Labelled label="Text"><textarea name="text" rows={4} required maxLength={600} disabled={disabled} className="field" /></Labelled>
      <Labelled label="Date of the post"><input type="date" name="date" required disabled={disabled} className="field" /></Labelled>
      <Labelled label="Link to the post"><input type="url" name="link" required maxLength={500} disabled={disabled} className="field" /></Labelled>
      <Labelled label="Picture (optional, under 800 KB)">
        <input type="file" name="image" accept="image/jpeg,image/png,image/webp" disabled={disabled} className="field" />
      </Labelled>
      <Labelled label="What the picture shows"><input type="text" name="alt" maxLength={200} disabled={disabled} className="field" /></Labelled>
      <button type="submit" name="intent" value="card" disabled={disabled} className="button button-green">Add the card</button>
    </form>
  );
}
