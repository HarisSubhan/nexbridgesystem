import nodemailer from 'nodemailer';
export const CONTACT_EMAIL = 'contact@nexbridgesystem.com';
export function makeTransport(env = process.env) {
  const host = env.SMTP_HOST?.trim();
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASS;
  const port = Number(env.SMTP_PORT || 465);
  const secure = env.SMTP_SECURE === undefined ? port === 465 : env.SMTP_SECURE === 'true';
  if (!host || !user || !pass || !Number.isInteger(port) || port<1 || port>65535) return null;
  // Require modern TLS. Do not disable certificate validation.
  return nodemailer.createTransport({
    host, port, secure, requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    tls: { minVersion: 'TLSv1.2' }
  });
}
export function makeMessage(inquiry, from) {
  // The visitor is only Reply-To: the authenticated mailbox must be From.
  // The destination is fixed and never controlled by the request.
  return {
    from: { name: 'NexBridgeSystem Website', address: from },
    to: CONTACT_EMAIL,
    replyTo: { name: inquiry.name, address: inquiry.email },
    subject: 'New website project inquiry',
    text: [
      'New project inquiry from nexbridgesystem.com',
      '',
      'Name: '+inquiry.name,
      'Email: '+inquiry.email,
      'Company: '+(inquiry.company||'Not specified'),
      'Service: '+(inquiry.serviceLabel||'Not sure yet'),
      '',
      'Project details:',
      inquiry.message,
      '',
      'Reply to this email to contact the prospective client.'
    ].join('\n')
  };
}
