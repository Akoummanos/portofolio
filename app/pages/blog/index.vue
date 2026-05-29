<script setup lang="ts">
const title = 'Blog'
const description = 'Working notes from backend, AI, product, and operations systems I build and ship.'

usePortfolioSeo({
  title,
  description,
  path: '/blog',
})

const { data: posts } = await useAsyncData('blog-posts', () =>
  queryCollection('blog').order('date', 'DESC').all(),
)

const active = ref<string>('all')

const tags = computed(() => {
  const list = posts.value ?? []
  const unique = new Set<string>()
  for (const post of list) {
    if (post.tag) unique.add(post.tag)
  }
  return ['all', ...Array.from(unique).sort()]
})

const filteredPosts = computed(() => {
  const list = posts.value ?? []
  if (active.value === 'all') return list
  return list.filter(p => p.tag === active.value)
})

const formatDate = (iso: string) => iso.slice(0, 7)

useJsonLd(computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'akoum.dev Blog',
  description,
  url: absoluteUrl('/blog'),
  author: {
    '@type': 'Person',
    name: 'Emmanouil Akoumianakis',
    url: getSiteUrl(),
  },
  blogPost: (posts.value ?? []).map(post => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.path),
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: 'Emmanouil Akoumianakis',
      url: getSiteUrl(),
    },
  })),
})))
</script>

<template>
  <div class="content-shell mx-auto">
    <header>
      <div class="label" aria-label="Section 05 Blog · logbook">
        <span>/BLOG</span><span class="phase-code">· LOG</span>
      </div>
      <h1>Notes from the build.</h1>
      <p class="lede">
        Short writeups on what I shipped, what broke, and what I'd do differently.
      </p>
    </header>

    <div class="filters" aria-label="Filter by tag">
      <button
        v-for="tag in tags"
        :key="tag"
        type="button"
        class="filter-button"
        :aria-pressed="active === tag"
        @click="active = tag"
      >
        {{ tag.toLowerCase() }}
      </button>
    </div>

    <section class="posts" aria-label="Blog posts">
      <NuxtLink
        v-for="post in filteredPosts"
        :key="post.path"
        :to="post.path"
        class="post"
      >
        <div>
          <div class="meta">
            <span class="tag">{{ post.tag }}</span>
            <span>{{ formatDate(post.date) }}</span>
          </div>
          <h2>{{ post.title }}</h2>
          <p>{{ post.description }}</p>
        </div>
        <span class="read-time">{{ post.readTime }}</span>
      </NuxtLink>

      <p v-if="filteredPosts.length === 0" class="empty">
        Nothing tagged <em>{{ active }}</em> yet.
      </p>
    </section>
  </div>
</template>

<style scoped>
.content-shell {
  width: min(100% - 32px, 720px);
  padding: clamp(64px, 9vw, 108px) 0 0;
}

.label {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-mono);
}

.label .num {
  color: var(--green-accent);
}

.phase-code {
  color: var(--brass);
  letter-spacing: 0.12em;
  margin-left: 4px;
}

h1 {
  margin: 18px 0;
  font-size: clamp(44px, 8vw, 64px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.lede {
  max-width: 650px;
  margin: 0;
  font-size: clamp(18px, 2.4vw, 20px);
  line-height: 1.5;
  color: var(--text-primary);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 34px;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--border);
}

.filter-button {
  min-height: 34px;
  border: 1px solid var(--border);
  border-radius: 100px;
  background: var(--bg-card);
  color: var(--text-secondary);
  padding: 7px 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  transition: border-color 180ms var(--ease), color 180ms var(--ease), background 180ms var(--ease);
}

.filter-button:hover,
.filter-button[aria-pressed="true"] {
  border-color: var(--bg-hover);
  background: var(--bg-hover);
  color: var(--text-primary);
}

.posts {
  display: grid;
  gap: 18px;
  margin-top: 32px;
}

.post {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-surface);
  padding: clamp(22px, 4vw, 28px);
  transition: border-color 200ms var(--ease);
}

.post:hover {
  border-color: var(--bg-hover);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-bottom: 10px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-mono);
}

.tag {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-mono);
}

.post h2 {
  margin: 0 0 10px;
  font-size: clamp(22px, 3vw, 24px);
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.post p {
  margin: 0;
  color: var(--text-secondary);
}

.read-time {
  align-self: start;
  min-width: 74px;
  border-left: 1px solid var(--border);
  padding-left: 18px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-mono);
  text-align: right;
}

.empty {
  margin: 8px 0 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-mono);
}

.empty em {
  color: var(--text-secondary);
  font-style: normal;
}

@media (max-width: 620px) {
  .content-shell {
    width: min(100% - 24px, 720px);
  }

  .post {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .read-time {
    border-left: 0;
    border-top: 1px solid var(--border);
    padding: 14px 0 0;
    text-align: left;
  }
}
</style>
