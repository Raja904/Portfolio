# Rajeev Kandpal — Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

- **Focus:** Production multi-agent AI, LLM evaluation harnesses, RAG pipelines, and full-stack AI applications.
- **Featured Startup:** [Achal AI](https://tryachal.com) ([Achal Engine](https://engine.tryachal.com)) — AI agent debugging and human-in-the-loop regression testing.
- **Design:** Light-first editorial layout with a persistent dark mode toggle, Newsreader display serif, Plus Jakarta Sans body text, and JetBrains Mono metadata.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Verify

```bash
npm run typecheck
npm run build
```

## Updating Content

Almost all copy, links, projects, experience, and screenshots are configured in one file: `src/data/portfolio.ts`.
Drop project screenshots inside `public/images/` and reference them in the project's `screenshots` array.
