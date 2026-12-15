export function StoryHeading({ title, hero = false }: { title: string; hero?: boolean }) {
  const Heading = hero ? "h1" : "h2";
  return (
    <Heading className="story-heading">
      {title.split(" ").map((word, index) => (
        <span key={index}><span>{word}</span>{" "}</span>
      ))}
    </Heading>
  );
}
