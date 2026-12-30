<template>
  <a class="skipLink" href="#content">Ir al contenido</a>
  <NavBar />
  <main id="content">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ExperienceSection />
    <EducationSection />
    <ProjectsSection />
    <ContactSection />
  </main>
  <FooterBar />
</template>

<script setup>
import NavBar from '@/components/layout/navBar.vue'
import FooterBar from '@/components/layout/footerBar.vue'
import HeroSection from '@/components/sections/heroSection.vue'
import AboutSection from '@/components/sections/aboutSection.vue'
import SkillsSection from '@/components/sections/skillsSection.vue'
import ExperienceSection from '@/components/sections/experienceSection.vue'
import EducationSection from '@/components/sections/educationSection.vue'
import ProjectsSection from '@/components/sections/projectsSection.vue'
import ContactSection from '@/components/sections/contactSection.vue'
</script>
