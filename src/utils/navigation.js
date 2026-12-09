export const SECTIONS = ['inicio', 'projetos', 'experiencia', 'sobre', 'habilidades', 'formacao', 'contato']

function detectBase() {
  const path = window.location.pathname
  const last = path.split('/').pop()
  if (SECTIONS.includes(last)) return path.slice(0, -last.length)
  return path.replace(/[^/]*$/, '')
}

const BASE = detectBase()

export function sectionFromUrl() {
  const last = window.location.pathname.split('/').pop()
  return SECTIONS.includes(last) ? last : null
}

export function sectionHref(id) {
  return id === 'inicio' ? BASE : BASE + id
}

export function scrollToSection(id, smooth = true) {
  const el = document.getElementById(id)
  if (!el) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: smooth && !reduceMotion ? 'smooth' : 'auto', block: 'start' })
}

export function goToSection(event, id) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  scrollToSection(id)
  const href = sectionHref(id)
  if (window.location.pathname !== href) window.history.pushState({ section: id }, '', href)
}
