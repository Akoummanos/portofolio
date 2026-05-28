<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useEventListener, useMediaQuery, usePreferredReducedMotion, useRafFn } from '@vueuse/core'

interface JourneyState {
  key: string
  label: string
  code: string
  title: string
  detail: string
  progress: number
  x: number
  y: number
  scale: number
  bank: number
  pitch: number
}

interface RoutePoint {
  x: number
  y: number
}

const states: JourneyState[] = [
  {
    key: 'departure',
    label: 'Departure',
    code: 'DEP',
    title: 'Ready beside the stack',
    detail: 'Backend and AI systems prepared for production work.',
    progress: 0,
    x: 80,
    y: 30,
    scale: 1.1,
    bank: -8,
    pitch: -2,
  },
  {
    key: 'climb',
    label: 'Selected work',
    code: 'CRZ',
    title: 'Production systems',
    detail: 'Pricing, retrieval, agents, and event operations in motion.',
    progress: 0.22,
    x: 82,
    y: 44,
    scale: 0.95,
    bank: -18,
    pitch: -8,
  },
  {
    key: 'systems',
    label: 'Operating posture',
    code: 'FL340',
    title: 'Backend first',
    detail: 'Clear contracts, failure states, data paths, and maintainable APIs.',
    progress: 0.44,
    x: 77,
    y: 59,
    scale: 0.86,
    bank: 13,
    pitch: -5,
  },
  {
    key: 'experience',
    label: 'Experience',
    code: 'APP',
    title: 'Where I have shipped this',
    detail: 'Backend and AI roles in production.',
    progress: 0.64,
    x: 82,
    y: 66,
    scale: 0.78,
    bank: 18,
    pitch: -1,
  },
  {
    key: 'stack',
    label: 'Stack',
    code: 'SYS',
    title: 'Tools I use',
    detail: 'Backend, AI, automation, data, and delivery tools.',
    progress: 0.82,
    x: 76,
    y: 71,
    scale: 0.76,
    bank: -10,
    pitch: -2,
  },
  {
    key: 'arrival',
    label: 'Contact',
    code: 'ARR',
    title: 'Final approach',
    detail: 'Open for backend-heavy AI product work.',
    progress: 1,
    x: 78,
    y: 76,
    scale: 0.74,
    bank: 22,
    pitch: 3,
  },
]

const routePath = 'M90 24 C82 32 97 40 88 49 C80 58 99 65 88 73 C80 80 95 86 84 91'
const routeSegments = [
  {
    start: { x: 90, y: 24 },
    c1: { x: 82, y: 32 },
    c2: { x: 97, y: 40 },
    end: { x: 88, y: 49 },
  },
  {
    start: { x: 88, y: 49 },
    c1: { x: 80, y: 58 },
    c2: { x: 99, y: 65 },
    end: { x: 88, y: 73 },
  },
  {
    start: { x: 88, y: 73 },
    c1: { x: 80, y: 80 },
    c2: { x: 95, y: 86 },
    end: { x: 84, y: 91 },
  },
]

const compactRoutePath = 'M88 8 C75 7 61 9 48 8 C35 7 21 9 8 8'
const compactRouteSegments = [
  {
    start: { x: 88, y: 8 },
    c1: { x: 75, y: 7 },
    c2: { x: 61, y: 9 },
    end: { x: 48, y: 8 },
  },
  {
    start: { x: 48, y: 8 },
    c1: { x: 35, y: 7 },
    c2: { x: 21, y: 9 },
    end: { x: 8, y: 8 },
  },
]
const compactWaypoints = [
  { key: 'departure', x: 88, y: 8 },
  { key: 'climb', x: 72, y: 8 },
  { key: 'systems', x: 56, y: 8 },
  { key: 'experience', x: 40, y: 8 },
  { key: 'stack', x: 24, y: 8 },
  { key: 'arrival', x: 8, y: 8 },
]

