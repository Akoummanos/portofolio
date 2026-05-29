<script setup lang="ts"></script>

<template>
  <section
    id="about"
    class="section content-shell mx-auto"
    aria-labelledby="about-title"
  >
    <header class="section-head about-head">
      <div class="about-head-text">
        <div class="label" aria-label="Section 02 About · flight level 340">
          <span>/ABOUT</span><span class="phase-code">· FL340</span>
        </div>
        <h2 id="about-title">Backend first, AI where it earns its keep.</h2>
        <p>
          I build backend-heavy systems where AI has a clear operational
          purpose: pricing decision tools, RAG assistants, conversational
          workflows, and automation platforms. BSc Computer Science student at
          the University of Crete.
        </p>
      </div>
      <figure class="about-portrait" aria-label="Portrait of Emmanouil Akoumianakis">
        <img
          src="/personal/me.jpg"
          alt="Emmanouil Akoumianakis"
          width="1280"
          height="1920"
        >
      </figure>
    </header>

    <div class="about-grid">
      <article class="about-panel">
        <h3>Operating posture</h3>
        <p>
          I enjoy the less flashy but critical parts of software: clean data
          models, reliable ingestion, background jobs, retrieval quality, API
          contracts, and systems that behave predictably when something goes
          wrong.
        </p>
        <ul class="system-list">
          <li><span>location</span><strong>Heraklion, Crete</strong></li>
          <li>
            <span>languages</span><strong>Greek native · English C2</strong>
          </li>
          <li><span>degree</span><strong>Computer Science, UoC</strong></li>
        </ul>
      </article>

      <article class="about-panel">
        <h3>Systems I tend to build</h3>
        <p>
          Pricing platforms, RAG assistants, conversational agents, event tools,
          CRM workflows, automation layers, and product backends designed for
          real operational use.
        </p>
        <ul class="system-list">
          <li>
            <span>backend</span><strong>Node · Python · Postgres</strong>
          </li>
          <li><span>ai</span><strong>RAG · agents · retrieval</strong></li>
          <li><span>product</span><strong>ops tools · dashboards</strong></li>
        </ul>
      </article>
    </div>

    <article class="about-panel about-panel-wide off-keyboard">
      <div class="off-keyboard-head">
        <h3>Off the keyboard</h3>
        <span class="off-keyboard-mark" aria-hidden="true">⌖</span>
      </div>
      <p>
        Outside of software, I’m drawn to systems that move through the real
        world: ships, aircraft, maps, routes, markets, and the data behind them.
        I like domains where engineering, operations, and decision-making meet.
      </p>
      <ul class="system-list">
        <li><span>sea</span><strong>sailing · vessel tracking</strong></li>
        <li><span>sky</span><strong>flight radar · aviation</strong></li>
        <li><span>other</span><strong>banking &amp; finance</strong></li>
      </ul>
    </article>
  </section>
</template>

<style scoped>
.about-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 28px;
  align-items: start;
}

.about-head-text {
  min-width: 0;
}

.about-portrait {
  position: relative;
  width: clamp(220px, 25vw, 330px);
  aspect-ratio: 1;
  margin-top: 4px;
  border: 1px solid color-mix(in srgb, var(--green-soft) 34%, var(--border));
  border-radius: 50%;
  background:
    radial-gradient(circle at 44% 30%, color-mix(in srgb, var(--text-primary) 8%, transparent), transparent 44%),
    color-mix(in srgb, var(--bg-surface) 78%, var(--navy-deep));
  box-shadow:
    0 0 0 8px color-mix(in srgb, var(--navy-line) 40%, transparent),
    0 22px 56px rgba(0, 0, 0, 0.28),
    inset 0 0 0 10px color-mix(in srgb, var(--green-accent) 16%, transparent);
  overflow: hidden;
  isolation: isolate;
}

.about-portrait::before,
.about-portrait::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.about-portrait::before {
  z-index: 2;
  background:
    linear-gradient(145deg, color-mix(in srgb, var(--green-accent) 20%, transparent), transparent 42%),
    linear-gradient(0deg, color-mix(in srgb, var(--navy-deep) 38%, transparent), transparent 56%);
  mix-blend-mode: color;
  opacity: 0.62;
}

.about-portrait::after {
  z-index: 3;
  border-radius: inherit;
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 12%, transparent),
    inset 0 -48px 70px color-mix(in srgb, var(--bg-base) 64%, transparent);
}

.about-portrait img {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 14%;
  filter: grayscale(1) contrast(1.08) brightness(0.82);
  transform: scale(1.1);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 40px;
}

.about-panel-wide {
  margin-top: 24px;
}

.off-keyboard {
  border-color: color-mix(in srgb, var(--brass) 20%, var(--border));
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--brass) 10%, var(--bg-surface)) 0%,
    color-mix(in srgb, var(--navy-deep) 70%, transparent) 70%
  );
}

.off-keyboard-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 0 0 14px;
}

.off-keyboard-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.off-keyboard-mark {
  font-family: var(--font-mono);
  font-size: 18px;
  line-height: 1;
  color: var(--brass);
  opacity: 0.8;
}

.about-panel {
  border: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-radius: 12px;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--bg-surface) 76%, transparent),
    color-mix(in srgb, var(--navy-deep) 78%, transparent)
  );
  backdrop-filter: blur(14px) saturate(108%);
  -webkit-backdrop-filter: blur(14px) saturate(108%);
  padding: 24px;
}

.about-panel h3 {
  margin: 0 0 14px;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.about-panel p {
  margin: 0;
  color: var(--text-secondary);
}

@media (max-width: 820px) {
  .about-head {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .about-head-text {
    max-width: 640px;
  }

  .about-portrait {
    width: clamp(150px, 34vw, 220px);
    order: -1;
    justify-self: center;
  }
}

.system-list {
  display: grid;
  gap: 12px;
  margin-top: 18px;
  padding: 0;
  list-style: none;
}

.system-list li {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  border-top: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  padding-top: 12px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-secondary);
}

.system-list strong {
  color: var(--text-primary);
  font-weight: 400;
}

@media (max-width: 620px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 18px;
    margin-top: 30px;
  }

  .about-head {
    gap: 18px;
  }

  .about-portrait {
    width: clamp(132px, 40vw, 160px);
    box-shadow:
      0 0 0 5px color-mix(in srgb, var(--navy-line) 40%, transparent),
      0 16px 34px rgba(0, 0, 0, 0.26),
      inset 0 0 0 7px color-mix(in srgb, var(--green-accent) 14%, transparent);
  }

  .about-panel {
    padding: 22px 20px;
    border-radius: 10px;
  }

  .system-list li {
    display: grid;
    gap: 4px;
  }

  .system-list strong {
    overflow-wrap: anywhere;
  }
}

@media (max-width: 430px) {
  .about-panel {
    padding-inline: 18px;
  }
}
</style>
