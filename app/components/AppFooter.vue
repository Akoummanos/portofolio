<template>
  <footer class="site-footer mx-auto">
    <span>© {{ new Date().getFullYear() }} Emmanouil Akoumianakis</span>
    <span>
      Repository:
      <a
        href="https://github.com/Akoummanos/portofolio"
        target="_blank"
        rel="noopener"
        aria-label="View this portfolio repository on GitHub"
      >
        GitHub
      </a>
    </span>
  </footer>
</template>

<style scoped>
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

.site-footer a {
  transition: color 180ms var(--ease);
}

.site-footer a:hover {
  color: var(--green-accent);
}

@media (max-width: 620px) {
  .site-footer {
    width: min(100% - 24px, 720px);
  }
}

@media (max-width: 430px) {
  .site-footer {
    width: min(100% - 20px, 720px);
  }
}
</style>
