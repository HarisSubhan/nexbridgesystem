import { Link } from 'react-router-dom';
import BridgeArt from '../components/BridgeArt.jsx';
import { ButtonLink } from '../components/Layout.jsx';
import { PageMeta, ContactBanner } from '../components/Shared.jsx';

export default function Home(){
  return <>
    <PageMeta title="Digital Engineering & IT Solutions" description="NexBridgeSystem creates custom software, web and mobile products, and connected digital systems for modern businesses."/>
    <section className="home-hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Digital engineering &amp; IT solutions</p>
          <h1>Engineering<br/>what's <span>next.</span></h1>
          <p className="hero-desc">We transform complex challenges into beautifully simple digital experiences.</p>
          <ButtonLink to="/contact">Discuss a project</ButtonLink>
        </div>
        <BridgeArt/>
      </div>
    </section>
    <section className="home-directory" aria-label="Explore NexBridgeSystem">
      <div className="container directory-grid">
        <Link to="/services"><h2>Software &amp; Systems</h2><span>Explore services</span></Link>
        <Link to="/solutions"><h2>Digital Products</h2><span>Explore solutions</span></Link>
        <Link to="/technologies"><h2>Modern Technology</h2><span>Explore technologies</span></Link>
      </div>
    </section>
    <section className="section editorial">
      <div className="container editorial-grid">
        <div><p className="eyebrow">What matters to us</p><h2>Technology should make business simpler.</h2></div>
        <div><p>At NexBridgeSystem, we bring clear strategy and thoughtful engineering together. From a new website to a complex business platform, our approach starts with understanding the outcome you need.</p><p>We focus on the right solution, with a straightforward development process and a dependable experience for your users.</p><Link to="/company" className="text-link">Learn about our approach</Link></div>
      </div>
    </section>
    <ContactBanner/>
  </>;
}
