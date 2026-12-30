import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { makeMessage, CONTACT_EMAIL } from '../server/mail.js';
import fs from 'node:fs/promises';
import nodemailer from 'nodemailer';

const valid={name:'Sample Client',email:'client@example.com',company:'Sample Business',service:'web-development',message:'We would like to discuss a modern website.',website:''};
const env={SMTP_USER:CONTACT_EMAIL,APP_ORIGIN:'https://nexbridgesystem.com'};
async function withApp(options,fn){
  const app=createApp({env, ...options});
  const server=await new Promise(resolve=>{const listener=app.listen(0,'127.0.0.1',()=>resolve(listener));});
  try{await fn('http://127.0.0.1:'+server.address().port);}finally{await new Promise(resolve=>server.close(resolve));}
}
const post=(base,body,headers={})=>fetch(base+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
test('contact submits a fixed-recipient email with visitor Reply-To', async()=>{
  const sent=[];
  await withApp({transport:{sendMail:async message=>{sent.push(message);return {accepted:[CONTACT_EMAIL],rejected:[]};}}},async base=>{
    const response=await post(base,{...valid,to:'attacker@example.com'});
    assert.equal(response.status,200);assert.equal((await response.json()).ok,true);
    assert.equal(sent.length,1);assert.equal(sent[0].to,CONTACT_EMAIL);
    assert.equal(sent[0].from.address,CONTACT_EMAIL);
    assert.equal(sent[0].replyTo.address,valid.email);
    assert.match(sent[0].text,/Sample Business/);assert.match(sent[0].text,/Website Development/);
    assert.match(sent[0].text,/modern website/);
  });
});
test('Nodemailer can construct the actual RFC email without contacting real SMTP',async()=>{
  const transport=nodemailer.createTransport({streamTransport:true,buffer:true,newline:'unix'});
  const info=await transport.sendMail(makeMessage({...valid,serviceLabel:'Website Development'},CONTACT_EMAIL));
  const mime=info.message.toString();
  assert.match(mime,/To: contact@nexbridgesystem\.com/);
  assert.match(mime,/Reply-To: Sample Client <client@example\.com>/);
  assert.match(mime,/New website project inquiry/);
});
test('validation blocks invalid email, spam field and invalid service',async()=>{
  let sends=0;
  await withApp({transport:{sendMail:async()=>{sends++;}}},async base=>{
    for(const value of [{...valid,email:'broken'},{...valid,website:'spam'},{...valid,service:'invalid'},{...valid,name:'Injected\nHeader'},{...valid,message:'short'}]){
      const response=await post(base,value);assert.equal(response.status,400);
    }
    assert.equal(sends,0);
  });
});
test('rejects foreign origins',async()=>{
  await withApp({transport:{sendMail:async()=>{throw Error('Should not call')}}},async base=>{
    const response=await post(base,valid,{Origin:'https://unrelated.example'});assert.equal(response.status,403);
  });
});
test('missing SMTP configuration is not reported as sent',async()=>{
  await withApp({transport:null},async base=>{
    const response=await post(base,valid);assert.equal(response.status,503);assert.equal((await response.json()).ok,false);
  });
});
test('SMTP rejection is reported as failure',async()=>{
  await withApp({transport:{sendMail:async()=>({accepted:[],rejected:[CONTACT_EMAIL]})}},async base=>{
    const response=await post(base,valid);assert.equal(response.status,502);assert.equal((await response.json()).ok,false);
  });
});
test('protects the API with a rate limit',async()=>{
  await withApp({transport:{sendMail:async()=>({accepted:[CONTACT_EMAIL]})},rateLimit:2},async base=>{
    assert.equal((await post(base,valid)).status,200);
    assert.equal((await post(base,valid)).status,200);
    assert.equal((await post(base,valid)).status,429);
  });
});
test('all multi-page routes resolve with unique metadata and proper 404',async()=>{
  await fs.access(new URL('../dist/index.html',import.meta.url));
  await withApp({transport:null},async base=>{
    for(const [route,title] of [['/','Digital Engineering'],['/services','IT &amp; Software'],['/services/web-development','Website Development'],['/solutions','Business Technology'],['/technologies','Our Technologies'],['/company','About NexBridgeSystem'],['/contact','Contact | Start a Project'],['/privacy','Website Privacy']]){
      const response=await fetch(base+route,{headers:{Accept:'text/html'}});
      assert.equal(response.status,200,route);
      assert.ok((await response.text()).includes('<title>'+title),route);
    }
    assert.equal((await fetch(base+'/does-not-exist',{headers:{Accept:'text/html'}})).status,404);
    assert.equal((await fetch(base+'/api/not-found')).status,404);
  });
});
