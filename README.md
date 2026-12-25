# 🚀 CareerForge | Job Portal & Complete Placement Preparation Hub

An all-in-one web platform built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS** designed specifically for tech job seekers, campus placement candidates, and software engineering aspirants.

---

## 🌟 Key Features

### 1. 👤 Candidate Account & Sign Up Suite (`AuthModal.tsx`)
- **Full Candidate Registration**: Captures complete student profile: Full Name, Email, Password, College/University, Degree (`B.Tech`, `M.Tech`, `MCA`), Branch, Passout Batch (`2024 - 2027`), CGPA, Phone, Key Skills, and Target Roles.
- **One-Click Quick Demo Logins**:
  - *Student Demo*: Aman Sharma (NIT, 2026 Batch, B.Tech CSE, 8.85 CGPA)
  - *Admin Demo*: Admin Recruiter (CareerForge HQ)
- **Auto-Fill Fast-Track Applications**: Automatically links logged-in student's credentials, college details, and verified resume when applying for jobs.
- **Profile Management**: View academic metrics, role type, and update contact credentials.

### 2. 🛡️ Comprehensive Admin & Recruiter Panel (`AdminPanel.tsx`)
- **Content Management System (CMS)**:
  - 💼 **Post New Jobs**: Upload custom job openings with company logos, CTC salary ranges, experience tags, and description.
  - ⚡ **Upload DSA Sheet Problems**: Add algorithmic challenges to any topic (Arrays, Two Pointers, Trees, Graphs, DP) complete with C++, Java, Python, and JS solutions, time/space complexity, and company tags.
  - 🧮 **Aptitude Question Bank**: Upload Quantitative, Logical, and Verbal questions with 4 options, correct answer keys, and step-by-step mathematical explanations.
  - 🏢 **Company Hiring Blueprints**: Add new companies with tier classification, CTC packages, CGPA & backlog eligibility, and round structures.
  - 👥 **Candidate & Recruiter Pipeline Oversight**: View all registered student profiles and manage live application hiring decisions (`Applied` ➔ `Reviewing` ➔ `Interview Round` ➔ `Offer` ➔ `Archived`).
  - 💾 **JSON Database Export**: Export entire portal data with 1-click backup.

### 3. 💼 Integrated Tech Job Portal (`JobPortal.tsx`)
- **Real-Time Search & Filtering**: Filter by role, company name, skill, experience (`Freshers 0-1 yr`, `1-3 yrs`), domain (`Frontend`, `Backend`, `AI/ML`, `Cloud/DevOps`, `Full Stack`), and job type (`Remote`, `Full-time`, `Internship`).
- **Comprehensive Job Details Modal**: Role overview, responsibilities, prerequisites, salary packages (`₹7.5 - 36+ LPA`), perks, and verified hiring status.
- **Fast-Track Application Flow**: Instant application submission with candidate profile, resume attachment, and GitHub/portfolio links.

### 4. ⚡ Dedicated DSA Preparation Sheet (`DSASheet.tsx`)
- **Topic-Wise Curated Roadmap**: Covers essential patterns inspired by Striver SDE Sheet & NeetCode across Arrays, Two Pointers, Linked Lists, Trees, Graphs, and DP.
- **Multi-Language Code Solutions**: Tabbed, production-grade implementations in **C++**, **Java**, **Python**, and **JavaScript** for every problem.
- **Complexity Breakdown**: Explicit time and space complexity with intuition notes.
- **Interactive Checkbox & Star System**: Track solved questions with celebratory confetti animations and personal revision notes.

### 5. 🧮 Aptitude & Reasoning Mastery Hub (`AptitudePrep.tsx`)
- **Formula Sheets & Quick Tricks**: Time & Work, Speed Distance, Profit & Loss, Percentages, Blood Relations, Syllogisms, and Grammar rules.
- **Interactive Practice Quiz Arena**: Timed mock tests with options, step-by-step mathematical proofs, and scorecards.

### 6. 💻 Core Technical CS Notes (`TechnicalPrep.tsx`)
- Comprehensive deep dives into: Operating Systems, DBMS & SQL, Computer Networks, OOPs Concepts, and System Design Fundamentals.
- **Interview Q&A Accordion**: High-frequency questions tagged with importance (`Crucial`, `Very High`).

### 7. 🏢 Company Hiring Guides & Exam Patterns (`CompaniesHiring.tsx`)
- Detailed hiring blueprints for Google, Microsoft, Amazon, TCS (Prime, Digital, Ninja), and Infosys (HackWithInfy, SP, DSE).
- Includes eligibility cutoffs, exam patterns, round structures, previous questions, and interview strategy.

### 8. 🤝 HR & Behavioral Interview Playbook (`HRPrep.tsx`)
- **Interactive S.T.A.R. Framework Masterclass**: Situation, Task, Action, Result breakdown.
- **Top 25 Behavioral Questions**: Model verbatim responses and explicit DOs and DON'Ts.
- **Custom STAR Builder**: Interactive form allowing candidates to draft, test, and format their personal experiences into interview-ready scripts.

### 9. 📋 Personal Application Tracker (`Tracker.tsx`)
- **Hiring Pipeline**: Track application statuses (`Applied` ➔ `Reviewing` ➔ `Interview Round` ➔ `Offer` ➔ `Archived`).
- **Readiness Meter**: Real-time composite score out of 100 based on DSA problems solved, aptitude drills taken, and applications submitted.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite 8
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Animations**: Canvas Confetti
- **State & Storage**: LocalStorage for zero-dependency persistence

---

## 🏃 Getting Started

### 1. Open the project directory
\`\`\`powershell
cd "C:\\Users\\soumy\\.gemini\\antigravity\\scratch\\career-prep-portal"
\`\`\`

### 2. Start the development server
\`\`\`powershell
npm run dev
\`\`\`
Then open **http://localhost:3000** in your browser.

### 3. Build for production
\`\`\`powershell
npm run build
\`\`\`
