import { PageMeta, PageHero, ContactBanner } from '../components/Shared.jsx';
export default function Company(){
  return <>
    <PageMeta title="About NexBridgeSystem" description="Learn how NexBridgeSystem approaches business-first technology, thoughtful engineering and clear delivery."/>
    <PageHero label="Our company" title="Bridging business to the future." description="NexBridgeSystem is an IT solutions company that believes technology should solve problems, not create new ones."/>
    <section className="section"><div className="container editorial-grid"><div><p className="eyebrow">Our perspective</p><h2>Build with purpose.</h2></div><div><p>Every business has different priorities. We start with yours, then work toward a solution that fits your organization and the people using it.</p><p>We value practical design, careful development, clear communication, and an honest understanding of project scope.</p></div></div></section>
    <section className="section white-section"><div className="container"><p className="eyebrow">Our approach</p><h2>From idea to launch.</h2><div className="process-list"><article><h3>Understand</h3><p>Discuss your business goals, requirements and constraints, then define a realistic plan.</p></article><article><h3>Engineer</h3><p>Create an intuitive design, build the right solution, and test along the way.</p></article><article><h3>Deliver</h3><p>Prepare for launch, document key workflows and identify opportunities to improve.</p></article></div></div></section>
    <ContactBanner/>
  </>;
}
