# DevTech Solutions – Website & API

Company website for **DevTech Solutions** with a Node.js backend that stores form submissions in MongoDB and sends email notifications.

```
Devtech-solutions/
├── client/   React 18 + Vite + Tailwind + RTK Query (frontend)
└── server/   Node.js + Express + Mongoose + Nodemailer (backend API)
```

---

## 1. Requirements

| Tool / account | Version / notes | Used for |
|---|---|---|
| [Node.js](https://nodejs.org) | **18.18 or newer** (LTS recommended) | Running client and server |
| npm | Ships with Node.js | Installing packages |
| [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account | Free M0 cluster is enough | Database |
| Gmail account with **2-Step Verification** | Needed to create an App Password | Sending emails |
| Git | Any recent version | Source control |
| VS Code (optional) | – | Editing |

Check your Node version:

```powershell
node -v
npm -v
```

---

## 2. Tech stack

### Frontend (`client/`)
| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI |
| `react-router-dom` | Page routing |
| `@reduxjs/toolkit`, `react-redux` | RTK Query – API calls to the backend |
| `framer-motion` | Animations |
| `lucide-react` | Icons |
| `tailwindcss`, `postcss`, `autoprefixer` | Styling |
| `vite`, `@vitejs/plugin-react` | Dev server and build |

### Backend (`server/`)
| Package | Purpose |
|---|---|
| `express` | HTTP API |
| `mongoose` | MongoDB models and validation |
| `nodemailer` | Email notifications over SMTP |
| `dotenv` | Loads `server/.env` |
| `cors` | Only allows requests from the configured frontend origin |
| `helmet` | Secure HTTP headers |
| `express-rate-limit` | 30 requests per 15 min per IP on `/api` |

---

## 3. Setup

### 3.1 Install dependencies

```powershell
cd client
npm install
cd ../server
npm install
```

### 3.2 Set up MongoDB Atlas

1. Sign in at <https://cloud.mongodb.com> and create a **free (M0) cluster**.
2. **Security → Database Access → Add New Database User**
   - Choose *Password* authentication, set a username and a strong password.
   - Role: *Read and write to any database*.
3. **Security → Network Access → Add IP Address**
   - Add your current public IP (find it at <https://api.ipify.org>).
   - For development only, you may use *Allow access from anywhere* (`0.0.0.0/0`). Restrict this before going live.
   - Wait until the entry shows **Active**.
4. **Database → Connect → Drivers** and copy the connection string:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/
   ```
   Add the database name `devtech` before the `?`:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/devtech?retryWrites=true&w=majority
   ```
   If the password contains special characters (`@ : / ? # [ ] %`), URL-encode them.

### 3.3 Set up Gmail for sending emails

1. Turn on **2-Step Verification** for the Gmail account: <https://myaccount.google.com/security>.
2. Create an **App Password**: <https://myaccount.google.com/apppasswords> (name it e.g. *DevTech website*).
3. Copy the 16-character password (spaces can be removed).

> Port **465** (`SMTP_SECURE=true`) is used because port 587 timed out on some networks. Gmail allows roughly **500 emails/day**; for production consider Brevo, SendGrid or Amazon SES (only the SMTP settings change).

### 3.4 Create `server/.env`

Copy the example and fill in your values:

```powershell
cd server
Copy-Item .env.example .env
```

| Variable | Example | Description |
|---|---|---|
| `PORT` | `5000` | API port |
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster0.xxxx.mongodb.net/devtech?retryWrites=true&w=majority` | Atlas connection string |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed frontend origin(s), comma-separated |
| `SMTP_HOST` | `smtp.gmail.com` | SMTP server (leave empty to disable emails) |
| `SMTP_PORT` | `465` | SMTP port |
| `SMTP_SECURE` | `true` | `true` for 465, `false` for 587 |
| `SMTP_USER` | `devtechsolutions746@gmail.com` | SMTP login |
| `SMTP_PASS` | `abcdabcdabcdabcd` | Gmail App Password |
| `MAIL_FROM` | `"DevTech Solutions <devtechsolutions746@gmail.com>"` | Sender shown in emails |
| `ADMIN_EMAIL` | `devtechsolutions746@gmail.com` | Receives new-submission notifications |
| `SITE_NAME` | `DevTech Solutions` | Used in email subjects/footers |

> **Never commit `.env`.** It is already ignored by `.gitignore`. If a password is ever shared publicly, rotate it immediately (Atlas → Database Access → Edit Password; Google → App Passwords → revoke and recreate).

### 3.5 (Optional) Client environment

In development the client calls `/api/...` and Vite proxies it to `http://localhost:5000` (see `client/vite.config.js`), so no client `.env` is needed.

For production, create `client/.env.production`:

```
VITE_API_URL=https://your-api-domain.com
```

---

## 4. Running the project

Open **two terminals** from the project root.

**Terminal 1 – backend**
```powershell
cd server
npm run dev
```
Expected output:
```
Connected to MongoDB
SMTP ready
API listening on http://localhost:5000
```

**Terminal 2 – frontend**
```powershell
cd client
npm run dev
```
Open <http://localhost:5173>.

### Scripts

| Folder | Command | Description |
|---|---|---|
| `client` | `npm run dev` | Dev server with hot reload (port 5173) |
| `client` | `npm run build` | Production build and static pre-rendered routes into `client/dist` |
| `client` | `npm run preview` | Preview the production build (port 4173) |
| `server` | `npm run dev` | API with auto-restart on file changes |
| `server` | `npm start` | API for production |

---

## 5. How it works

```mermaid
flowchart LR
  U[Visitor] --> C[React client<br/>RTK Query]
  C -- POST /api/... --> S[Express API]
  S --> V{Mongoose<br/>validation}
  V -- invalid --> E400[400 Invalid input]
  V -- valid --> DB[(MongoDB Atlas<br/>devtech)]
  DB --> R[201 Created]
  S -- after save --> M[Nodemailer]
  M --> A[Admin notification]
  M --> P[Confirmation to visitor]
```

### Forms → API → collections

| Website form | Client file | Endpoint | Collection | Emails |
|---|---|---|---|---|
| Contact enquiry | `client/src/pages/Contact.jsx` | `POST /api/enquiries` | `enquiries` | Admin + visitor copy |
| Job application | `client/src/pages/Careers.jsx` | `POST /api/applications` | `applications` | Admin + applicant |
| Quote builder | `client/src/pages/QuoteBuilder.jsx` | `POST /api/estimates` | `estimates` | Admin + estimate breakdown |
| Newsletter | `client/src/components/Footer.jsx` | `POST /api/subscribers` | `subscribers` | Admin + welcome |
| Health check | – | `GET /api/health` | – | – |

### Key files

| File | Role |
|---|---|
| `client/src/store/api.js` | RTK Query endpoints (`useCreateEnquiryMutation`, etc.) |
| `client/src/store/index.js` | Redux store |
| `client/src/main.jsx` | Wraps the app in the Redux `Provider` |
| `client/src/data/*.js` | Static site content (services, projects, blog, team, pricing) |
| `server/index.js` | Express app, middleware, routes |
| `server/models.js` | Mongoose schemas and validation rules |
| `server/mailer.js` | Email templates and SMTP transport |

### Behaviour notes
- Emails are sent **after** the data is saved; an email failure is logged but never fails the submission.
- Duplicate newsletter sign-ups return success without storing a duplicate or re-sending the welcome email.
- User input is HTML-escaped in emails; unknown fields are dropped by Mongoose.
- **Resume upload** currently stores only the file name, not the file itself.

---

## 6. Testing

1. Health check (server running):
   ```powershell
   Invoke-RestMethod http://localhost:5000/api/health
   ```
   Expected: `{ ok: true, db: true }`.
2. Submit each form on the website: Contact, Careers (Apply), Quote Builder (Send it), Footer newsletter.
3. Verify:
   - A success toast appears on the site.
   - Data appears in Atlas → **Browse Collections → devtech**.
   - The admin inbox receives a notification and the visitor receives a confirmation (check spam).

---

## 7. Troubleshooting

| Symptom | Cause / fix |
|---|---|
| `Could not connect to any servers in your MongoDB Atlas cluster` | Your IP is not in Atlas **Network Access**. Add it and wait for *Active*. Your IP changes on different networks/VPNs. |
| `MONGODB_URI is not set` | `server/.env` missing or not in the `server` folder. |
| `bad auth : authentication failed` | Wrong DB username/password, or special characters not URL-encoded. |
| `SMTP verification failed: Greeting never received` | Port 587 blocked. Use `SMTP_PORT=465`, `SMTP_SECURE=true`. |
| `Invalid login: 535` | Use a Gmail **App Password**, not the normal password; 2-Step Verification must be on. |
| `Email notifications disabled` warning | `SMTP_HOST`, `MAIL_FROM` or `ADMIN_EMAIL` is empty. |
| Form shows *Something went wrong* | Server not running, or validation failed (400). Check the server terminal. |
| CORS error in browser | Add the site's origin to `CLIENT_ORIGIN`. |
| `429 Too Many Requests` | Rate limit (30 requests / 15 min / IP). Wait or raise the limit in `server/index.js`. |
| `npm run dev` → *Could not read package.json* | Run it inside `client/` or `server/`, not the project root. |

---

## 8. Deployment

### Cloudflare Workers (frontend + API)

The Cloudflare deployment uses the Worker in `cloudflare/worker.js`, static assets from `client/dist`, and D1 for new form submissions. The client build pre-renders the public site routes as HTML for search indexing. The existing MongoDB data is not migrated. The legacy Express API remains available for Vercel deployments.

1. Install dependencies and authenticate with Wrangler:
   ```powershell
   npm ci
   npx wrangler login
   ```
2. Create the production D1 database and set its returned ID in `wrangler.jsonc`:
   ```powershell
   npx wrangler d1 create devtech-submissions
   ```
3. Apply the schema, build the site, and deploy:
   ```powershell
   npm run db:migrate:remote
   npm run deploy
   ```
4. Configure Cloudflare Email Sending for `devtechsolution.co.in` and authorize `notifications@devtechsolution.co.in` as a sender. The Worker stores submissions even when email delivery is unavailable; email errors are logged.

`wrangler.jsonc` attaches the Worker to `devtechsolution.co.in` and `www.devtechsolution.co.in`. The API uses the same-origin `/api` routes. Cloudflare Email Sending plan restrictions may limit delivery to unverified recipient addresses until the domain and account are fully enabled for sending.

### AI assistant (Neon AI Gateway)

The site chatbot sends messages to `POST /api/chat`; the Cloudflare Worker validates and rate-limits requests before calling the branch-scoped Neon AI Gateway. Gateway credentials must only be configured as local `.dev.vars` values or Cloudflare Worker secrets, never in browser code or committed files.

- For local development, link the dedicated DevTech Neon project and run `neon env pull --service ai-gateway --file .dev.vars`. `.dev.vars` is ignored by Git.
- For production, configure `NEON_AI_GATEWAY_BASE_URL` and `NEON_AI_GATEWAY_TOKEN` as Worker secrets, then deploy the Worker.
- The Neon account needs prepaid AI Gateway credits and an enabled model before chat requests can generate answers. Without access or credits, the assistant reports that it is unavailable and directs visitors to the contact page.
- Model usage can incur charges. Chat requests are limited per IP; do not collect sensitive personal, medical or financial information through the assistant.

### Vercel (legacy Node/MongoDB API)

- The root `api/[...path].js` exposes the Express API as Vercel functions alongside the frontend.
- Add `MONGODB_URI` in Vercel Project Settings → Environment Variables and allow Vercel to connect in Atlas Network Access.
- To enable email notifications, also add `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, and `ADMIN_EMAIL`.
- Vercel builds the frontend into `client/dist`; the included `vercel.json` serves client-side routes without intercepting API or static-asset requests.
- `netlify.toml` handles SPA routing on Netlify without placing Netlify-specific redirects in Cloudflare's static asset bundle.

---

## 9. Featured project: MediSync Hospital ERP

MediSync is the lead case study on the site (`/work/medisync-hospital-erp`). Its content lives in `client/src/data/projects.js`; the client testimonial is in `client/src/data/testimonials.js` and the milestone in `client/src/data/site.js`.

| Field | Details |
|---|---|
| **Client** | MediSync Healthcare |
| **Category** | Healthcare |
| **Year** | 2026 |
| **Tagline** | Fifteen hospital departments on one platform |
| **Duration** | 9 months |
| **Team** | 11 specialists |
| **Services** | Custom Software Development, AI & Machine Learning, Cloud & DevOps |
| **Tech stack** | React, Node.js, MongoDB, PostgreSQL, Python, FastAPI, Docker, AWS |

**Summary** – An end-to-end hospital management ERP unifying clinical care, pharmacy, diagnostics, finance, HR and supply chain with a twelve-model AI suite.

**Challenge** – The group ran nine disconnected systems across three units. Billing reconciliation took eleven days a month, stock-outs were discovered only at the counter, and management had no consolidated view of occupancy or margin.

**Approach** – Every cross-department handoff was mapped first, then a single operational core was built where a clinical event automatically drives inventory consumption, revenue recognition and cost-centre allocation. AI models were added only where a measurable decision existed – bed demand, claim denial risk and expiry loss.

**Outcome** – Month-end close dropped from eleven days to two. Stock-outs fell by 71% in the first quarter, and the executive dashboard gave leadership daily visibility into occupancy, payer mix and department profitability for the first time.

**Key metrics**

| Metric | Result |
|---|---|
| Month-end close | **2 days** (down from 11) |
| Pharmacy stock-outs | **71% fewer** |
| Departments on one system | **15** |
| AI models in production | **12** |

**Client testimonial** – *"They replaced nine disconnected systems with one platform and did not miss a single sprint demo. Our month-end close went from eleven days to two - that number alone paid for the project."* – Dr. Anand Kulkarni, Managing Director, MediSync Healthcare

To edit MediSync (or add a new project), update the matching object in `client/src/data/projects.js`; the Work page, project detail page and featured section update automatically.

---

## 10. Known limitations / next steps

- Resume files are not uploaded (only the file name is stored).
- No admin dashboard – view submissions in Atlas or via the notification emails.
- Site content (services, projects, blog, team) is static in `client/src/data/`.
- Gmail SMTP is suitable for low volume only.
