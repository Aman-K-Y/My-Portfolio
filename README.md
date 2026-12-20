# Aman Kumar Yadav — Personal Portfolio

A minimalist **Korean winter sunset** themed developer portfolio (persimmon ember × deep ink charcoal × drifting snow) built with pure **HTML, CSS, and JavaScript** — zero build step required, ready to deploy 24/7 on **Netlify** or **GitHub Pages**.

## Included Sections
- **Hero Billboard** — Glowing persimmon-sunset rounded hero with winter moon & hanok silhouette, `#01–#04` pillars, and core stack strip
- **About & Recruiter Quick Brief** — Editorial summary, academic standing, target roles, availability, proof-of-work bar, and relevant CS coursework
- **What I Bring to a Team** — Concise recruiter-focused engineering strengths (CS fundamentals, AI-assisted/human-verified workflow, end-to-end ownership)
- **Projects** — **WorkBridge** (with live demo link `https://workbridge-frontend-doz6.onrender.com`) & **Shortlink**, including Focus/Outcome summaries
- **Technical Skills** — Filterable categories including highlighted **Spring Boot** and **RESTful API**
- **Education** — Clean vertical timeline (IILM University & Bal Bharti Vidya Peeth)
- **Contact Form** — Collects Name, Phone Number, Email, and Message and sends directly to `amankmrydv1514@gmail.com` with the visitor's email set as Reply-To via [FormSubmit](https://formsubmit.co)

---

## One-Time Setup for the Contact Form

1. Deploy the site to Netlify or GitHub Pages (required — FormSubmit works best over `https://` rather than `file://`).
2. Submit a **test message** through your live portfolio's contact form.
3. Open your Gmail inbox (`amankmrydv1514@gmail.com`) and click **Activate Form** in the confirmation email from FormSubmit.
4. Done! Every future visitor message will arrive directly in your inbox, and hitting **Reply** will reply straight to the visitor's email address.

> **Note:** Modern email servers block spoofing a visitor's raw `From:` address (SPF/DMARC), so FormSubmit safely delivers from its verified sender with the visitor's email set as **Reply-To** — you can reply in one click.

---

## Easy 24/7 Free Deployment

### Option A: Netlify Drop (fastest — ~30 seconds)
1. Go to https://app.netlify.com/drop
2. Drag and drop this entire `My Portfolio` folder into the browser window.
3. Your site goes live 24/7 on an `https://...netlify.app` URL (you can rename the site or add a custom domain in Site Settings).

### Option B: GitHub Pages
1. Create a new GitHub repository named `portfolio` (or `AMAN-K-Y.github.io` for your main domain).
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root (or push with Git).
3. Go to **Repository → Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
5. Your site will be live 24/7 at `https://aman-k-y.github.io/portfolio/` (or `https://aman-k-y.github.io/`).

---

## Quick Customizations
- **Add LinkedIn URL**: Add your LinkedIn link to the `.social-row` and `.contact-links` sections inside `index.html`.
- **Direct project GitHub repo URLs**: Currently the project GitHub buttons link to `https://github.com/AMAN-K-Y`. Replace those URLs in `index.html` with the exact repository links for WorkBridge and Shortlink whenever you'd like.
- **Change contact email**: Update `RECIPIENT_EMAIL` at the top of `script.js` and the form `action` URL in `index.html`.
