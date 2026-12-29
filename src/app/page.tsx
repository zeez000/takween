import Link from "next/link";
import type {Metadata} from "next";
import {getSeoConfig} from "@/lib/seo";
import {AssemblyExperience} from "@/components/assembly/assembly-experience";
import {EntryScreen} from "@/components/entry-screen";
import {Header} from "@/components/header";
import {Faq} from "@/components/faq";
import {HeroEmblem} from "@/components/hero-emblem/hero-emblem";
import {MaterialGuide} from "@/components/material-guide";
import {PublicContact} from "@/components/public-contact";
import {Reveal} from "@/components/reveal";
import {ButtonLink,Placeholder,SectionHeading} from "@/components/ui";
import {serviceCategories,site,UNCONFIRMED} from "@/config/site";
const seo = getSeoConfig();
export const metadata:Metadata={alternates:seo.url?{canonical:`${seo.url}/`}:undefined};
const capabilityRows:[string,string][] = [
  ["Process",site.capabilities.technology],
  ["Build volume",site.capabilities.buildVolume],
  ["Layer heights",site.capabilities.layerHeights],
  ["Tolerances",site.capabilities.dimensionalTolerance],
  ["Turnaround",site.capabilities.turnaround]
];
// Rows appear on their own once a real value replaces "To be confirmed" in site.ts.
const confirmedRows = capabilityRows.filter(([,value])=>value!==UNCONFIRMED);
const pendingRows = capabilityRows.filter(([,value])=>value===UNCONFIRMED).map(([label])=>label.toLowerCase());
const organization = {
  "@context":"https://schema.org", "@type":"Organization",
  name:"TAKWEEN LABS", alternateName:site.name, description:site.description,
  ...(seo.url?{url:seo.url}:{}),
  areaServed:{"@type":"City",name:"Bengaluru",alternateName:"Bangalore"}
};
export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,"\\u003c")}}/><EntryScreen/><Header/><main id="main-content" className="home">
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="eyebrow"><span className="status-dot"/>{site.location}</p><p className="hero-prelude">FROM AN IDEA. TO SOMETHING REAL.</p><h1 id="hero-title">YOU NAME IT.<br/><span>WE MAKE IT.</span></h1><p className="hero-description">Custom plastic 3D printing for the things you imagine, the problems you solve, and the parts you need next.</p><div className="button-row"><ButtonLink href="#quote">Start with your idea ↗</ButtonLink><ButtonLink href="#process" secondary>See how it works ↓</ButtonLink></div><div className="hero-footnote"><span>{site.serviceStatus}</span><span>Custom FDM / PLA / PETG</span></div></div>
      <HeroEmblem/>
    </section>
    <AssemblyExperience/>
    <div className="principles"><div className="shell principles-inner"><span>IDEA → DESIGN → PRINT</span><span>SMALL DETAILS. REAL POSSIBILITIES.</span><span>BUILT LAYER BY LAYER</span></div></div>
    <section id="about" className="shell section"><Reveal><div className="about-layout"><SectionHeading eyebrow="01 / THE STUDIO" title="A place for your next possibility."/><div className="about-copy"><p className="large-copy">A new, independent 3D printing studio with factory roots.</p><p>We are setting up inside the Fateen Technologies factory in Rajajinagar, Bengaluru, to make custom plastic parts, one conversation at a time.</p><p>For students, startups, manufacturers, local businesses and anyone with an idea. Every job starts with a look at the design, the material and what the part has to do.</p></div></div></Reveal></section>
    <section id="services" className="shell section"><Reveal><SectionHeading eyebrow="02 / CUSTOM PRINTING" title="What do you want to make?">Three good places to start. If yours does not fit neatly, ask anyway.</SectionHeading><div className="cards three-columns">{serviceCategories.map(category=><article className="service-card" key={category.number}><span className="card-number">{category.number} /</span><h3>{category.title}</h3><p>{category.description}</p><div className="card-footer">{category.example}</div></article>)}</div></Reveal></section>
    <section id="process" className="process-band"><div className="shell section"><Reveal><SectionHeading eyebrow="03 / FROM FILE TO FORM" title="Layer by layer. Step by step.">FDM printing builds a plastic object by depositing heated material along a toolpath, one layer at a time.</SectionHeading><ol className="process-grid">{[
      ["Share the idea","Describe the purpose, dimensions and quantity. A design file helps when available."],
      ["Review the details","Printability, material, orientation and open design questions are checked before anything is priced."],
      ["Approve a quotation","You see the price and turnaround first. Nothing is made until you agree."],
      ["Print & inspect","Once we open, approved parts are printed and checked against what was agreed."]
    ].map(([title,description],index)=><li key={title}><span className="step-number">0{index+1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></Reveal></div></section>
    <section id="materials" className="shell section"><Reveal><div className="materials-layout"><SectionHeading eyebrow="04 / MATERIAL MATTERS" title="Choose for the purpose.">We are starting with two plastics. Pick what your part has to handle to see which one to ask about.</SectionHeading><div className="material-list"><article><span className="material-code">PLA</span><div><h3>Ideas take shape.</h3><p>Crisp and stiff. Suits concept models, visual prototypes and many indoor objects. Keep it away from heat.</p></div></article><article><span className="material-code">PETG</span><div><h3>Ready for some wear.</h3><p>Tougher and less brittle, with more heat tolerance than PLA. Suits many practical parts.</p></div></article><dl className="capability-list">{confirmedRows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{pendingRows.length>0&&<p className="form-note capability-note">Still to be confirmed: {pendingRows.join(" and ")}.</p>}</div></div><MaterialGuide/></Reveal></section>
    <section id="portfolio" className="shell section"><Reveal><SectionHeading eyebrow="05 / THE WORK TO COME" title="Space for things worth showing.">We are new, so there is no customer work to show yet. Here is what this space is for.</SectionHeading><div className="portfolio-empty"><div className="outline-part" aria-hidden="true">+</div><div><span className="pill">PORTFOLIO COMING LATER</span><h3>Real work belongs here.</h3><p>Completed parts, photographs and project notes will be added with permission.</p></div></div><div className="cards two-columns coming-next"><Placeholder title="Private order tracking">Follow your part from approval to finished print through a private link.<Link className="text-link" href="/track">See tracking status →</Link></Placeholder><Placeholder title="Product catalogue">Ready-to-order pieces, shown with real photographs and confirmed details.</Placeholder></div></Reveal></section>
    <Faq/>
    <section id="quote" className="quote-band"><div className="shell section quote-layout"><div><SectionHeading eyebrow="07 / YOUR NEXT PROJECT" title="Let's start with an idea.">A few plain sentences are enough. You do not need drawings or technical terms.</SectionHeading><div className="quote-aside"><p className="eyebrow">BEFORE YOU BEGIN</p><p>Size, quantity, where the part will be used and any deadline matter most. Rough numbers are fine.</p><p>Already have an STL, 3MF or STEP file? Say so in your first message.</p></div></div><PublicContact/></div></section>
    <section id="fateen" className="shell section fateen-section"><Reveal><p className="eyebrow">THE INDUSTRIAL FOUNDATION</p><h2>NEED SOMETHING<br/>BEYOND PLASTIC?</h2><div className="fateen-layout"><div><h3>{site.fateen.name}</h3><p>The planned home of the 3D printing studio brings a connection to an existing factory. Potential machining capabilities can be discussed after their scope and availability are confirmed.</p><p className="fateen-statement">{site.fateen.statement}</p></div><div><ul className="capability-tags">{site.fateen.capabilities.map(capability=><li key={capability.name}><span>{capability.name}</span><small>Availability unconfirmed</small></li>)}</ul><p className="form-note">Listed for context only. These capabilities are not open for booking through this website.</p></div></div></Reveal></section>
  </main><footer className="footer"><div className="shell"><div className="footer-top"><div className="wordmark"><strong>{site.name}<span>.</span></strong><small>{site.tagline}</small></div><div><p>{site.location}</p><a className="text-link" href={`mailto:${site.enquiryEmail}`}>{site.enquiryEmail}</a></div></div><div className="footer-bottom"><p>{site.serviceStatus} · Independent 3D printing studio</p><Link className="footer-top-link" href="#main-content">Back to top ↑</Link></div></div></footer></>;
}
