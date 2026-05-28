<script setup lang="ts">
defineProps<{
  src?: string
  alt?: string
}>()
</script>

<template>
  <div class="identity-badge" :aria-label="alt ?? 'Manos Akoumianakis — identity patch: horizon line, navigator mark, MA monogram'">
    <img v-if="src" :src="src" :alt="alt ?? 'Manos Akoumianakis'" class="badge-photo">
    <svg
      v-else
      viewBox="0 0 96 96"
      role="img"
      :aria-label="alt ?? 'horizon with navigator mark and MA monogram'"
    >
      <defs>
        <linearGradient id="badge-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1F2F4A" />
          <stop offset="0.58" stop-color="#15243A" />
          <stop offset="1" stop-color="#0F1B2D" />
        </linearGradient>
        <clipPath id="badge-clip">
          <circle cx="48" cy="48" r="44" />
        </clipPath>
      </defs>

      <g clip-path="url(#badge-clip)">
        <circle cx="48" cy="48" r="44" fill="url(#badge-bg)" />

        <circle cx="22" cy="20" r="0.9" fill="#C8CCD1" opacity="0.85" />
        <circle cx="38" cy="14" r="0.55" fill="#C8CCD1" opacity="0.55" />
        <circle cx="64" cy="22" r="0.7" fill="#C8CCD1" opacity="0.7" />
        <circle cx="78" cy="32" r="0.45" fill="#C8CCD1" opacity="0.45" />
        <circle cx="55" cy="32" r="0.4" fill="#C8CCD1" opacity="0.4" />

        <line x1="4" y1="54" x2="92" y2="54" stroke="#B8935A" stroke-width="0.5" opacity="0.55" />

        <line x1="4" y1="64" x2="92" y2="64" stroke="#2A3C5C" stroke-width="0.4" opacity="0.7" stroke-dasharray="2 4" />
        <line x1="4" y1="72" x2="92" y2="72" stroke="#2A3C5C" stroke-width="0.4" opacity="0.55" stroke-dasharray="2 6" />

        <g class="vessel">
          <circle cx="60" cy="54" r="1.6" fill="#39A47E" />
          <circle cx="60" cy="54" r="3.4" fill="none" stroke="#39A47E" stroke-width="0.4" opacity="0.7" />
        </g>

        <text
          x="48"
          y="46"
          text-anchor="middle"
          fill="#C8CCD1"
          font-family="ui-monospace, 'Geist Mono', 'JetBrains Mono', monospace"
          font-size="14"
          font-weight="500"
          letter-spacing="2.5"
        >MA</text>
      </g>

      <circle cx="48" cy="48" r="44" fill="none" stroke="#39A47E" stroke-width="1.4" />
      <circle cx="48" cy="48" r="46.5" fill="none" stroke="#2A3C5C" stroke-width="0.6" opacity="0.7" />
    </svg>
  </div>
</template>

<style scoped>
.identity-badge {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  flex: 0 0 auto;
  aspect-ratio: 1;
}

.identity-badge svg {
  display: block;
  width: 100%;
  height: 100%;
}

.badge-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.vessel circle:last-of-type {
  transform-origin: 60px 54px;
  transform-box: fill-box;
  animation: vessel-ping 3s var(--ease) infinite;
}

@keyframes vessel-ping {
  0% {
    transform: scale(0.6);
    opacity: 0.85;
  }
  70%, 100% {
    transform: scale(1.8);
    opacity: 0;
  }
}
</style>
