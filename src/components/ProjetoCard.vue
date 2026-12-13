<script setup lang="ts">
import type { Projeto } from '../data/portfolio'
defineProps<{ projeto: Projeto; destaque?: boolean }>()
</script>

<template>
  <article class="card" :class="{ destaque }">
    <p v-if="projeto.papel" class="papel">{{ projeto.papel }}</p>
    <h3>{{ projeto.nome }}</h3>
    <p class="descricao">{{ projeto.descricao }}</p>
    <p class="detalhe">{{ projeto.detalhe }}</p>
    <ul class="stack" aria-label="Tecnologias">
      <li v-for="item in projeto.stack" :key="item">{{ item }}</li>
    </ul>
    <a v-if="projeto.url" class="link" :href="projeto.url" target="_blank" rel="noopener noreferrer">
      {{ projeto.rotuloUrl ?? 'Ver projeto' }} <span aria-hidden="true">↗</span>
    </a>
  </article>
</template>

<style scoped>
.card {
  background: var(--superficie);
  border: 1px solid var(--borda);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex; flex-direction: column; gap: .65rem;
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
}
.card:hover {
  transform: translateY(-4px);
  border-color: rgba(34, 211, 238, .55);
  box-shadow: 0 16px 40px rgba(2, 10, 30, .45);
}
.destaque { background: linear-gradient(160deg, rgba(11,59,143,.35), var(--superficie) 55%); }
.papel { color: var(--ciano); font-size: .82rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin: 0; }
h3 { margin: 0; font-size: 1.3rem; color: var(--texto); }
.descricao { margin: 0; color: var(--texto); line-height: 1.6; }
.detalhe { margin: 0; color: var(--secundario); line-height: 1.6; font-size: .95rem; }
.stack { list-style: none; display: flex; flex-wrap: wrap; gap: .45rem; padding: 0; margin: .35rem 0 0; }
.stack li {
  font-size: .8rem; color: var(--ciano-claro);
  border: 1px solid rgba(34,211,238,.35); border-radius: 999px; padding: .18rem .6rem;
}
.link { margin-top: auto; padding-top: .5rem; color: var(--ciano); font-weight: 700; text-decoration: none; }
.link:hover { text-decoration: underline; }
@media (prefers-reduced-motion: reduce) { .card { transition: none; } .card:hover { transform: none; } }
</style>
