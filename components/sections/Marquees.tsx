import Image from "next/image";
import { Label } from "./SectionHead";

/* Both strips render their content twice so the CSS loop is seamless. */

export const WordMarquee = ({ label, words }: { label: string; words: string[] }) => (
  <section className="marquee marquee--words" aria-label={label}>
    <div className="marquee__track">
      {[false, true].map((copy) => words.map((word) => <span key={`${copy}-${word}`} aria-hidden={copy || undefined}>{word}</span>))}
    </div>
  </section>
);

const partners = [
  ["infosys", "Infosys"], ["tcs", "TCS"], ["wipro", "Wipro"], ["ibm", "IBM"],
  ["hsbc", "HSBC"], ["jpmorgan", "J.P. Morgan"], ["tata", "Tata"], ["bofa", "Bank of America"],
];

export const Partners = () => (
  <div className="partners">
    <Label>Our learners work at 80+ companies</Label>
    <div className="marquee marquee--logos">
      <ul className="marquee__track">
        {[false, true].map((copy) => partners.map(([file, name]) => (
          <li key={`${copy}-${file}`} aria-hidden={copy || undefined}><Image src={`/images/partners/${file}.svg`} alt={name} width={140} height={40} /></li>
        )))}
      </ul>
    </div>
  </div>
);
