<template>
  <header class="sectionHeading">
    <BaseIcon :name="icon" class="headingIcon" />
    <div>
      <h2>{{ title }}</h2>
      <p>{{ subtitle }}</p>
    </div>
    <slot />
  </header>
</template>

<script setup>
import BaseIcon from './baseIcon.vue'

defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
})
</script>

<style scoped>
.sectionHeading { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 22px; margin-bottom: 20px; }
.headingIcon { width: 44px; height: 44px; color: var(--accent); }
.sectionHeading > div { flex: 1 1 200px; }
.sectionHeading p { margin-top: 2px; color: var(--textMuted); }
.sectionHeading > :slotted(*) { margin-left: auto; }
</style>
