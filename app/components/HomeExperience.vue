<script setup lang="ts">
interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  logo: string;
  /** Hex color sampled from the company's brand. Card surfaces, accents, and hover tint blend it with the palette. */
  brand: string;
  body: string;
  highlights: string[];
}

const experiences: Experience[] = [
  {
    company: "Advance Services",
    role: "Backend & AI Engineer",
    period: "Oct 2025 — Feb 2026",
    location: "Heraklion, Greece",
    logo: "/images/logos/advancesvs.png",
    brand: "#2C9AD8",
    body: "Owned a production pricing decision platform end-to-end — ETL for ~12GB of CSV market data, pricing logic, monitoring, and revenue metrics for ~100 rental properties. Built a RAG assistant over ~500 internal documents with semantic ranking and hallucination guards. Resolved a CPU-exhaustion server crash through concurrency controls.",
    highlights: [
      "Pricing platform",
      "RAG · ~500 docs",
      "ETL · ~12GB CSV",
      "REST APIs",
    ],
  },
  {
    company: "Kotsovolos",
    role: "Automation & Conversational AI Developer",
    period: "Jan 2025 — Sep 2025",
    location: "Greece",
    logo: "/images/logos/kotsovolos.png",
    brand: "#D51316",
    body: "Designed and shipped conversational customer-support workflows across web and messaging channels, plus AI agents for intent detection and knowledge retrieval to assist human support. Built IVR orchestration, routing logic, and enterprise platform integrations; tuned production flows for handling speed.",
    highlights: [
      "Conversational AI",
      "IVR routing",
      "Enterprise integrations",
      "Agent POCs",
    ],
  },
];
</script>

<template>
  <section
    id="experience"
    class="section content-shell mx-auto"
    aria-labelledby="exp-title"
  >
    <header class="section-head">
      <div class="label" aria-label="Section 04 Experience approach">
        <span>/EXPERIENCE</span><span class="phase-code">· APP</span>
      </div>
      <h2 id="exp-title">Where I've shipped this.</h2>
      <p>Two roles, both backend-heavy, both production.</p>
    </header>

    <div class="experience-list">
      <article
        v-for="exp in experiences"
        :key="exp.company"
        class="experience-card"
        :style="{ '--brand': exp.brand }"
      >
        <span class="exp-rail" aria-hidden="true" />
        <header class="exp-head">
          <img
            :src="exp.logo"
            :alt="`${exp.company} logo`"
            class="exp-logo"
            loading="lazy"
            decoding="async"
          />
          <div class="exp-head-text">
            <h3>{{ exp.company }}</h3>
            <p class="exp-role">{{ exp.role }}</p>
          </div>
          <div class="exp-period">
            <span class="exp-period-line">{{ exp.period }}</span>
            <span class="exp-location">{{ exp.location }}</span>
          </div>
        </header>

        <p class="exp-body">{{ exp.body }}</p>

        <ul class="exp-highlights" :aria-label="`${exp.company} highlights`">
          <li v-for="tag in exp.highlights" :key="tag">{{ tag }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.experience-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  margin-top: 40px;
}

.experience-card {
  position: relative;
  isolation: isolate;
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-radius: 14px;
  background:
    radial-gradient(
      ellipse at top right,
      color-mix(in srgb, var(--brand) 9%, transparent) 0%,
      transparent 55%
    ),
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--bg-surface) 80%, transparent),
      color-mix(in srgb, var(--navy-deep) 80%, transparent)
    );
  backdrop-filter: blur(14px) saturate(108%);
  -webkit-backdrop-filter: blur(14px) saturate(108%);
  padding: clamp(24px, 3.5vw, 30px) clamp(24px, 3.5vw, 30px)
    clamp(24px, 3.5vw, 30px) clamp(28px, 4vw, 36px);
  transition:
    border-color 220ms var(--ease),
    box-shadow 220ms var(--ease),
    transform 220ms var(--ease);
}

.experience-card:hover {
  border-color: color-mix(in srgb, var(--brand) 42%, var(--border));
  box-shadow: 0 14px 38px -22px
    color-mix(in srgb, var(--brand) 50%, transparent);
  transform: translateY(-2px);
}

.exp-rail {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(
    180deg,
    var(--brand) 0%,
    color-mix(in srgb, var(--brand) 28%, transparent) 100%
  );
}

.exp-head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
  margin-bottom: 16px;
}

.exp-logo {
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  border-radius: 8px;
  object-fit: contain;
}

.exp-head-text {
  min-width: 0;
}

.exp-head-text h3 {
  margin: 0;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.exp-role {
  margin: 4px 0 0;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0;
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.exp-role::before {
  content: "";
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand);
  flex: 0 0 auto;
}

.exp-period {
  display: grid;
  gap: 3px;
  text-align: right;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-mono);
  white-space: nowrap;
}

.exp-location {
  color: color-mix(in srgb, var(--text-mono) 75%, transparent);
}

.exp-body {
  margin: 0 0 18px;
  color: var(--text-primary);
}

.exp-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.exp-highlights li {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--brand) 24%, var(--border));
  background: color-mix(in srgb, var(--brand) 6%, var(--bg-base));
  color: color-mix(in srgb, var(--brand) 65%, var(--text-secondary));
}

@media (max-width: 620px) {
  .experience-list {
    gap: 14px;
    margin-top: 30px;
  }

  .experience-card {
    padding: 22px 20px 22px 26px;
    border-radius: 12px;
  }

  .exp-head {
    grid-template-columns: auto minmax(0, 1fr);
    gap: 12px;
  }

  .exp-period {
    grid-column: 1 / -1;
    text-align: left;
  }
}
</style>
