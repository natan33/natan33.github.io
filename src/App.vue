<script setup lang="ts">
import RedePontos from './components/RedePontos.vue'
import ProjetoCard from './components/ProjetoCard.vue'
import { perfil, suiteOdisseu, gruposProjetos, experiencias, formacoes, marsupio, competencias } from './data/portfolio'

const ano = new Date().getFullYear()
</script>

<template>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>

  <header class="nav">
    <a class="marca" href="#inicio" aria-label="Natã Assis — início">
      <span class="monograma" aria-hidden="true">N<span>A</span></span>
      <span class="marca-nome">Natã <strong>Assis</strong></span>
    </a>
    <nav aria-label="Seções do portfólio">
      <a href="#suite">Suíte Odisseu</a>
      <a href="#projetos">Projetos</a>
      <a href="#experiencia">Experiência</a>
      <a href="#ensino">Ensino</a>
      <a href="#competencias">Competências</a>
      <a class="nav-cta" href="#contato">Contato</a>
    </nav>
  </header>

  <main id="conteudo">
    <!-- Hero -->
    <section id="inicio" class="hero">
      <RedePontos />
      <div class="hero-conteudo">
        <div class="hero-texto">
          <p class="capsula"><span class="ponto" aria-hidden="true" /> {{ perfil.disponibilidade }}</p>
          <h1>{{ perfil.nome }} <span class="ciano">{{ perfil.sobrenome }}</span></h1>
          <p class="titulo">{{ perfil.titulo }} <span aria-hidden="true">|</span> {{ perfil.subtitulo }}</p>
          <p class="sobre">{{ perfil.sobre }}</p>
          <p class="local">{{ perfil.local }} · Backend · RPA · APIs · Agentes de IA</p>
          <div class="acoes">
            <a class="botao primario" :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a class="botao" :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a class="botao fantasma" href="#suite">Conhecer a suíte Odisseu</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Suíte Odisseu -->
    <section id="suite" class="secao">
      <p class="rotulo">Projeto em destaque</p>
      <h2>Suíte Odisseu — uma esteira de IA jurídica</h2>
      <p class="intro">
        Três projetos open source que trabalham juntos: um consulta o processo e gera petições,
        outro responde dúvidas citando leis e checklists, e o terceiro orquestra os dois —
        parando antes de qualquer ação definitiva para aprovação humana.
      </p>

      <div class="esteira" role="img" aria-label="Esteira: tarefa entra, o agente planeja, consulta o RAG e o servidor MCP, confere documentos, monta o pacote e para para aprovação humana.">
        <span>Tarefa</span><span aria-hidden="true">→</span>
        <span>Agente planeja</span><span aria-hidden="true">→</span>
        <span>RAG + MCP</span><span aria-hidden="true">→</span>
        <span>Pacote conferido</span><span aria-hidden="true">→</span>
        <span class="esteira-aprovacao">Aprovação humana</span>
      </div>

      <div class="grade tres">
        <ProjetoCard v-for="p in suiteOdisseu" :key="p.nome" :projeto="p" destaque />
      </div>
    </section>

    <!-- Outros projetos -->
    <section id="projetos" class="secao">
      <p class="rotulo">Portfólio</p>
      <h2>Outros projetos</h2>
      <div v-for="g in gruposProjetos" :key="g.grupo" class="grupo-projetos">
        <h3 class="grupo-titulo">{{ g.grupo }}</h3>
        <div class="grade dois">
          <ProjetoCard v-for="p in g.projetos" :key="p.nome" :projeto="p" />
        </div>
      </div>
    </section>

    <!-- Experiência -->
    <section id="experiencia" class="secao">
      <p class="rotulo">Trajetória</p>
      <h2>Experiência e formação</h2>
      <ol class="linha-tempo">
        <li v-for="e in experiencias" :key="e.cargo + e.organizacao" :class="{ destaque: e.destaque }">
          <p class="periodo">{{ e.periodo }}</p>
          <h3>{{ e.cargo }}</h3>
          <p class="organizacao">{{ e.organizacao }}</p>
          <p class="descricao">{{ e.descricao }}</p>
        </li>
      </ol>

      <h3 class="formacao-titulo">Formação</h3>
      <div class="grade dois formacao-grade">
        <article v-for="f in formacoes" :key="f.instituicao" class="formacao-card">
          <p class="periodo">{{ f.periodo }}</p>
          <h4>{{ f.curso }}</h4>
          <p class="organizacao">{{ f.instituicao }}</p>
          <p class="descricao">{{ f.descricao }}</p>
        </article>
      </div>
    </section>

    <!-- Ensino: Projeto Marsúpio -->
    <section id="ensino" class="secao">
      <div class="marsupio">
        <p class="rotulo">{{ marsupio.rotulo }}</p>
        <h2>{{ marsupio.titulo }}</h2>
        <p class="periodo">{{ marsupio.periodo }}</p>
        <p class="intro">{{ marsupio.intro }}</p>
        <div class="grade tres temas">
          <article v-for="tema in marsupio.temas" :key="tema.titulo" class="tema">
            <h3>{{ tema.titulo }}</h3>
            <p>{{ tema.descricao }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Competências -->
    <section id="competencias" class="secao">
      <p class="rotulo">Stack</p>
      <h2>Competências</h2>
      <div class="grade competencias-grade">
        <article v-for="grupo in competencias" :key="grupo.grupo" class="grupo">
          <h3>{{ grupo.grupo }}</h3>
          <ul>
            <li v-for="item in grupo.itens" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Contato -->
    <section id="contato" class="secao contato">
      <p class="rotulo">Vamos conversar</p>
      <h2>Disponível para projetos freelance e novas oportunidades</h2>
      <p class="intro">
        Precisa automatizar um processo, integrar sistemas ou construir uma solução de IA
        com segurança? Me chama no LinkedIn ou veja meu código no GitHub.
      </p>
      <div class="acoes centro">
        <a class="botao primario" :href="perfil.linkedin" target="_blank" rel="noopener noreferrer">Falar no LinkedIn</a>
        <a class="botao" :href="perfil.github" target="_blank" rel="noopener noreferrer">GitHub · natan33</a>
        <a class="botao" :href="perfil.github2" target="_blank" rel="noopener noreferrer">GitHub · natanassis</a>
        <a class="botao" href="mailto:srassis2014@gmail.com">E-mail</a>
        <a class="botao" href="/curriculo.pdf" download>Baixar currículo</a>
      </div>
    </section>
  </main>

  <footer>
    <p>© {{ ano }} Natã Assis · Salvador-BA · Feito com Vue 3 + TypeScript · <a :href="perfil.github" target="_blank" rel="noopener noreferrer">github.com/natan33</a> · <a :href="perfil.github2" target="_blank" rel="noopener noreferrer">github.com/natanassis</a></p>
  </footer>
</template>

<style scoped>
.pular {
  position: absolute; left: -9999px; top: 0; z-index: 20;
  background: var(--ciano); color: #04222b; padding: .7rem 1rem; font-weight: 700;
}
.pular:focus { left: 1rem; top: 1rem; }

/* Navegação: material translúcido discreto (inspiração Liquid Glass) */
.nav {
  position: sticky; top: 0; z-index: 10;
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
  padding: .55rem clamp(1rem, 4vw, 2.5rem);
  background: rgba(4, 18, 43, 0.72);
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  border-bottom: 1px solid var(--borda);
}
.marca { display: inline-flex; align-items: center; gap: .65rem; color: var(--texto); text-decoration: none; min-height: 44px; }
.monograma {
  display: inline-grid; place-items: center; width: 38px; height: 38px; border-radius: 11px;
  background: linear-gradient(140deg, #071c42, var(--azul)); border: 1px solid rgba(34,211,238,.45);
  font-weight: 800; font-size: .95rem;
}
.monograma span { color: var(--ciano); }
.marca-nome strong { color: var(--ciano); }
.nav nav { display: flex; align-items: center; gap: .25rem; flex-wrap: wrap; justify-content: flex-end; }
.nav nav a {
  color: var(--secundario); text-decoration: none; font-size: .98rem; font-weight: 600;
  padding: .65rem .8rem; border-radius: 999px; min-height: 44px; display: inline-flex; align-items: center;
}
.nav nav a:hover { color: var(--texto); background: rgba(34, 211, 238, 0.12); }
.nav nav a.nav-cta { color: #04222b; background: var(--ciano); padding-inline: 1.1rem; }
.nav nav a.nav-cta:hover { background: var(--ciano-claro); color: #04222b; }

/* Hero */
.hero { position: relative; overflow: hidden; }
.hero-conteudo {
  position: relative; max-width: var(--largura); margin: 0 auto;
  padding: clamp(3.5rem, 10vw, 7.5rem) clamp(1.25rem, 4vw, 2.5rem);
}
.hero-texto { max-width: 54rem; }
.capsula {
  display: inline-flex; align-items: center; gap: .55rem; margin: 0 0 1.4rem;
  border: 1.5px solid var(--ciano); color: var(--ciano-claro); border-radius: 999px;
  padding: .5rem 1.05rem; font-weight: 700; font-size: .95rem;
  background: rgba(34, 211, 238, 0.08);
}
.capsula .ponto { width: 9px; height: 9px; border-radius: 50%; background: var(--ciano); box-shadow: 0 0 12px var(--ciano); }
h1 { font-size: clamp(2.6rem, 7vw, 4.4rem); line-height: 1.05; letter-spacing: -0.02em; margin: 0 0 .8rem; font-weight: 800; }
.ciano { color: var(--ciano); }
.titulo { font-size: clamp(1.15rem, 2.6vw, 1.45rem); font-weight: 650; margin: 0 0 1.1rem; }
.sobre { color: var(--secundario); font-size: 1.08rem; line-height: 1.7; max-width: 44rem; margin: 0 0 1rem; }
.local { color: var(--ciano-claro); font-weight: 600; margin: 0 0 1.8rem; }
.acoes { display: flex; flex-wrap: wrap; gap: .8rem; }
.acoes.centro { justify-content: center; }
.botao {
  display: inline-flex; align-items: center; justify-content: center; min-height: 48px;
  padding: .8rem 1.5rem; border-radius: 999px; font-weight: 700; text-decoration: none;
  color: var(--texto); border: 1.5px solid rgba(148, 197, 255, 0.45);
  background: rgba(13, 34, 74, 0.55); backdrop-filter: blur(10px);
  transition: transform .2s ease, background .2s ease, border-color .2s ease;
}
.botao:hover { transform: translateY(-2px); border-color: var(--ciano); }
.botao.primario { background: var(--ciano); border-color: var(--ciano); color: #04222b; }
.botao.primario:hover { background: var(--ciano-claro); }
.botao.fantasma { border-color: transparent; background: transparent; color: var(--ciano); }
/* Seções */
.secao { max-width: var(--largura); margin: 0 auto; padding: clamp(3rem, 8vw, 5.5rem) clamp(1.25rem, 4vw, 2.5rem) 0; scroll-margin-top: 84px; }
.rotulo { color: var(--ciano); font-weight: 750; letter-spacing: .08em; text-transform: uppercase; font-size: .85rem; margin: 0 0 .6rem; }
h2 { font-size: clamp(1.9rem, 4.5vw, 2.7rem); letter-spacing: -0.02em; line-height: 1.15; margin: 0 0 1rem; font-weight: 800; }
.intro { color: var(--secundario); font-size: 1.08rem; line-height: 1.7; max-width: 46rem; margin: 0 0 2rem; }
.grade { display: grid; gap: 1.25rem; }
.grade > * { min-width: 0; }
.grade.tres { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grade.dois { grid-template-columns: repeat(2, minmax(0, 1fr)); }

.esteira {
  display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; margin: 0 0 2rem;
  padding: 1rem 1.25rem; border-radius: var(--raio);
  background: rgba(13, 34, 74, 0.5); border: 1px solid var(--borda); backdrop-filter: blur(12px);
  font-weight: 650;
}
.esteira span:nth-child(even) { color: var(--ciano); }
.esteira-aprovacao { color: var(--ciano-claro); border: 1.5px solid var(--ciano); border-radius: 999px; padding: .3rem .9rem; }

/* Experiência */
.linha-tempo { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
.linha-tempo li {
  min-width: 0; overflow-wrap: break-word;
  background: var(--superficie); border: 1px solid var(--borda); border-radius: var(--raio);
  padding: 1.5rem; backdrop-filter: blur(12px);
}
.linha-tempo li.destaque { border-color: rgba(34,211,238,.5); background: linear-gradient(160deg, rgba(11,59,143,.35), var(--superficie) 55%); }
.periodo { color: var(--ciano); font-weight: 700; font-size: .92rem; margin: 0 0 .4rem; }
.linha-tempo h3 { margin: 0; font-size: 1.3rem; }
.organizacao { color: var(--ciano-claro); font-weight: 650; margin: .25rem 0 .7rem; }
.descricao { color: var(--secundario); line-height: 1.65; margin: 0; }

/* Formação: um card por instituição, sem empilhar conteúdo */
.formacao-titulo { font-size: 1.45rem; margin: 2.5rem 0 1.1rem; letter-spacing: -0.01em; }
.formacao-card {
  min-width: 0; overflow-wrap: break-word;
  background: var(--superficie); border: 1px solid var(--borda); border-radius: var(--raio);
  padding: 1.5rem; backdrop-filter: blur(12px);
}
.formacao-card h4 { margin: 0; font-size: 1.22rem; line-height: 1.35; }

/* Ensino: Projeto Marsúpio */
.marsupio {
  border: 1px solid rgba(34,211,238,.45); border-radius: calc(var(--raio) + 6px);
  padding: clamp(1.5rem, 4vw, 2.5rem);
  background: linear-gradient(155deg, rgba(11,59,143,.42), rgba(13,34,74,.55) 55%, var(--superficie));
  backdrop-filter: blur(12px);
}
.marsupio h2 { margin-bottom: .4rem; }
.marsupio .periodo { margin-bottom: 1rem; }
.marsupio .intro { margin-bottom: 1.75rem; }
.temas { gap: 1rem; }
.tema {
  background: rgba(4, 18, 43, 0.45); border: 1px solid var(--borda);
  border-radius: var(--raio); padding: 1.25rem;
}
.tema h3 { margin: 0 0 .5rem; font-size: 1.08rem; color: var(--ciano-claro); }
.tema p { margin: 0; color: var(--secundario); line-height: 1.6; }

/* Competências */
.competencias-grade { grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); }
.grupo { background: var(--superficie); border: 1px solid var(--borda); border-radius: var(--raio); padding: 1.5rem; backdrop-filter: blur(12px); }
.grupo h3 { margin: 0 0 1rem; font-size: 1.15rem; }
.grupo ul { list-style: none; display: flex; flex-wrap: wrap; gap: .5rem; padding: 0; margin: 0; }
.grupo li { border: 1px solid rgba(34,211,238,.35); color: var(--ciano-claro); border-radius: 999px; padding: .35rem .85rem; font-size: .93rem; font-weight: 600; }

.grupo-projetos { margin-top: 2.2rem; }
.grupo-titulo { font-size: 1.25rem; margin: 0 0 1rem; color: var(--ciano-claro, #7dd3fc); }
footer a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.contato { text-align: center; padding-bottom: clamp(3.5rem, 8vw, 6rem); }
.contato .intro { margin-inline: auto; }

footer { border-top: 1px solid var(--borda); padding: 1.6rem 1.25rem 2.2rem; text-align: center; color: var(--secundario); font-size: .95rem; }
footer p { margin: 0; }

@media (max-width: 900px) {
  .grade.tres { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 640px) {
  .grade.dois { grid-template-columns: minmax(0, 1fr); }
  .linha-tempo li, .formacao-card, .grupo, .tema { padding: 1.2rem; }
  .marca-nome { display: none; }
  .nav nav a { padding-inline: .55rem; font-size: .93rem; }
}
</style>
