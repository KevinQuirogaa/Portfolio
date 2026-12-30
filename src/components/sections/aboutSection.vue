<template>
  <section id="about" class="container section aboutSection">
    <div class="photo"><img :src="profilePhoto" :alt="'Foto de ' + profile.firstName + ' ' + profile.lastName" width="600" height="600"></div>
    <div class="story">
      <h2><BaseIcon name="user" />Sobre mí</h2>
      <p>Soy desarrollador de software con experiencia en <strong>backend</strong> y proyectos <strong>fullstack</strong>. Trabajo con Go, C# y PHP, y aplico Clean Architecture, principios SOLID y pruebas unitarias para que el código sea claro y fácil de mantener. También he desarrollado procesos ETL e interfaces web con JavaScript y Tailwind CSS. Me gusta entender bien el problema antes de programar la solución.</p>
      <ul class="strengths">
        <li v-for="strength in profile.strengths" :key="strength.label"><BaseIcon :name="strength.icon" />{{ strength.label }}</li>
      </ul>
    </div>
    <address class="contactInfo">
      <a :href="'mailto:' + contact.email"><BaseIcon name="mail" />{{ contact.email }}</a>
      <span><BaseIcon name="location" />{{ contact.location }}</span>
      <a :href="contact.linkedin" target="_blank" rel="noopener"><BaseIcon name="linkedin" />{{ contact.linkedinLabel }}</a>
      <div class="social">
        <a :href="contact.github" target="_blank" rel="noopener" aria-label="GitHub"><BaseIcon name="github" /></a>
        <a :href="contact.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><BaseIcon name="linkedin" /></a>
        <a :href="cvFile" download="Kevin-Gomez-Desarrollador-Backend-Fullstack.pdf" title="Descargar CV" aria-label="Descargar CV"><BaseIcon name="fileDownload" /></a>
      </div>
    </address>
  </section>
</template>

<script setup>
import BaseIcon from '@/components/ui/baseIcon.vue'
import cvFile from '@/assets/documents/Kevin-Gomez-Desarrollador-Backend-Fullstack.pdf'
import profilePhoto from '@/assets/images/profilePhoto.jpg'
import { contact, profile } from '@/data/profile'
</script>

<style scoped>
.aboutSection { display: grid; grid-template-columns: 240px minmax(0, 1fr) auto; gap: clamp(24px, 2.8vw, 40px); align-items: center; padding-top: 18px; }
.photo { position: relative; padding-left: 24px; }
.photo::before { content: ''; position: absolute; left: 0; top: 28px; bottom: 22px; width: 60px; border-radius: 22px; background: linear-gradient(#0a84ff, #0a3f96); }
.photo img { position: relative; display: block; width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border: 1px solid #4b7fc4; border-radius: 24px; }
h2 { display: flex; align-items: center; gap: 16px; }
h2 .baseIcon { width: 34px; height: 34px; color: var(--accent); }
.story p { margin: 10px 0 18px; font-size: 1.0625rem; line-height: 1.55; }
.strengths { display: flex; flex-wrap: wrap; gap: 10px; }
.strengths li { display: flex; align-items: center; gap: 7px; padding: 6px 12px 6px 8px; border: 1px solid var(--border); border-radius: 99px; background: var(--chip); font-size: .8125rem; font-weight: 500; }
.strengths .baseIcon { width: 19px; height: 19px; color: var(--accentText); }
.contactInfo { display: grid; gap: 16px; padding: 14px 0 14px clamp(24px, 2.8vw, 40px); border-left: 1px solid var(--divider); font-style: normal; }
.contactInfo > a, .contactInfo > span { display: flex; align-items: center; gap: 14px; color: var(--text); text-decoration: none; }
.contactInfo > a:hover { color: var(--accentText); }
.contactInfo > * > .baseIcon { width: 26px; height: 26px; color: var(--accent); }
.social { display: flex; gap: 20px; }
.social a { display: grid; place-items: center; width: 44px; height: 44px; margin-left: -6px; color: var(--text); transition: color .15s, transform .15s; }
.social a:hover { color: var(--accentText); transform: translateY(-2px); }
.social .baseIcon { width: 34px; height: 34px; }

@media (max-width: 1080px) {
  .aboutSection { grid-template-columns: 220px minmax(0, 1fr); }
  .contactInfo { grid-column: 1 / -1; padding: 24px 0 0; border: 0; border-top: 1px solid var(--border); }
}
@media (max-width: 640px) {
  .aboutSection { grid-template-columns: minmax(0, 1fr); padding-top: 36px; }
  .photo { width: 220px; }
  .contactInfo > a, .contactInfo > span { gap: 12px; overflow-wrap: anywhere; }
}
</style>
