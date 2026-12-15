# Rapha.QA — Portfolio de QA

Portfolio profissional de **Raphael Castilho**, focado em **Analista de QA**, testes funcionais, API Testing e base em Playwright aplicada em projeto próprio.

O objetivo deste repositório é demonstrar um fluxo simples e verificável:

1. O portfólio é o produto sob teste.
2. A página inicial apresenta um exemplo de Playwright que verifica a troca de idioma e a seleção do currículo em navegador real.

Site estático, bilíngue (PT-BR / EN-US) e compatível com GitHub Pages.

## Acesso

> **[Ver online](https://raphacastilho.github.io/Portfolio_QA)**

## O que o projeto demonstra

- Posicionamento profissional para QA, sem exagerar experiência.
- Portfolio bilíngue com troca PT-BR / EN-US em tempo real.
- Links de CV por idioma, GitHub, LinkedIn e canais de contato.
- Playwright em navegador real, cobrindo navegação, troca de idioma, links de CV, responsividade e acessibilidade básica.
- Exemplo de Playwright na Home, com link para o código do teste.
- CI com GitHub Actions para rodar testes unitários e E2E em push/PR.
- Desenvolvido com apoio de IA para gerar e revisar código. As decisões, a revisão e a validação técnica são minhas.

## Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

- **Base:** HTML, CSS e JavaScript puro
- **Testes:** Node.js `node:test` + Playwright
- **Automação:** Playwright E2E, execução desktop/mobile
- **Publicação:** GitHub Pages
- **CI:** GitHub Actions
- **UI:** fontes self-hosted, Boxicons local e SVG inline

## Estrutura

```text
Portfolio_QA/
├── index.html                    # Home, fallback PT-BR e hooks usados pelo script
├── style.css                     # Sistema visual do Portfolio e componentes
├── script.js                     # Conteúdo bilíngue, tema, filtros, projetos e evidências
├── qa-lab/
│   └── results/latest.json       # Resumo técnico da última execução Playwright
├── src/
│   ├── cv/                       # CVs publicados em HTML e PDF
│   ├── img/                      # Imagens, bandeiras e favicons
│   └── vendor/                   # Fontes e ícones locais
├── tests/
│   ├── *.test.mjs                # Testes estáticos com Node.js
│   └── e2e/*.spec.js             # Testes Playwright
├── tools/
│   └── update-qa-lab-summary.mjs # Gera latest.json a partir do JSON do Playwright
└── .github/workflows/
    └── portfolio-quality.yml     # Pipeline de qualidade
```

## Currículos

| Idioma | PDF | HTML |
| --- | --- | --- |
| PT-BR | `src/cv/DEV_Rapha_CV_PT.pdf` | `src/cv/DEV_Rapha_CV_PT.html` |
| EN-US | `src/cv/DEV_Rapha_CV_EN.pdf` | `src/cv/DEV_Rapha_CV_EN.html` |

Os caminhos são relativos e case-sensitive, o que é importante para GitHub Pages.

## Como rodar localmente

```bash
npm install
npm run serve
```

Depois abra:

```text
http://127.0.0.1:3000/
```

O servidor local permite navegar pelo portfólio e executar os testes do projeto.

## Como testar

```bash
npm test          # testes estáticos: estrutura, assets, CVs e posicionamento
npm run test:e2e  # testes Playwright em Chromium desktop e mobile
npm run qa:run    # roda E2E e atualiza qa-lab/results/latest.json
```

O workflow `.github/workflows/portfolio-quality.yml` executa os testes no GitHub Actions e publica os relatórios como artifacts. O arquivo `qa-lab/results/latest.json` precisa ser regenerado e commitado quando a suíte Playwright mudar, porque o CI não commita resultados automaticamente.

## Cobertura atual

A suíte cobre:

- Home do Portfolio e seções principais.
- Links de GitHub, LinkedIn e CV.
- Troca de idioma PT-BR / EN-US.
- Carregamento de imagens locais.
- Ausência de overflow horizontal em mobile, tablet e desktop.
- Acessibilidade básica: idioma da página, um h1 e navegação nomeada.

## Manutenção

Para editar textos bilíngues, regenerar PDFs de CV, entender os testes e seguir o fluxo seguro de alteração, veja [docs/maintenance.md](docs/maintenance.md).

## Contato

- LinkedIn: [linkedin.com/in/raphael-castilho](https://www.linkedin.com/in/raphael-castilho/)
- GitHub: [github.com/RaphaCastilho](https://github.com/RaphaCastilho)
- Email: castilho_raphael@hotmail.com
