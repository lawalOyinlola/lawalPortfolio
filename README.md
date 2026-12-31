<br />

<div align="center">
  <a href="https://lawaloyinlola.com">
    <img src="./public/og-image.png" alt="LAWAL Portfolio Banner" width="30%" height="auto">
  </a>

  <h1 align="center"><a href="https://lawaloyinlola.com" aria-label="LAWAL">⅃AWA⅃</a> | Portfolio, Blog & Security Labs</h1>

  <p align="center">
    The digital home of Lawal Oyinlola, a software engineer working in application
    security: I build web products, then test them before anyone relies on them.
    <br />
    Part showcase, part workbench: high-performance interfaces, a writing habit, and
    hands-on security labs, all in one repo.
    <br />
    <br />
    <a href="https://lawaloyinlola.com"><strong>Explore the live site »</strong></a>
    <br />
    <br />
    <a href="https://github.com/lawalOyinlola">GitHub</a>
    ·
    <a href="https://www.linkedin.com/in/lawaloyinlola">LinkedIn</a>
    ·
    <a href="https://lawaloyinlola.com/security/labs">Security Labs</a>
    ·
    <a href="https://lawaloyinlola.com/blog">Blog</a>
  </p>
</div>

<div align="center">

![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)

</div>

---

## 📖 What this is

This is the source for my personal site, and it has grown past "portfolio." It started as a
place to show frontend work, and it still does that: the focus is performance, clean
architecture, and animation that serves usability instead of fighting it. It is now also where
I write about software engineering and application security, and where I publish the write-ups
from the security labs I build on my own hardware and against my own apps.

I came to security from the frontend, so the through-line across all of it is the same
instinct: understand how the machine actually works, because that is what shows you both where
it breaks and how to fix it. The site is the showcase; this repo is the workbench.

Three things live here:

- **The portfolio and site:** the pages, sections, and the design system behind them.
- **The blog:** Markdown posts on engineering, application security and leadership, validated
  at build time and syndicated to dev.to, with the canonical URL pointing back here.
- **The security labs:** reproducible lab write-ups under `/security/labs`, each taken end to
  end with the defensive lesson behind every step.

### How content flows through the repo

Posts and labs are plain Markdown. Both are validated when the site builds (a bad frontmatter
field fails the build rather than shipping) and rendered to static pages, and the site also emits
an RSS feed. Blog posts take a second, separate path: `pnpm sync:devto` reads the Markdown in
`content/blog` directly and pushes it to dev.to, with the canonical URL pointing back here. Labs
stay on the site; they are not syndicated.

```mermaid
flowchart LR
  B["content/blog<br/>(Markdown)"] --> V["zod validation<br/>at build time"]
  L["content/labs<br/>(Markdown)"] --> V
  V --> C["Next.js<br/>static pages"]
  C --> D["lawaloyinlola.com"]
  C --> E["RSS feed"]
  B -->|"pnpm sync:devto"| F["dev.to<br/>(canonical points home)"]
```

### How the security labs fit together

The labs come in series. The home labs are a hub-and-spoke set built on one machine: a shared
foundation stands the environment up once, and each track reuses it. The AppSec labs work on a
web app instead, starting with the CI/CD pipeline that checks what goes into it, moving on to
defending it at runtime, then Litir Triage, a phishing triage engine built to treat every email
as hostile. The SigKollect programme runs one fictional payments company as a
security programme: governance and a risk register, then identity and access. A cloud series on
Azure is planned.

