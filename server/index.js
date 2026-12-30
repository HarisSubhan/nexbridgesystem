import { createApp } from './app.js';
const port=Number(process.env.PORT||3000);
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid PORT');
const app=createApp();
const server=app.listen(port,'0.0.0.0',()=>{
  console.log('NexBridgeSystem running on port '+port);
  if(!process.env.SMTP_PASS)console.log('SMTP credentials not set; email inquiries will return a configuration notice.');
});
process.on('SIGTERM',()=>server.close());
process.on('SIGINT',()=>server.close());
