"use client";
import {useState} from "react";

const NEEDS = [
  {need:"Look good on a desk or shelf",answer:"PLA",reason:"It prints cleanly and holds fine detail. Indoors and away from heat, that is usually all a display piece needs."},
  {need:"Test a shape or a fit",answer:"PLA",reason:"A stiff, simple choice for checking size and assembly before you commit to a final part."},
  {need:"Take knocks or flex a little",answer:"PETG",reason:"It tends to bend before it breaks, where PLA is more likely to snap. Clips, brackets and mounts often suit it."},
  {need:"Live near water or outdoors",answer:"PETG",reason:"It copes with moisture and mild outdoor use better than PLA. Long exposure to strong sun still needs discussing."},
  {need:"Sit somewhere hot",answer:"Ask first",reason:"PLA starts to soften at around 60°C and PETG at around 80°C. A parked car or a motor housing can get close, so tell us the temperature."},
  {need:"Touch food or keep someone safe",answer:"Ask first",reason:"Do not assume a printed part is suitable for food contact, medical use or safety-critical loads. Tell us the use before anything else."}
] as const;

export function MaterialGuide() {
  const [selected,setSelected]=useState(0);
  const {answer,reason}=NEEDS[selected];
  return <div className="material-guide" role="group" aria-labelledby="material-guide-title">
    <div>
      <h3 id="material-guide-title">My part needs to…</h3>
      <div className="need-list">{NEEDS.map((item,index)=>
        <button type="button" key={item.need} aria-pressed={index===selected} onClick={()=>setSelected(index)}>{item.need}</button>
      )}</div>
    </div>
    <div className="material-answer" aria-live="polite" aria-atomic="true">
      <p className="material-answer-label">Start with</p>
      <p className="material-answer-name">{answer}</p>
      <p>{reason}</p>
      <p className="form-note">A starting point only. The final choice is made after reviewing your design.</p>
    </div>
  </div>;
}