Eleven labs are published: Foundation, Pentest, Detection & SIEM, Phishing Bridge, CI/CD pipeline,
WAF, Litir Triage, and four SigKollect labs (governance, risk register, joiners, movers and leavers,
and privileged access). The AI assistant (Litir's second milestone), AI-augmented SOC and Azure
labs are planned; on the site's
lab map they read as "planned" until a lab is published under their slug.

```mermaid
flowchart TD
  subgraph AppSec
    C["CI/CD pipeline<br/>(build time)"] --> W["WAF<br/>(runtime)"]
    W --> LT["Litir Triage<br/>(hostile email)"]
    LT --> AA["AI assistant<br/>(injection, planned)"]
  end
  subgraph Home
    F["Foundation<br/>UTM · network · Kali · server"] --> P["Pentest<br/>(offensive)"]
    F --> D["Detection & SIEM<br/>(defensive)"]
    D --> Ph["Phishing bridge<br/>(purple)"]
    D --> AI["AI-augmented SOC<br/>(defensive, planned)"]
  end
  subgraph SigKollect
    G["Governance"] --> R["Risk register"]
    R --> J["Joiners, movers<br/>and leavers"]
    J --> PA["Privileged access"]
  end
```

### Key features

- **Next.js 16 App Router:** React Server Components and static generation for fast first loads and good SEO.
- **Markdown content, validated at build:** blog posts and lab write-ups live as plain Markdown, with syntax highlighting, a collapsible table of contents, image zoom, search, sorting, tag filters and pagination.
- **Interactive labs hub:** `/security/labs` renders the portfolio as a clickable map where published labs link out and planned ones read as "coming soon."
- **dev.to syndication:** `pnpm sync:devto` pushes posts to dev.to with the canonical URL pointing back here. See [docs/blogging.md](docs/blogging.md).
- **Magnetic micro-interactions & cursor orchestration:** a `Magnetic` component and a `TargetCursor` built on GSAP for a physically reactive UI.
- **GSAP animation:** staggered, scroll-driven sequences engineered for 60fps, with reduced-motion respected, and shared easing and duration tokens in `src/lib/motion.ts`.
- **Page transitions and scroll memory:** the preloader grid covers route changes, cross-page anchors land on their section, and a reload returns to the same scroll position.
- **Hairline figures:** small isometric line drawings (the labs tripwire, the FAQ rolodex, the blog typewriter) drawn by a vendored copy of the Hairline engine in `src/lib/hairline/`.
- **SEO and AI discovery:** Metadata API, JSON-LD structured data, a sitemap, and `/llms.txt` for AI crawlers.
- **Security by default:** a Content Security Policy and security headers on every response, plus CI that fails on high-severity dependency advisories or a committed secret, and CodeQL static analysis.
- **Accessible, responsive design:** built with WCAG guidelines in mind, fluid from large desktops to mobile with **Tailwind CSS**.

---

## 🛠️ Tech Stack

| Category            | Technology                                                                            | Description                                                          |
| :------------------ | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------- |
| **Framework**       | <img src="https://cdn.simpleicons.org/nextdotjs/000000" alt="" height="14" /> Next.js 16     | App Router, Server Components, static generation.                    |
| **Language**        | <img src="https://cdn.simpleicons.org/typescript/3178C6" alt="" height="14" /> TypeScript    | Strict typing for robust, maintainable code.                         |
| **Styling**         | <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" alt="" height="14" /> Tailwind CSS | Tailwind v4, utility-first and responsive.                           |
| **Animation**       | <img src="https://cdn.simpleicons.org/greensock/88CE02" alt="" height="14" /> GSAP           | Complex animation sequences and scroll triggers.                     |
| **Content**         | 📝 unified, remark, rehype, Shiki                                                     | Markdown to HTML with highlighted code; frontmatter validated by zod. |
| **Fonts**           | 🔤 Local Fonts                                                                        | `next/font/local`, optimized for zero layout shift.                  |
| **Package manager** | <img src="https://cdn.simpleicons.org/pnpm/F69220" alt="" height="14" /> pnpm                | Pinned in `package.json` through `packageManager`.                   |
| **Deployment**      | <img src="https://cdn.simpleicons.org/vercel/000000" alt="" height="14" /> Vercel            | Edge network deployment, preview deploys per branch.                 |

---

## 🚀 Getting Started

### Prerequisites

- Node.js **20.9 or newer** (Next.js 16's minimum; CI runs Node 22)
- pnpm, which Corepack can provide. On Node.js 25+, Corepack is no longer bundled: run `npm install --global corepack@latest` first, then `corepack enable`.

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/lawalOyinlola/lawalPortfolio.git
    cd lawalPortfolio
    ```

2.  **Install dependencies**

    ```bash
    pnpm install
    ```

    Use pnpm rather than npm or yarn: the lockfile is `pnpm-lock.yaml`, and the dependency overrides in `package.json` only apply under pnpm.

3.  **Run the development server**

    ```bash
    pnpm dev
    ```

4.  **View the site**
    Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command           | What it does                                                      |
| :---------------- | :---------------------------------------------------------------- |
| `pnpm dev`        | Development server. Draft posts are visible here.                 |
| `pnpm build`      | Production build. Fails on invalid post or lab frontmatter.       |
| `pnpm start`      | Serves the production build.                                      |
| `pnpm lint`       | ESLint.                                                           |
| `pnpm sync:devto` | Pushes blog posts to dev.to. Needs `DEVTO_API_KEY` in `.env.local` (see `.env.example`). |

---

## 📂 Project Structure

```text
content/
├── blog/                 # Blog posts, one Markdown file per post; filename = URL slug
├── labs/                 # Security lab write-ups, same Markdown + frontmatter contract
└── linkedin/             # LinkedIn copy that accompanies a post (not rendered)
docs/
└── blogging.md           # How to write, publish and syndicate a post
public/
└── images/               # Post and lab images, grouped by slug
scripts/
├── sync-devto.mjs        # Syndicates posts to dev.to
└── theme-svg.mjs         # Tags lab diagram colours so they switch in dark mode
src/
├── app/
│   ├── (route)/          # Pages: home, about, faq, projects, blog, security, security/labs
│   ├── constants/        # Centralized data: brand, projects, FAQs, partners, labs graph
│   ├── fonts/            # Local font files
│   ├── layout.tsx        # Root layout with metadata and JSON-LD
│   ├── llms*.txt/        # /llms.txt and /llms-full.txt for AI crawlers
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── content/          # Blog & lab UI: post cards, prose, TOC, image zoom, LabMap, explorers, pagination
│   ├── security/         # /security page: lab index, writing carousel, tool marquee
│   ├── ui/               # Primitives (buttons, carousel, Magnetic, tooltips, SectionHeader)
│   └── *.tsx             # Page sections (Hero, Navbar, Footer, Projects, ...)
├── hooks/                # usePrefersReducedMotion, useIsHydrated, useRatchet, useScrollLock, useWindowDimensions
└── lib/
    ├── content.ts        # Loads and validates posts and labs from content/
    ├── hairline/         # Vendored Hairline drawing engine and the site's figures
    ├── markdown.ts       # The Markdown rendering pipeline
    ├── motion.ts         # Shared easing and duration tokens
    └── tag-colors.ts     # Stable per-tag colours shared by the blog and labs
```

---

## ✍️ Writing a Post or Lab

Everything is in [docs/blogging.md](docs/blogging.md). The short version: add a Markdown file to
`content/blog/<slug>.md` (or `content/labs/<slug>.md` for a lab), push, wait for the deploy, then
run `pnpm sync:devto` for blog posts. A post lands on dev.to as a draft until you set
`devto_published: true`.

---

## 🔒 Security

- Security headers, including a Content Security Policy, are set in `next.config.ts`.
- [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs typecheck, lint, the production build and `pnpm audit --audit-level high` on every pull request and push to `main`.
- [`.github/workflows/security.yml`](.github/workflows/security.yml) runs a full-history gitleaks secret scan and CodeQL (`security-extended` queries) on every pull request, every push to `main` and weekly.
- Every third-party GitHub Action is pinned to a commit SHA.
- Dependabot raises security updates as soon as an advisory is published. Routine version updates for npm and GitHub Actions wait 14 days after a release. npm minor and patch updates arrive grouped in one pull request, while npm major updates arrive one per package; GitHub Actions updates are grouped together.

---

## 📮 Contact

Lawal Oyinlola. [LinkedIn](https://www.linkedin.com/in/lawaloyinlola) · [GitHub](https://github.com/lawalOyinlola) · oyinlolalawal1705@gmail.com

Project link: [github.com/lawalOyinlola/lawalPortfolio](https://github.com/lawalOyinlola/lawalPortfolio)

---

<div align="center">
  <p>Built with precision and a little too much care by <a href="https://lawaloyinlola.com" aria-label="LAWAL">⅃AWA⅃</a>.</p>
</div>
