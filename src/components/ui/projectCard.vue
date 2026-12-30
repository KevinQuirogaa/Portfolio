<template>
  <article class="projectCard" :style="{ '--projectColor': project.color }">
    <div class="info">
      <span class="badge"><BaseIcon :name="project.icon" /></span>
      <h3>{{ project.name }}</h3>
      <p>{{ project.description }}</p>
    </div>
    <img v-if="project.image" class="preview" :src="project.image.src" :alt="project.image.alt" width="750" height="540" loading="lazy">
    <div v-else class="preview snippet" aria-hidden="true">
      <div class="snippetBar"><i /><i /><i /></div>
      <p v-for="row in project.snippet" :key="row.tag + row.text"><b>{{ row.tag }}</b><span>{{ row.text }}</span><em v-if="row.status">{{ row.status }}</em></p>
    </div>
    <ul class="tags" aria-label="Tecnologías">
      <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
    </ul>
    <a class="link" :href="project.url" target="_blank" rel="noopener" :aria-label="'Ver proyecto ' + project.name + ' en GitHub'">
      Ver proyecto → <BaseIcon name="external" />
    </a>
  </article>
</template>

<script setup>
import BaseIcon from './baseIcon.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<style scoped>
.projectCard { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 250px); grid-template-rows: 1fr auto auto; gap: 14px 24px; padding: 22px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); transition: border-color .2s, transform .2s; }
.projectCard:hover { border-color: var(--accent); transform: translateY(-4px); }
.badge { display: grid; place-items: center; width: 40px; height: 40px; margin-bottom: 10px; border-radius: 50%; background: var(--projectColor); color: #fff; font-size: 1.125rem; }
h3 { font-size: 1.1875rem; }
.info p { margin-top: 6px; color: var(--textMuted); font-size: .9375rem; line-height: 1.4; }

.preview { align-self: center; width: 100%; height: auto; border-radius: 8px; box-shadow: 0 8px 22px rgb(0 0 0 / .28); transition: transform .3s; }
.projectCard:hover .preview { transform: scale(1.03); }
.snippet { overflow: hidden; padding-bottom: 8px; background: #0b1428; color: #dbe6f8; font: 400 .75rem/1.5 ui-monospace, Consolas, monospace; }
.snippetBar { display: flex; gap: 5px; margin-bottom: 8px; padding: 8px 12px; background: var(--projectColor); }
.snippetBar i { width: 7px; height: 7px; border-radius: 50%; background: rgb(255 255 255 / .75); }
.snippet p { display: flex; align-items: baseline; gap: 8px; padding: 5px 12px; }
.snippet b { flex: none; color: #6cb8ff; }
.snippet span { overflow-wrap: anywhere; }
.snippet em { margin-left: auto; color: #7fdc9a; font-style: normal; }

.tags { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 8px; }
.tags li { padding: 3px 11px; border-radius: 99px; background: var(--chip); font-size: .8125rem; font-weight: 500; }
.link { grid-column: 1 / -1; justify-self: end; display: inline-flex; align-items: center; gap: 6px; color: var(--accentText); font-size: .9375rem; font-weight: 500; text-decoration: none; }
.link::after { content: ''; position: absolute; inset: 0; border-radius: var(--radius); }

@media (max-width: 640px) {
  .projectCard { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; }
}
</style>
