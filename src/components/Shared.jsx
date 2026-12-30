import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ButtonLink } from './Layout.jsx';

export function PageMeta({title,description}){
  useEffect(()=>{
    document.title=title+' | NexBridgeSystem';
    const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=description;
  },[title,description]);
  return null;
}
export function PageHero({label,title,description,children}){
  return <section className="page-head"><div className="container page-head-grid"><div><p className="eyebrow">{label}</p><h1>{title}</h1></div><div className="head-text"><p>{description}</p>{children}</div></div></section>
}
export function ContactBanner({title="Let's build what's next."}){
  return <section className="contact-banner"><div className="container banner-inner"><div><h2>{title}</h2><p>Tell us what your business needs. We'll start with a conversation.</p></div><ButtonLink to="/contact">Discuss a project</ButtonLink></div></section>
}
export function ServiceRow({service}){
  return <Link to={'/services/'+service.slug} className="service-row"><h3>{service.title}</h3><p>{service.short}</p><span>Explore service</span></Link>
}
