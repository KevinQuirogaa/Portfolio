<template>
  <section id="contact" class="container contactSection">
    <div class="banner">
      <BaseIcon name="rocketOutline" class="rocket" />
      <div>
        <h2>¿Trabajamos juntos?</h2>
        <p>Estoy abierto a nuevas oportunidades, proyectos y colaboraciones.</p>
      </div>
      <a class="button primary large" :href="'mailto:' + contact.email"><BaseIcon name="mailOutline" />Contáctame <span aria-hidden="true">→</span></a>
    </div>
  </section>
</template>

<script setup>
import BaseIcon from '@/components/ui/baseIcon.vue'
import { contact } from '@/data/profile'
</script>

<style scoped>
.contactSection { padding-top: 8px; }
.banner { display: flex; flex-wrap: wrap; align-items: center; gap: 20px 40px; padding: 30px clamp(22px, 3.2vw, 44px); border: 1px solid var(--border); border-radius: 26px; background: radial-gradient(90% 180% at 78% 130%, var(--bannerGlow), transparent 60%), var(--surface); }
.rocket { width: 76px; height: 76px; color: var(--accentText); transition: transform .3s; }
.banner:hover .rocket { transform: translate(5px, -5px); }
.banner p { margin-top: 4px; font-size: 1.0625rem; }
.button { margin-left: auto; }
@media (max-width: 720px) { .button { margin-left: 0; } }
</style>
