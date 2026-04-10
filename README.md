# 🧪 React MSW Testing Workshop

Um projeto de imersão focado em testar aplicações React modernas de forma invisível e robusta, aplicando o **Mock Service Worker (MSW)**, **Vitest** e a **React Testing Library**.

Este repositório serve como um laboratório completo para simular cenários da "vida real", desde componentes visuais assíncronos até testagem de funções lógicas que comunicam com o backend.

## 🛠️ Stack Tecnológica
- **[React 18](https://react.dev/)** + **[TypeScript](https://www.typescriptlang.org/)**
- **[Vitest](https://vitest.dev/)** — O Test Runner super rápido e moderno.
- **[React Testing Library](https://testing-library.com/)** — Para testes comportamentais da DOM focados em acessibilidade (RTL).
- **[MSW v2](https://mswjs.io/)** — Mock Service Worker para interceptação limpa de requisições à API.

## 🧠 Conceitos e Padrões Aplicados

Durante o desenvolvimento, abordamos as melhores práticas avançadas:

- **TDD (Test Driven Development):** Os testes conduzem o design do software. A lógica e UI foram construídas apenas após a falha do teste esperado.
- **Isolamento de Estado (Clean Slate):** Configuração no `vitest.setup.ts` para resetar não só os *handlers* do banco de dados na RAM local gerado no `handlers.ts`, impedindo os clássicos *Memory Leaks* e "Falsos Positivos".
- **Teste Reativo de Custom Hooks:** Uso extensivo de `renderHook`, envolto de `waitFor` e `act()`, cobrindo estados difíceis de rastrear em componentes isolados sem interface como o `useProducts`. 
- **Mocking Isolado vs Global:** Uso de um `handlers.ts` global para o  "Caminho Feliz" vs injeção local de simulação de queda de conectividade com `server.use(errorHandlers)`.

## 📁 Estrutura de Testes

```text
src/
├── mocks/
│   ├── handlers.ts                   # Rotas MSW (Mock DB + Mocks de Erro HTTP 400/500)
│   ├── server.ts                     # Servidor Node (Vitest)
│   └── browser.ts                    # Service Worker pro ambiente de Dev Local
├── components/
│   ├── ProductList/
│   │   └── ProductList.test.tsx      # Teste RTL End-to-End (Filtro e Listagem)
│   └── ProductForm/
│       └── ProductForm.test.tsx      # TDD de Validação Nativa de DOM e UX de formulário
├── hooks/
│   └── useProducts.test.ts           # Testes puros de estado de React sem interface gráfica
└── services/
    └── productService.test.ts        # Testes de unidade (Vanilla JS) do Serviço contra a API
```

## 🚀 Como iniciar e testar

Para usar este projeto na sua máquina local:

```bash
# Instale as dependências
yarn install

# Rodar a aplicação em modo de desenvolvimento
yarn dev

# Rodar os testes no terminal
yarn test

# Rodar os testes na dashboard interativa no modo relógio (watch)
yarn test:ui

# Gerar o relatório de cobertura de código
yarn test:coverage
```

✨ *Este código foi finalizado em um programa interativo de treinamento para aprendizado avançado.*
