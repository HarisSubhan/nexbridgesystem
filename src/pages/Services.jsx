import { Link, useParams } from 'react-router-dom';
import { services } from '../data.js';
import { PageMeta, PageHero, ContactBanner, ServiceRow } from '../components/Shared.jsx';
import { ButtonLink } from '../components/Layout.jsx';
export function Services(){
  return <>
    <PageMeta title="IT & Software Development Services" description="Explore custom software development, websites, mobile apps, e-commerce, system integration, and SEO."/>
    <PageHero label="Our services" title="Practical technology. Purposeful results." description="From a responsive website to a connected business platform, we focus on what your organization needs to move forward."><ButtonLink to="/contact">Discuss a project</ButtonLink></PageHero>
    <section className="section service-section"><div className="container"><div className="service-list">{services.map(s=><ServiceRow key={s.slug} service={s}/>)}</div></div></section>
    <ContactBanner/>
  </>;
}
export function ServiceDetail(){
  const { slug }=useParams(); const service=services.find(s=>s.slug===slug);
  if(!service)return <section className="section"><div className="container"><h1>Service not found.</h1><ButtonLink to="/services">Explore services</ButtonLink></div></section>;
  return <>
    <PageMeta title={service.title} description={service.summary}/>
    <div className="container breadcrumbs"><Link to="/services">Services</Link><span>/</span><span>{service.title}</span></div>
    <PageHero label={service.category} title={service.title} description={service.summary}><ButtonLink to={'/contact?service='+encodeURIComponent(service.slug)}>Discuss this service</ButtonLink></PageHero>
    <section className="section">
      <div className="container editorial-grid">
        <div><p className="eyebrow">Capabilities</p><h2>What we can help you build.</h2></div>
        <div className="details-list">{service.deliverables.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </div>
    </section>
    <section className="section white-section"><div className="container"><h2>Related services</h2><div className="service-list related">{services.filter(s=>s.slug!==slug).slice(0,3).map(s=><ServiceRow key={s.slug} service={s}/>)}</div></div></section>
    <ContactBanner/>
  </>;
}