const reducedMotion = usePreferredReducedMotion()
const targetProgress = ref(0)
const visualProgress = ref(0)
const scrollLean = ref(0)
const flipState = ref(0)
let prevVisualProgress = 0

const isCompact = useMediaQuery('(max-width: 900px)')
const isMobile = useMediaQuery('(max-width: 620px)')

const activeSegments = computed(() => (isCompact.value ? compactRouteSegments : routeSegments))
const activeRoutePath = computed(() => (isCompact.value ? compactRoutePath : routePath))
const activeWaypoints = computed(() =>
  isCompact.value
    ? compactWaypoints
    : states.map((state) => {
        const { point } = routePoint(state.progress)
        return { key: state.key, x: point.x, y: point.y }
      }),
)

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function cubic(a: number, b: number, c: number, d: number, t: number) {
  const inv = 1 - t
  return inv ** 3 * a + 3 * inv ** 2 * t * b + 3 * inv * t ** 2 * c + t ** 3 * d
}

function cubicDerivative(a: number, b: number, c: number, d: number, t: number) {
  const inv = 1 - t
  return 3 * inv ** 2 * (b - a) + 6 * inv * t * (c - b) + 3 * t ** 2 * (d - c)
}

function routePoint(progress: number) {
  const segments = activeSegments.value
  const segmentProgress = clamp(progress, 0, 1) * segments.length
  const index = Math.min(segments.length - 1, Math.floor(segmentProgress))
  const local = segmentProgress - index
  const segment = segments[index]!

  const point: RoutePoint = {
    x: cubic(segment.start.x, segment.c1.x, segment.c2.x, segment.end.x, local),
    y: cubic(segment.start.y, segment.c1.y, segment.c2.y, segment.end.y, local),
  }
  const tangent: RoutePoint = {
    x: cubicDerivative(segment.start.x, segment.c1.x, segment.c2.x, segment.end.x, local),
    y: cubicDerivative(segment.start.y, segment.c1.y, segment.c2.y, segment.end.y, local),
  }

  return { point, tangent }
}

function updateTargetProgress() {
  if (!import.meta.client) return
  const max = document.documentElement.scrollHeight - window.innerHeight
  targetProgress.value = max > 0 ? clamp((window.scrollY + window.innerHeight * 0.08) / max, 0, 1) : 0
}

function activeState(progress: number) {
  return states.reduce((current, state) => {
    return Math.abs(progress - state.progress) < Math.abs(progress - current.progress) ? state : current
  }, states[0]!)
}

const journey = computed(() => {
  if (reducedMotion.value === 'reduce') {
    const waypoint = isCompact.value ? compactWaypoints[0]! : states[0]!
    const restScale = isCompact.value ? (isMobile.value ? 0.42 : 0.5) : 0.55
    return {
      x: waypoint.x,
      y: waypoint.y,
      scale: restScale,
      rotate: 0,
      pitch: 0,
      active: states[0]!,
      route: 0,
      altitude: 0,
    }
  }

  const compact = isCompact.value
  const progress = visualProgress.value
  const { point, tangent } = routePoint(progress)
  const direction = Math.atan2(tangent.y, tangent.x) * (180 / Math.PI)
  const swayScale = compact ? 0.35 : 1
  const cruiseSway = Math.sin(progress * Math.PI * 5) * 2.2 * swayScale
  const verticalSway = Math.sin(progress * Math.PI * 3.2) * 1.6 * swayScale

  const compactScale = isMobile.value ? 0.42 : 0.5

  const lean = scrollLean.value
  const leanY = lean * (compact ? 0.8 : 2.4)
  const leanRotate = lean * (compact ? 10 : 16) * (1 - 2 * flipState.value)
  const flipRotate = flipState.value * 180

  return {
    x: point.x + cruiseSway,
    y: point.y + verticalSway + leanY,
    scale: compact ? compactScale : lerp(0.72, 0.54, progress),
    rotate: direction + 90 + leanRotate + flipRotate,
    pitch: compact ? 0 : Math.sin(progress * Math.PI * 2) * -6,
    active: activeState(progress),
    route: progress,
    altitude: Math.round(progress * 340),
  }
})

