import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { services } from '../data.js';
import { PageMeta } from '../components/Shared.jsx';

export default function Contact(){
  const [params]=useSearchParams();
  const initialService=services.some(s=>s.slug===params.get('service'))?params.get('service'):'';
  const [status,setStatus]=useState({type:'idle',message:''});
  const [sending,setSending]=useState(false);
  async function submit(event){
    event.preventDefault();
    const form=event.currentTarget;
    if(sending)return;
    setSending(true);setStatus({type:'idle',message:''});
    try{
      const data=Object.fromEntries(new FormData(form));
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      const result=await response.json().catch(()=>({}));
      if(!response.ok || !result.ok)throw new Error(result.message||'We could not send your inquiry. Please try again or email us directly.');
      setStatus({type:'success', message:'Thank you! Your inquiry has been accepted by our email server.'});
      form.reset();
    }catch(error){
      setStatus({type:'error',message:error instanceof TypeError?'Unable to connect. Please try again or email us directly.':error.message});
    }finally{setSending(false)}
  }
  return <>
    <PageMeta title="Contact | Start a Project" description="Contact NexBridgeSystem about your next software, web, mobile or technology project."/>
    <section className="contact-page">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Get in touch</p>
          <h1>Let's build<br/>what's next.</h1>
          <p>Tell us what you'd like to create, improve or connect. We'll start with a conversation about your business.</p>
          <div className="contact-address"><span>Email</span><a href="mailto:contact@nexbridgesystem.com">contact@nexbridgesystem.com</a></div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>Tell us about your project.</h2>
          <p className="form-intro">Fields marked with * are required.</p>
          <div className="form-grid">
            <label>Full name *<input autoComplete="name" name="name" placeholder="Your name" required minLength={2} maxLength={100}/></label>
            <label>Work email *<input autoComplete="email" name="email" type="email" placeholder="you@company.com" required maxLength={254}/></label>
            <label>Company<input autoComplete="organization" name="company" placeholder="Company name" maxLength={150}/></label>
            <label>Service<select name="service" defaultValue={initialService}><option value="">Select a service</option>{services.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}<option value="other">Other / Not sure</option></select></label>
          </div>
          <label>Project details *<textarea name="message" rows={6} placeholder="What would you like to build?" required minLength={15} maxLength={4000}/></label>
          <div className="honeypot" aria-hidden="true"><label>Website (leave blank)<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
          <button type="submit" className="button primary" disabled={sending}>{sending?'Sending inquiry…':'Send inquiry'}</button>
          <p className="form-note">Your details are used to respond to your inquiry. <a href="/privacy">Privacy information</a></p>
          {status.message && <p role={status.type==='error'?'alert':'status'} className={'form-status '+status.type}>{status.message}</p>}
        </form>
      </div>
    </section>
  </>;
}
