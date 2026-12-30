import { technologyGroups } from '../data.js';
import { PageMeta, PageHero, ContactBanner } from '../components/Shared.jsx';
export default function Technologies(){
  return <>
    <PageMeta title="Our Technologies" description="Explore the technologies we use in React, Next.js, Node.js, mobile applications, APIs, databases and WordPress."/>
    <PageHero label="Technologies" title="Built with the right tools." description="We choose technology based on the requirements, scale, and long-term maintainability of each solution."/>
    <section className="section"><div className="container tech-grid">{technologyGroups.map(g=><article className="tech-panel" key={g.title}><h2>{g.title}</h2><p>{g.description}</p><ul>{g.tools.map(t=><li key={t}>{t}</li>)}</ul></article>)}</div></section>
    <ContactBanner/>
  </>;
}
