<template>
  <section id="education" class="container section">
    <SectionHeading icon="learning" title="Educación" subtitle="Mi formación en desarrollo de software e ingeniería." />
    <ol class="studyGrid">
      <li v-for="study in studies" :key="study.id">
        <p class="period">{{ study.period }} <span v-if="study.status" class="status">{{ study.status }}</span></p>
        <h3>{{ study.title }}</h3>
        <p class="institution">{{ study.institution }}</p>
        <p class="description">{{ study.description }}</p>
      </li>
    </ol>
  </section>
</template>

<script setup>
import SectionHeading from '@/components/ui/sectionHeading.vue'
import { studies } from '@/data/education'
</script>

<style scoped>
.studyGrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.studyGrid li { padding: 20px 22px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); }
.period { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; min-height: 26px; color: var(--accentText); font-size: .9375rem; font-weight: 500; }
.status { padding: 2px 10px; border-radius: 99px; background: var(--button); color: #fff; font-size: .8125rem; }
h3 { margin-top: 8px; font-size: 1.0625rem; line-height: 1.35; }
.institution { margin-top: 4px; font-size: .9375rem; font-weight: 500; }
.description { margin-top: 8px; color: var(--textMuted); font-size: .9375rem; line-height: 1.5; }
@media (max-width: 960px) { .studyGrid { grid-template-columns: minmax(0, 1fr); gap: 14px; } }
</style>