const sceneStyle = computed(() => ({
  '--plane-x': `${journey.value.x}vw`,
  '--plane-y': `${journey.value.y}vh`,
  '--plane-scale': `${journey.value.scale}`,
  '--plane-rotate': `${journey.value.rotate}deg`,
  '--plane-pitch': `${journey.value.pitch}deg`,
  '--route': `${journey.value.route}`,
  '--sky-depth': `${0.34 + journey.value.route * 0.28}`,
}))

if (import.meta.client) {
  useEventListener(window, 'scroll', updateTargetProgress, { passive: true })
  useEventListener(window, 'resize', updateTargetProgress, { passive: true })
}

useRafFn(({ delta }) => {
  if (reducedMotion.value === 'reduce') return
  updateTargetProgress()
  const alpha = 1 - Math.exp(-delta / 260)
  visualProgress.value += (targetProgress.value - visualProgress.value) * alpha

  const rawVelocity = ((visualProgress.value - prevVisualProgress) * 1000) / Math.max(delta, 1)
  prevVisualProgress = visualProgress.value
  const targetLean = clamp(rawVelocity * 90, -1, 1)
  const leanAlpha = 1 - Math.exp(-delta / 180)
  scrollLean.value += (targetLean - scrollLean.value) * leanAlpha

  let targetFlip = flipState.value
  if (scrollLean.value < -0.18) targetFlip = 1
  else if (scrollLean.value > 0.18) targetFlip = 0
  const flipAlpha = 1 - Math.exp(-delta / 220)
  flipState.value += (targetFlip - flipState.value) * flipAlpha
})

onMounted(() => {
  updateTargetProgress()
  visualProgress.value = targetProgress.value
})
</script>

<template>
  <div class="air-journey" :style="sceneStyle" aria-hidden="true">
    <div class="sky-layer" />
    <div class="horizon-line" />

    <svg class="route-map" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path
        class="route-shadow"
        :d="activeRoutePath"
      />
      <path
        class="route-line"
        pathLength="1"
        :d="activeRoutePath"
      />
      <circle
        v-for="point in activeWaypoints"
        :key="point.key"
        class="route-dot"
        :cx="point.x"
        :cy="point.y"
        r="0.72"
      />
    </svg>

    <div class="plane-rig">
      <div class="plane-shadow" />
      <svg class="plane-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2c-.55 0-1 .45-1 1v6.59L3.5 13.5v1.91l7.5-1.66v4.34l-2 1.41v1.5l3-.83 3 .83v-1.5l-2-1.41v-4.34l7.5 1.66v-1.91L13 9.59V3c0-.55-.45-1-1-1z"
          fill="#f1f4f6"
          stroke="#1a2530"
          stroke-width="0.6"
          stroke-linejoin="round"
        />
      </svg>
    </div>

    <div class="journey-chip">
      <span>{{ journey.active.code }}</span>
      <em>ALT {{ journey.altitude.toString().padStart(3, '0') }} · {{ journey.active.label }}</em>
    </div>
  </div>
</template>

<style scoped>
.air-journey {
  --plane-x: 74vw;
  --plane-y: 36vh;
  --plane-scale: 1;
  --plane-rotate: 0deg;
  --plane-pitch: 0deg;
  --route: 0;
  --sky-depth: 0.34;
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background-color: var(--bg-base);
}

