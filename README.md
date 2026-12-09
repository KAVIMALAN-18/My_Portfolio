# Kavimalan K — Senior Creative Portfolio Website

> A modern, award-winning, highly animated personal portfolio engineered with **React 19 + Vite + Tailwind CSS v4 + Framer Motion + GSAP + Lenis Smooth Scroll**.

![Portfolio Preview](/og-image.png)

---

## 🌟 Highlights & Features

- **⚡ Tech Stack**: React 19, Vite 6, Tailwind CSS v4, Framer Motion 12, GSAP, Lenis.
- **🖼️ Profile Photo Slot**:
  - Located directly above your name at the top of the Hero.
  - Conic-gradient spinning neon ring + soft pulsing ambient aura.
  - Interactive 3D tilt responding to desktop cursor movement.
  - Small orbiting tech icons (React, Java, Spring Boot, PostgreSQL, Python).
  - Status badge: *"Open to work"* with a pulsing emerald radar dot.
  - Fallback placeholder avatar with initials **"K"** if `public/profile.jpg` is missing.
- **🌌 Interactive Aurora / Mesh Canvas Background**:
  - Smooth floating color blobs (electric blue, violet, cyan, emerald) that react gently to cursor motion.
- **✨ Cursor & Navigation**:
  - Custom follower ring with spring physics, expanding on clickable items and displaying a `"View"` badge over project cards.
  - Top scroll progress bar with a dynamic tri-color gradient.
  - Floating side-dot navigation for quick section jumping with tooltips.
  - Sticky glass navbar that hides on scroll down and reveals on scroll up.
  - Animated sliding pill indicator for the active section.
  - Animated dark/light theme switch toggle.
- **💼 Project Showcase (StudySync Completely Replaced)**:
  - **Project 1 (Featured)**: **Unified Citizen Management System (UCMS)**
    - AI-Powered e-Governance platform (React + Spring Boot + PostgreSQL + Random Forest + SHAP).
    - Includes interactive architecture diagram & feature highlight grid.
  - **Project 2**: **Hostel Management System** (React, Node, Express, MongoDB, Role-based Access).
  - **Project 3**: **Expense Tracker** (React, Vite, Node, Express, MongoDB, Financial Dashboard).
  - Category filters (`All`, `Full Stack`, `AI / ML`, `Web App`, `Finance`) with animated tabs.
  - Details modal with architecture diagrams and live links.
  - *"More projects on GitHub"* button at the bottom.
- **🎓 Vertical Timeline**:
  - Educational journey at **Bannari Amman Institute of Technology (CGPA 7.6)**.
  - Scroll-triggered drawing line with alternating cards.
- **🛠️ Skills Bento & Dual Marquee**:
  - Grouped categories with animated progress rings/bars.
  - Infinite dual-direction marquee ribbons.
- **📬 Contact Form with HTML Table Email**:
  - Full client-side validation (Email regex, phone, min 10 char message).
  - Honeypot anti-spam + client-side rate limiting.
  - Delivers every submission in a **clean HTML Table format** with inline CSS, IST timestamp, and Reply-To header.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Ensure you have **Node.js 18+** installed:
```bash
node -v
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Open `.env` and add your **Web3Forms Access Key** (see Email Setup below):
```env
VITE_WEB3FORMS_ACCESS_KEY=your-uuid-access-key-here
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000/](http://localhost:3000/) in your browser.

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## 📸 How to Change Your Profile Photo, Projects & Resume

### 1. Profile Photo
- Save your portrait image as **`profile.jpg`** and place it inside the **`public/`** directory (`public/profile.jpg`).
- The hero component automatically picks it up!
- If the file is not found, the website displays an elegant monogram avatar with initials **"K"** without breaking.

### 2. Resume Link
Open [`src/config/portfolio.ts`](src/config/portfolio.ts) and edit:
```ts
export const personal = {
  // ...
  resume: 'https://drive.google.com/your-resume-link', // or '/resume.pdf'
};
```

### 3. Projects Data
Open [`src/config/projects.js`](src/config/projects.js). You can edit descriptions, links, tech tags, and screenshots for UCMS, Hostel Management, Expense Tracker, or add new projects directly to the array.

---

## ✉️ Email Setup (Web3Forms — Free, No Backend Required)

The contact form uses Web3Forms to deliver inquiries straight to your personal inbox (`kavimalan06@gmail.com`).

### Steps to get your key (takes 30 seconds):
1. Visit **[https://web3forms.com](https://web3forms.com)**.
2. Enter your email (`kavimalan06@gmail.com`) and click **"Create Access Key"**.
3. Check your inbox and copy your unique **Access Key UUID** (e.g. `d6bcdd35-62cb-4792-b3be-49feabb131c9`).
4. Paste it into your `.env` file:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=d6bcdd35-62cb-4792-b3be-49feabb131c9
   ```

### 📋 Email Format Received:
Every email arrives formatted as an HTML table:

| Field | Details |
|---|---|
| **Name** | {Sender's Full Name} |
| **Email** | {Sender's Email} *(clickable mailto link)* |
| **Phone** | {Phone or "Not provided"} *(clickable tel link)* |
| **Subject** | {Subject Line} |
| **Message** | {Preserved multiline message content} |
| **Received On** | {Date & time in IST, Asia/Kolkata} |
| **Device / Browser** | {User-Agent} |
| **Page URL** | {URL where message originated} |

- The **Reply-To** header is set to the sender's email so you can click "Reply" in Gmail to reply directly.

---

## 🌐 Deploy to Vercel or Netlify

### Deploy on Vercel:
1. Push your repository to GitHub.
2. Go to [https://vercel.com/new](https://vercel.com/new) and import `Portfolio`.
3. Framework Preset: **Vite**.
4. In **Environment Variables**, add:
   - `VITE_WEB3FORMS_ACCESS_KEY` = *your access key UUID*
5. Click **Deploy**.

### Deploy on Netlify:
1. Go to [https://app.netlify.com/start](https://app.netlify.com/start).
2. Connect your GitHub repository.
3. Build command: `npm run build`, Publish directory: `dist`.
4. Under **Site Configuration → Environment Variables**, add `VITE_WEB3FORMS_ACCESS_KEY`.
5. Deploy.

---

## ✅ Quality & Testing Checklist

- [x] **Zero Study Sync references**: completely eradicated from components, configs, modals, assets, and SEO.
- [x] **Featured UCMS project**: first and largest card with architecture diagram and AI badges.
- [x] **Hostel Management System**: verified with live demo and GitHub repository link.
- [x] **Expense Tracker**: verified with live demo and GitHub repository link.
- [x] **Profile photo**: circular avatar slot at top of Hero with spinning ring, orbit badges, 3D tilt, and fallback.
- [x] **Preloader**: animated monogram with percentage counter & split-screen curtain reveal.
- [x] **Aurora background**: canvas mesh with mouse-reactive blobs.
- [x] **Custom cursor**: trailing ring with `"View"` state on project cards.
- [x] **Theme switcher**: smooth transition between dark and light modes.
- [x] **Smooth scroll**: Lenis integration with reduced-motion support.
- [x] **Contact form validation**: required fields, regex email, phone check, min 10 chars, rate limit, honeypot.
- [x] **Clean build**: `npx tsc --noEmit` and `npx vite build` pass with 0 errors.

---

## 📄 License
MIT © Kavimalan K
