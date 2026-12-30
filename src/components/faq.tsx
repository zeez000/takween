import {Reveal} from "@/components/reveal";
import {SectionHeading} from "@/components/ui";
import {site} from "@/config/site";

const QUESTIONS = [
  ["Do I need a 3D file?","Not to get in touch. A description, a sketch or a few measurements is enough to start. Printing does need a 3D model, so how to get one is part of the first conversation."],
  ["Which file types can you work with?","STL and 3MF files describe printable geometry directly. STEP files work too, but need converting and checking first."],
  ["How much will it cost?","It depends on size, material, print time and quantity, so each part is quoted individually. You see the price before anything is made."],
  ["How long does it take?","Turnaround is confirmed with your quotation. If you have a deadline, mention it in your first message."],
  ["Will it look like a moulded part?","Not exactly. FDM prints are built in layers, and fine lines are usually visible on the surface. If finish matters, say so early because it affects how the part is printed."],
  ["Are you open for orders?",`Not yet. Our status is: ${site.serviceStatus.toLowerCase()}. You can email us about your idea now.`]
];

export function Faq() {
  return <section id="questions" className="shell section"><Reveal><div className="faq-layout">
    <SectionHeading eyebrow="06 / GOOD QUESTIONS" title="Before you ask."/>
    <div className="faq-list">{QUESTIONS.map(([question,answer])=>
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    )}</div>
  </div></Reveal></section>;
}
