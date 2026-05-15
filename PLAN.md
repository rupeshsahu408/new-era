# AI Digital Agent — Complete Project Plan & Roadmap

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Vision & Purpose](#2-vision--purpose)
3. [How the System Works](#3-how-the-system-works)
4. [Core Features](#4-core-features)
5. [Tech Stack](#5-tech-stack)
6. [System Architecture](#6-system-architecture)
7. [UI/UX Design Specification](#7-uiux-design-specification)
8. [Connected Platforms & Tools](#8-connected-platforms--tools)
9. [Development Roadmap — Phases](#9-development-roadmap--phases)
10. [Testing Checklist Per Phase](#10-testing-checklist-per-phase)
11. [Scaling Plan](#11-scaling-plan)
12. [Important Notes & Constraints](#12-important-notes--constraints)

---

## 1. Project Overview

**Project Name:** AI Digital Agent  
**Type:** Web Application + Desktop Application (Electron)  
**Purpose:** A fully autonomous AI-powered dashboard that acts as a personal digital robot — performing real tasks on real websites, just like a human would.  
**Owner:** Plyndrox  
**Company Website:** company.plyndrox.app  
**Build Cost (Phase 1-4):** $0 — Fully free tech stack  

---

## 2. Vision & Purpose

### The Core Idea

The user should be able to open one dashboard, describe what they want done (in plain language), and the AI will go do it — on real websites, using a real browser, just like a human.

**Example:**
> User types: "Post this video on YouTube at 9am, upload this photo on Instagram at 2pm, and send a status update email to my 50 clients at 6pm."

The AI will:
1. Understand the command
2. Break it into 3 scheduled tasks
3. At the right time — open a browser, log into each platform, and complete the task
4. Take a screenshot as proof
5. Notify the user — "Done ✓"

### Who Is This For?

- Content creators managing multiple social platforms
- Digital marketers running campaigns
- Entrepreneurs who want to automate their online presence
- Anyone who wants a personal AI assistant that actually does things — not just answers questions

### What Makes This Different

Unlike regular AI chatbots that only talk, this AI **acts**. It controls real browsers, logs into real accounts, performs real actions on real websites — autonomously and intelligently.

---

## 3. How the System Works

### High-Level Flow

```
USER gives a command (text / voice)
        ↓
AI BRAIN understands the command
(NVIDIA NIM / Groq API)
        ↓
AI breaks it into tasks + schedules them
        ↓
BROWSER AGENT activates at the right time
(Playwright — human-like mouse + typing simulation)
        ↓
Browser opens → logs into the platform → performs the task
        ↓
Screenshot taken as proof
        ↓
Activity Log updated + User notified
```

### Content Sourcing Logic (Option C)

When the AI needs content (images, videos, text) for a task:
1. First checks the user's **Content Library** (uploaded files)
2. If not found → searches the **web** (Unsplash, Google Images, etc.)
3. Adapts the content to match the **User DNA** (user's personal style)

### Access Request System

If the AI needs a new website/tool it doesn't have access to yet:
- It sends a notification: *"To complete this task, I need access to [tool]. Approve?"*
- User approves → AI proceeds
- This ensures the user is always in control

---

## 4. Core Features

### A. Features from the Owner (Original Vision)

| Feature | Description |
|---|---|
| AI 100% Human-Like Behavior | Mouse movement curves, random delays, realistic typing speed — to avoid bot detection |
| Gmail Control | Read, write, send, reply, auto-respond |
| YouTube Control | Upload videos, schedule, write descriptions, manage comments |
| Instagram Control | Post photos/reels/stories, follow, like, comment |
| Facebook Control | Page posts, group posts |
| business.facebook.com | Manage both Facebook + Instagram from one place |
| X / Twitter Control | Tweet, thread, follow, like, reply |
| Reddit Control | Post, comment, upvote |
| HeyGen Integration | Create AI videos automatically (browser-based) |
| AdsGPT Integration | Create and manage ad content |
| ChatGPT Browser Use | AI uses ChatGPT through browser for tasks |
| Google AI Search | Autonomous web research |
| Replit Control | Create and manage code projects |
| Emergent Control | Browser-based access |
| Sendora.me Deep Integration | Generate temp emails, receive OTPs, create accounts on new platforms |
| Browser Support | Brave, Chrome, Opera |
| Scheduler + Alarm | One-time and recurring task scheduling |
| URL Paste System | User pastes any URL → AI analyzes and understands what the tool is |
| Desktop App | Electron-based, downloadable from website, no store required |
| App Connectivity | Future: connect mobile/desktop apps too |
| Profile Analyzer | AI studies user's social profiles to learn their style |
| Auto Content Generation | AI creates content in the user's personal style |
| Access Request Notifications | AI asks permission before accessing new tools |
| Platform Mastery | Deep control: follow, like, comment, post, schedule — per platform |
| Personalization / User DNA | AI adapts to the user's personality, tone, interests, and habits |

### B. Features Added by Development Team

| Feature | Description |
|---|---|
| Pre-Training / Tool Knowledge Base | Before using any tool, AI auto-researches it and stores knowledge |
| Activity Log + Screenshots | Every action logged with timestamp + screenshot proof |
| Smart Retry System | Auto-retries failed tasks 3x with different approaches before notifying user |
| Content Library | File storage for images, videos, captions, templates |
| Multi-Account Support | Multiple accounts per platform (e.g., 2 Gmail, 2 Instagram) |
| Task Queue System | Tasks run one at a time, queued with priority control |
| AI Smart Scheduling | AI suggests optimal posting times based on platform algorithms |
| Sendora.me OTP Flow | AI auto-creates temp email → receives OTP → completes signups |
| "Teach the AI" Mode | User performs a task manually in browser → AI observes and learns |
| Secure Encrypted Vault | All credentials stored with AES-256 encryption, locked by master password |
| Daily / Weekly Reports | Summary of all actions taken, what's pending, what succeeded |
| Light + Dark Mode | Default light (white/glass), toggle to dark mode |

---

## 5. Tech Stack

### Everything Used Is Free

| Layer | Technology | Purpose | Cost |
|---|---|---|---|
| Frontend | React.js + Vite | Dashboard UI | FREE |
| Styling | Tailwind CSS | UI design system | FREE |
| Animations | Framer Motion | Smooth animated UI | FREE |
| Backend | Node.js + Express.js | API server, task handling | FREE |
| Database | SQLite | Local storage: tasks, logs, schedule, users | FREE |
| Browser Automation | Playwright (undetected) | Human-like browser control | FREE |
| AI Brain (Primary) | NVIDIA NIM API | Command understanding, content generation | FREE tier |
| AI Brain (Backup) | Groq API | Fast inference, generous free tier | FREE |
| AI Brain (Offline) | Ollama (local) | Fully offline AI option | FREE |
| Task Scheduling | node-cron | Time-based task execution | FREE |
| Task Queue | Bull + Redis | Background job queue | FREE |
| Encryption | Node.js crypto + bcrypt | AES-256 password vault | FREE |
| Desktop App | Electron.js | Wrap web app into .exe / .dmg | FREE |
| Frontend Hosting | Vercel | Deploy React dashboard | FREE |
| Backend Hosting | Railway / Render | Deploy Node.js server | FREE |

---

## 6. System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    USER INTERFACE                            │
│              React + Tailwind + Framer Motion               │
│          (Glassmorphism design, Light + Dark mode)           │
├──────────────────────────────────────────────────────────────┤
│                    API LAYER                                 │
│                 Node.js + Express.js                         │
│        Routes: /command  /schedule  /tasks  /log            │
├───────────────────┬──────────────────┬───────────────────────┤
│   AI BRAIN        │   BROWSER AGENT  │   SCHEDULER           │
│  NVIDIA / Groq    │   Playwright     │   node-cron           │
│  Understands      │   Opens browser  │   Fires tasks         │
│  commands,        │   Human-like     │   at right time       │
│  generates        │   mouse/typing   │                       │
│  content          │   Multi-browser  │                       │
├───────────────────┴──────────────────┴───────────────────────┤
│                    DATA LAYER                                │
│   SQLite Database                                            │
│   Tables: tasks | logs | schedule | accounts | user_dna     │
│           tool_knowledge | content_library                   │
├──────────────────────────────────────────────────────────────┤
│                    SECURITY LAYER                            │
│   AES-256 Encrypted Vault (credentials)                      │
│   Master Password (bcrypt hashed)                            │
│   No credentials ever stored in plain text                   │
├──────────────────────────────────────────────────────────────┤
│                  CONNECTED PLATFORMS                         │
│  Gmail | YouTube | Instagram | Facebook | business.fb.com   │
│  X/Twitter | Reddit | HeyGen | AdsGPT | ChatGPT             │
│  Replit | Emergent | Sendora.me | Google Search             │
│  + Any custom URL user adds                                  │
└──────────────────────────────────────────────────────────────┘
```

---

## 7. UI/UX Design Specification

### Design Language
- **Style:** Glassmorphism — frosted glass cards, blurred backgrounds, transparency
- **Feel:** Premium, modern, polished, minimal
- **Inspiration:** Perplexity Comet (clean, white, elegant)
- **Default Mode:** Light (white dominant)
- **Dark Mode:** Toggle available — dark background with glass cards

### Design Tokens

```
Light Mode:
  Background:     #f8f9fc (very light grey-white)
  Card BG:        rgba(255, 255, 255, 0.6)
  Card Border:    rgba(255, 255, 255, 0.8)
  Backdrop Blur:  20px
  Primary Text:   #0f0f11
  Secondary Text: #6b7280
  Accent:         #6366f1 (soft indigo)
  Shadow:         rgba(0, 0, 0, 0.06)

Dark Mode:
  Background:     #0a0a0f
  Card BG:        rgba(255, 255, 255, 0.05)
  Card Border:    rgba(255, 255, 255, 0.08)
  Backdrop Blur:  20px
  Primary Text:   #f1f5f9
  Secondary Text: #94a3b8
  Accent:         #818cf8
```

### Animations
| Element | Animation |
|---|---|
| Page load | Fade in + slide up (0.4s ease) |
| Cards | Hover → lift 4px + subtle glow |
| Sidebar | Smooth highlight on hover |
| Command sent | Ripple + loading pulse |
| Task complete | Green check animation |
| Notifications | Slide in from right |
| Mode toggle | Smooth color transition (0.3s) |
| Background | Very subtle animated gradient |

### Dashboard Layout

```
┌─────────────────────────────────────────────────────────┐
│  TOPBAR: Logo | Search | Notifications | Theme | Avatar  │
├──────────────┬──────────────────────────────────────────┤
│              │                                          │
│  SIDEBAR     │  MAIN CONTENT AREA                       │
│  (Glass)     │                                          │
│              │  [Command Box — full width glass card]   │
│  ⚡ Command  │                                          │
│  📅 Schedule │  [Task Cards Row: Upcoming|Running|Done] │
│  📋 Queue    │                                          │
│  🔗 Sites   │  [Activity Log — scrollable]             │
│  📁 Library │                                          │
│  📊 Reports │                                          │
│  ⚙️ Settings│                                          │
│              │                                          │
└──────────────┴──────────────────────────────────────────┘
```

---

## 8. Connected Platforms & Tools

### Default Pre-Connected (AI has knowledge about these from day 1)

| Platform | What AI Can Do |
|---|---|
| **Gmail** | Read, write, send, reply, auto-respond, filter |
| **YouTube** | Upload, schedule, descriptions, thumbnails, comments |
| **Instagram** | Post, story, reel, follow, like, comment, DM |
| **Facebook** | Page post, group post, event |
| **business.facebook.com** | Manage FB + Insta together, run ads |
| **X / Twitter** | Tweet, thread, follow, like, reply, analyze |
| **Reddit** | Post, comment, upvote, join communities |
| **HeyGen** | Create AI videos (avatar, script, voice, render) |
| **AdsGPT** | Create ad content and campaigns |
| **ChatGPT** | Use GPT through browser for research/content |
| **Google Search** | Search, read results, summarize |
| **Replit** | Create projects, write code, run apps |
| **Emergent** | Browser-based access and control |
| **Sendora.me** | Generate temp emails, receive OTPs, manage inboxes |
| **Canva** | Create graphics, thumbnails, social posts |

### Custom URL System
- User pastes any URL
- AI visits the site, analyzes its structure and purpose
- User can also describe what the tool does
- AI stores this knowledge and can operate on that site

---

## 9. Development Roadmap — Phases

Each phase is small and independently testable. Do not start the next phase until the current one is fully verified.

---

### PHASE 1 — Project Foundation & Setup
**Goal:** Basic working project structure, runs without errors  
**Estimated Time:** 1-2 days

**Tasks:**
- [ ] Initialize React + Vite frontend (port 5000)
- [ ] Initialize Node.js + Express backend (port 3001)
- [ ] Setup SQLite database with initial schema
- [ ] Configure CORS between frontend and backend
- [ ] Create basic routing (frontend pages)
- [ ] Setup Tailwind CSS
- [ ] Install Framer Motion
- [ ] Add basic folder structure
- [ ] Verify both frontend and backend run together

**Test Criteria:**
- Frontend loads at port 5000 without errors
- Backend responds at port 3001 `/api/health`
- No console errors on load

---

### PHASE 2 — Core UI Shell (Glassmorphism Design)
**Goal:** Full dashboard layout with light/dark mode, no logic yet  
**Estimated Time:** 2-3 days

**Tasks:**
- [ ] Create Topbar component (logo, search, notifications, theme toggle, avatar)
- [ ] Create Sidebar component (glass style, navigation links)
- [ ] Create main layout wrapper
- [ ] Implement glassmorphism CSS tokens (light + dark)
- [ ] Implement dark/light mode toggle with smooth transition
- [ ] Create reusable Glass Card component
- [ ] Create reusable Button component
- [ ] Create reusable Badge/Tag component
- [ ] Add page load animations (Framer Motion)
- [ ] Add hover animations on cards and sidebar items
- [ ] Responsive layout (works on different screen sizes)

**Test Criteria:**
- Dashboard looks polished and premium
- Light mode and dark mode both look correct
- All animations are smooth (no jank)
- Sidebar navigation highlights correct active item

---

### PHASE 3 — Command Center UI
**Goal:** Command box where user can type instructions  
**Estimated Time:** 1-2 days

**Tasks:**
- [ ] Create Command Center page
- [ ] Build large command input box (glass style)
- [ ] Add send button with animation
- [ ] Add "voice input" button placeholder (UI only for now)
- [ ] Show command being processed (loading state)
- [ ] Show command result / response card
- [ ] Command history list (last 20 commands)
- [ ] Each history item shows: command, timestamp, status (success/failed/pending)
- [ ] Connect to backend `/api/command` endpoint
- [ ] Backend receives command, returns mock response

**Test Criteria:**
- User can type a command and press send
- Loading state shows while processing
- Response appears in a styled card
- History updates with new command
- All UI matches glassmorphism design

---

### PHASE 4 — User DNA (Personalization Setup)
**Goal:** User sets up their personality profile so AI knows how to behave  
**Estimated Time:** 1-2 days

**Tasks:**
- [ ] Create "User DNA" setup page (onboarding flow)
- [ ] Fields: Name, Personality description, Content style, Tone preference
- [ ] Fields: Posting habits, Audience description, Interests
- [ ] Fields: Languages used, Preferred posting times
- [ ] Save User DNA to SQLite database
- [ ] Show User DNA summary card in Settings
- [ ] Allow editing User DNA anytime
- [ ] Backend stores and retrieves User DNA
- [ ] User DNA is attached to every AI command (context)

**Test Criteria:**
- Onboarding flow is smooth and clear
- User DNA saves correctly to database
- Settings page shows current DNA accurately
- Edit and re-save works correctly

---

### PHASE 5 — Secure Vault (Credentials Storage)
**Goal:** Safe storage of platform login credentials  
**Estimated Time:** 2 days

**Tasks:**
- [ ] Create Vault page in Settings
- [ ] Master password setup (first time)
- [ ] Master password verification to unlock vault
- [ ] Add credential form: Platform name, Username, Password, Notes
- [ ] Encrypt credentials using AES-256 before saving
- [ ] Store encrypted data in SQLite
- [ ] Show credentials list (passwords hidden by default, toggle to show)
- [ ] Edit and delete credentials
- [ ] Auto-lock vault after 5 minutes of inactivity

**Test Criteria:**
- Credentials cannot be read directly from database (encrypted)
- Master password works correctly
- Show/hide password toggle works
- Edit and delete function correctly
- Auto-lock works after inactivity

---

### PHASE 6 — Scheduler UI + Backend
**Goal:** User can schedule tasks for specific times  
**Estimated Time:** 2 days

**Tasks:**
- [ ] Create Scheduler page
- [ ] Schedule form: Platform, Task type, Content, Date, Time, Recurring (yes/no)
- [ ] Recurring options: daily, weekly, specific days
- [ ] Show all scheduled tasks in a calendar-style + list view
- [ ] Each task card shows: platform icon, time, content preview, status
- [ ] Edit and cancel scheduled tasks
- [ ] Backend: store schedules in SQLite
- [ ] Backend: node-cron checks every minute for due tasks
- [ ] Backend: fires task when time matches
- [ ] Task moves from "Scheduled" → "Running" → "Completed/Failed"

**Test Criteria:**
- Task can be scheduled 2 minutes in future for testing
- Cron fires the task at the right time
- Task status updates correctly in UI
- Recurring tasks re-schedule themselves after completion

---

### PHASE 7 — Activity Log + Notification System
**Goal:** Complete history of everything the AI has done  
**Estimated Time:** 1-2 days

**Tasks:**
- [ ] Create Activity Log page
- [ ] Each log entry: timestamp, action, platform, status, screenshot (placeholder)
- [ ] Filter by: platform, date, status (success/failed/pending)
- [ ] In-app notification bell (topbar)
- [ ] Notifications list: dropdown shows recent events
- [ ] Notification types: task complete, task failed, access request, AI message
- [ ] Mark notifications as read
- [ ] Daily summary notification (end of day)
- [ ] Backend: save all logs to SQLite
- [ ] Backend: push notifications to frontend (polling every 10 seconds)

**Test Criteria:**
- All actions show in activity log
- Filters work correctly
- Notification bell shows unread count
- Notifications clear correctly when read

---

### PHASE 8 — Content Library
**Goal:** Storage for user's content (images, videos, captions, templates)  
**Estimated Time:** 2 days

**Tasks:**
- [ ] Create Content Library page
- [ ] Upload files (images, videos, documents)
- [ ] Organize by folders/tags
- [ ] Search content by name or tag
- [ ] Preview images directly in UI
- [ ] Save caption templates (text snippets)
- [ ] Mark items as "favorite" for quick access
- [ ] Backend: store file metadata in SQLite
- [ ] Files stored in local /uploads folder
- [ ] Content Library accessible from Command Center (AI can reference files)

**Test Criteria:**
- Files upload and display correctly
- Search and filter work
- Captions save and load correctly
- Uploaded file is accessible when AI runs a task

---

### PHASE 9 — Browser Agent Core (Playwright Setup)
**Goal:** AI can control a real browser  
**Estimated Time:** 3-4 days

**Tasks:**
- [ ] Install Playwright + undetected-chromium on backend
- [ ] Create BrowserAgent class (singleton — one browser at a time)
- [ ] Human simulation module:
  - [ ] Curved mouse movement (not straight lines)
  - [ ] Random delays between actions (150ms - 800ms)
  - [ ] Human typing speed with occasional typos + corrections
  - [ ] Random scroll behavior
  - [ ] Randomized viewport size
- [ ] Screenshot function (save to /screenshots folder)
- [ ] Browser open/close lifecycle management
- [ ] Error handling: if action fails → retry up to 3 times
- [ ] Test: open a simple website (example.com) and take screenshot
- [ ] Test: type text in a search box with human simulation

**Test Criteria:**
- Browser opens and closes without errors
- Mouse movement is curved (verify via screenshot sequence)
- Typing appears human-like (random delays)
- Screenshot saves correctly
- Retry logic works on simulated failures

---

### PHASE 10 — AI Brain Integration
**Goal:** Connect AI API to understand and process user commands  
**Estimated Time:** 2 days

**Tasks:**
- [ ] Connect NVIDIA NIM API (primary)
- [ ] Connect Groq API (backup / fallback)
- [ ] Create prompt template system:
  - System prompt includes User DNA
  - System prompt includes Tool Knowledge Base
  - User command is appended
- [ ] AI response parser: extract action, platform, content, time
- [ ] Command → Task conversion logic
- [ ] Tool Knowledge Base: pre-written knowledge about all connected platforms
- [ ] Test: send "post on YouTube" → AI extracts correct task
- [ ] Test: send ambiguous command → AI asks for clarification

**Test Criteria:**
- AI correctly interprets common commands
- AI uses User DNA in its responses (matches user's tone)
- AI asks for clarification when command is unclear
- Fallback to Groq if NVIDIA fails
- Tool knowledge is included in every AI context

---

### PHASE 11 — Gmail Integration (Browser Automation)
**Goal:** AI can read and send emails via Gmail  
**Estimated Time:** 2-3 days

**Tasks:**
- [ ] Gmail login flow (use saved credentials from Vault)
- [ ] Read inbox (list emails with sender, subject, preview)
- [ ] Open specific email and read full content
- [ ] Reply to email (AI generates reply based on User DNA + context)
- [ ] Compose new email (to, subject, body)
- [ ] Send email to multiple recipients
- [ ] Screenshot after each action (proof)
- [ ] Log all Gmail actions to Activity Log
- [ ] Test end to end: command "send email to X about Y" → email sent

**Test Criteria:**
- Login works without triggering security alerts
- Inbox emails display correctly
- Compose and send works
- Activity log shows the action with screenshot
- AI-generated email matches user's tone

---

### PHASE 12 — YouTube Integration (Browser Automation)
**Goal:** AI can upload and schedule videos on YouTube  
**Estimated Time:** 2-3 days

**Tasks:**
- [ ] YouTube login flow (Google account via Vault)
- [ ] Navigate to upload page
- [ ] Upload video file from Content Library or file path
- [ ] Fill title, description (AI-generated based on User DNA)
- [ ] Set thumbnail (from Content Library or auto-generated)
- [ ] Set visibility (public/private/unlisted)
- [ ] Schedule publish time
- [ ] Submit and verify upload
- [ ] Screenshot proof
- [ ] Log to Activity Log

**Test Criteria:**
- Video uploads successfully
- Title and description are correct
- Schedule time is set accurately
- Screenshot confirms upload

---

### PHASE 13 — Facebook & Instagram Integration
**Goal:** AI can post on Facebook and Instagram  
**Estimated Time:** 3-4 days

**Tasks:**
- [ ] Login to business.facebook.com
- [ ] Navigate to Facebook Page → create post
- [ ] Upload image/video to Facebook post
- [ ] Write caption (AI-generated, matches User DNA)
- [ ] Schedule or post immediately
- [ ] Switch to Instagram in Meta Business Suite
- [ ] Create Instagram post (photo/reel)
- [ ] Add caption and hashtags (AI-generated)
- [ ] Schedule or post immediately
- [ ] Screenshot after each action
- [ ] Handle human-like delays (avoid bot detection)

**Test Criteria:**
- Facebook post appears on page
- Instagram post appears on profile
- Captions match user's style
- No bot detection triggered
- Screenshots confirm posts

---

### PHASE 14 — X / Twitter Integration
**Goal:** AI can tweet and engage on X/Twitter  
**Estimated Time:** 2-3 days

**Tasks:**
- [ ] Login to X/Twitter via Vault credentials
- [ ] Profile analysis: read last 50 tweets, identify style/topics
- [ ] Compose tweet (AI generates in user's style)
- [ ] Post tweet
- [ ] Post thread (multiple connected tweets)
- [ ] Follow specific accounts (from user instruction)
- [ ] Like tweets from specific accounts
- [ ] Reply to tweets
- [ ] Daily auto-tweet (if scheduled)

**Test Criteria:**
- Tweet posts successfully
- AI-generated tweet matches user's style
- Follow/like actions work
- Activity log updated

---

### PHASE 15 — Reddit Integration
**Goal:** AI can post and comment on Reddit  
**Estimated Time:** 1-2 days

**Tasks:**
- [ ] Login to Reddit via Vault
- [ ] Navigate to specific subreddit
- [ ] Create post (text, link, or image)
- [ ] Write comment on existing post
- [ ] Upvote specific posts
- [ ] Join subreddits

**Test Criteria:**
- Post appears in subreddit
- Comments work correctly
- Activity log updated

---

### PHASE 16 — HeyGen Integration (AI Video Creation)
**Goal:** AI creates videos on HeyGen autonomously  
**Estimated Time:** 3 days

**Tasks:**
- [ ] Login to HeyGen via Vault credentials
- [ ] Navigate to video creation page
- [ ] Select avatar (from instruction or user's default)
- [ ] Enter script (AI-generated based on user's request + User DNA)
- [ ] Select voice (from user preference)
- [ ] Set background
- [ ] Render video
- [ ] Wait for render (polling)
- [ ] Download finished video
- [ ] Save to Content Library
- [ ] Optional: immediately upload to YouTube/Instagram

**Test Criteria:**
- Video creation flow completes
- Video downloads to Content Library
- Script matches user's style

---

### PHASE 17 — Sendora.me Deep Integration
**Goal:** AI auto-generates temp emails and handles OTPs  
**Estimated Time:** 2 days

**Tasks:**
- [ ] Login to Sendora.me (owner's platform — special access)
- [ ] Generate new temporary email address
- [ ] Monitor inbox for incoming emails
- [ ] Extract OTP from received email
- [ ] Pass OTP back to the task that requested it
- [ ] Use case: signing up on new platforms without revealing real email
- [ ] Save generated emails to Vault with associated platform

**Test Criteria:**
- Temp email generates successfully
- OTP received and extracted correctly
- Signup flow completes using temp email

---

### PHASE 18 — Custom URL System ("Paste & Connect")
**Goal:** User can connect any website by pasting its URL  
**Estimated Time:** 3 days

**Tasks:**
- [ ] UI: "Add New Tool" button in Connected Sites section
- [ ] User pastes URL
- [ ] AI visits the URL via browser agent
- [ ] AI analyzes: what is this site? what actions are possible?
- [ ] AI generates a summary: "This is a project management tool. I can create tasks, update status, add comments."
- [ ] User confirms or adds their own description
- [ ] AI stores tool knowledge in Tool Knowledge Base
- [ ] User can give instructions for this new tool going forward
- [ ] "Teach the AI" mode: user does the task once → AI watches → AI learns the steps

**Test Criteria:**
- Custom URL analyzes correctly
- AI understands at least the basic purpose of the site
- AI can repeat a taught action on the same site

---

### PHASE 19 — Daily/Weekly Reports
**Goal:** Automated summary of all AI activity  
**Estimated Time:** 1 day

**Tasks:**
- [ ] Daily report generates at end of each day
- [ ] Report includes: tasks completed, tasks failed, posts made, emails sent
- [ ] Weekly report on Sunday evening
- [ ] Report displayed in Reports page
- [ ] Optional: email the report to user's Gmail

**Test Criteria:**
- Report generates at scheduled time
- All data is accurate
- Email delivery works (if enabled)

---

### PHASE 20 — Desktop App (Electron)
**Goal:** Package the web app as a downloadable desktop application  
**Estimated Time:** 2-3 days

**Tasks:**
- [ ] Install and configure Electron.js
- [ ] Wrap React frontend in Electron window
- [ ] Backend runs locally inside Electron app
- [ ] Create app icon (Windows + Mac)
- [ ] Build .exe (Windows) installer
- [ ] Build .dmg (Mac) installer
- [ ] Build .AppImage (Linux)
- [ ] Add auto-update mechanism (future)
- [ ] Host download files on website (company.plyndrox.app)

**Test Criteria:**
- App installs and opens on Windows without errors
- All features work same as web version
- Download available on website

---

## 10. Testing Checklist Per Phase

After completing each phase, verify:

- [ ] Feature works as described (manually test all scenarios)
- [ ] No JavaScript console errors
- [ ] No backend server errors in logs
- [ ] UI matches glassmorphism design language
- [ ] Dark mode and light mode both look correct
- [ ] Data saves and loads correctly from database
- [ ] Edge cases handled (empty states, errors, loading states)
- [ ] Activity log updated correctly for any new actions

**Do not proceed to the next phase until all checkboxes above are checked.**

---

## 11. Scaling Plan

| User Count | Infrastructure | Cost |
|---|---|---|
| 0 – 100 users | Replit + Free APIs | $0/month |
| 100 – 1,000 users | Railway (backend) + Vercel (frontend) | ~$5-10/month |
| 1,000 – 10,000 users | VPS (Hetzner/DigitalOcean) + Redis | ~$20-50/month |
| 10,000+ users | Dedicated servers + paid AI APIs + CDN | Revenue-funded |

**Monetization Ideas (Future):**
- Monthly subscription for users ($9-29/month)
- Free tier with limited tasks per day
- Pro tier with unlimited tasks + priority execution
- Enterprise tier for teams and agencies

---

## 12. Important Notes & Constraints

### Bot Detection Reality
- Basic CAPTCHA: Can be bypassed with human simulation
- Google reCAPTCHA v3: Very hard — may need manual solve occasionally
- Instagram / Facebook: Has ML-based bot detection — slow, human-like behavior is critical
- Sendora.me OTP method helps create fresh accounts if needed

### Browser Automation Limits
- One browser session at a time (task queue prevents conflicts)
- Some platforms (Instagram especially) may detect automation over time
- User should rotate actions — not post the same content repeatedly at the same time

### Data Privacy
- All credentials stored locally (encrypted)
- No user data sent to any third-party server (except AI APIs for command processing)
- AI API calls do not include passwords or sensitive credentials

### Legal Note
- Automating actions on platforms violates most Terms of Service
- This tool is for personal productivity use
- Users are responsible for complying with each platform's rules
- The tool does not hack, scrape, or bypass paid features

---

*This document is the single source of truth for the AI Digital Agent project.*  
*Last updated: Phase planning complete. Ready for Phase 1 development.*  
*Owner: Plyndrox | company.plyndrox.app*
