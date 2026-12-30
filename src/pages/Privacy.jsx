import { PageMeta, PageHero } from '../components/Shared.jsx';
export default function Privacy(){
  return <>
    <PageMeta title="Website Privacy" description="Information about how NexBridgeSystem handles website project inquiries."/>
    <PageHero label="Privacy" title="Your project inquiry." description="This page describes how the website's contact form is designed to handle your information."/>
    <section className="section"><div className="container narrow prose">
      <h2>What we collect</h2><p>When you submit an inquiry, the website uses the information you provide: your name, email address, optional company and service, and project details.</p>
      <h2>How inquiries are used</h2><p>The form sends your information to contact@nexbridgesystem.com so that NexBridgeSystem can review and respond to your message. This application does not maintain a separate contact-form database.</p>
      <h2>Hosting and email</h2><p>The hosting and email providers may process technical or message information as part of operating these services. Hostinger Business Email is the intended email provider.</p>
      <h2>Contact</h2><p>For questions about your inquiry or the handling of your information, email <a href="mailto:contact@nexbridgesystem.com">contact@nexbridgesystem.com</a>.</p>
    </div></section>
  </>;
}
