import express from 'express';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { services } from '../src/data.js';
import { CONTACT_EMAIL, makeMessage, makeTransport } from './mail.js';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const knownServices = new Map(services.map(s=>[s.slug,s.title]));
const META = {
  '/':['Digital Engineering & IT Solutions','NexBridgeSystem creates custom software, web and mobile products, and connected digital systems for modern businesses.'],
  '/services':['IT & Software Development Services','Explore custom software, websites, mobile apps, e-commerce, integrations and SEO.'],
  '/solutions':['Business Technology Solutions','Practical technology solutions for business operations, digital products and commerce.'],
  '/technologies':['Our Technologies','Modern technologies for applications, APIs, storage, mobile development and digital commerce.'],
  '/company':['About NexBridgeSystem','Our business-first technology, thoughtful engineering and delivery approach.'],
  '/contact':['Contact | Start a Project','Contact NexBridgeSystem to discuss your next technology project.'],
  '/privacy':['Website Privacy','Information about how the NexBridgeSystem project inquiry form handles your details.']
};
for (const service of services) META['/services/'+service.slug]=[service.title,service.summary];
const escapeHTML = value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function validateInquiry(body) {
  if(!body || typeof body!=='object' || Array.isArray(body))return {error:'Invalid inquiry.'};
  const value = name => typeof body[name]==='string'?body[name].trim():'';
  const name=value('name'), email=value('email'), company=value('company'), service=value('service'), message=value('message');
  if(value('website'))return {error:'Please leave the website field empty.'};
  if(name.length<2||name.length>100||/[\r\n\u0000-\u001f\u007f]/.test(name))return {error:'Please enter a valid name (2–100 characters).'};
  if(email.length>254||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)||/[\r\n\u0000-\u001f\u007f]/.test(email))return {error:'Please enter a valid email address.'};
  if(company.length>150||/[\r\n\u0000-\u001f\u007f]/.test(company))return {error:'Please enter a valid company name.'};
  if(service&&!knownServices.has(service)&&service!=='other')return {error:'Please select a valid service.'};
  if(message.length<15||message.length>4000||/\u0000/.test(message))return {error:'Please enter project details (15–4,000 characters).'};
  return {inquiry:{name,email,company,serviceLabel:knownServices.get(service)||(service==='other'?'Other / Not sure':''),message}};
}
function originAllowed(req, env){
  const header = req.get('Origin');
  if(!header)return true;
  try{
    const origin=new URL(header);
    if(!['http:','https:'].includes(origin.protocol))return false;
    const allowed=new Set((env.APP_ORIGIN||'').split(',').map(s=>s.trim()).filter(Boolean));
    if(allowed.has(origin.origin))return true;
    return origin.host.toLowerCase()===String(req.get('host')||'').toLowerCase();
  }catch{return false;}
}
function rateLimiter({windowMs=15*60_000,max=5}={}){
  const hits=new Map();
  return (req,res,next)=>{
    const now=Date.now();
    if(hits.size>1000) for(const [key,entry] of hits)if(entry.until<=now)hits.delete(key);
    const key=req.ip||req.socket.remoteAddress||'unknown';
    let entry=hits.get(key);
    if(!entry||entry.until<=now){entry={until:now+windowMs,count:0};hits.set(key,entry);}
    if(entry.count>=max){res.setHeader('Retry-After',String(Math.ceil((entry.until-now)/1000)));return res.status(429).json({ok:false,message:'Too many inquiries. Please wait a few minutes or email us directly.'});}
    entry.count++;next();
  };
}
export function createApp({env=process.env, transport, dist=DIST, rateLimit=5}={}){
  const app=express();
  const smtp=transport===undefined?makeTransport(env):transport;
  const sender=env.SMTP_USER?.trim()||CONTACT_EMAIL;
  app.disable('x-powered-by');
  if(env.TRUST_PROXY==='1')app.set('trust proxy',1);
  app.use((req,res,next)=>{
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
    res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'");
    next();
  });
  app.get('/api/health',(req,res)=>res.json({ok:true}));
  app.post('/api/contact',rateLimiter({max:rateLimit}),express.json({limit:'20kb'}),async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    if(!originAllowed(req,env))return res.status(403).json({ok:false,message:'This request is not allowed.'});
    if(!req.is('application/json'))return res.status(415).json({ok:false,message:'Please send a JSON inquiry.'});
    const result=validateInquiry(req.body);
    if(result.error)return res.status(400).json({ok:false,message:result.error});
    if(!smtp)return res.status(503).json({ok:false,message:'Email delivery is not configured yet. Please email contact@nexbridgesystem.com directly.'});
    try {
      const info=await smtp.sendMail(makeMessage(result.inquiry,sender));
      if(Array.isArray(info?.accepted)&&!info.accepted.length)throw new Error('Recipient not accepted');
      if(Array.isArray(info?.rejected)&&info.rejected.length)throw new Error('Recipient rejected');
      return res.status(200).json({ok:true,message:'Your inquiry has been accepted by our email server.'});
    } catch (error) {
      // Log only the transport error code; never write customer details or credentials to logs.
      console.error('Contact email failed:',error?.code||'MAIL_ERROR');
      return res.status(502).json({ok:false,message:'We could not deliver your inquiry right now. Please try again or email contact@nexbridgesystem.com directly.'});
    }
  });
  app.use('/api',(req,res)=>res.status(404).json({ok:false,message:'API endpoint not found.'}));
  app.use(express.static(dist,{index:false,fallthrough:true,maxAge:'1h'}));
  app.get(/.*/,async(req,res,next)=>{
    if(!req.accepts('html')||path.extname(req.path))return res.status(404).send('Not found');
    try{
      const index=await fs.readFile(path.join(dist,'index.html'),'utf8');
      const route=req.path.length>1?req.path.replace(/\/+$/,''):req.path;
      const entry=META[route];
      const [title,description]=entry||['Page not found','This page could not be found.'];
      const canonical='https://nexbridgesystem.com'+route;
      let html=index.replace(/<title>.*?<\/title>/s,'<title>'+escapeHTML(title)+' | NexBridgeSystem</title>');
      html=html.replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,'<meta name="description" content="'+escapeHTML(description)+'">');
      if(entry)html=html.replace('</head>','<link rel="canonical" href="'+escapeHTML(canonical)+'"><meta property="og:type" content="website"><meta property="og:title" content="'+escapeHTML(title)+' | NexBridgeSystem"><meta property="og:description" content="'+escapeHTML(description)+'"></head>');
      else html=html.replace('</head>','<meta name="robots" content="noindex"></head>');
      res.status(entry?200:404).set('Cache-Control','no-cache').type('html').send(html);
    }catch(error){if(error.code==='ENOENT')return res.status(503).send('Website build not found. Run npm run build, or use npm run dev.');next(error);}
  });
  app.use((error,req,res,next)=>{
    if(res.headersSent)return next(error);
    const status=error.type==='entity.too.large'?413:error.type==='entity.parse.failed'?400:500;
    const message=status===413?'Inquiry is too large.':status===400?'Invalid request data.':'Unexpected server error. Please try again.';
    res.status(status).json({ok:false,message});
  });
  return app;
}
