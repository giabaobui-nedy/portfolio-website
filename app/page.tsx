import Link from 'next/link'
import Image from 'next/image'
import fs from 'node:fs'
import path from 'node:path'
import { Badge } from 'app/components/badge'
import { BlogPostsTimeline } from 'app/components/posts'
import { Timeline, TimelineItem } from 'app/components/timeline'
import {
  SheetMusicBackdrop,
  SectionBreak1,
  SectionBreak2,
  SectionBreak3,
  SectionBreak4,
  EighthNote,
} from 'app/components/music'

function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline ml-1"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

const metrics = [
  { value: '26%', label: 'production cost cut in the first full month by an outbox re-architecture' },
  { value: '30%', label: 'staging cost cut by an environment scheduler' },
  { value: '8–10 GB', label: 'enterprise accounts migrated in about an hour each on staging' },
  { value: '3 months', label: 'continuous production run of a CSIRO lab system' },
]

const experience = [
  {
    title: 'Associate Software Engineer',
    company: 'Canonical',
    location: 'Melbourne, VIC (Remote)',
    period: 'Nov 2026 — Present',
    summary:
      "Work on the Snap Store, Canonical's app store for Linux software packaged as snaps, in the SaaS Engineering organisation.",
  },
  {
    title: 'Junior Software Engineer',
    company: 'SONIQ Digital',
    location: 'Richmond, VIC',
    period: 'Feb 2026 — Oct 2026',
    summary:
      'Built the React frontend and event-driven backend microservices behind a live digital signage CMS, sold as a SaaS product on AWS. Work included an outbox re-architecture that cut production cost by 26%, a legacy-CMS customer migration CLI, a step-by-step migration of backend services to Go, and a shared frontend design system.',
  },
  {
    title: 'Software Engineering Intern / Casual Engineer',
    company: 'CSIRO',
    location: 'Clayton, VIC',
    period: 'Mar 2024 — Jun 2025',
    summary:
      'Architected and delivered a production lab automation system for a group of research scientists, combining real-time telemetry, firmware control and secure login, so experiments once run by hand now run automated and logged. Led the UI/UX redesign and domain analysis for a mobile-first React Native prototype of a refinery operations platform.',
  },
]

const soniqHighlights = [
  'Re-architected the transactional-outbox pipeline off a managed DMS → Kinesis → Lambda fan-out onto a poller on existing Fargate tasks, cutting production cost by 26% in the first full month',
  'Built a TypeScript + Playwright CLI that migrates customers off a legacy CMS with dry runs, verification and rollback, moving 8 to 10 GB enterprise accounts in about an hour each on staging',
  'Migrated backend microservices to Go against a shared OpenAPI contract with the engineer who initiated the project, completing the device service (28 operations) as the template for the other three',
  'Found the cause of a six-week RDS cost regression that doubled dev Aurora spend, an unindexed query scanning a bloated 1.7 GB outbox table, and implemented a composite index to solve it',
]

const hasCv = fs.existsSync(path.join(process.cwd(), 'public', 'cv.pdf'))

function CtaLink({
  href,
  primary = false,
  children,
}: {
  href: string
  primary?: boolean
  children: React.ReactNode
}) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={
        primary
          ? 'inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white dark:text-black transition-opacity hover:opacity-85'
          : 'inline-flex items-center rounded-full border border-stone-300 dark:border-stone-700 px-4 py-1.5 text-sm font-medium text-stone-700 dark:text-stone-300 transition-colors hover:border-accent hover:text-accent'
      }
    >
      {children}
    </a>
  )
}

