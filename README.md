# NexBridgeSystem — React + Node.js Website

A responsive, multi-page technology company website using the approved soft-white (#F5F7F6), emerald teal (#008F79), and dark graphite (#172126) brand palette. It includes the original company wordmark and favicon, an original interactive canvas animation, React Router navigation, individual service pages, and an Express contact form backend.

## Requirements

- Node.js 22.14+ (Node.js 22 LTS or newer recommended)
- npm
- A hosting plan supporting a continuously running Node.js web application
- Hostinger Business Email mailbox credentials for contact@nexbridgesystem.com

## Run locally

1. Extract this package and open the project directory in VS Code or your terminal.
2. Install dependencies with `npm ci`.
3. Run `npm run dev` — Vite normally serves the frontend on http://localhost:5173 and the backend runs at http://localhost:3000.
4. For a production-style check, run `npm run build` followed by `npm start`, then open http://localhost:3000.

## Configure the contact form

The website sends project inquiries to **contact@nexbridgesystem.com** through authenticated SMTP rather than opening a visitor's email app. The recipient is fixed in the backend and the visitor's email is used as Reply-To, so you can reply directly to the prospective customer.

Copy `.env.example` to `.env` for local development, or add the same variables in the hosting dashboard's environment configuration. For the confirmed Hostinger Business Email provider:

```dotenv
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@nexbridgesystem.com
SMTP_PASS=YOUR_ACTUAL_MAILBOX_PASSWORD
```

Set the mailbox password securely in the hosting environment. It is **not** the Hostinger dashboard account password. The archive does not contain credentials, so real delivery remains disabled until this is set. Do not put your actual password in the frontend, upload .env publicly, commit it to Git, or share it in chat. Keep SSL certificate verification enabled.

Hostinger's official configuration instructions: https://www.hostinger.com/support/1575756-how-to-get-email-account-configuration-details-for-hostinger-email/

When deployed, send one test inquiry through the form and verify that the email arrives in the mailbox (check spam as needed). The application reports success only after the SMTP transport accepts the message.

## Deploy to Node.js hosting

1. Upload this source project (or connect its Git repository) to a Node.js-capable hosting environment.
2. Set the Node version, preferably 22 LTS or newer, and install dependencies using `npm ci`.
3. Build command: `npm run build`.
4. Start command: `npm start`. The app defaults to port 3000; the hosting platform may set PORT.
5. Configure the SMTP variables above and `APP_ORIGIN=https://nexbridgesystem.com,https://www.nexbridgesystem.com`. If your hosting provider operates one trusted reverse proxy directly in front of Node, enable TRUST_PROXY=1; otherwise keep it disabled.
6. Point your domain to your Node.js app according to the hosting provider's instructions and enable HTTPS. Do not change existing MX/email DNS records just to deploy the website.
7. Test all navigation, a service detail page, and the contact form on desktop and mobile.

A static-only host or ordinary PHP-only cPanel deployment will not run Express. Use a Node.js application manager, VPS or another Node-capable host. The production Express server serves the built `dist` frontend and handles `/api/contact`. No separate frontend CORS setup is required.

## Structure

- `src/` React pages, routing, components, custom canvas hero and styles.
- `server/` Express API and authenticated Nodemailer transport.
- `public/assets/` company logo and favicon.
- `public/robots.txt`, `public/sitemap.xml` SEO fundamentals.
- `tests/` contact API integration and multi-page metadata tests.
- `dist/` production frontend generated with `npm run build`.
- `.env.example` public configuration template; never include real secrets.

## Validation

Run `npm run build && npm test`. Tests simulate successful and rejected email delivery, validate the fixed recipient and Reply-To, check server-side form validation and rate limiting, and verify distinct route metadata. They do not send real emails.

The in-memory rate limiter protects a single application instance. A high-traffic public deployment should use a shared rate limiter and additional bot protection appropriate to the hosting platform. The basic privacy page describes the implemented form flow; review it against the company's actual policies before public launch.
