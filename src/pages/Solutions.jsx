import { Link } from 'react-router-dom';
import { services, solutions } from '../data.js';
import { PageMeta, PageHero, ContactBanner } from '../components/Shared.jsx';
export default function Solutions(){
  return <>
    <PageMeta title="Business Technology Solutions" description="Explore practical solutions for business operations, digital products, digital commerce, and product modernization."/>
    <PageHero label="Solutions" title="Complex challenges. Clear solutions." description="Start with the business problem, then use the right technology to create an experience that works."/>
    <section className="section"><div className="container solution-list">{solutions.map(s=><article key={s.title} className="solution-row"><h2>{s.title}</h2><div><p>{s.text}</p><div className="solution-links">{s.services.map(slug=>{const service=services.find(v=>v.slug===slug);return <Link key={slug} to={'/services/'+slug}>{service.title}</Link>})}</div></div></article>)}</div></section>
    <ContactBanner/>
  </>;
}
