<script setup lang="ts">
interface StackItem {
  name: string;
  icon: string;
  group: string;
  color: string;
}

const stackItems: StackItem[] = [
  {
    name: "Node.js",
    icon: "i-simple-icons-nodedotjs",
    group: "Backend",
    color: "#5FA04E",
  },
  {
    name: "Express",
    icon: "i-simple-icons-express",
    group: "Backend",
    color: "#D8DEE2",
  },
  {
    name: "FastAPI",
    icon: "i-simple-icons-fastapi",
    group: "Backend",
    color: "#009688",
  },
  {
    name: "Spring Boot",
    icon: "i-simple-icons-springboot",
    group: "Backend",
    color: "#6DB33F",
  },
  {
    name: "React",
    icon: "i-simple-icons-react",
    group: "Frontend",
    color: "#61DAFB",
  },
  {
    name: "Vite",
    icon: "i-simple-icons-vite",
    group: "Frontend",
    color: "#B8935A",
  },
  {
    name: "TypeScript",
    icon: "i-simple-icons-typescript",
    group: "Language",
    color: "#3178C6",
  },
  {
    name: "Python",
    icon: "i-simple-icons-python",
    group: "Language",
    color: "#3776AB",
  },
  {
    name: "Kotlin",
    icon: "i-simple-icons-kotlin",
    group: "Language",
    color: "#7F52FF",
  },
  {
    name: "Java",
    icon: "i-simple-icons-openjdk",
    group: "Language",
    color: "#E76F00",
  },
  {
    name: "PostgreSQL",
    icon: "i-simple-icons-postgresql",
    group: "Database",
    color: "#4169E1",
  },
  {
    name: "pgvector",
    icon: "i-lucide-database",
    group: "Database",
    color: "#66C6A8",
  },
  {
    name: "MongoDB",
    icon: "i-simple-icons-mongodb",
    group: "Database",
    color: "#47A248",
  },
  {
    name: "OpenAI",
    icon: "i-simple-icons-openai",
    group: "AI",
    color: "#66C6A8",
  },
  {
    name: "LangGraph",
    icon: "i-lucide-git-branch",
    group: "AI",
    color: "#66C6A8",
  },
  {
    name: "Docker",
    icon: "i-simple-icons-docker",
    group: "Infra",
    color: "#2496ED",
  },
  {
    name: "GitHub Actions",
    icon: "i-simple-icons-githubactions",
    group: "CI/CD",
    color: "#2088FF",
  },
  {
    name: "Linux",
    icon: "i-simple-icons-linux",
    group: "Infra",
    color: "#D8DEE2",
  },
  {
    name: "Azure DevOps",
    icon: "i-simple-icons-azuredevops",
    group: "Workflow",
    color: "#0078D7",
  },
  {
    name: "n8n",
    icon: "i-simple-icons-n8n",
    group: "Automation",
    color: "#EA4B71",
  },
  {
    name: "Power Apps",
    icon: "i-lucide-app-window",
    group: "Automation",
    color: "#742774",
  },
  {
    name: "Power Automate",
    icon: "i-lucide-workflow",
    group: "Automation",
    color: "#0066FF",
  },
  {
    name: "Copilot Studio",
    icon: "i-lucide-bot",
    group: "Agents",
    color: "#66C6A8",
  },
  {
    name: "OAuth2 / JWT",
    icon: "i-lucide-key-round",
    group: "Auth",
    color: "#C29A5B",
  },
];
</script>

<template>
  <section
    id="stack"
    class="section stack-section content-shell mx-auto"
    aria-labelledby="stack-title"
  >
    <header class="section-head">
      <div class="label" aria-label="Section 04 Stack · systems">
        <span>/STACK</span><span class="phase-code">· SYS</span>
      </div>
      <h2 id="stack-title">Stack I use.</h2>
      <p>Tools I reach for when the system needs to ship and stay readable.</p>
    </header>

    <div class="stack-grid" aria-label="Technology stack">
      <article
        v-for="item in stackItems"
        :key="item.name"
        class="stack-card"
        :style="{ '--stack-color': item.color }"
      >
        <span class="stack-icon-shell" aria-hidden="true">
          <UIcon :name="item.icon" class="stack-icon" />
        </span>
        <div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.group }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.stack-section {
  padding-top: 56px;
}

.stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin-top: 32px;
}

.stack-card {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 11px;
  min-height: 74px;
  border: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-radius: 10px;
  background:
    radial-gradient(
      ellipse at top right,
      color-mix(in srgb, var(--stack-color) 13%, transparent) 0%,
      transparent 58%
    ),
    linear-gradient(
      180deg,
      color-mix(in srgb, var(--bg-surface) 76%, transparent),
      color-mix(in srgb, var(--navy-deep) 80%, transparent)
    );
  padding: 12px;
  overflow: hidden;
  box-shadow: 0 1px 0 color-mix(in srgb, white 5%, transparent) inset;
  transition:
    border-color 180ms var(--ease),
    transform 180ms var(--ease),
    background 180ms var(--ease);
}

.stack-card:hover {
  border-color: color-mix(in srgb, var(--stack-color) 42%, var(--border));
  transform: translateY(-2px);
}

.stack-icon-shell {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex: 0 0 38px;
  border: 1px solid color-mix(in srgb, var(--stack-color) 34%, var(--border));
  border-radius: 9px;
  background: color-mix(in srgb, var(--stack-color) 8%, var(--bg-base));
  color: color-mix(in srgb, var(--stack-color) 78%, var(--text-primary));
}

.stack-icon {
  width: 20px;
  height: 20px;
}

.stack-card h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--text-primary);
}

.stack-card p {
  margin: 3px 0 0;
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-mono);
}

@media (max-width: 820px) {
  .stack-grid {
    grid-template-columns: repeat(auto-fit, minmax(142px, 1fr));
  }
}

@media (max-width: 620px) {
  .stack-section {
    padding-top: 44px;
  }

  .stack-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 26px;
  }

  .stack-card {
    min-height: 66px;
    gap: 9px;
    padding: 10px;
    border-radius: 9px;
  }

  .stack-icon-shell {
    width: 34px;
    height: 34px;
    flex-basis: 34px;
  }

  .stack-icon {
    width: 18px;
    height: 18px;
  }

  .stack-card h3 {
    font-size: 13px;
  }
}

@media (max-width: 380px) {
  .stack-grid {
    grid-template-columns: 1fr;
  }
}
</style>
