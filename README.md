<div align="center">

  <img src="public/logo.png" alt="Invictus Warrior Taekwondo Academy Logo" width="160" height="160" />

  # Invictus Warrior Taekwondo Academy

  ### Official Web Portal, Student Management System & Administrative CMS
  *Teaching Authentic Taegeuk Spirit across Bangalore & Pondicherry*

  <p align="center">
    <a href="#-features"><img src="https://img.shields.io/badge/Platform-Web%20%7C%20Mobile%20Responsive-blue?style=for-the-badge" alt="Platform"></a>
    <a href="#-tech-stack"><img src="https://img.shields.io/badge/Frontend-React%2019%20%7C%20Vite%208-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19"></a>
    <a href="#-tech-stack"><img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%205-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Express 5"></a>
    <a href="#-database--cloud-persistence"><img src="https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Atlas"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License MIT"></a>
  </p>

  <p align="center">
    <a href="#-overview">Overview</a> •
    <a href="#-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-repository-structure">Architecture</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-environment-variables">Environment</a> •
    <a href="#-default-credentials">Credentials</a> •
    <a href="#-api-reference">API Docs</a> •
    <a href="#-deployment-guide">Deployment</a>
  </p>

</div>

---

## 📌 Overview

**Invictus Warrior Taekwondo Academy** is a full-stack, enterprise-grade web application built to power the digital presence, student management workflows, and day-to-day operations of premier martial arts dojangs in **Bangalore** and **Pondicherry**.

The platform provides a unified portal for three distinct user groups:
1. **Prospective Students & Parents**: Explore authentic Kukkiwon & World Taekwondo (WT) curriculums, certified master coaches, achievements, photo galleries, upcoming tournaments, transparent fee tiers, and instant registration.
2. **Enrolled Academy Students**: Self-service portal to track belt progression (White to Black Belt), review monthly fee obligations, pay tuition via UPI QR / bank transfer, upload government ID documents, and submit UTR payment receipts.
3. **Academy Instructors & Administrators**: Complete live Content Management System (CMS) and Customer Relationship Management (CRM) dashboard to update website text, upload gallery images, manage tournament rosters, approve registrations, track fee dues, and export directory data to CSV.

---

## 🥋 Features

### 1. Public Academy Portal
- **Hero & Mission Showcase**: High-impact martial arts branding with dynamic statistics counters (years active, students trained, championship titles, medals won).
- **Curriculum & Programs**:
  - *Little Warriors / Kids Taekwondo* (Ages 4–10)
  - *Cadet & Junior Martial Arts* (Ages 11–17)
  - *Adults Fitness & Self Defense*
  - *Elite Kyorugi Sparring & Olympic Track*
  - *Technical Poomsae & Forms Mastery*
  - *Black Belt Excellence Program*
- **Certified Master Profiles**: Coach bios detailing Kukkiwon Dan certifications, national championship experience, and specialties.
- **Achievements & Hall of Fame**: Showcase of inter-state, national, and international medals.
- **Interactive Lightbox Media Gallery**: High-resolution photo gallery with categorization, carousel navigation, and keyboard controls.
- **Video Library**: Video demonstrations of sparring techniques, belt tests, and tournament highlights.
- **Tournaments & Events Calendar**: Schedule of upcoming belt grading exams, summer training bootcamps, and championship sign-ups.
- **Transparent Fee Structure & Direct Join Modal**: Interactive modal allowing visitors to register for any program or event with instant UTR payment receipt upload.
- **Direct Contact & Google Maps**: One-click WhatsApp contact, telephone hotlines, branch addresses, and email routing.

### 2. Student Management Portal
- **Student Onboarding & Registration**:
  - Personal information collection (date of birth, age, blood group, parent/guardian contacts).
  - Document uploads (student photograph, birth certificate, Aadhaar card).
  - Unique Student ID generation (e.g., `DTA1001`).
- **Student Dashboard**:
  - Current belt rank visualization and progress milestones.
  - Real-time monthly tuition due indicators and payment due dates (5th of each month).
  - Integrated Academy UPI QR code and bank transfer account details.
  - UTR payment receipt submission for administrative verification.
  - Academy announcements, notices, and schedule alerts.

