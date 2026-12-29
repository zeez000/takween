'use client';
import {useState} from 'react';

const TEMPLATE=`What I need:
What it is for:
Rough size (mm):
Quantity:
Indoors, outdoors or near heat:
Material, if known (PLA / PETG / please advise):
Needed by:
I have a 3D file (yes / no):`;

/** Copies an outline to the clipboard. It collects and sends nothing. */
export function BriefTemplate(){
  const [message,setMessage]=useState('');
  async function copy(){
    try{await navigator.clipboard.writeText(TEMPLATE);setMessage('Copied. Paste it into your email.');}
    catch{setMessage('Copying is blocked here. Select the text above instead.');}
  }
  return <div className="brief-template">
    <pre>{TEMPLATE}</pre>
    <div className="brief-actions">
      <button type="button" className="button button-secondary" onClick={copy}>Copy outline</button>
      <span role="status">{message}</span>
    </div>
  </div>;
}
