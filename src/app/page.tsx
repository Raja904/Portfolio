import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from "lucide-react";
import { AchalPreview } from "@/components/AchalPreview";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import {
  BLOG_POST,
  CREDENTIALS,
  CURRENT_STARTUP,
  EXPERIENCE,
  PROFILE,
  SERVICES,
  SKILL_GROUPS,
} from "@/data/portfolio";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function OscillationGraphic() {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface-muted bg-grid-subtle p-5">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
        <span>Frequency Domain</span>
        <span className="text-accent">Single image → loop</span>
      </div>

      <svg
        viewBox="0 0 320 110"
        fill="none"
        className="my-4 h-24 w-full"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="55"
          x2="320"
          y2="55"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeDasharray="4 4"
        />
        <path
          d="M0 55 C 20 18, 40 18, 60 55 C 80 92, 100 92, 120 55 C 140 18, 160 18, 180 55 C 200 92, 220 92, 240 55 C 260 18, 280 18, 300 55 L 320 55"
          stroke="var(--accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M0 55 C 30 34, 60 34, 90 55 C 120 76, 150 76, 180 55 C 210 34, 240 34, 270 55 C 295 72, 310 68, 320 55"
          stroke="var(--ink-muted)"
          strokeWidth="1.25"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
        <span>Oscillatory motion field</span>
        <span>t₀ = tₙ</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />

      <main>
        {/* ======================== HERO ======================== */}
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-0">
            {/* Left column */}
            <div className="lg:col-span-8 lg:pr-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-status-dot animate-pulse-soft" />
                {PROFILE.title}
              </div>

              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[58px]">
                {PROFILE.headlineStart}{" "}
                <span className="italic text-accent">
                  {PROFILE.headlineItalic}
                </span>{" "}
                {PROFILE.headlineEnd}
              </h1>

              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  Explore Work
                  <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
                </a>
                <a
                  href={PROFILE.resumePath}
                  download="Rajeev_Kandpal_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-muted"
                >
                  <Download className="h-4 w-4 text-ink-muted" strokeWidth={1.75} />
                  Download Resume
                </a>
              </div>

              {/* Quick social row */}
              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-ink-muted">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  <XIcon className="h-3.5 w-3.5" />
                  @kandpalrajeev1
                </a>
                <span className="hidden text-border-strong sm:inline">|</span>
                <CopyEmailButton
                  email={PROFILE.email}
                  variant="inline"
                  label={PROFILE.email}
                />
              </div>
            </div>

            {/* Right 5-second clarity summary card */}
            <aside className="lg:col-span-4 lg:border-l lg:border-border lg:pl-10">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <dl className="divide-y divide-border text-sm">
                  <div className="pb-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Availability
                    </dt>
                    <dd className="mt-1.5 flex items-center gap-2 font-medium text-ink">
                      <span className="h-2 w-2 rounded-full bg-status-dot" />
                      {PROFILE.status}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Currently
                    </dt>
                    <dd className="mt-1.5 font-medium text-ink">
                      <a
                        href={CURRENT_STARTUP.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline-offset-4 hover:text-accent hover:underline"
                      >
                        {PROFILE.currently}
                        <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                      </a>
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Disciplines
                    </dt>
                    <dd className="mt-1.5 text-ink-secondary">
                      {PROFILE.focusAreas}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Education
                    </dt>
                    <dd className="mt-1.5 text-ink-secondary">
                      {PROFILE.educationShort}
                    </dd>
                  </div>

                  <div className="pt-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Location
                    </dt>
                    <dd className="mt-1.5 text-ink-secondary">
                      {PROFILE.location}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {/* ======================== CURRENT STARTUP: ACHAL AI ======================== */}
        <section
          id="achal"
          className="border-b border-border bg-surface/60 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {CURRENT_STARTUP.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  {CURRENT_STARTUP.name}{" "}
                  <span className="italic text-ink-muted font-normal">
                    — {CURRENT_STARTUP.tagline}
                  </span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
                <a
                  href={CURRENT_STARTUP.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  Visit tryachal.com
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={CURRENT_STARTUP.engineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-muted"
                >
                  Achal Engine
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
              </div>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left narrative & capabilities */}
              <div className="space-y-6 lg:col-span-5">
                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  {CURRENT_STARTUP.summary}
                </p>

                <div className="rounded-xl border border-border bg-surface p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Why I&apos;m building this
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                    {CURRENT_STARTUP.problemBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {CURRENT_STARTUP.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right visual preview + feature grid */}
              <div className="space-y-5 lg:col-span-7">
                <AchalPreview screenshots={CURRENT_STARTUP.screenshots} />

                <div className="grid gap-3 sm:grid-cols-2">
                  {CURRENT_STARTUP.capabilities.slice(0, 4).map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded-xl border border-border bg-surface p-4"
                    >
                      <h3 className="text-sm font-semibold text-ink">
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== SELECTED PROJECTS ======================== */}
        <ProjectsSection />

        {/* ======================== EXPERIENCE ======================== */}
        <section
          id="experience"
          className="border-b border-border bg-surface/60 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Production engineering history
            </h2>

            <div className="mt-10 divide-y divide-border border-t border-b border-border">
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.id}
                  className="grid gap-6 py-9 lg:grid-cols-12 lg:gap-10"
                >
                  {/* Meta column */}
                  <div className="lg:col-span-4">
                    <div className="font-mono text-xs text-ink-muted">
                      {exp.period}
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                      {exp.company}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-accent">
                      {exp.role}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-ink-muted">
                      {exp.location}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact column */}
                  <div className="lg:col-span-8">
                    <div className="text-sm font-semibold text-ink">
                      {exp.projectTitle}
                    </div>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== HOW I CAN HELP ======================== */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Capabilities
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                How I can help your team
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Available for focused freelance engagements, full-stack software
                builds, and full-time AI engineering roles.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {SERVICES.map((service) => (
                <div
                  key={service.index}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                >
                  <span className="font-mono text-xs text-accent">
                    {service.index}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-border pt-4 font-mono text-[11px] text-ink-muted">
                    {service.deliverables.map((d) => (
                      <li key={d}>· {d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== SKILLS & CREDENTIALS ======================== */}
        <section className="border-b border-border bg-surface/60">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Stack &amp; Credentials
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Technical foundation
            </h2>

            {/* Skill groups */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-border bg-surface p-5"
                >
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border bg-bg px-2 py-1 text-xs text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education + Achievements + Certs */}
            <div className="mt-6 grid gap-5 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-surface p-6 lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </div>
                <div className="mt-3 font-serif text-xl font-medium text-ink">
                  {CREDENTIALS.education.institute}
                </div>
                <p className="mt-1 text-sm text-ink-secondary">
                  {CREDENTIALS.education.degree}
                </p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  Class of {CREDENTIALS.education.period} ·{" "}
                  {CREDENTIALS.education.score}
                </p>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Certifications
                  </div>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-ink-secondary">
                    {CREDENTIALS.certifications.map((c) => (
                      <li key={c}>· {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-6 lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Award className="h-4 w-4" />
                  Honors &amp; Achievements
                </div>
                <div className="mt-4 divide-y divide-border">
                  {CREDENTIALS.achievements.map((a) => (
                    <div key={a.title} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="text-sm font-semibold text-ink">
                        {a.title}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-ink-muted">
                        {a.meta}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== TECHNICAL WRITING ======================== */}
        <section id="writing" className="border-b border-border scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Technical Writing
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Research papers, simplified
            </h2>

            <article className="mt-10 grid gap-8 rounded-2xl border border-border bg-surface p-6 lg:grid-cols-12 lg:items-center lg:p-8">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <BookOpen className="h-3.5 w-3.5" />
                    {BLOG_POST.topicTag}
                  </span>
                  <span>·</span>
                  <span>{BLOG_POST.status}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">
                  {BLOG_POST.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {BLOG_POST.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-ink-secondary">
                  {BLOG_POST.keyTakeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {BLOG_POST.url ? (
                    <a
                      href={BLOG_POST.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-hover"
                    >
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-4 py-2 font-mono text-xs text-ink-muted">
                      Link will be attached shortly
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-ink-muted">
                    {BLOG_POST.paperRef}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <OscillationGraphic />
              </div>
            </article>
          </div>
        </section>

        {/* ======================== CONTACT & FOOTER ======================== */}
        <footer id="contact" className="bg-surface scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Let&apos;s Work Together
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Building an AI product or hiring an engineer?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  Whether it&apos;s an agentic workflow, an LLM evaluation
                  pipeline, full-stack AI software, or a full-time engineering
                  role — reach out directly. I respond quickly.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <CopyEmailButton
                    email={PROFILE.email}
                    variant="primary"
                    label={PROFILE.email}
                  />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-border-strong"
                  >
                    <Mail className="h-4 w-4 text-ink-muted" />
                    Open Mail App
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download="Rajeev_Kandpal_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-border-strong"
                  >
                    <Download className="h-4 w-4 text-ink-muted" />
                    Resume PDF
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                >
                  <XIcon className="h-3.5 w-3.5" />
                  X / Twitter
                </a>
              </div>
            </div>

            <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-6 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center">
              <span>© {new Date().getFullYear()} {PROFILE.name}</span>
              <span>{PROFILE.location} · Built with Next.js &amp; Tailwind CSS</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
