import { home } from "@/content/copy";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Section } from "@/components/ui/Section";

const { statement } = home;

export function Statement() {
  return (
    <Section grid label="How we work" className="items-center gap-y-10">
      <div className="col-span-12 md:col-span-7">
        <p className="serif reveal text-statement">{statement.text}</p>
        <p className="reveal mt-8 max-w-[46ch] text-muted">{statement.aside}</p>
        <ul className="reveal mt-8 grid max-w-md grid-cols-2 gap-x-4 gap-y-1 text-small font-medium">
          {statement.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <ImageSlot
        name="statement"
        sizes="(min-width: 768px) 30vw, 100vw"
        className="reveal col-span-12 aspect-[4/5] md:col-span-4 md:col-start-9"
      />
    </Section>
  );
}
