<template>
  <section id="projects" class="container section">
    <SectionHeading icon="code" title="Mis Proyectos" subtitle="Soluciones que demuestran mi experiencia y habilidades." />
    <div class="projectGrid">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
    </div>
  </section>
</template>

<script setup>
import ProjectCard from '@/components/ui/projectCard.vue'
import SectionHeading from '@/components/ui/sectionHeading.vue'
import { projects } from '@/data/projects'
</script>

<style scoped>
.projectGrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
@media (max-width: 960px) { .projectGrid { grid-template-columns: minmax(0, 1fr); } }
</style>
