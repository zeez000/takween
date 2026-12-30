'use client';
import {useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
import {BriefTemplate} from '@/components/brief-template';
import {site} from '@/config/site';
const OperationalForm=dynamic(()=>import('@/components/quote-form').then(m=>m.QuoteForm));

/** Manual contact is the server-rendered and fail-closed public default. */
export function PublicContact(){
  const [enabled,setEnabled]=useState(false);
  useEffect(()=>{
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),5000);
    void fetch('/api/operational/intake-config',{cache:'no-store',signal:controller.signal})
      .then(async response=>{
        if(!response.ok)return;
        const config=await response.json();
        if(!controller.signal.aborted)setEnabled(config?.enabled===true||config?.emailEnabled===true);
      }).catch(()=>{/* Unavailable configuration keeps manual email visible. */})
      .finally(()=>clearTimeout(timer));
    return()=>{controller.abort();clearTimeout(timer);};
  },[]);
  if(enabled)return <OperationalForm/>;
  return <div className="quote-form" aria-labelledby="manual-contact-title">
    <p className="eyebrow">CONTACT THE STUDIO</p>
    <h3 id="manual-contact-title">Tell us what you have in mind.</h3>
    <p>Copy the outline, fill in what you know and email it to us. Leave gaps where you are not sure.</p>
    <BriefTemplate/>
    <a className="button" href={`mailto:${site.enquiryEmail}`}>Email TAKWEEN LABS ↗</a>
    <p className="contact-address">{site.enquiryEmail}</p>
    <p className="form-note">The button opens your email app, and you send the message from there. This website does not submit enquiries or upload files.</p>
    <p className="form-note">An email starts a conversation, not an order. Feasibility, price and timing are confirmed personally.</p>
  </div>;
}
