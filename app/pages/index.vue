<script setup lang="ts">
import { useMediaQuery } from "@vueuse/core";

const isCompactViewport = useMediaQuery("(max-width: 900px)");

const title = "Emmanouil Akoumianakis";
const description =
  "Backend and AI engineer in Heraklion, Crete. Production systems, pricing platforms, RAG pipelines, conversational agents, and event platforms.";

usePortfolioSeo({
  title,
  description,
  path: "/",
});

useJsonLd({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emmanouil Akoumianakis",
  url: getSiteUrl(),
  image: absoluteUrl("/personal/me.jpg"),
  jobTitle: "Backend & AI Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Heraklion",
    addressRegion: "Crete",
    addressCountry: "GR",
  },
  sameAs: [
    "https://linkedin.com/in/akoumianakism",
    "https://github.com/akoummanos",
  ],
  knowsAbout: [
    "Backend engineering",
    "AI systems",
    "RAG pipelines",
    "Conversational agents",
    "Event platforms",
    "Pricing platforms",
  ],
});
</script>

<template>
  <div class="home-page">
    <ClientOnly>
      <Teleport to="body" :disabled="!isCompactViewport">
        <AirJourney />
      </Teleport>
    </ClientOnly>

    <HomeHero />
    <HomeAbout />
    <HomeWork />
    <HomeExperience />
    <HomeStack />
    <HomeContact />
  </div>
</template>

<style scoped>
.home-page {
  overflow-x: clip;
}
</style>
