<script setup lang="ts">
const route = useRoute();

const navLinks = [
  { label: "work", to: "/#work" },
  { label: "about", to: "/#about" },
  { label: "contact", to: "/#contact" },
  { label: "blog", to: "/blog" },
];

const isCurrent = (to: string) =>
  to === "/blog" && (route.path === "/blog" || route.path.startsWith("/blog/"));
</script>

<template>
  <div class="site-shell">
    <a href="#main" class="skip-link">Skip to content</a>

    <nav class="site-nav" aria-label="Primary navigation">
      <div
        class="nav-inner mx-auto flex h-full items-center justify-between gap-6"
      >
        <NuxtLink
          to="/"
          aria-label="akoum.dev home"
          class="wordmark whitespace-nowrap"
        >
          akoum<span>.dev</span>
        </NuxtLink>
        <div class="nav-links flex items-center">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.to"
            :aria-current="isCurrent(link.to) ? 'page' : undefined"
          >
            {{ link.label }}
          </NuxtLink>
        </div>
      </div>
    </nav>

    <main id="main">
      <slot />
    </main>

    <footer class="site-footer mx-auto">
      <span>© {{ new Date().getFullYear() }} Emmanouil Akoumianakis</span>
      <span>akoum.dev</span>
    </footer>
  </div>
</template>

<style scoped>
.skip-link {
  position: fixed;
  left: 16px;
  top: 12px;
  z-index: 10;
  transform: translateY(-140%);
  background: color-mix(in srgb, var(--navy-deep) 80%, transparent);
  border: 1px solid color-mix(in srgb, #d9edf0 18%, transparent);
  border-radius: 999px;
  padding: 8px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-primary);
  transition: transform 180ms var(--ease);
}

.skip-link:focus {
  transform: translateY(0);
}

.site-nav {
  position: sticky;
  top: 0;
  z-index: 5;
  height: 64px;
  border-bottom: 1px solid color-mix(in srgb, var(--border) 74%, transparent);
  background: color-mix(in srgb, var(--navy-deep) 88%, transparent);
  backdrop-filter: blur(14px) saturate(108%);
  -webkit-backdrop-filter: blur(14px) saturate(108%);
}

.nav-inner {
  width: min(100% - 32px, 960px);
}

.wordmark {
  font-family: var(--font-mono);
  font-size: 15px;
  color: var(--text-primary);
}

.wordmark span {
  color: var(--green-accent);
}

.nav-links {
  gap: clamp(14px, 3vw, 28px);
}

.nav-links a {
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  transition: color 180ms var(--ease);
}

.nav-links a:hover,
.nav-links a[aria-current="page"] {
  color: var(--text-primary);
}

main {
  position: relative;
  z-index: 2;
}

.site-footer {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  width: min(100% - 32px, 720px);
  margin-top: 96px;
  padding: 24px 0 32px;
  border-top: 1px solid color-mix(in srgb, var(--border) 74%, transparent);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-mono);
}

@media (max-width: 620px) {
  .nav-inner,
  .site-footer {
    width: min(100% - 24px, 720px);
  }

  .site-nav {
    height: 58px;
  }

  .wordmark {
    font-size: 14px;
  }

  .nav-links {
    gap: 12px;
  }

  .nav-links a {
    font-size: 11px;
    letter-spacing: 0.03em;
  }
}

@media (max-width: 430px) {
  .nav-inner,
  .site-footer {
    width: min(100% - 20px, 720px);
  }

  .nav-inner {
    gap: 12px;
  }

  .nav-links {
    gap: 10px;
  }

  .nav-links a {
    font-size: 10px;
  }
}
</style>