export default function Page() {
  return (
    <section className="relative">
      <SheetMusicBackdrop />

      <div className="relative z-10">
        {/* Hero */}
        <div className="flex items-center gap-5 mb-6">
          <Image
            src="/images/avatar-2026.jpeg"
            alt="Gia Bao Bui"
            width={80}
            height={80}
            className="rounded-full object-cover w-20 h-20 border-2 border-stone-200 dark:border-stone-700"
            priority
          />
          <div>
            <h1 className="mb-1 text-3xl font-semibold tracking-tight">
              Gia Bao Bui
            </h1>
            <p className="text-stone-600 dark:text-stone-400 flex items-center gap-2">
              Associate Software Engineer at Canonical
              <EighthNote className="w-2.5 h-auto text-stone-400 dark:text-stone-600 sway" />
            </p>
          </div>
        </div>

        <div className="mb-6 rounded-xl border border-accent/30 bg-accent-soft/60 p-4">
          <p className="mb-1.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Now
          </p>
          <p className="text-stone-800 dark:text-stone-200 leading-relaxed">
            Joined <span className="font-medium">Canonical</span>, the company
            behind Ubuntu, as an Associate Software Engineer in November 2026.
            Working remotely from Melbourne on the Snap Store, the app store for
            Linux software packaged as snaps.
          </p>
        </div>

        <p className="mb-4 text-stone-800 dark:text-stone-200 leading-relaxed">
          Highest Achieving Graduate in Computer Science with 2+ years of
          commercial experience building production-grade, API-driven systems,
          from event-driven microservices on AWS to software running in live
          laboratory environments.
        </p>
        <p className="mb-6 text-stone-800 dark:text-stone-200 leading-relaxed">
          Hands-on across frontend and backend services in TypeScript, Python
          and Go, with a focus on resilient, observable systems and strong
          engineering practices in cloud-native environments.
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          <CtaLink href="mailto:giabaobui@baobuild.dev" primary>
            Get in touch
          </CtaLink>
          {hasCv && <CtaLink href="/cv.pdf">Download CV</CtaLink>}
          <CtaLink href="https://github.com/giabaobui-nedy">GitHub</CtaLink>
          <CtaLink href="https://linkedin.com/in/gia-bao-bui-227476227/">
            LinkedIn
          </CtaLink>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {metrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-lg border border-stone-200 dark:border-stone-800 bg-paper/70 p-3"
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd>
                <span className="block font-mono text-xl font-semibold tracking-tight text-accent tabular-nums">
                  {metric.value}
                </span>
                <span className="mt-1 block text-xs leading-snug text-stone-600 dark:text-stone-400 text-left">
                  {metric.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {[
            'TypeScript',
            'Python',
            'Go',
            'React',
            'Node.js',
            'FastAPI',
            'AWS',
            'Terraform',
            'Docker',
            'PostgreSQL',
            'Linux',
            'CI/CD',
          ].map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mb-8 rounded-xl border border-stone-200 dark:border-stone-800 p-4">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
            Highlights from SONIQ Digital
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-stone-700 dark:text-stone-300 marker:text-accent">
            {soniqHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <SectionBreak1 />

        {/* Experience highlights */}
        <h2 className="mb-6 text-xl font-semibold tracking-tight">Experience</h2>
        <Timeline>
          {experience.map((role) => (
            <TimelineItem key={role.company} date={role.period}>
              <div className="mb-2">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
                  <h3 className="font-medium text-stone-900 dark:text-stone-100">
                    {role.title}
                  </h3>
                  <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                    {role.period}
                  </span>
                </div>
                <p className="text-sm text-stone-600 dark:text-stone-400 mb-2">
                  {role.company} · {role.location}
                </p>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {role.summary}
                </p>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
        <Link
          href="/work"
          className="inline-flex items-center text-sm text-stone-600 dark:text-stone-400 hover:text-accent transition-colors mt-4 mb-4"
        >
          View full experience
          <ArrowRightIcon />
        </Link>

        <SectionBreak2 />

        {/* Featured projects */}
        <h2 className="mb-6 text-xl font-semibold tracking-tight">
          Featured Projects
        </h2>
        <div className="grid gap-4 mb-6">
          <Link
            href="/projects"
            className="piano-card group block p-4 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-accent transition-colors"
          >
            <h3 className="font-medium text-stone-900 dark:text-stone-100 mb-1">
              Logistics Company Platform
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-2">
              Cloud-native full-stack platform with Terraform-provisioned
              infrastructure (ECR, ECS Fargate, ALB) and CI/CD via GitHub Actions.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Badge>Next.js</Badge>
              <Badge>GraphQL</Badge>
              <Badge>Terraform</Badge>
              <Badge>AWS</Badge>
            </div>
          </Link>
          <Link
            href="/projects"
            className="piano-card group block p-4 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-accent transition-colors"
          >
            <h3 className="font-medium text-stone-900 dark:text-stone-100 mb-1">
              Battery Manufacturing Digital Twin
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-2">
              Modular, event-driven backend system with clear API boundaries,
              containerised with Docker and orchestrated with Docker Compose.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Badge>Python</Badge>
              <Badge>FastAPI</Badge>
              <Badge>WebSockets</Badge>
              <Badge>Docker</Badge>
            </div>
          </Link>
          <Link
            href="/projects"
            className="piano-card group block p-4 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-accent transition-colors"
          >
            <h3 className="font-medium text-stone-900 dark:text-stone-100 mb-1">
              Automated CV Tailoring Pipeline
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-2">
              Spec-driven pipeline that turns YAML job-ad specs and a bullet
              bank into tailored PDF CVs, with LLM agent skills that cannot
              overclaim.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Badge>Python</Badge>
              <Badge>LaTeX</Badge>
              <Badge>YAML</Badge>
              <Badge>AI Agents</Badge>
            </div>
          </Link>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center text-sm text-stone-600 dark:text-stone-400 hover:text-accent transition-colors mb-4"
        >
          View all projects
          <ArrowRightIcon />
        </Link>

        <SectionBreak3 />

        {/* Education */}
        <h2 className="mb-6 text-xl font-semibold tracking-tight">Education</h2>
        <div className="mb-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
            <h3 className="font-medium text-stone-900 dark:text-stone-100">
              Bachelor of Computer Science (Professional)
            </h3>
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
              2022 — 2025
            </span>
          </div>
          <p className="text-sm text-stone-600 dark:text-stone-400 mb-2">
            Swinburne University of Technology · GPA: 3.88 / 4.0
          </p>
          <ul className="text-sm text-stone-700 dark:text-stone-300 space-y-1 list-disc pl-5">
            <li>
              Recognised as Highest Achieving Graduate in the Bachelor of Computer
              Science (Professional) cohort
            </li>
            <li>
              Received lecturer compliment on the best undergraduate paper in
              Database Systems
            </li>
            <li>
              Swinburne Excellence International Scholarship (50%)
            </li>
          </ul>
        </div>

        <SectionBreak4 />

        {/* Blog */}
        <h2 className="mb-6 text-xl font-semibold tracking-tight">Blog</h2>
        <div className="mb-8">
          <BlogPostsTimeline />
        </div>
      </div>
    </section>
  )
}
