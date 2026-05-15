# Plyndrox Agent — Complete Project Plan & Roadmap

> **Status:** Planning Complete — Ready for Development  
> **Last Updated:** All doubts cleared, fully confirmed by owner  
> **Owner:** Plyndrox | company.plyndrox.app

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Vision & Purpose](#2-vision--purpose)
3. [Confirmed Decisions — Full Transparency](#3-confirmed-decisions--full-transparency)
4. [How the System Works](#4-how-the-system-works)
5. [Core Features](#5-core-features)
6. [Tech Stack](#6-tech-stack)
7. [System Architecture](#7-system-architecture)
8. [UI/UX Design Specification](#8-uiux-design-specification)
9. [Connected Platforms & Tools](#9-connected-platforms--tools)
10. [Development Roadmap — Phases](#10-development-roadmap--phases)
11. [Testing Checklist Per Phase](#11-testing-checklist-per-phase)
12. [Scaling Plan](#12-scaling-plan)
13. [Important Notes & Constraints](#13-important-notes--constraints)

---

## 1. Project Overview

| Field | Value |
|---|---|
| **App Name** | Plyndrox Agent |
| **Type** | Web App + Desktop App (Electron) |
| **Target Users** | Public — anyone can sign up (SaaS) |
| **Platform** | Web (browser) + Desktop (Windows/Mac/Linux) |
| **Mobile App** | No — Web + Desktop only |
| **Primary Language** | English (user can choose their language) |
| **Build Cost (Phase 1-4)** | $0 — Fully free tech stack |
| **Company** | Plyndrox |
| **Website** | company.plyndrox.app |

---

## 2. Vision & Purpose

### The Core Idea

Plyndrox Agent is a fully autonomous AI-powered dashboard that acts as a personal digital robot. The user describes what they want done in plain language — and the AI does it on real websites, using a real browser, exactly like a human would.

**Example:**
> User types: "Post this video on YouTube at 9am, upload this photo to Instagram at 2pm, and send a status update email to my 50 clients at 6pm."

The AI will:
1. Understand the command
2. Break it into 3 scheduled tasks
3. At the right time — open a browser, log into each platform, perform the task with human-like behavior
4. Auto-undo any mistakes (delete wrong post etc.), then alert the user
5. Take a screenshot as proof
6. Notify the user — "Done ✓"

### Who Is This For?

- Content creators managing multiple social platforms
- Digital marketers running campaigns
- Entrepreneurs who want to automate their online presence
- Anyone who wants a personal AI assistant that actually **does** things — not just answers questions

### What Makes This Different

Unlike regular AI chatbots that only talk, Plyndrox Agent **acts**. It controls real browsers, logs into real accounts, performs real actions on real websites — autonomously, intelligently, and with human-like behavior to avoid detection.

---

## 3. Confirmed Decisions — Full Transparency

Every decision below was explicitly confirmed by the project owner. No assumptions.

| # | Question | Confirmed Answer |
|---|---|---|
| 1 | Who uses this app? | Public SaaS — anyone can sign up |
| 2 | Where are credentials stored? | Locally on user's device (encrypted) + user can manage manually |
| 3 | Where does browser automation run? | User's machine (desktop app) OR our server (web app) — user chooses |
| 4 | AI API for users? | Shared AI by default + user can add their own API key (NVIDIA/Groq/OpenAI) |
| 5 | Pricing model? | Free now — decide when scaling |
| 6 | User login to Plyndrox Agent? | Email+Password AND Google login — both available |
| 7 | Can user watch browser working? | Yes — user chooses: visible browser OR silent background |
| 8 | Tasks per user at once? | 1 task at a time (safe, no conflicts) — task queue |
| 9 | App name? | **Plyndrox Agent** |
| 10 | Interface language? | English default + user can choose their language |
| 11 | Web or Desktop first? | Both launch together |
| 12 | AI confirmation before sensitive tasks? | User decides in Settings — Auto mode OR Confirm mode |
| 13 | Public landing page? | Yes — landing page + signup/login page |
| 14 | Content Library storage? | Local only — stored on user's device, not our server |
| 15 | Tasks when app is closed? | Desktop: background service (runs even when closed). Web: only when app is open |
| 16 | If platform blocks account? | Immediately alert user and stop everything |
| 17 | On task error / wrong action? | Auto-undo first (delete wrong post etc.), then alert user |
| 18 | Mobile app? | No — Web + Desktop only |
| 19 | Voice input? | Text first — voice added later as Phase 2 feature |
| 20 | Content sourcing? | Option C: Check Content Library first, then web (Unsplash/Google) |

---

## 4. How the System Works

### High-Level Flow

```
USER gives a command (text)
        ↓
AI BRAIN understands the command
(Shared AI / User's own API key — NVIDIA, Groq, OpenAI)
        ↓
AI breaks command into tasks + schedules them
        ↓
[If Confirm Mode ON] → User confirms before execution
        ↓
BROWSER AGENT activates at the right time
(Playwright — human-like mouse, typing, scroll simulation)
        ↓
Browser opens → logs in (from local Vault) → performs task
        ↓
If error → Auto-undo → Alert user
If success → Screenshot taken as proof
        ↓
Activity Log updated + User notified
```

### Content Sourcing Logic (Confirmed: Option C)

When AI needs content (images, videos, text):
1. First checks user's **Content Library** (local files on device)
2. If not found → searches **web** (Unsplash, Google Images, etc.)
3. Adapts content to match **User DNA** (user's personal style)

### Browser Execution — Two Modes (User Chooses)

| Mode | Where Runs | When to Use |
|---|---|---|
| **Desktop Mode** | User's own machine | Full control, more private, runs in background |
| **Cloud Mode** | Our server | When user doesn't have desktop app |

### Task Execution — Desktop vs Web

| Platform | Background Tasks (App Closed) | Notes |
|---|---|---|
| **Desktop App** | YES — background service keeps running | Uses system tray |
| **Web App** | NO — only when browser tab is open | User must keep tab open |

### Error Handling Flow

```
Task runs
    ↓
Something goes wrong (wrong post, wrong email sent)
    ↓
AI immediately tries to undo (delete post, recall email)
    ↓
Screenshot taken of the undo action
    ↓
User alerted: "There was an issue with [task]. I tried to undo it. Please verify."
    ↓
Task marked as "Requires Attention" in Activity Log
```

### Account Block Flow

```
Platform detects bot / blocks account
    ↓
AI immediately STOPS all tasks on that platform
    ↓
User gets urgent alert: "Your [Instagram] account may be restricted. All tasks paused."
    ↓
User decides next steps manually
```

---

## 5. Core Features

### A. Features from Owner (Original Vision)

| Feature | Description | Confirmed |
|---|---|---|
| AI 100% Human-Like Behavior | Curved mouse, random delays, realistic typing, scroll variation | ✅ |
| Gmail Control | Read, write, send, reply, auto-respond | ✅ |
| YouTube Control | Upload, schedule, descriptions, manage comments | ✅ |
| Instagram Control | Post, story, reel, follow, like, comment | ✅ |
| Facebook Control | Page posts, group posts | ✅ |
| business.facebook.com | Manage FB + Insta together | ✅ |
| X / Twitter Control | Tweet, thread, follow, like, reply | ✅ |
| Reddit Control | Post, comment, upvote, join | ✅ |
| HeyGen Integration | Create AI videos (avatar, script, voice, render) | ✅ |
| AdsGPT Integration | Create and manage ad content | ✅ |
| ChatGPT Browser Use | AI uses ChatGPT via browser for tasks | ✅ |
| Google AI Search | Autonomous web research | ✅ |
| Replit Control | Create and manage code projects | ✅ |
| Emergent Control | Browser-based access | ✅ |
| Sendora.me Deep Integration | Temp emails, OTP receive, new account creation | ✅ |
| Brave / Chrome / Opera Support | Multiple browser options | ✅ |
| Scheduler + Alarm | One-time and recurring task scheduling | ✅ |
| URL Paste System | Paste any URL → AI analyzes and understands it | ✅ |
| Desktop App | Electron — downloadable, no store needed | ✅ |
| Profile Analyzer | AI studies user's social profiles to learn their style | ✅ |
| Auto Content Generation | AI creates content in user's personal style | ✅ |
| Access Request Notifications | AI asks permission before accessing new tools | ✅ |
| Platform Mastery | Deep control per platform: follow, like, comment, post | ✅ |
| Personalization / User DNA | AI adapts to user's personality, tone, interests | ✅ |

### B. Features Added by Development Team

| Feature | Description | Confirmed |
|---|---|---|
| Pre-Training / Tool Knowledge Base | AI auto-researches every connected tool before using it | ✅ |
| Activity Log + Screenshots | Every action logged with timestamp + screenshot proof | ✅ |
| Smart Retry System | Auto-retries 3x, then alerts user | ✅ |
| Auto-Undo System | Wrong action? AI tries to undo first, then alerts | ✅ |
| Content Library (Local) | Local file storage — images, videos, captions, templates | ✅ |
| Multi-Account Support | Multiple accounts per platform | ✅ |
| Task Queue (1 at a time) | Tasks run sequentially, no conflicts | ✅ |
| AI Smart Scheduling | AI suggests optimal posting times | ✅ |
| Sendora.me OTP Flow | Auto temp email → receive OTP → complete signup | ✅ |
| "Teach the AI" Mode | User does task once → AI watches → AI learns | ✅ |
| Secure Encrypted Vault (Local) | AES-256 encrypted, stored locally on device | ✅ |
| Daily / Weekly Reports | Summary of all actions — done, pending, failed | ✅ |
| Light + Dark Mode | Default light (glassmorphism), toggle to dark | ✅ |
| Visible / Headless Mode | User chooses: watch browser or silent background | ✅ |
| Confirm / Auto Mode | User sets in Settings: confirm before tasks or full auto | ✅ |
| Account Block Alert | Immediate stop + urgent alert if platform blocks account | ✅ |
| Background Service (Desktop) | Tasks run even when desktop app is closed | ✅ |
| Public Landing Page | Marketing page + signup/login | ✅ |
| Multi-language Support | English default + user's language choice | ✅ |
| Own API Key Option | User can add their own NVIDIA/Groq/OpenAI key | ✅ |
| Google + Email Login | Both auth options available | ✅ |

---

## 6. Tech Stack

### Everything Free in Phase 1-4

| Layer | Technology | Purpose | Cost |
|---|---|---|---|
| Frontend | React.js + Vite | Dashboard UI | FREE |
| Styling | Tailwind CSS | UI design system | FREE |
| Animations | Framer Motion | Smooth animated UI | FREE |
| Backend | Node.js + Express.js | API server, task handling | FREE |
| Database | SQLite | Local: tasks, logs, schedule, users, DNA | FREE |
| Browser Automation | Playwright (undetected) | Human-like browser control | FREE |
| AI Brain (Primary) | NVIDIA NIM API (shared) | Command understanding, content gen | FREE tier |
| AI Brain (Backup) | Groq API | Fast inference, generous free tier | FREE |
| AI Brain (User-owned) | User's own API key | NVIDIA / Groq / OpenAI | User pays |
| AI Brain (Offline) | Ollama (local) | Offline AI option | FREE |
| Task Scheduling | node-cron | Time-based task execution | FREE |
| Task Queue | Bull | Background job queue | FREE |
| Encryption | Node.js crypto + bcrypt | AES-256 local vault | FREE |
| Auth | JWT + Google OAuth | Login system | FREE |
| Desktop App | Electron.js | Wrap web app into .exe/.dmg | FREE |
| Frontend Hosting | Vercel | Deploy React dashboard | FREE |
| Backend Hosting | Railway / Render | Deploy Node.js server | FREE |

---

## 7. System Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                    PUBLIC LANDING PAGE                         │
│              (Marketing + Signup + Login)                      │
│              Email/Password  OR  Google OAuth                  │
└──────────────────────────┬─────────────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────────────┐
│                  PLYNDROX AGENT DASHBOARD                      │
│         React + Tailwind + Framer Motion                       │
│    Glassmorphism Design — Light Default + Dark Mode Toggle     │
├────────────────────────────────────────────────────────────────┤
│  Command Center │ Scheduler │ Activity Log │ Content Library   │
│  User DNA       │ Vault     │ Reports      │ Connected Sites   │
└──────────────────────────┬─────────────────────────────────────┘
                           │
┌──────────────────────────▼─────────────────────────────────────┐
│                     API LAYER                                  │
│                 Node.js + Express.js                           │
│     /command  /schedule  /tasks  /log  /auth  /vault          │
├───────────────┬───────────────────┬────────────────────────────┤
│  AI BRAIN     │   BROWSER AGENT   │   TASK SCHEDULER           │
│  NVIDIA/Groq  │   Playwright      │   node-cron + Bull         │
│  + User key   │   Human-like sim  │   1 task at a time         │
│  User DNA ctx │   Visible/Hidden  │   Background (desktop)     │
│  Tool KB ctx  │   Auto-undo       │   Open-only (web)          │
├───────────────┴───────────────────┴────────────────────────────┤
│                     LOCAL DATA LAYER                           │
│   SQLite: tasks | logs | schedule | users | user_dna          │
│            tool_knowledge | notifications | settings           │
│   Local Files: /vault (encrypted) | /content | /screenshots   │
├────────────────────────────────────────────────────────────────┤
│                   CONNECTED PLATFORMS                          │
│  Gmail | YouTube | Instagram | Facebook | business.fb.com     │
│  X/Twitter | Reddit | HeyGen | AdsGPT | ChatGPT              │
│  Replit | Emergent | Sendora.me | Google Search | Canva       │
│  + Any Custom URL user adds                                    │
└────────────────────────────────────────────────────────────────┘
```

---

## 8. UI/UX Design Specification

### Design Language
- **Style:** Glassmorphism — frosted glass cards, blurred backgrounds, transparency
- **Feel:** Premium, modern, polished, minimal
- **Inspiration:** Perplexity Comet (clean, white, elegant)
- **Default Mode:** Light (white dominant)
- **Dark Mode:** Toggle available
- **Input:** Text (voice added in later phase)

### Design Tokens

```
Light Mode:
  Background:     #f8f9fc
  Card BG:        rgba(255, 255, 255, 0.6)
  Card Border:    rgba(255, 255, 255, 0.8)
  Backdrop Blur:  20px
  Primary Text:   #0f0f11
  Secondary Text: #6b7280
  Accent:         #6366f1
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
| Error/Undo | Red flash → undo animation |
| Notifications | Slide in from right |
| Mode toggle | Smooth color transition (0.3s) |

### Page Structure

```
┌─────────────────────────────────────────────────────────┐
│  TOPBAR: Logo | Search | Notifications | Theme | Avatar  │
├──────────────┬──────────────────────────────────────────┤
│  SIDEBAR     │  MAIN CONTENT AREA                       │
│  (Glass)     │                                          │
│              │  [Command Box — full width glass card]   │
│  ⚡ Command  │  Confirm Mode toggle shown here          │
│  📅 Schedule │                                          │
│  📋 Queue    │  [Task Cards: Upcoming | Running | Done] │
│  🔗 Sites   │                                          │
│  📁 Library │  [Activity Log — scrollable with shots]  │
│  📊 Reports │                                          │
│  👤 DNA     │                                          │
│  ⚙️ Settings│                                          │
└──────────────┴──────────────────────────────────────────┘
```

---

## 9. Connected Platforms & Tools

### Pre-Connected (AI has built-in knowledge from day 1)

| Platform | What AI Can Do |
|---|---|
| **Gmail** | Read, write, send, reply, auto-respond, filter |
| **YouTube** | Upload, schedule, write descriptions, manage comments |
| **Instagram** | Post photo/reel/story, follow, like, comment, DM |
| **Facebook** | Page post, group post, events |
| **business.facebook.com** | Manage FB + Instagram together, ads overview |
| **X / Twitter** | Tweet, thread, follow, like, reply, analyze profile |
| **Reddit** | Post, comment, upvote, join subreddits |
| **HeyGen** | Create AI video: avatar, script, voice, render, download |
| **AdsGPT** | Create ad content and campaigns |
| **ChatGPT** | Use via browser for research and content tasks |
| **Google Search** | Search, read results, summarize |
| **Replit** | Create projects, write code, deploy apps |
| **Emergent** | Browser-based access and control |
| **Sendora.me** | Generate temp emails, receive OTPs, manage inboxes |
| **Canva** | Create graphics, thumbnails, social posts |

### Custom URL System
- User pastes any URL
- AI visits the site, analyzes structure and purpose
- User can also describe what the tool does
- "Teach the AI" mode: user does task once → AI learns steps
- AI stores knowledge in Tool Knowledge Base for future use

---

## 10. Development Roadmap — Phases

**Rules:**
- Complete each phase fully before starting the next
- Test every phase using the checklist in Section 11
- No skipping phases

---

### PHASE 1 — Project Foundation & Setup
**Goal:** Basic working project — frontend + backend running together  
**Estimated Time:** 1-2 days

- [ ] Initialize React + Vite frontend (port 5000)
- [ ] Initialize Node.js + Express backend (port 3001)
- [ ] Setup SQLite database with initial schema
- [ ] Configure CORS between frontend and backend
- [ ] Create basic page routing (React Router)
- [ ] Install Tailwind CSS + Framer Motion
- [ ] Basic folder structure established
- [ ] Environment variables setup (.env)
- [ ] Verify both run together without errors

**Pass Criteria:** Frontend loads at port 5000, backend responds at `/api/health`, no errors.

---

### PHASE 2 — Public Landing Page + Auth
**Goal:** Users can discover the app and sign up / log in  
**Estimated Time:** 3-4 days

- [ ] Build public landing page (glassmorphism, premium design)
- [ ] Landing page sections: Hero, Features, How It Works, CTA
- [ ] Signup page (Email + Password)
- [ ] Login page (Email + Password)
- [ ] Google OAuth login (Google button)
- [ ] JWT token auth (saved locally)
- [ ] Protected routes (dashboard only for logged-in users)
- [ ] Logout functionality
- [ ] Password hashing (bcrypt)
- [ ] Basic user table in SQLite

**Pass Criteria:** User can sign up, log in via email or Google, access dashboard, log out.

---

### PHASE 3 — Dashboard UI Shell (Glassmorphism)
**Goal:** Full dashboard layout — beautiful, no logic yet  
**Estimated Time:** 2-3 days

- [ ] Topbar: Logo, search placeholder, notification bell, theme toggle, avatar
- [ ] Sidebar: All navigation links, active state highlight
- [ ] Main layout wrapper with proper spacing
- [ ] Glassmorphism CSS tokens (light + dark)
- [ ] Dark/Light mode toggle with smooth transition
- [ ] Reusable Glass Card component
- [ ] Reusable Button, Badge, Tag components
- [ ] Page load animations (Framer Motion)
- [ ] Hover animations on all interactive elements
- [ ] All sidebar pages created as empty placeholders
- [ ] Responsive layout

**Pass Criteria:** Dashboard looks premium. Both modes look correct. All animations smooth.

---

### PHASE 4 — User DNA (Personalization Setup)
**Goal:** User sets up their personality profile  
**Estimated Time:** 1-2 days

- [ ] Onboarding flow (shows on first login)
- [ ] Fields: Name, Personality, Content style, Tone, Posting habits
- [ ] Fields: Audience description, Interests, Languages used, Preferred times
- [ ] Save User DNA to SQLite (per user)
- [ ] User DNA summary card in Settings
- [ ] Edit User DNA anytime
- [ ] User DNA sent as context with every AI command

**Pass Criteria:** Onboarding completes. DNA saves. Settings shows it correctly. Edit works.

---

### PHASE 5 — Secure Local Vault
**Goal:** Safe local storage of platform credentials  
**Estimated Time:** 2 days

- [ ] Vault page in Settings
- [ ] Master password setup (first time)
- [ ] Master password verification to unlock
- [ ] Add credential: Platform, Username, Password, Notes
- [ ] AES-256 encryption before saving (local file)
- [ ] Credentials list (passwords hidden, toggle to show)
- [ ] Edit and delete credentials
- [ ] Auto-lock after 5 minutes of inactivity
- [ ] Vault data never sent to server

**Pass Criteria:** Credentials encrypted in file. Master password works. Show/hide works. Auto-lock works.

---

### PHASE 6 — Command Center
**Goal:** User can type commands and get responses  
**Estimated Time:** 2 days

- [ ] Command Center page
- [ ] Large glass-style command input box
- [ ] Send button with animation
- [ ] Confirm Mode toggle (if enabled in settings: shows preview before executing)
- [ ] Processing loading state
- [ ] Response card (what AI understood + what it will do)
- [ ] Command history (last 20, with timestamp and status)
- [ ] Connect to backend `/api/command`
- [ ] Backend parses command and returns structured response
- [ ] Multi-language: AI responds in user's chosen language

**Pass Criteria:** Command sends. Loading shows. Response appears. History updates. Confirm mode shows preview when enabled.

---

### PHASE 7 — Scheduler
**Goal:** User can schedule tasks for specific times  
**Estimated Time:** 2 days

- [ ] Scheduler page
- [ ] Schedule form: Platform, Task type, Content, Date, Time
- [ ] Recurring options: daily, weekly, specific days of week
- [ ] List view of all scheduled tasks with status
- [ ] Edit and cancel scheduled tasks
- [ ] Backend: store schedules in SQLite
- [ ] node-cron checks every minute for due tasks
- [ ] Task fires at correct time
- [ ] Status: Scheduled → Running → Completed / Failed
- [ ] Desktop: tasks fire even when app is closed (background service)
- [ ] Web: tasks only fire when app is open

**Pass Criteria:** Task scheduled 2 minutes ahead fires on time. Status updates. Recurring re-schedules itself.

---

### PHASE 8 — Activity Log + Notifications
**Goal:** Complete visible history of everything AI has done  
**Estimated Time:** 1-2 days

- [ ] Activity Log page
- [ ] Each entry: timestamp, action, platform, status, screenshot placeholder
- [ ] Filters: platform, date, status (success / failed / pending / attention)
- [ ] "Requires Attention" flag for auto-undo situations
- [ ] Notification bell in topbar
- [ ] Notification dropdown: recent events
- [ ] Types: task complete, task failed, access request, account blocked, undo performed
- [ ] Mark as read
- [ ] Urgent alert style for account block events
- [ ] Backend: all logs saved to SQLite
- [ ] Frontend polls every 10 seconds for new notifications

**Pass Criteria:** All actions logged. Filters work. Notifications show and clear. Urgent alert visible for blocked account.

---

### PHASE 9 — Content Library (Local)
**Goal:** Local storage for user's content files  
**Estimated Time:** 2 days

- [ ] Content Library page
- [ ] Upload files (images, videos, documents) — stored locally on device
- [ ] Organize by folders and tags
- [ ] Search by name or tag
- [ ] Image preview in UI
- [ ] Save caption/text templates
- [ ] Favorite items for quick access
- [ ] File metadata in SQLite (path, name, type, tags)
- [ ] Content Library accessible from Command Center (AI references files by name)

**Pass Criteria:** Files upload and display. Search works. Captions save. AI can reference files by name in commands.

---

### PHASE 10 — Browser Agent Core
**Goal:** AI can control a real browser like a human  
**Estimated Time:** 3-4 days

- [ ] Install Playwright + undetected-chromium on backend
- [ ] BrowserAgent class (manages one browser session at a time)
- [ ] Human simulation module:
  - [ ] Curved mouse movement (Bezier curves)
  - [ ] Random action delays (150ms–800ms)
  - [ ] Human typing speed with occasional typos + corrections
  - [ ] Natural scroll behavior
  - [ ] Randomized viewport sizes
- [ ] Visible mode (user watches) + Headless mode (silent background)
- [ ] Screenshot function → saved to /screenshots
- [ ] Error handler: retry up to 3 times → auto-undo if wrong action → alert
- [ ] Test: open example.com, type in a field, take screenshot

**Pass Criteria:** Browser opens. Mouse curves visible. Typing is human-like. Screenshot saves. Retry and error flow works.

---

### PHASE 11 — AI Brain Integration
**Goal:** Connect AI to understand and process commands intelligently  
**Estimated Time:** 2 days

- [ ] Connect NVIDIA NIM API (primary shared AI)
- [ ] Connect Groq API (backup fallback)
- [ ] User can add their own API key in Settings (overrides shared)
- [ ] Prompt template system:
  - System prompt includes User DNA
  - System prompt includes Tool Knowledge Base
  - User command appended
- [ ] Command parser: extract action, platform, content, time, recipients
- [ ] Tool Knowledge Base: pre-written knowledge for all 15 default platforms
- [ ] AI asks for clarification if command is unclear
- [ ] AI responds in user's chosen language
- [ ] Fallback chain: User key → NVIDIA → Groq → Ollama (local)

**Pass Criteria:** Common commands parsed correctly. User DNA reflected in responses. Clarification asked for ambiguous commands. Language matches user's preference.

---

### PHASE 12 — Gmail Integration
**Goal:** AI reads and sends emails via Gmail  
**Estimated Time:** 2-3 days

- [ ] Login via credentials from Vault
- [ ] Read inbox: list with sender, subject, preview
- [ ] Open and read full email
- [ ] Reply (AI generates in user's tone/language)
- [ ] Compose new email (to multiple recipients)
- [ ] Send email
- [ ] Screenshot after each action
- [ ] Log all actions to Activity Log
- [ ] If sent wrong email → auto-undo (recall / delete from sent if possible) → alert

**Pass Criteria:** Login works. Email sent. AI tone matches User DNA. Activity log updated with screenshot.

---

### PHASE 13 — YouTube Integration
**Goal:** AI uploads and schedules videos  
**Estimated Time:** 2-3 days

- [ ] Login via Vault (Google account)
- [ ] Navigate to upload page
- [ ] Upload video from Content Library or path
- [ ] AI generates title + description (based on User DNA)
- [ ] Set thumbnail from Content Library
- [ ] Set visibility + schedule publish time
- [ ] Submit and verify
- [ ] Screenshot proof + Activity Log

**Pass Criteria:** Video uploads. Title/description match style. Schedule time set correctly.

---

### PHASE 14 — Facebook + Instagram Integration
**Goal:** AI posts on both platforms via Meta Business Suite  
**Estimated Time:** 3-4 days

- [ ] Login to business.facebook.com via Vault
- [ ] Create Facebook Page post with image/video + AI caption
- [ ] Schedule or post immediately
- [ ] Switch to Instagram in Meta Business Suite
- [ ] Create Instagram post/reel with caption + hashtags (AI-generated)
- [ ] Schedule or post immediately
- [ ] Human-like delays throughout (avoid bot detection)
- [ ] If blocked → immediate stop + urgent alert
- [ ] Screenshot + Activity Log for each action

**Pass Criteria:** Both Facebook and Instagram post successfully. Captions match user style. No bot detection triggered.

---

### PHASE 15 — X / Twitter Integration
**Goal:** AI tweets and engages on X  
**Estimated Time:** 2-3 days

- [ ] Login via Vault
- [ ] Profile analysis: read last 50 tweets, identify style + topics
- [ ] Compose and post tweet (AI-generated in user's style)
- [ ] Post thread
- [ ] Follow specific accounts
- [ ] Like tweets from specific accounts
- [ ] Reply to tweets
- [ ] Daily auto-tweet if scheduled

**Pass Criteria:** Tweet posts. AI tweet matches user's voice. Follow/like works. Profile analysis stored in User DNA.

---

### PHASE 16 — Reddit Integration
**Goal:** AI posts and engages on Reddit  
**Estimated Time:** 1-2 days

- [ ] Login via Vault
- [ ] Navigate to subreddit
- [ ] Create post (text, link, image)
- [ ] Write comment on post
- [ ] Upvote posts
- [ ] Join subreddits
- [ ] Activity Log updated

**Pass Criteria:** Post appears in subreddit. Comments work. Activity log updated.

---

### PHASE 17 — HeyGen Integration
**Goal:** AI creates videos autonomously on HeyGen  
**Estimated Time:** 3 days

- [ ] Login via Vault
- [ ] Navigate to video creation
- [ ] Select avatar (user's default or from instruction)
- [ ] Enter AI-generated script (based on User DNA + task)
- [ ] Select voice and background
- [ ] Render video + wait for completion
- [ ] Download to Content Library
- [ ] Optional: immediately upload to YouTube or Instagram

**Pass Criteria:** Video creates and downloads. Script matches user style. Saved to Content Library.

---

### PHASE 18 — Sendora.me Deep Integration
**Goal:** AI auto-generates temp emails and handles OTPs  
**Estimated Time:** 2 days

- [ ] Login to Sendora.me (owner's platform)
- [ ] Generate new temporary email address
- [ ] Monitor inbox for incoming emails
- [ ] Extract OTP from received email automatically
- [ ] Pass OTP back to the requesting task
- [ ] Save generated email + associated platform in Vault
- [ ] Use case: sign up on new platforms without exposing real email

**Pass Criteria:** Temp email generates. OTP received and extracted. Signup flow completes.

---

### PHASE 19 — Custom URL System ("Paste & Connect")
**Goal:** Connect any website by pasting its URL  
**Estimated Time:** 3 days

- [ ] "Add New Tool" button in Connected Sites
- [ ] User pastes URL → AI visits and analyzes
- [ ] AI summarizes: "This is a [type] tool. I can [actions]."
- [ ] User confirms or adds own description
- [ ] Tool knowledge stored in Tool Knowledge Base
- [ ] "Teach the AI" mode: user does task once → AI watches → stores steps
- [ ] AI can repeat learned task on that site

**Pass Criteria:** Custom URL analyzed correctly. AI understands basic purpose. Taught task can be repeated.

---

### PHASE 20 — Reports + Settings Page
**Goal:** Full settings control + automated reporting  
**Estimated Time:** 2 days

- [ ] Settings page: all user preferences in one place
- [ ] Settings: Confirm Mode vs Auto Mode toggle
- [ ] Settings: Visible browser vs Headless toggle
- [ ] Settings: Language preference
- [ ] Settings: Own API key input (NVIDIA/Groq/OpenAI)
- [ ] Settings: Notification preferences
- [ ] Reports page: daily + weekly summaries
- [ ] Report: tasks completed, failed, posts made, emails sent
- [ ] Weekly report auto-generated every Sunday
- [ ] Optional: email report to user's Gmail

**Pass Criteria:** All settings save and apply immediately. Reports generate accurately.

---

### PHASE 21 — Desktop App (Electron)
**Goal:** Package as downloadable desktop application  
**Estimated Time:** 3 days

- [ ] Install + configure Electron.js
- [ ] Wrap React frontend in Electron window
- [ ] Backend runs locally inside Electron
- [ ] Background service for scheduled tasks (runs when app closed)
- [ ] System tray icon + "Tasks Running" indicator
- [ ] App icon (Windows + Mac)
- [ ] Build .exe (Windows)
- [ ] Build .dmg (Mac)
- [ ] Build .AppImage (Linux)
- [ ] Host downloads on company.plyndrox.app

**Pass Criteria:** App installs on Windows. All features work. Tasks fire in background when closed. Download available on website.

---

### PHASE 22 — Voice Input (Text → Voice upgrade)
**Goal:** User can speak commands instead of typing  
**Estimated Time:** 2 days

- [ ] Microphone button in Command Center
- [ ] Speech-to-text (Web Speech API — free, browser built-in)
- [ ] Transcribed text appears in command box
- [ ] User can edit before sending or send directly
- [ ] Works in both web and desktop

**Pass Criteria:** Voice input transcribes correctly. Command processes same as typed input.

---

## 11. Testing Checklist Per Phase

After completing every phase, verify ALL of these before moving forward:

- [ ] Feature works as described — manually test all scenarios
- [ ] No JavaScript console errors
- [ ] No backend server errors in logs
- [ ] Empty states handled (what shows when there's no data?)
- [ ] Error states handled (what shows when something fails?)
- [ ] Loading states present for all async actions
- [ ] UI matches glassmorphism design language
- [ ] Light mode looks correct
- [ ] Dark mode looks correct
- [ ] Data saves and loads correctly from database
- [ ] Activity Log updated for any new actions
- [ ] Notifications work for new events
- [ ] Responsive layout not broken

**Do not proceed to the next phase until every checkbox above is checked.**

---

## 12. Scaling Plan

| User Count | Infrastructure | Monthly Cost |
|---|---|---|
| 0 – 100 | Replit + Free APIs | $0 |
| 100 – 1,000 | Railway (backend) + Vercel (frontend) | ~$5–10 |
| 1,000 – 10,000 | VPS (Hetzner/DigitalOcean) + Redis | ~$20–50 |
| 10,000+ | Dedicated servers + paid AI + CDN | Revenue-funded |

### Monetization Options (Decide When Scaling)
- **Freemium:** Basic free (limited tasks/day), Pro paid (unlimited)
- **Subscription:** Monthly fee ($9–29/month)
- **Enterprise:** Teams and agencies (custom pricing)
- **API Usage:** Users pay per AI task beyond free quota

---

## 13. Important Notes & Constraints

### Bot Detection Reality
| Platform | Detection Level | Our Approach |
|---|---|---|
| Gmail | Low | Works reliably |
| YouTube | Low | Works reliably |
| Facebook | Medium | Human simulation + slow actions |
| Instagram | High | Very slow, human-like, careful |
| Twitter/X | Medium | Human delays, don't over-automate |
| Reddit | Low | Works reliably |

**If account blocked:** Immediately stop + alert user. User decides next steps.

### One Task at a Time
The browser agent runs 1 task at a time per user. All other tasks queue up. This prevents conflicts and reduces bot detection risk.

### Data Privacy
- All credentials stored locally on user's device (AES-256 encrypted)
- Content Library stored locally
- No passwords ever sent to our server
- AI API calls include User DNA and commands (no passwords/credentials)
- Users should read each platform's Terms of Service

### Legal Note
- Automating actions on platforms may violate their Terms of Service
- Plyndrox Agent is a personal productivity tool
- Users are responsible for their own compliance
- The tool does not hack, exploit, or bypass paid features
- Sendora.me temp email use is for legitimate account creation only

### Desktop vs Web Limitation
| Feature | Web App | Desktop App |
|---|---|---|
| Tasks when closed | No | Yes (background service) |
| Credentials storage | Local browser storage | Local device files |
| Browser agent | Our server (cloud) | User's machine |
| Performance | Depends on our server | User's machine speed |

---

## Summary — Everything in One View

```
App Name:        Plyndrox Agent
Type:            Web App + Desktop App (both launch together)
Users:           Public SaaS (anyone can sign up)
Auth:            Email/Password + Google OAuth
Pricing:         Free now — decide when scaling
AI:              Shared (NVIDIA/Groq) + user's own API key option
Browser:         User's machine (desktop) / Our server (web)
Tasks:           1 at a time, queued — scheduled or on-command
Error handling:  Auto-undo → Alert user
Account blocked: Immediate stop + urgent alert
Credentials:     AES-256 encrypted, stored locally only
Content:         Local storage — check library first, then web
Language:        English default + user chooses
Voice:           Phase 22 (text first)
Mobile:          No — Web + Desktop only
Platforms:       15 built-in + unlimited custom URLs
Design:          Glassmorphism — Light default + Dark mode toggle
Phases:          22 small phases, test each before next
```

---

*This document is the single source of truth for Plyndrox Agent.*
*All decisions confirmed by owner. Zero assumptions.*
*Ready for Phase 1 development.*
