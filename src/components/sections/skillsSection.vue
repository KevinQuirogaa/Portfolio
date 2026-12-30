<template>
  <section id="skills" class="container section">
    <SectionHeading icon="settings" title="Mis Habilidades" subtitle="Tecnologías que utilizo para desarrollar soluciones modernas.">
      <div class="filters" role="group" aria-label="Filtrar habilidades">
        <button v-for="filter in skillFilters" :key="filter.id" type="button" :aria-pressed="activeFilter === filter.id" @click="activeFilter = filter.id">{{ filter.label }}</button>
      </div>
    </SectionHeading>
    <ul :key="activeFilter" class="skillGrid">
      <li v-for="skill in visibleSkills" :key="skill.name">
        <img v-if="skill.logo" :src="skill.logo" alt="" width="52" height="52">
        <BaseIcon v-else :name="skill.icon" class="skillIcon" />
        <strong>{{ skill.name }}</strong>
        <span>{{ skill.label }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import BaseIcon from '@/components/ui/baseIcon.vue'
import SectionHeading from '@/components/ui/sectionHeading.vue'
import { DEFAULT_FILTER, skillFilters, skills } from '@/data/skills'

const activeFilter = ref(DEFAULT_FILTER)
const visibleSkills = computed(() => skills.filter((skill) => skill.group === activeFilter.value))
</script>

<style scoped>
.filters { display: flex; flex-wrap: wrap; gap: 8px; }
.filters button { min-height: 40px; padding: 5px 17px; border: 1px solid var(--border); border-radius: 99px; background: var(--chip); font-size: .875rem; font-weight: 500; transition: border-color .15s, background-color .15s; }
.filters button:hover { border-color: var(--accentText); }
.filters button[aria-pressed='true'] { border-color: transparent; background: var(--button); color: #fff; font-weight: 700; }

.skillGrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 18px; animation: appear .25s ease-out; }
.skillGrid li { display: grid; justify-items: center; align-content: start; padding: 16px 4px 15px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); text-align: center; transition: border-color .2s, transform .2s; }
.skillGrid li:hover { border-color: var(--accent); transform: translateY(-4px); }
.skillGrid img { width: 52px; height: 52px; margin-bottom: 10px; object-fit: contain; }
.skillIcon { width: 46px; height: 46px; margin: 3px 0 13px; color: var(--accent); }
.skillGrid span { margin-top: 3px; font-size: .8125rem; color: var(--textMuted); }

@media (max-width: 640px) { .skillGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
</style>
