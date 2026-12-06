<a name="readme-top"></a>

# Examku — AI-Powered SPM & University Exam Prep Platform

![Examku Landing Page](public/screenshots/landing.png "Examku — Master SPM Form 4 & Form 5 the fun, Duolingo-style way")

[![GitHub Repo](https://img.shields.io/badge/GitHub-niqkss%2FExamku-181717?style=for-the-badge&logo=github)](https://github.com/niqkss/Examku)
[![Live on Vercel](https://img.shields.io/badge/Vercel-examku--web-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://examku-web.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Examku** is a full-stack, gamified exam preparation and study analytics web application built with **Next.js 16**, **Neon PostgreSQL**, **Drizzle ORM**, **Clerk Auth**, and **Google Gemini AI**. Designed for Malaysian **SPM (Form 4 & Form 5)** students as well as **university/custom** learners, Examku turns past-year papers and uploaded exam PDFs into interactive Duolingo-style quizzes with real diagram cropping, step-by-step tutor guidance, and multi-paper exam pattern forecasting.

---

## Key Features

- **Bilingual (EN / BM) SPM Past-Year Curriculum (`/learn`, `/papers`)**:
  - Interactive chapter-by-chapter roadmaps and past-year papers (**2021–2025**) for **History (1249)**, **Mathematics (1449)**, **Physics (4531)**, **Chemistry (4541)**, **Biology (4551)**, and **Addmaths (3472)**, plus **MRSM & SBP** trial drills.
  - Instant **Guest Mode** so students can try all Form 4 & Form 5 roadmaps without signing up.
- **AI School & University Paper Digitizer (`/upload`)**:
  - Upload `.pdf`, `.docx`, `.txt`, `.md`, or camera/photo exam papers — or use the full-width **Manual Document** editor.
  - Supports **Others (University / Custom)** subjects and levels alongside SPM Form 4 & 5.
  - Uses **Google Gemini 2.5 Flash** multimodal extraction with strict `diagramBox` detection and automatic **PDF.js** diagram cropping so original figures, graphs, and boxed statements appear directly on quiz cards.
  - Saves up to **20 uploaded papers** (with cropped diagrams) per signed-in user in **Neon PostgreSQL**, protected by a daily AI scan quota (`3/day` standard, `50/day` for VIP/owner accounts).
- **Step-by-Step Tutor Help (`Need Help? Step-by-Step Guide`)**:
  - Available on every quiz question before checking your answer — teaches the **method to memorize**, **key formulas**, and **step-by-step solving order** without spoiling the answer choice.
- **Duolingo-Style 5-Heart & XP Progression**:
  - Tracks XP, completed chapters/drills, and hearts in **Neon PostgreSQL**.
  - Includes **10-minute auto heart regeneration**, an inline **Practice 3 Questions (+1 Free Heart)** mini-drill, **50 XP** full heart refill, and automatic mistake review queueing.
- **Multi-Paper Study Analysis (`/analysis`) & Exam Pattern Forecasting (`/patterns`)**:
  - **Analysis**: Select multiple uploaded papers (or view overall SPM progress) to track papers studied, combined accuracy, and predicted grades.
  - **Patterns**: Detect recurring topics and **2–3 year rotation / overdue comeback** cycles, find similar/repeated questions across papers, analyze question structure (`Concept`, `Diagram`, `Applied`, `Calculation`), and generate an **AI Exam Forecast** with a study priority plan.

---

## Screenshots

### 1. Landing Page & Guest Mode
![Examku Landing Page](public/screenshots/landing.png)

### 2. SPM Past-Year Subjects & Study Readiness
![SPM Past-Year Subjects Roadmap](public/screenshots/subjects-roadmap.png)

### 3. Interactive Quiz with Concept Visual & Step-by-Step Tutor Help
![Interactive Quiz with Step-by-Step Tutor Help](public/screenshots/quiz-tutor.png)

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling & UI**: Tailwind CSS, Radix UI, Lucide Icons, Sonner
- **Database & ORM**: Neon Serverless PostgreSQL, Drizzle ORM
- **Authentication**: Clerk (`@clerk/nextjs`)
- **AI & Document Processing**: Google Gemini 2.5 Flash API, PDF.js (`pdfjs-dist`)
- **State Management**: Zustand (`zustand/persist` + Neon sync)
- **Deployment**: Vercel

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/niqkss/Examku.git
   cd Examku
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure `.env.local`**
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
   CLERK_SECRET_KEY=...
   DATABASE_URL=postgresql://...
   GEMINI_API_KEY=...
   AI_VIP_USER_IDS=
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Push Drizzle schema & start dev server**
   ```bash
   pnpm db:push
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Folder Structure

```bash
examku/
  |- app/
    |-- (auth)/            # Clerk sign-in & sign-up routes
    |-- (main)/            # Learn, Analysis, Patterns, Papers, Upload, Settings
    |-- (marketing)/       # Landing page, header & footer
    |-- api/               # AI paper processing, quota, forecast, tutor help, progress
    |-- globals.css
    |-- layout.tsx
  |- components/           # Quiz runner, QuestionVisual, SVG diagrams, sidebar, modals
  |- db/                   # Drizzle schema & Neon connection
  |- lib/                  # SPM past-year banks, security/parsers, paper insights, PDF cropper
  |- public/screenshots/   # README & app visual assets
  |- store/                # Zustand store with Neon Postgres sync
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>
