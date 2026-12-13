<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Rede de pontos/linhas em ciano, inspirada no banner do LinkedIn.
// Canvas leve, respeita prefers-reduced-motion e pausa fora da tela.
const canvas = ref<HTMLCanvasElement | null>(null)
let raf = 0
let observador: IntersectionObserver | null = null

interface Ponto { x: number; y: number; vx: number; vy: number; r: number }

onMounted(() => {
  const el = canvas.value
  if (!el) return
  const ctx = el.getContext('2d')
  if (!ctx) return
  const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let pontos: Ponto[] = []
  let visivel = true

  const dimensionar = () => {
    const pai = el.parentElement
    if (!pai) return
    el.width = pai.clientWidth
    el.height = pai.clientHeight
    const total = Math.min(70, Math.floor((el.width * el.height) / 22000))
    pontos = Array.from({ length: total }, () => ({
      x: Math.random() * el.width,
      y: Math.random() * el.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1 + Math.random() * 1.8,
    }))
  }

  const desenhar = () => {
    ctx.clearRect(0, 0, el.width, el.height)
    for (const p of pontos) {
      if (!reduzido) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > el.width) p.vx *= -1
        if (p.y < 0 || p.y > el.height) p.vy *= -1
      }
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(34, 211, 238, 0.75)'
      ctx.fill()
    }
    for (let i = 0; i < pontos.length; i++) {
      for (let j = i + 1; j < pontos.length; j++) {
        const a = pontos[i], b = pontos[j]
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < 130) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.22 * (1 - d / 130)})`
          ctx.stroke()
        }
      }
    }
    if (!reduzido && visivel) raf = requestAnimationFrame(desenhar)
  }

  dimensionar()
  desenhar()
  window.addEventListener('resize', dimensionar)
  observador = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting
    if (visivel && !reduzido) { cancelAnimationFrame(raf); raf = requestAnimationFrame(desenhar) }
  })
  observador.observe(el)
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', dimensionar)
    observador?.disconnect()
  })
})
</script>

<template>
  <canvas ref="canvas" class="rede" aria-hidden="true" />
</template>

<style scoped>
.rede { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>
