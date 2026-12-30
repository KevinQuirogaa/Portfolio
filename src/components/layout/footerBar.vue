<template>
  <footer class="footerBar">
    <div class="container footerContent">
      <p>© {{ year }} {{ profile.firstName }} {{ profile.lastName }}. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
import { profile } from '@/data/profile'

const year = new Date().getFullYear()
</script>

<style scoped>
.footerBar { margin-top: 48px; border-top: 1px solid var(--border); font-size: .9375rem; }
.footerContent { padding-block: 28px; }
</style>
