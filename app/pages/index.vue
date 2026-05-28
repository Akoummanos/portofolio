<script setup lang="ts">
import { useMediaQuery } from "@vueuse/core";

const isCompactViewport = useMediaQuery("(max-width: 900px)");

useHead({
  title: "Emmanouil Akoumianakis — Backend & AI Engineer",
  meta: [
    {
      name: "description",
      content:
        "Backend and AI engineer in Heraklion, Crete. Production systems, pricing platforms, RAG pipelines, conversational agents, and event platforms.",
    },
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
    <HomeWork />
    <HomeAbout />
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
