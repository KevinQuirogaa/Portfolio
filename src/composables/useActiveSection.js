import { onBeforeUnmount, onMounted, ref } from 'vue'

// Returns the id of the section currently being read, for highlighting it in the menu.
export function useActiveSection(ids) {
  const activeId = ref(ids[0])
  let isScheduled = false

  const update = () => {
    isScheduled = false
    const { scrollHeight } = document.documentElement
    const isAtBottom = window.innerHeight + window.scrollY >= scrollHeight - 4
    const readingLine = window.innerHeight * 0.35

    const sections = ids
      .map((id) => ({ id, top: document.getElementById(id).getBoundingClientRect().top }))
      .sort((a, b) => a.top - b.top)
    const passed = sections.filter(({ top }) => top <= readingLine)
    // At the bottom several sections share the screen: prefer the one chosen in the menu.
    const chosen = sections.find(({ id, top }) => `#${id}` === window.location.hash && top >= 0)
    const current = isAtBottom ? chosen || sections[sections.length - 1] : passed[passed.length - 1]
    activeId.value = current ? current.id : sections[0].id
  }

  const onScroll = () => {
    if (isScheduled) return
    isScheduled = true
    requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('hashchange', onScroll)
  })

  return activeId
}
