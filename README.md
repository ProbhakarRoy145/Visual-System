# Visual Systems AI

An interactive, visual textbook for **System Design** and **AI / ML** — every concept comes with either a full simulator or a themed animation alongside deep-dive notes.

Built with Next.js 16, React 19, TypeScript, MDX, React Flow, Recharts, and Zustand.

---

## What's inside

### System Design track (16 lessons)

Interactive simulators:

- **Load Balancer** — traffic distribution, health checks, failover
- **Caching** — cache-aside, LRU/LFU/FIFO eviction, TTL, thundering herd

Concept animations + notes:

- Database Replication · Message Queue · Consistent Hashing
- **SOLID Principles**
- Design Patterns: **Strategy → Factory → Observer → Singleton → Builder → Decorator → State → Adapter → Command → Chain of Responsibility**

### AI / ML track (16 lessons)

Interactive simulators:

- **Linear Regression** — gradient descent on a live scatter plot with MSE and R²

Concept animations + notes:

- Gradient Descent · Neural Network · Backpropagation · Transformer Attention
- Logistic Regression · K-Nearest Neighbors · Decision Tree · Naive Bayes
- Support Vector Machine · Random Forest · K-Means Clustering · PCA
- Convolutional Neural Network · Recurrent Neural Network · Generative Adversarial Network

### Playground

An architecture sandbox where you can drag services, databases, caches, and queues onto a canvas and get an automated review of your design ([`ArchitecturePlayground`](src/components/playground/ArchitecturePlayground.tsx)).

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build                 |
| `npm run start` | Serve the production build       |
| `npm run lint`  | ESLint                           |

---

## Project structure

```
src/
├── app/
│   ├── courses/
│   │   ├── system-design/[slug]/page.tsx   # System design lesson router
│   │   └── ai-ml/[slug]/page.tsx           # AI/ML lesson router
│   └── playground/page.tsx                 # Architecture sandbox
│
├── components/
│   ├── animation/
│   │   ├── ConceptAnimation.tsx            # Per-topic SVG animation host
│   │   ├── concept-animations/
│   │   │   ├── system-design.tsx           # 16 system-design SVG scenes
│   │   │   └── ai-ml.tsx                   # 16 AI/ML SVG scenes
│   │   ├── ParticleCanvas.tsx
│   │   └── TimelinePlayer.tsx
│   ├── simulations/
│   │   ├── cache/                          # Cache simulator (engine + state + canvas)
│   │   ├── load-balancer/                  # Load balancer simulator
│   │   └── linear-regression/              # Linear regression simulator
│   ├── playground/                         # Drag-and-drop architecture builder
│   ├── lesson/                             # LessonLayout, QuizPanel
│   ├── course/                             # TrackLessonList
│   ├── diagrams/                           # MetricCard, SystemNode
│   └── layout/                             # Navbar, Sidebar, Footer
│
├── content/
│   ├── system-design/*.mdx                 # Long-form lesson notes
│   └── ai-ml/*.mdx
│
└── lib/
    ├── lessons.ts                          # Lesson registry + quizzes + metadata
    ├── architecture-review.ts              # Playground review engine
    └── playground-storage.ts               # Save/load playground designs
```

---

## How a lesson page works

Each lesson is defined once in [`src/lib/lessons.ts`](src/lib/lessons.ts) with a `slug`, `title`, `concepts`, `summary`, and optional `quiz`. The `[slug]` route:

1. Loads the lesson metadata by slug.
2. Loads the matching MDX file from `src/content/<track>/<slug>.mdx`.
3. Renders either a full interactive **simulator** (from the `SIMULATORS` map) or a **`ConceptAnimation`** — a themed SVG scene wired to CSS keyframes.
4. Renders the MDX notes below (Why This Concept Exists · Real-World Analogy · Deep Technical Explanation · Tradeoffs · Common Interview Questions · Summary).
5. Renders a quiz panel if the lesson has questions.

### Adding a new lesson

1. Add an entry to `SYSTEM_DESIGN_LESSONS` or `AI_ML_LESSONS` in [`src/lib/lessons.ts`](src/lib/lessons.ts).
2. Create `src/content/<track>/<slug>.mdx` with the standard sections.
3. Add an SVG scene to the matching `concept-animations/*.tsx` file (or wire a full simulator via the `SIMULATORS` map in the `[slug]/page.tsx` route).

---

## Design notes

- **Motion respects `prefers-reduced-motion`** — every keyframe is disabled when the user opts out.
- **Server components by default** — simulators are wrapped in `LazyX` client components using `next/dynamic` with `ssr: false`.
- **Content is decoupled from code** — MDX files live in `src/content/`, and lesson metadata lives in `src/lib/lessons.ts`, so writing new notes doesn't require touching the React tree.

---

## Tech stack

- **Next.js 16** (App Router, RSC)
- **React 19** · **TypeScript 5**
- **MDX** via `next-mdx-remote`
- **React Flow** (`@xyflow/react`) for the architecture playground
- **Recharts** for training plots
- **Zustand** for simulator state
- **Motion** for animation primitives
- **Tailwind v4** + hand-written CSS in `globals.css`
