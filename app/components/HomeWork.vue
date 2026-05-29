<script setup lang="ts">
interface ProjectStat {
  value: string;
  label: string;
}

interface Project {
  type: string;
  title: string;
  body: string;
  stats: ProjectStat[];
  stack: string[];
  url?: string;
}

const projects: Project[] = [
  {
    type: "UNIVERSITY PROJECT",
    title: "BandFinder — Full-Stack Music Events Platform with AI Search",
    body: "BandFinder is a full-stack platform for discovering, managing, and booking music events. The system supports public and private events, band profiles, admin moderation, real-time communication, and AI-powered search. I implemented backend APIs, database models, user roles, moderation flows, and semantic search using embeddings.",
    stats: [
      { value: "60+", label: "API endpoints" },
      { value: "3", label: "user roles" },
      { value: "AI", label: "search & moderation" },
    ],
    stack: [
      "React",
      "Nodejs",
      "ExpressJS",
      "PostgreSQL",
      "pgvector",
      "OPENAI API",
      "Langchain",
      "Server-Sent Event",
      "Docker",
    ],
    url: "https://github.com/Akoummanos/bandfinder",
  },
  {
    type: "Full-Stack · Event Tech",
    title: "TEDxUniversityofCrete 2026 Event App",
    body: "Full-stack event management app built for TEDxUniversityofCrete 2026, used by ~500 attendees and supporting workshop registration, QR check-in, waitlists, admin operations, and transactional emails.",
    stats: [
      { value: "~500", label: "attendees" },
      { value: "200+", label: "workshop check-ins" },
      { value: "QR", label: "verification" },
    ],
    stack: [
      "react / vite",
      "node.js",
      "express",
      "postgresql",
      "resend",
      "qr verification",
    ],
    url: "https://akoum.dev/blog/google-forms-to-real-time-program",
  },
  {
    type: "DATA · BACKEND",
    title: "Pricing Decision Platform",
    body: "Production pricing decision platform for short-term rental operations, built to process large market and operational datasets, support revenue-management workflows, and surface pricing insights through backend services and internal UI integrations.",
    stats: [
      { value: "~100", label: "properties" },
      { value: "12GB+", label: "csv data" },
      { value: "prod", label: "decisioning" },
    ],
    stack: [
      "python",
      "postgresql",
      "sql",
      "etl pipelines",
      "rest apis",
      "backend services",
    ],
  },
];
</script>

<template>
  <section
    id="projects"
    class="section content-shell mx-auto"
    aria-labelledby="projects-title"
  >
    <header class="section-head">
      <div class="label" aria-label="Section 03 Projects · cruise">
        <span>/PROJECTS</span><span class="phase-code">· CRZ</span>
      </div>
      <h2 id="projects-title">Selected projects</h2>
      <p>Three production systems shipped in the last 18 months.</p>
    </header>

    <div class="work-list">
      <article
        v-for="project in projects"
        :key="project.title"
        class="project-card"
      >
        <a
          v-if="project.url"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="project-link"
          :aria-label="`Open ${project.title} in a new tab`"
        >
          <UIcon name="i-lucide-arrow-up-right" class="project-link-icon" />
        </a>
        <p class="project-type">{{ project.type }}</p>
        <h3>{{ project.title }}</h3>
        <p>{{ project.body }}</p>

        <div class="stats" :aria-label="`${project.title} stats`">
          <div v-for="stat in project.stats" :key="stat.label" class="stat">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>
        <div class="stack-line">
          <template v-for="(item, index) in project.stack" :key="item">
            <span v-if="index > 0" class="sep">·</span>{{ item }}
          </template>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.work-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  margin-top: 48px;
}

.project-card {
  position: relative;
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
  border: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-radius: 12px;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--bg-surface) 78%, transparent),
    color-mix(in srgb, var(--navy-deep) 78%, transparent)
  );
  backdrop-filter: blur(14px) saturate(108%);
  -webkit-backdrop-filter: blur(14px) saturate(108%);
  padding: clamp(24px, 4vw, 32px);
  box-shadow:
    0 1px 0 color-mix(in srgb, white 6%, transparent) inset,
    0 20px 48px -34px rgba(0, 0, 0, 0.72);
  transition:
    border-color 200ms var(--ease),
    background 200ms var(--ease);
}

.project-card:hover {
  border-color: color-mix(in srgb, var(--green-soft) 22%, var(--border));
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--bg-surface) 84%, transparent),
    color-mix(in srgb, var(--navy-deep) 76%, transparent)
  );
}

.project-link {
  position: absolute;
  top: clamp(18px, 3vw, 24px);
  right: clamp(18px, 3vw, 24px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--navy-deep) 54%, transparent);
  color: var(--text-secondary);
  transition:
    border-color 180ms var(--ease),
    background 180ms var(--ease),
    color 180ms var(--ease),
    transform 180ms var(--ease);
}

.project-link:hover,
.project-link:focus-visible {
  border-color: color-mix(in srgb, var(--green-soft) 50%, transparent);
  background: color-mix(in srgb, var(--bg-hover) 70%, transparent);
  color: var(--green-soft);
  transform: translate(2px, -2px);
}

.project-link-icon {
  width: 16px;
  height: 16px;
}

.project-type {
  margin: 0 0 8px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-mono);
}

.project-card h3 {
  margin: 0 32px 12px 0;
  font-size: 24px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.project-card > p {
  margin: 0;
  color: var(--text-primary);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 20px;
  border-top: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-bottom: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
}

.stat {
  min-width: 0;
  min-height: 68px;
  padding: 13px 16px;
  border-right: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
}

.stat:first-child {
  padding-left: 0;
}

.stat:last-child {
  border-right: 0;
  padding-right: 0;
}

.stat strong {
  display: block;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--green-soft);
}

.stat span {
  display: block;
  margin-top: 4px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  line-height: 1.25;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.stack-line {
  margin-top: 20px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.55;
  color: var(--text-mono);
  overflow-wrap: anywhere;
}

.stack-line .sep {
  color: color-mix(in srgb, var(--text-mono) 42%, transparent);
  padding: 0 6px;
}

@media (max-width: 820px) {
  .project-card h3 {
    margin-right: 0;
  }
}

@media (max-width: 620px) {
  .work-list {
    gap: 18px;
    margin-top: 34px;
  }

  .project-card {
    padding: 22px 20px;
    border-radius: 10px;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .stat {
    border-right: 0;
    border-bottom: 1px solid var(--border);
    padding-left: 0;
  }

  .stat:last-child {
    border-bottom: 0;
  }
}

@media (max-width: 430px) {
  .project-card {
    padding-inline: 18px;
  }
}
</style>
