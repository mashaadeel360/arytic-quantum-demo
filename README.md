# Arytic Quantum Demo
A modern, reimagined prototype of the Arytic candidate and recruiter experience — built with React, Vite, Tailwind, and a suite of quantum‑inspired matching engines.  
This demo is designed to be **backend‑ready**, **API‑friendly**, and easy for the dev team to integrate into the existing Arytic platform.

---

## 🚀 Features

### 🔹 Candidate Experience
- Full onboarding flow (name, headline, education, skills, resume upload)
- Smart Card 2.0 with:
  - Profile completeness score
  - Quantum‑Inspired Match Score
  - Culture fit
  - Work environment preferences
  - Skill clusters
- Resume upload with **Quantum Resume Parser**

### 🔹 Recruiter Experience
- Recruiter dashboard with:
  - Quantum match score
  - Culture fit engine
  - Skill clustering
  - Candidate cards

### 🔹 Global Application Shell
- Mobile‑responsive sidebar layout
- Top bar with:
  - AI‑style search suggestions
  - Notification bell
  - Theme toggle (dark/light)
  - Role switcher (candidate ↔ recruiter)
  - User profile dropdown
- Route protection (requires login)
- Global context provider (theme, role, user, notifications)

### 🔹 Quantum‑Inspired Engines
Located in `src/utils/`:
- `quantumMatching.js`
- `quantumCulture.js`
- `skillClustering.js`
- `resumeParser.js`

These are written to be easily replaced with backend microservices.

---

## 🧱 Tech Stack

- **React 18**
- **Vite**
- **TailwindCSS**
- **React Router**
- **Context API**
- **Quantum‑Inspired Algorithms (custom)**

---

## 📁 Project Structure

src/
components/
context/
layouts/
pages/
utils/
assets/
docs/
api-contract.md


This structure is intentionally clean and backend‑friendly.

---

## 🔐 Authentication (Demo Mode)

This project includes a **fake login system** for demo purposes.

- Login sets a fake JWT in localStorage
- Protected routes require a logged‑in user
- Logout clears the token

Backend devs can replace this with a real API call in:
src/context/AppContext.jsx → login()

Backend developers can plug in real endpoints without modifying UI logic.

A full API contract is included in:
docs/api-contract.md

🛠️ Installation & Running the Project
1. Install dependencies
npm install
2. Run the development server
npm run dev
3. Open the app
Visit: http://localhost:5173
4. Login
Use any email + password (demo mode)

🧪 Testing the Demo
After logging in, verify:

Candidate Flow
Onboarding works

Resume parser fills skills/education

Smart Card shows quantum match score

Recruiter Flow
Switch role to “Recruiter”

Recruiter dashboard loads candidates

Culture fit + skill clusters appear

Layout & Shell
Sidebar collapses on mobile

Theme toggle works

Notifications mark as read

Search suggestions appear

Route Protection
Visiting any protected route while logged out redirects to /login

📦 Deployment
This project can be deployed to:

Vercel

Netlify

Azure Static Web Apps

GitHub Pages (with Vite config tweak)

🤝 Handoff Notes for the Dev Team
This demo is not intended to replace production code, but to:

Demonstrate UX improvements

Provide a modernized Smart Card

Showcase quantum‑inspired matching logic

Offer a clean, modular frontend ready for backend integration

All logic is isolated and replaceable.

🧠 Future Enhancements
Connect to real Arytic backend

Replace quantum engines with microservices

Add real-time notifications

Add mobile app (React Native + shared logic)

Add recruiter search & filtering

Add candidate job recommendations

### Google Maps API Setup
1. Create a `.env` file in the project root.
2. Add your Google Maps API key:

   VITE_GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE

3. Run the project with `npm run dev`.