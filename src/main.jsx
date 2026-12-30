import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { Services, ServiceDetail } from './pages/Services.jsx';
import Solutions from './pages/Solutions.jsx';
import Technologies from './pages/Technologies.jsx';
import Company from './pages/Company.jsx';
import Contact from './pages/Contact.jsx';
import Privacy from './pages/Privacy.jsx';
import './styles.css';

function NotFound(){return <section className="section"><div className="container"><h1>Page not found.</h1><p>Let's get you back on track.</p><Link to="/" className="button primary">Back to home</Link></div></section>}
createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path="services" element={<Services/>}/>
    <Route path="services/:slug" element={<ServiceDetail/>}/>
    <Route path="solutions" element={<Solutions/>}/>
    <Route path="technologies" element={<Technologies/>}/>
    <Route path="company" element={<Company/>}/>
    <Route path="contact" element={<Contact/>}/>
    <Route path="privacy" element={<Privacy/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes></BrowserRouter></React.StrictMode>
);
