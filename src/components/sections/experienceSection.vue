<template>
  <section id="experience" class="container section">
    <SectionHeading icon="briefcase" title="Experiencia Laboral" subtitle="Mi trayectoria profesional y los proyectos en los que he aportado valor." />
    <ol class="timeline">
      <li v-for="job in jobs" :key="job.id">
        <p class="period">{{ job.period }}</p>
        <img class="companyLogo" :src="job.logo" alt="">
        <div>
          <h3>{{ job.company }}</h3>
          <p class="role">{{ job.role }}</p>
          <ul class="tasks">
            <li v-for="task in job.tasks" :key="task" v-html="task" />
          </ul>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/ui/sectionHeading.vue'
import { jobs } from '@/data/experience'
</script>

<style scoped>
.timeline > li { position: relative; display: grid; grid-template-columns: 200px 72px minmax(0, 1fr); gap: 16px 18px; padding: 0 0 22px 66px; }
.timeline > li::before { content: ''; position: absolute; left: 11px; top: 4px; width: 22px; height: 22px; border-radius: 50%; background: var(--accent); }
.timeline > li:not(:last-child)::after { content: ''; position: absolute; left: 20px; top: 26px; bottom: -4px; width: 3px; background: #2f8fe8; }
.period { padding-top: 2px; font-size: 1.0625rem; }
.companyLogo { width: 72px; height: 60px; object-fit: contain; }
h3 { font-size: 1.1875rem; }
.role { margin: 2px 0 4px; font-weight: 700; font-size: .9375rem; }
.tasks li { position: relative; padding-left: 17px; font-size: .9375rem; line-height: 1.5; color: var(--textMuted); }
.tasks :deep(strong) { font-weight: 500; color: var(--text); }
.tasks li::before { content: ''; position: absolute; left: 4px; top: .62em; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
@media (max-width: 640px) {
  .timeline > li { grid-template-columns: 72px minmax(0, 1fr); padding-left: 38px; }
  .timeline > li::before { left: 0; }
  .timeline > li:not(:last-child)::after { left: 9px; }
  .period { grid-column: 1 / -1; }
}
</style>
