# 9618 P4 CS Tutor

Interactive Cambridge A-Level Computer Science (9618) Paper 4 practical exam tutor.

## Features

- 📖 **Concept explanations** for all 25 exam topics with live Q&A (Claude-powered)
- ✏️ **Worked examples** with annotated solutions for each topic
- 🧭 **Guided practice** — step-by-step and by-construct modes with hint system
- 📝 **78 past paper questions** (2021–2025) with full question text extracted from PDFs
- 🤖 **AI grading** against the official mark scheme — marks breakdown + percentage
- 📱 **Mobile-compatible** — Monaco editor on desktop, textarea on mobile

## Tech Stack

- **Next.js 14** (App Router) — deployed on Vercel
- **Tailwind CSS** — styling
- **Anthropic Claude API** — tutoring, guided practice checking, and grading
- **Monaco Editor** — in-browser Python code editor

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your API key

Create `.env.local` in the project root:

```
ANTHROPIC_API_KEY=your_key_here
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

### Option A: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option B: GitHub + Vercel Dashboard

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/cs9618-tutor.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo

3. Under **Environment Variables**, add:
   - `ANTHROPIC_API_KEY` = your Anthropic API key

4. Click **Deploy** ✓

---

## Project Structure

```
cs9618-tutor/
├── app/
│   ├── page.tsx              # Home — topic browser
│   ├── layout.tsx            # Root layout + nav
│   ├── globals.css
│   ├── topic/
│   │   └── [slug]/
│   │       ├── page.tsx      # Topic page (server)
│   │       └── TopicClient.tsx  # Topic page (client, phase manager)
│   └── api/
│       ├── chat/route.ts     # Streaming chat for tutoring
│       ├── grade/route.ts    # Grade code against mark scheme
│       └── explain/route.ts  # Extract question text from PDF data
├── components/
│   ├── ConceptExplainer.tsx  # Phase 1: read + ask questions
│   ├── WorkedExample.tsx     # Phase 2: annotated solution
│   ├── GuidedPractice.tsx    # Phase 3: step-by-step practice
│   ├── QuestionPractice.tsx  # Phase 4: past paper + grading
│   └── CodeEditor.tsx        # Monaco / textarea code editor
├── lib/
│   ├── topicConfig.ts        # All 25 topic configs (explanations, examples, steps)
│   ├── questionData.json     # 78 questions + 25 topics from spreadsheet
│   ├── pdfData.json          # Extracted text from all 52 PDFs (QP + MS)
│   └── utils.ts              # Slug helpers
└── README.md
```

---

## Topic Coverage

| Category | Topics |
|----------|--------|
| Algorithms | Recursion, Binary Search, Linear Search, Bubble Sort, Insertion Sort, Custom Sort |
| Data Structures | Stack, Queue (linear/circular/priority), Linked List, Binary Tree, Hash Table, 2D Arrays, Records, Array Processing |
| OOP & Programs | OOP/Classes, File Handling, Exception Handling, String Processing, Data Validation, Random Numbers, Simulation |

---

## Important Notes

- **`lib/pdfData.json`** contains extracted text from your Cambridge exam PDFs (~1.4MB). This file is included in the repo but should ideally be in `.gitignore` if you have copyright concerns about distributing exam content.
- The grading uses Claude to interpret the mark scheme — it is not a perfect examiner but closely follows marking criteria.
- Supporting input files (e.g. `Pictures.txt`) referenced in questions are noted in the UI but not included.
