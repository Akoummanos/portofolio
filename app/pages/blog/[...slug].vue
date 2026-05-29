<script setup lang="ts">
const route = useRoute()

const { data: post } = await useAsyncData(`post-${route.path}`, () =>
  queryCollection('blog').path(route.path).first(),
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

usePortfolioSeo({
  title: post.value.title,
  description: post.value.description,
  path: route.path,
  type: 'article',
  image: post.value.image ?? '/personal/me.jpg',
  publishedTime: post.value.date,
  modifiedTime: post.value.updated ?? post.value.date,
  tags: post.value.topics,
})

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.value.title,
  description: post.value.description,
  image: absoluteUrl(post.value.image ?? '/personal/me.jpg'),
  url: absoluteUrl(route.path),
  datePublished: post.value.date,
  dateModified: post.value.updated ?? post.value.date,
  keywords: post.value.topics,
  author: {
    '@type': 'Person',
    name: 'Emmanouil Akoumianakis',
    url: getSiteUrl(),
  },
  publisher: {
    '@type': 'Person',
    name: 'Emmanouil Akoumianakis',
    url: getSiteUrl(),
  },
})

const formatDate = (iso: string) => iso.slice(0, 10)
</script>

<template>
  <article v-if="post" class="post-shell mx-auto">
    <NuxtLink to="/blog" class="back-link">← all posts</NuxtLink>

    <div class="meta">
      <span class="tag">{{ post.tag }}</span>
      <span>{{ formatDate(post.date) }}</span>
      <span>{{ post.readTime }}</span>
    </div>

    <h1>{{ post.title }}</h1>
    <p class="lede">{{ post.description }}</p>

    <div class="prose">
      <ContentRenderer :value="post" />
    </div>
  </article>
</template>

<style scoped>
.post-shell {
  width: min(100% - 32px, 720px);
  padding: clamp(64px, 9vw, 108px) 0 0;
}

.back-link {
  display: inline-block;
  margin-bottom: 28px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-secondary);
  transition: color 180ms var(--ease);
}

.back-link:hover {
  color: var(--text-primary);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-mono);
}

.tag {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

h1 {
  margin: 14px 0 18px;
  font-size: clamp(34px, 6vw, 48px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.lede {
  max-width: 650px;
  margin: 0 0 36px;
  font-size: clamp(17px, 2.2vw, 19px);
  line-height: 1.55;
  color: var(--text-primary);
}

.prose {
  border-top: 1px solid var(--border);
  padding-top: 32px;
  color: var(--text-primary);
}

.prose :deep(h2) {
  margin: 32px 0 12px;
  font-size: clamp(22px, 3vw, 26px);
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.prose :deep(h3) {
  margin: 24px 0 10px;
  font-size: 18px;
  font-weight: 500;
  color: var(--text-primary);
}

.prose :deep(p) {
  margin: 0 0 16px;
  color: var(--text-secondary);
}

.prose :deep(a) {
  color: var(--green-soft);
  text-decoration: underline;
  text-decoration-color: var(--border);
  text-underline-offset: 4px;
  transition: text-decoration-color 180ms var(--ease);
}

.prose :deep(a:hover) {
  text-decoration-color: var(--green-soft);
}

.prose :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.9em;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--bg-surface);
  color: var(--text-primary);
}

.prose :deep(pre) {
  margin: 18px 0;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-surface);
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.7;
}

.prose :deep(pre code) {
  padding: 0;
  background: transparent;
}

.prose :deep(ul),
.prose :deep(ol) {
  margin: 0 0 16px;
  padding-left: 22px;
  color: var(--text-secondary);
}

.prose :deep(li) {
  margin-bottom: 6px;
}

.prose :deep(blockquote) {
  margin: 18px 0;
  padding: 4px 0 4px 18px;
  border-left: 2px solid var(--green-accent);
  color: var(--text-primary);
  font-style: italic;
}

.prose :deep(img) {
  display: block;
  width: 100%;
  height: auto;
  margin: 28px 0 8px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-surface);
}

.prose :deep(p:has(> img)) {
  margin: 0;
}

.prose :deep(img + em),
.prose :deep(p > img:only-child + em) {
  display: block;
  margin: 0 0 28px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.03em;
  color: var(--text-mono);
  font-style: normal;
}

@media (max-width: 620px) {
  .post-shell {
    width: min(100% - 24px, 720px);
  }
}
</style>
