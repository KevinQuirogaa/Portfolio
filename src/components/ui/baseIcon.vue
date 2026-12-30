<template>
  <svg class="baseIcon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="icons[name]" /></svg>
</template>

<script setup>
import { icons } from '@/data/icons'

defineProps({ name: { type: String, required: true } })
</script>

<style scoped>
.baseIcon { flex: none; width: 1.25em; height: 1.25em; }
</style>
