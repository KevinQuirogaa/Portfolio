<template>
  <header class="navBar">
    <div class="container navContent">
      <a class="brand" href="#home">
        <span class="monogram" aria-hidden="true">K<b>G</b></span>
        <span class="brandText">
          <strong>{{ profile.firstName }} <em>{{ profile.lastName }}</em></strong>
          <small>{{ profile.role }}</small>
        </span>
      </a>
      <button class="menuButton" type="button" :aria-expanded="isMenuOpen" aria-controls="mainMenu" :aria-label="isMenuOpen ? 'Cerrar menú' : 'Abrir menú'" @click="isMenuOpen = !isMenuOpen">
        <BaseIcon :name="isMenuOpen ? 'close' : 'menu'" />
      </button>
      <div id="mainMenu" class="menu" :class="{ open: isMenuOpen }" @keydown.esc="isMenuOpen = false">
        <nav aria-label="Secciones">
          <a v-for="item in navigation" :key="item.id" :href="'#' + item.id" :aria-current="activeId === item.id ? 'true' : null" @click="isMenuOpen = false">
            <BaseIcon :name="item.icon" />{{ item.label }}
          </a>
        </nav>
        <button class="button outline small" type="button" @click="toggleTheme"><BaseIcon :name="isDark ? 'sun' : 'moon'" />{{ isDark ? 'Tema claro' : 'Tema oscuro' }}</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import BaseIcon from '@/components/ui/baseIcon.vue'
import { useActiveSection } from '@/composables/useActiveSection'
import { useTheme } from '@/composables/useTheme'
import { navigation } from '@/data/navigation'
import { profile } from '@/data/profile'

const isMenuOpen = ref(false)
const { isDark, toggleTheme } = useTheme()
const activeId = useActiveSection(navigation.map((item) => item.id))
</script>

<style scoped>
.navBar { position: sticky; top: 0; z-index: 10; background: var(--background); border-bottom: 1px solid var(--border); }
.navContent { display: flex; align-items: center; min-height: var(--navHeight); }
.brand { display: flex; align-items: center; gap: 20px; color: var(--text); text-decoration: none; }
.monogram { font-size: 2.75rem; font-weight: 900; line-height: 1; letter-spacing: -.08em; color: var(--accent); }
.monogram b { font-weight: 900; color: var(--accentSoft); }
.brandText { display: grid; line-height: 1.35; white-space: nowrap; }
.brandText strong { font-size: 1.1875rem; }
.brandText em { font-style: normal; color: var(--accentText); }
.brandText small { font-size: .875rem; }

.menu { display: flex; flex: 1; align-items: center; justify-content: space-between; margin-left: clamp(16px, 5vw, 64px); }
nav { display: flex; align-self: stretch; }
nav a { position: relative; display: flex; align-items: center; gap: 9px; height: var(--navHeight); padding: 0 clamp(8px, 1vw, 13px); color: var(--text); font-size: .9375rem; font-weight: 500; text-decoration: none; white-space: nowrap; transition: color .15s; }
nav a .baseIcon { color: var(--iconMuted); transition: color .15s; }
nav a:hover, nav a[aria-current], nav a:hover .baseIcon, nav a[aria-current] .baseIcon { color: var(--accentText); }
nav a::after { content: ''; position: absolute; inset: auto 0 0; height: 3px; background: var(--accent); transform: scaleX(0); transition: transform .2s; }
nav a[aria-current]::after { transform: none; }
.menuButton { display: none; }

/* Seven items do not fit with their icons on small laptops. */
@media (min-width: 1121px) and (max-width: 1339px) { nav a .baseIcon { display: none; } }
@media (max-width: 1120px) {
  .menuButton { display: grid; place-items: center; width: 44px; height: 44px; margin-left: auto; border: 1px solid var(--border); border-radius: 10px; background: var(--surface); }
  .menu { display: none; position: absolute; inset: 100% 0 auto; margin: 0; padding: 8px 20px 24px; background: var(--background); border-bottom: 1px solid var(--border); }
  .menu.open { display: grid; justify-items: start; gap: 12px; }
  nav { display: grid; width: 100%; }
  nav a { height: 48px; padding: 0; font-size: 1.0625rem; }
  nav a::after { display: none; }
}
</style>