### 3. Administrator Control Panel (CMS & CRM)
- **Protected Administrative Access**: Token-based authentication session with password update tools.
- **Real-Time Website CMS**:
  - Instant modification of hero slogans, about story, philosophy, mission, and vision without redeployment.
  - Live editing of contact information, social links (Instagram, Facebook, YouTube), and academy addresses.
  - Full CRUD operations for Programs, Coaches, Achievements, Events, and Fee tiers.
  - Direct media uploads powered by Multer with automated storage paths.
  - Video library embed manager.
  - Bank account details and UPI QR code graphic configuration.
- **Student Directory CRM**:
  - Searchable list of all enrolled students with filtering by program, belt rank, and status.
  - Belt rank promotion and fee status update controls.
  - **1-Click CSV Export**: Instant export of student records (`students_directory_YYYY-MM-DD.csv`).
- **Enquiries & Registration CRM**:
  - Real-time queue of incoming leads, tournament sign-ups, and trial bookings.
  - Payment UTR verification workflow (Pending, Contacted, Confirmed).
  - **1-Click CSV Export**: Instant export of registrations and enquiries (`registrations_enquiries_YYYY-MM-DD.csv`).

---

## ⚡ Tech Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | [React 19](https://react.dev/) | Modern functional components with React Hooks |
| **Build Tool & Bundler** | [Vite 8](https://vite.dev/) | Ultra-fast HMR and optimized production bundling |
| **Icons & UI Symbols** | [Lucide React](https://lucide.dev/) | High-performance martial arts & system SVG icons |
| **Styling** | Vanilla CSS3 | Custom responsive dark martial-arts theme, glassmorphic styling, and flex/grid systems |
| **Backend Runtime** | [Node.js](https://nodejs.org/) (ESM) | Native ECMAScript Modules (`import` / `export`) |
| **Web Framework** | [Express 5](https://expressjs.com/) | RESTful API server, static file router, and CSV generator |
| **File & Image Uploads**| [Multer](https://github.com/expressjs/multer) | Multipart file handling with 10MB limits to `/server/uploads` |
| **Primary Database** | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) | Permanent cloud database via official `mongodb` driver v6 |
| **State Synchronization**| Hybrid In-Memory + Cloud | Instant zero-latency in-memory cache with non-blocking async MongoDB writes |
| **Code Quality & Linting**| [Oxlint](https://oxc.rs/) | Rust-powered high-speed linter |

---

## 🏗️ Database & Cloud Persistence

```
+-------------------------------------------------------------+
|                      Client Request                         |
|             (React 19 SPA / Student / Admin)                |
+------------------------------+------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                      Express 5 Server                       |
|               (REST Endpoints & Multer Uploads)             |
+------------------------------+------------------------------+
                               |
               +---------------+---------------+
               |                               |
               v                               v
    +--------------------+           +--------------------+
    | In-Memory Cache    |           | MongoDB Atlas      |
    | (Zero latency,     | <-------> | (Permanent Cloud   |
    |  immediate read)   |  (Sync)   |  Singleton Doc)    |
    +--------------------+           +--------------------+
```

- **Permanent Cloud Storage**: The application connects to **MongoDB Atlas** using a resilient singleton document pattern (`app_data` collection, `singleton` document ID). This guarantees that changes made via the Admin Dashboard persist across restarts and cloud provider redeployments.
- **Offline / Local Fallback**: If `MONGODB_URI` is not provided in local development, the backend automatically falls back to an in-memory cache initialized with default academy data, ensuring the application remains functional even without an internet connection or database setup.

---

## 📁 Repository Structure

```text
invictus-warrior-academy-full/
├── .github/                     # GitHub workflows and issue/PR templates
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md        # Structured bug report template
│   │   └── feature_request.md   # Feature enhancement template
│   ├── workflows/
│   │   └── ci.yml               # Automated CI (linting & production build)
│   └── pull_request_template.md # Pull request guideline checklist
├── dist/                        # Production build output (generated by Vite)
├── public/                      # Static client assets
│   └── logo.png                 # Official Invictus Academy crest
├── server/                      # Backend Node.js / Express server
│   ├── data/
│   │   └── db.json              # Default template dataset
│   ├── uploads/                 # Upload directory for student docs & media
│   │   └── .gitkeep             # Git directory placeholder
│   ├── db.js                    # MongoDB Atlas persistence layer & in-memory cache
│   └── server.js                # Express API routes, Multer config, CSV exports
├── src/                         # Frontend React 19 application
│   ├── components/              # Modular UI components
│   │   ├── Footer.jsx           # Academy footer with branch details & social links
│   │   ├── JoinModal.jsx        # Interactive program & event enrollment popup
│   │   ├── Lightbox.jsx         # Full-screen photo gallery lightbox
│   │   ├── Navbar.jsx           # Responsive header with navigation & CTA buttons
│   │   └── SocialIcons.jsx      # Social channel icons
│   ├── pages/                   # Application pages & portals
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx # Full-featured CMS & Student/Enquiry CRM
│   │   │   └── AdminLogin.jsx     # Administrator authentication view
│   │   ├── student/
│   │   │   ├── StudentDashboard.jsx # Belt tracker, fee status, UPI payments
│   │   │   └── StudentLogin.jsx     # Student login & multi-step registration
│   │   ├── AboutPage.jsx        # Academy history, philosophy & facilities
│   │   ├── AchievementsPage.jsx # Tournament medals & hall of fame
│   │   ├── CoachesPage.jsx      # Master instructors & certifications
│   │   ├── ContactPage.jsx      # Branch locations, contacts & map
│   │   ├── EventsPage.jsx       # Upcoming belt gradings & championships
│   │   ├── FeesPage.jsx         # Tuition tiers & program fee table
│   │   ├── GalleryPage.jsx      # Photo gallery with filtering
│   │   ├── HomePage.jsx         # Primary landing page & feature highlights
│   │   ├── JoinPage.jsx         # Comprehensive registration overview
│   │   ├── PaymentPage.jsx      # UPI QR code & bank transfer portal
│   │   ├── ProgramsPage.jsx     # Belt curriculums & training categories
│   │   └── VideosPage.jsx       # Taekwondo demonstration video gallery
│   ├── App.jsx                  # Main application router & global state
│   ├── index.css                # Master stylesheet & custom design tokens
│   └── main.jsx                 # React root renderer
├── .env.example                 # Environment variables template
├── .gitignore                   # Comprehensive Git ignore rules
├── CODE_OF_CONDUCT.md           # Community Contributor Covenant v2.1
├── CONTRIBUTING.md              # Contribution and PR guidelines
├── index.html                   # HTML entry point with Google Fonts & SEO meta
├── LICENSE                      # MIT Open Source License
├── package.json                 # Project dependencies & scripts
├── SECURITY.md                  # Vulnerability disclosure policy
├── update_db.cjs                # Database synchronizer helper script
└── vite.config.js               # Vite config with /api and /uploads proxy
```

---

## 🚀 Quick Start

### Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (Version **18.x** or higher, recommended **20.x+**)
- [npm](https://www.npmjs.com/) (Version **9.x** or higher)
- *(Optional)* A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/kavya-kalai/invictus-warrior-academy-full.git
cd invictus-warrior-academy-full
```

---

### Step 2: Install Dependencies
```bash
npm install
```

---

### Step 3: Configure Environment Variables
Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` with your preferred settings:
```ini
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
> **Note**: If `MONGODB_URI` is left blank, the application will boot with default sample data in in-memory mode.

---

### Step 4: Run in Development Mode

Run the backend server and frontend development client in separate terminals:

**Terminal 1 — Backend API Server:**
```bash
npm run server
```
*Backend runs on `http://localhost:5000`*

**Terminal 2 — Frontend Client (Vite):**
```bash
npm run dev
```
*Frontend opens on `http://localhost:3000` with hot-module reloading and automatic proxy to the backend API.*

---

### Step 5: Build and Run for Production

To simulate or run the production environment locally:

```bash
# 1. Build the frontend bundle
npm run build

# 2. Start the unified production server
npm start
```
*The Express server will automatically serve the built single-page application from `dist/` on `http://localhost:5000`.*

---

## ⚙️ Environment Variables

| Variable | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | Number | `5000` | Port for the Express backend server |
| `MONGODB_URI` | String | *(None)* | Connection string for permanent MongoDB Atlas cloud persistence |
| `NODE_ENV` | String | `development` | Runtime environment (`development` or `production`) |

---

## 🔑 Default Credentials

### Administrator Control Panel
- **URL**: Navigate to `/` and click the **Admin** shield icon in the navigation bar.
- **Default Username**: `admin`
- **Default Password**: `admin123`

> ⚠️ **Important Security Notice**: Change these default credentials immediately upon deployment via the **Admin Control Panel -> Security / Settings** tab!

### Student Portal
- **URL**: Click **Student Portal** in the navigation bar.
- **Login**: Enter the phone number and password used during registration.
- **New Student Registration**: Click **"New Student? Register Here"** to create a profile, upload identity documents, and obtain an Academy Student ID (`DTA1001`+).

---

## 📡 API Reference

### Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Authenticates administrator credentials and returns session token |
| `GET` | `/api/auth/me` | Validates active admin authorization token |
| `POST` | `/api/auth/change-credentials`| Updates administrator username and password hash |

### Public Academy Content (CMS)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/settings` | General academy metadata, branding, contacts, social links |
| `GET` | `/api/stats` | Academy statistics (years experience, medals, championships) |
| `GET` | `/api/about` | Story, mission, vision, philosophy, and facilities |
| `GET` | `/api/programs` | Program listings, age categories, schedules |
| `GET` | `/api/coaches` | Master coach listings and credentials |
| `GET` | `/api/achievements` | Tournament medals and championship records |
| `GET` | `/api/gallery` | Photo gallery items and categories |
| `GET` | `/api/videos` | Video showcase listings |
| `GET` | `/api/events` | Upcoming belt gradings, camps, and competitions |
| `GET` | `/api/fees` | Program tuition and pricing tiers |
| `GET` | `/api/payment` | Bank transfer details and UPI QR code information |

### Student Portal
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/student/register` | Student self-registration with document upload |
| `POST` | `/api/student/login` | Student authentication via phone & password |
| `GET` | `/api/student/profile` | Fetches student profile, belt rank, fee status |
| `POST` | `/api/student/submit-payment` | Submits UTR transaction proof for fee verification |

### Admin Operations & Export
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/admin/data` | Fetches complete database payload for CMS editing |
| `POST` | `/api/admin/update-section` | Updates a specific section (`settings`, `programs`, etc.) |
| `GET` | `/api/admin/export-csv/students` | Downloads all student records in CSV format |
| `GET` | `/api/admin/export-csv/enquiries`| Downloads enquiries and registrations in CSV format |

### File Uploads
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/upload` | Uploads single media file (`file` multipart field, max 10MB) |
| `POST` | `/api/upload-multiple` | Uploads up to 20 media files (`files` multipart field) |

---

## ☁️ Deployment Guide

### Deploying on [Render](https://render.com/)

1. Push your repository to GitHub.
2. Log in to Render and select **New + -> Web Service**.
3. Connect your `invictus-warrior-academy-full` repository.
4. Configure the service:
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
5. Under **Environment Variables**, add:
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: *Your MongoDB Atlas connection string*
6. Click **Create Web Service**. Render will automatically build the React bundle and launch the Express production server.

---

### Deploying on [Railway](https://railway.app/)

1. Create a **New Project** and select **Deploy from GitHub repo**.
2. Railway detects the Node.js environment automatically.
3. In **Settings -> Build Command**, enter:
   ```bash
   npm install && npm run build
   ```
4. In **Settings -> Start Command**, enter:
   ```bash
   npm start
   ```
5. In **Variables**, add `MONGODB_URI` and `PORT`.

---

### Deploying on a Linux VPS (Ubuntu / Debian + Nginx + PM2)

```bash
# 1. Clone repository
git clone https://github.com/kavya-kalai/invictus-warrior-academy-full.git /var/www/invictus-academy
cd /var/www/invictus-academy

# 2. Install dependencies & build
npm install
npm run build

# 3. Create .env file
nano .env

# 4. Start process with PM2
pm2 start server/server.js --name "invictus-academy"
pm2 save
pm2 startup
```

Configure Nginx as a reverse proxy passing port `5000` to your custom domain with SSL via Certbot.

---

## 🧪 Quality & Linting

Verify code quality and build integrity:

```bash
# Run oxlint across all JavaScript and JSX files
npm run lint

# Combined lint and build verification
npm run check

# Production bundle compilation
npm run build
```

---

## 🤝 Contributing

We welcome community contributions, bug fixes, and feature additions!
Please review [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.

1. Fork the repo
2. Create your branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🛡️ Security Policy

If you discover any security-related issues, please review [SECURITY.md](SECURITY.md) and contact the academy maintainers at **[invictuswarriortkd@gmail.com](mailto:invictuswarriortkd@gmail.com)** instead of filing public issues.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Built with dedication for <strong>Invictus Warrior Taekwondo Academy</strong>. Discipline • Dedication • Excellence.</sub>
</div>
