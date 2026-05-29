import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        tag: z.string(),
        date: z.string(),
        updated: z.string().optional(),
        readTime: z.string(),
        topics: z.array(z.string()),
        image: z.string().optional(),
      }),
    }),
  },
})
