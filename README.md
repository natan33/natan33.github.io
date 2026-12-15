# Portfólio — Natã Assis

Portfólio pessoal de **Natã Assis**, desenvolvedor Python pleno (backend, RPA, integração de APIs e agentes de IA), em Salvador-BA e disponível para projetos freelance.

Feito em **Vue 3 + TypeScript + Vite**, site estático, sem framework de UI — CSS próprio, responsivo e acessível.

## Identidade visual

As cores vêm do banner do LinkedIn de Natã: fundo azul-marinho profundo com degradê para azul luminoso, rede de pontos e linhas em ciano, texto branco, sobrenome em ciano vivo e a cápsula “Disponível para projetos freelance”.

| Uso | Cor |
| --- | --- |
| Fundo marinho | `#04122b` |
| Marinho secundário | `#071c42` |
| Azul luminoso | `#0b3b8f` |
| Ciano vivo (destaque) | `#22d3ee` |
| Ciano claro | `#a5f3fc` |
| Texto secundário | `#b8cbe8` |

Contraste verificado (WCAG AA, mínimo 4,5:1): branco/marinho 18,6:1 · secundário/marinho 11,3:1 · ciano/marinho 10,3:1 · botão primário 9,2:1.

### Referências de design

O acabamento segue princípios das [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) — hierarquia visual clara, escala tipográfica consistente, espaçamento generoso, materiais translúcidos discretos na navegação e nos cards, alvos de toque de pelo menos 44px, foco visível, contraste AA e movimento discreto com `prefers-reduced-motion`. A revisão foi apoiada pela skill aberta [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) (MIT), usada só como referência de leitura; nenhum código dela foi copiado e nenhum texto das HIG é reproduzido aqui.

## Rodar localmente

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # type-check + build de produção em dist/
npm run preview    # prévia do build
```

## Publicar no GitHub Pages

O destino pensado é o repositório **`natan33.github.io`**, que publica na raiz (`base: '/'` em `vite.config.ts`). Se o repositório tiver outro nome (ex.: `portfolio`), ajuste para `base: '/portfolio/'`.

1. Crie o repositório público `natan33.github.io` (vazio, sem README).
2. Suba este projeto para a branch `main`.
3. Em **Settings → Pages → Build and deployment**, escolha **Source: GitHub Actions**. ⚠️ Não use "Deploy from a branch": nesse modo o Pages publica o `index.html` fonte da raiz (que só referencia `/src/main.ts`), o navegador não executa TypeScript/Vue e o site fica **em branco**, mesmo com o workflow `deploy-pages` passando — o job `pages-build-deployment` sobrescreve o deploy. Se esse job aparecer nas Actions, a fonte ainda está na branch.
4. O workflow `.github/workflows/deploy.yml` builda (`npm ci` + `npm run build`, vite-ssg) e publica `dist/` a cada push na `main`. (Se ele não subir junto pelo app/conector, adicione o arquivo manualmente pela web do GitHub.)
5. O site fica em https://natan33.github.io/

## Estrutura

```
src/
  data/portfolio.ts        conteúdo (perfil, projetos, experiência, competências)
  components/
    RedePontos.vue         rede de pontos/linhas em canvas (respeita reduced-motion)
    ProjetoCard.vue        card de projeto com hover discreto
  App.vue                  seções: hero, suíte Odisseu, projetos, experiência, competências, contato
  style.css                tokens de cor/tipografia e base acessível
public/favicon.svg         monograma NA marinho/ciano
```

## Conteúdo

- **Suíte Odisseu**: [odisseu-jud-mcp](https://github.com/natan33/odisseu-jud-mcp) · [odisseu-rag](https://github.com/natan33/odisseu-rag) · [odisseu-agente](https://github.com/natan33/odisseu-agente-)
- **Outros projetos**: Studio Fun, selenium-gourmet, Social Quentinhas e este portfólio.
- **Contato**: [LinkedIn](https://www.linkedin.com/in/nataassis) · [GitHub](https://github.com/natan33)
