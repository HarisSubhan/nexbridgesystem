import { useEffect, useState } from 'react';
import { Outlet, NavLink, Link, useLocation } from 'react-router-dom';

const nav = [['Home','/'],['Services','/services'],['Solutions','/solutions'],['Technologies','/technologies'],['Company','/company']];
export const ButtonLink = ({to,children,variant='primary',...props}) => <Link className={'button '+variant} to={to} {...props}>{children}</Link>;
export function Brand(){return <Link className="brand" to="/" aria-label="NexBridgeSystem home"><span className="wordmark" aria-hidden="true"></span></Link>}
export default function Layout(){
  const [menu,setMenu]=useState(false);
  const {pathname}=useLocation();
  useEffect(()=>{setMenu(false);window.scrollTo({top:0,behavior:'instant'});},[pathname]);
  useEffect(()=>{
    const onKey=e=>{if(e.key==='Escape')setMenu(false)};
    document.addEventListener('keydown',onKey);
    return()=>document.removeEventListener('keydown',onKey);
  },[]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <div className="container header-inner">
        <Brand/>
        <button type="button" className="menu-button" aria-expanded={menu} aria-controls="main-nav" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(v=>!v)}><span></span><span></span><span></span></button>
        <nav id="main-nav" aria-label="Main navigation" className={menu?'nav open':'nav'}>
          {nav.map(([label,link])=><NavLink key={link} to={link} end={link==='/'}>{label}</NavLink>)}
          <NavLink to="/contact" className="button outline nav-contact">Let's talk</NavLink>
        </nav>
      </div>
    </header>
    <main id="main"><div key={pathname} className="page-transition"><Outlet/></div></main>
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div><Brand/><p>Bridging Business to the Future.</p></div>
          <nav aria-label="Footer navigation">{nav.slice(1).map(([label,link])=><Link key={link} to={link}>{label}</Link>)}<Link to="/contact">Contact</Link></nav>
          <a href="mailto:contact@nexbridgesystem.com" className="email-link">contact@nexbridgesystem.com</a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NexBridgeSystem. All rights reserved.</span><Link to="/privacy">Privacy</Link></div>
      </div>
    </footer>
  </>;
}
