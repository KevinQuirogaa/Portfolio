<template>
  <section id="home" class="heroSection">
    <div class="container heroContent">
      <div class="heroText">
        <p class="greeting">Hola, soy <em>{{ profile.firstName }} {{ profile.lastName }}</em></p>
        <h1>Desarrollador <em>Backend</em> con proyección <em>Fullstack</em></h1>
        <p class="intro">{{ profile.intro }}</p>
        <div class="actions">
          <a class="button primary" href="#projects"><BaseIcon name="rocket" />Ver mis proyectos <span aria-hidden="true">→</span></a>
          <a class="button outline" href="#contact"><BaseIcon name="mailOutline" />Contáctame</a>
        </div>
      </div>
      <div class="scene">
        <img class="workspace" :src="workspaceImage" alt="Escritorio con un portátil mostrando código" width="1372" height="825">
        <img v-for="(skill, index) in featuredLogos" :key="skill.name" class="floatingLogo" :src="skill.logo" :alt="skill.name" :style="{ left: 34 + index * 14.6 + '%', animationDelay: index * -0.9 + 's' }">
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseIcon from '@/components/ui/baseIcon.vue'
import workspaceImage from '@/assets/images/heroWorkspace.webp'
import { profile } from '@/data/profile'
import { featuredLogos } from '@/data/skills'
</script>

<style scoped>
.heroSection { overflow: hidden; border-bottom: 1px solid var(--border); background: var(--heroBackground); }
.heroContent { position: relative; display: flex; align-items: center; min-height: 440px; }
.heroText { position: relative; z-index: 1; width: 46%; padding-block: 44px; }
em { font-style: normal; color: var(--accentText); }
.greeting { font-size: 1.5rem; font-weight: 700; }
h1 { margin: 14px 0 20px; font-size: clamp(2.125rem, 3.8vw, 3.1rem); font-weight: 700; line-height: 1.05; }
.intro { max-width: 33em; font-size: 1.125rem; line-height: 1.5; }
.actions { display: flex; flex-wrap: wrap; gap: 14px 20px; margin-top: 24px; }

.scene { position: absolute; top: 0; bottom: 0; right: 0; aspect-ratio: 1372 / 825; }
.workspace { width: 100%; height: 100%; object-fit: cover; -webkit-mask-image: linear-gradient(90deg, transparent, #000 16%); mask-image: linear-gradient(90deg, transparent, #000 16%); }
.floatingLogo { position: absolute; top: 8%; width: 8%; height: 14%; object-fit: contain; animation: float 3.6s ease-in-out infinite; }

@keyframes float { 50% { transform: translateY(-9px); } }

/* On very wide screens the photo no longer touches the edge, so fade it out there too. */
@media (min-width: 1361px) {
  .workspace { -webkit-mask-image: linear-gradient(90deg, transparent, #000 16%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 16%, #000 88%, transparent); }
}
/* Crop the left of the photo so the plant never sits under the text. */
@media (min-width: 861px) and (max-width: 1340px) {
  .scene { left: 50%; aspect-ratio: auto; }
  .workspace { object-position: 88% 50%; }
}
@media (max-width: 860px) {
  .heroContent { display: block; }
  .heroText { width: auto; padding-block: 36px 24px; }
  .scene { position: relative; right: auto; margin-inline: calc(-1 * var(--gutter)); }
  .workspace { -webkit-mask-image: linear-gradient(transparent, #000 14%); mask-image: linear-gradient(transparent, #000 14%); }
}

/* Light theme: the night photo becomes a framed picture instead of blending into the background. */
:root[data-theme='light'] .scene { top: 28px; bottom: 28px; right: var(--gutter); overflow: hidden; border-radius: 24px; box-shadow: 0 18px 44px rgb(11 23 48 / .28); }
:root[data-theme='light'] .workspace { display: block; -webkit-mask-image: none; mask-image: none; }
@media (min-width: 861px) and (max-width: 1340px) {
  :root[data-theme='light'] .scene { left: 52%; }
}
@media (max-width: 860px) {
  :root[data-theme='light'] .scene { inset: auto; margin: 0 0 32px; }
}
</style>
