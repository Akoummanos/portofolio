<script setup lang="ts"></script>

<template>
  <section class="hero-shell hero mx-auto" aria-labelledby="intro-title">
    <div class="">
      <div class="label" aria-label="Section 01 Intro · departure">
        <span>/INTRO</span><span class="phase-code">· DEP</span>
      </div>
      <h1 id="intro-title">Emmanouil Akoumianakis</h1>
      <p class="tagline">
        I build software for operational teams: AI assistants, pricing
        platforms, automation flows, and backend services that connect business
        logic with real-world execution.
      </p>
      <div class="pills" aria-label="Status">
        <span class="pill secondary">
          <span class="dot dot-muted" aria-hidden="true" />Heraklion, Crete
        </span>
        <a
          class="pill pill-cv"
          href="/cv/Akoumianakis_CV.pdf"
          target="_blank"
          rel="noopener"
          aria-label="Show my CV"
        >
          Show my CV
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-text {
  max-width: 640px;
  padding: clamp(24px, 3vw, 32px) clamp(24px, 4vw, 36px)
    clamp(28px, 3.6vw, 38px);
  border-radius: 18px;
  border: 1px solid color-mix(in srgb, var(--border) 82%, transparent);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--bg-card) 70%, transparent),
    color-mix(in srgb, var(--navy-deep) 74%, transparent)
  );
  backdrop-filter: blur(18px) saturate(112%);
  -webkit-backdrop-filter: blur(18px) saturate(112%);
  box-shadow:
    0 1px 0 0 color-mix(in srgb, white 7%, transparent) inset,
    0 30px 70px -38px rgba(0, 0, 0, 0.72);
}

.hero h1 {
  margin: 18px 0 22px;
  max-width: 620px;
  font-size: clamp(46px, 7vw, 64px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.tagline {
  max-width: 620px;
  margin: 0;
  font-size: clamp(18px, 2.4vw, 20px);
  line-height: 1.5;
  color: var(--text-primary);
}

.pills {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

@media (max-width: 820px) {
  .hero-text {
    border-radius: 16px;
  }

  .hero h1 {
    font-size: clamp(42px, 10vw, 58px);
  }

  .tagline {
    font-size: clamp(17px, 3.8vw, 19px);
  }
}

@media (max-width: 620px) {
  .hero-text {
    padding: 22px 20px 24px;
    border-radius: 14px;
  }

  .hero h1 {
    margin: 16px 0 18px;
    font-size: clamp(38px, 12vw, 48px);
    line-height: 1.04;
  }

  .tagline {
    font-size: 16px;
    line-height: 1.55;
  }

  .pills {
    gap: 10px;
  }
}

@media (max-width: 430px) {
  .hero-text {
    padding-inline: 18px;
  }

  .hero h1 {
    font-size: clamp(34px, 12vw, 42px);
  }

  .pills {
    display: grid;
  }

  .pills :deep(.pill) {
    justify-content: center;
  }
}
</style>
