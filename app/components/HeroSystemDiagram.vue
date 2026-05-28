<script setup lang="ts">
const primary = [
  { id: 'csv', label: 'csv', x: 20 },
  { id: 'etl', label: 'etl', x: 140 },
  { id: 'postgres', label: 'postgres', x: 260 },
] as const

const secondary = [
  { id: 'alerts', label: 'alerts', x: 140 },
  { id: 'metrics', label: 'metrics', x: 260 },
  { id: 'decisions', label: 'decisions', x: 380 },
] as const

const horizontalEdges = [
  { d: 'M 100 60 L 140 60', delay: 0 },
  { d: 'M 220 60 L 260 60', delay: 0.6 },
  { d: 'M 340 60 L 380 60', delay: 1.2 },
] as const

const verticalEdges = [
  { d: 'M 180 80 L 180 160', delay: 0.3 },
  { d: 'M 300 80 L 300 160', delay: 0.9 },
  { d: 'M 420 80 L 420 160', delay: 1.5 },
] as const
</script>

<template>
  <figure
    class="system-diagram"
    aria-label="Pricing platform data flow: CSV ingestion through ETL into Postgres feeds the pricing engine, emitting alerts, metrics, and decisions."
  >
    <div class="diagram-head">
      <span class="diagram-dots" aria-hidden="true"><i /><i /><i /></span>
      <span class="diagram-title">pricing_platform / data_flow</span>
      <span class="diagram-status">
        <span class="diagram-dot" aria-hidden="true" />live
      </span>
    </div>

    <div class="diagram-stage">
      <svg viewBox="0 0 480 220" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 6 6"
            refX="5.5"
            refY="3"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L6,3 L0,6 z" class="arrow-fill" />
          </marker>
        </defs>

        <g class="edges">
          <path
            v-for="(edge, i) in horizontalEdges"
            :key="`h-${i}`"
            :d="edge.d"
            class="edge"
            marker-end="url(#arrow)"
            :style="{ animationDelay: `${edge.delay}s` }"
          />
          <path
            v-for="(edge, i) in verticalEdges"
            :key="`v-${i}`"
            :d="edge.d"
            class="edge edge-soft"
            marker-end="url(#arrow)"
            :style="{ animationDelay: `${edge.delay}s` }"
          />
        </g>

        <g class="nodes">
          <g
            v-for="(node, i) in primary"
            :key="node.id"
            class="node"
            :style="{ animationDelay: `${i * 0.5}s` }"
          >
            <rect :x="node.x" y="40" width="80" height="40" rx="8" />
            <text :x="node.x + 40" y="65" text-anchor="middle">{{ node.label }}</text>
          </g>

          <g class="node node-accent" style="animation-delay: 1.5s">
            <rect x="380" y="40" width="80" height="40" rx="8" />
            <text x="420" y="65" text-anchor="middle">pricing</text>
          </g>

          <g
            v-for="(node, i) in secondary"
            :key="node.id"
            class="node node-output"
            :style="{ animationDelay: `${0.3 + i * 0.5}s` }"
          >
            <rect :x="node.x" y="160" width="80" height="40" rx="8" />
            <text :x="node.x + 40" y="185" text-anchor="middle">{{ node.label }}</text>
          </g>
        </g>
      </svg>
    </div>

    <figcaption class="diagram-caption">
      <span>~100 properties</span>
      <span class="sep">·</span>
      <span>~12 GB csv / week</span>
      <span class="sep">·</span>
      <span>production</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.system-diagram {
  margin: 0;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-surface);
}

.diagram-head {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 28px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-mono);
}

.diagram-dots {
  display: flex;
  gap: 6px;
}

.diagram-dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-mono);
  opacity: 0.72;
}

.diagram-title {
  flex: 1;
  text-align: center;
}

.diagram-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--green-soft);
  letter-spacing: 0.05em;
}

.diagram-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green-accent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--green-accent) 35%, transparent);
  animation: status-blink 2s var(--ease) infinite;
}

@keyframes status-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

.diagram-stage {
  padding: clamp(18px, 3vw, 28px);
}

svg {
  display: block;
  width: 100%;
  height: auto;
  font-family: var(--font-mono);
}

.edge {
  fill: none;
  stroke: var(--border);
  stroke-width: 1.4;
  stroke-dasharray: 3 5;
  animation: edge-flow 2.4s linear infinite;
}

.edge-soft {
  stroke: color-mix(in srgb, var(--border) 70%, transparent);
}

@keyframes edge-flow {
  to { stroke-dashoffset: -16; }
}

.arrow-fill {
  fill: var(--text-mono);
}

.node rect {
  fill: var(--bg-card);
  stroke: var(--border);
  stroke-width: 1;
  animation: node-breathe 5s var(--ease) infinite;
}

@keyframes node-breathe {
  0%, 100% {
    stroke: var(--border);
  }
  50% {
    stroke: color-mix(in srgb, var(--green-accent) 55%, var(--border));
  }
}

.node text {
  font-size: 12px;
  font-weight: 500;
  fill: var(--text-primary);
  letter-spacing: 0.04em;
}

.node-accent rect {
  fill: color-mix(in srgb, var(--green-accent) 16%, var(--bg-card));
  stroke: var(--green-accent);
  animation: node-accent-pulse 3s var(--ease) infinite;
}

@keyframes node-accent-pulse {
  0%, 100% {
    stroke: var(--green-accent);
    filter: drop-shadow(0 0 0 transparent);
  }
  50% {
    stroke: var(--green-soft);
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--green-accent) 40%, transparent));
  }
}

.node-accent text {
  fill: var(--green-soft);
}

.node-output rect {
  fill: var(--bg-card);
  stroke: var(--border);
}

.node-output text {
  fill: var(--text-secondary);
  font-weight: 400;
}

.diagram-caption {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  justify-content: center;
  padding: 12px 16px 18px;
  border-top: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-mono);
}

.diagram-caption .sep {
  color: var(--border);
}
</style>