.sky-layer {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 48% 30%, color-mix(in srgb, var(--navy) 48%, transparent) 0%, transparent 38%),
    radial-gradient(ellipse at 78% 44%, color-mix(in srgb, #1F3344 44%, transparent) 0%, transparent 32%),
    radial-gradient(ellipse at 42% 92%, color-mix(in srgb, var(--brass) 8%, transparent) 0%, transparent 42%);
  opacity: calc(0.7 + var(--sky-depth) * 0.08);
}

.sky-layer::before,
.sky-layer::after {
  content: "";
  position: absolute;
  border-radius: 999px;
  background: color-mix(in srgb, #7D91A0 12%, transparent);
  filter: blur(34px);
  opacity: 0.14;
}

.sky-layer::before {
  left: 5vw;
  top: 23vh;
  width: 24vw;
  height: 7vh;
  transform: rotate(-8deg);
}

.sky-layer::after {
  right: 8vw;
  bottom: 18vh;
  width: 18vw;
  height: 6vh;
  transform: rotate(12deg);
}

.horizon-line {
  position: absolute;
  left: -10vw;
  right: -10vw;
  top: 64vh;
  height: 1px;
  background: color-mix(in srgb, var(--navy-line) 28%, transparent);
  transform: rotate(-1deg);
}

.route-map {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.42;
}

.route-shadow,
.route-line {
  fill: none;
  vector-effect: non-scaling-stroke;
}

.route-shadow {
  stroke: color-mix(in srgb, black 42%, transparent);
  stroke-width: 8;
  stroke-linecap: round;
}

.route-line {
  stroke: color-mix(in srgb, #8EA0A8 48%, transparent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: calc(1 - var(--route));
}

.route-dot {
  fill: color-mix(in srgb, var(--bg-hover) 76%, transparent);
  stroke: color-mix(in srgb, #D8DEE2 42%, transparent);
  stroke-width: 0.2;
  opacity: 0.9;
}

.plane-rig {
  position: absolute;
  left: var(--plane-x);
  top: var(--plane-y);
  width: 148px;
  height: 148px;
  transform:
    translate(-50%, -50%)
    scale(var(--plane-scale))
    rotate(var(--plane-rotate));
  transform-style: preserve-3d;
  filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.24));
  will-change: transform;
}

.plane-shadow {
  position: absolute;
  left: 28%;
  top: 62%;
  width: 78px;
  height: 24px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.22);
  filter: blur(14px);
  transform: rotate(-18deg);
}

.plane-icon {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
}

.journey-chip {
  position: absolute;
  left: clamp(620px, 84vw, calc(100vw - 190px));
  top: 96px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transform: translateX(-50%);
  border: 1px solid color-mix(in srgb, var(--border) 72%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--bg-surface) 72%, transparent);
  padding: 8px 11px;
  color: var(--text-primary);
  text-shadow: 0 1px 16px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  opacity: 0.72;
}

.journey-chip span,
.journey-chip em {
  font-family: var(--font-mono);
  font-size: 10px;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.journey-chip span {
  color: var(--green-accent);
}

.journey-chip em {
  color: var(--text-mono);
}

@media (max-width: 900px) {
  .air-journey {
    z-index: 6;
    background: transparent;
    opacity: 1;
  }

  .sky-layer,
  .horizon-line,
  .journey-chip,
  .plane-shadow {
    display: none;
  }

  .route-map {
    opacity: 0.7;
  }

  .route-shadow {
    stroke-width: 4;
  }

  .route-line {
    stroke: color-mix(in srgb, var(--green-accent) 58%, transparent);
    stroke-width: 1.1;
    stroke-dasharray: 0.0042 0.012;
  }

  .route-dot {
    fill: color-mix(in srgb, var(--green-accent) 24%, transparent);
    stroke: color-mix(in srgb, var(--green-accent) 70%, transparent);
    stroke-width: 0.18;
    opacity: 0.95;
  }

  .plane-rig {
    width: 88px;
    height: 88px;
    opacity: 0.95;
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.28));
  }
}

@media (prefers-reduced-motion: reduce) {
  .route-line {
    stroke-dashoffset: 0;
  }
}

@media (max-width: 620px) {
  .air-journey {
    opacity: 1;
  }

  .plane-rig {
    width: 72px;
    height: 72px;
    opacity: 0.95;
  }

  .route-line {
    stroke-width: 0.9;
  }
}
</style>
