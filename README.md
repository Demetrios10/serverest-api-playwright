# 🧪 ServeRest API — Testes Automatizados com Playwright

![Testes de API](https://github.com/Demetrios10/serverest-api-playwright/actions/workflows/playwright.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

Projeto de portfólio com testes automatizados de **API REST** usando o cliente `request` do **Playwright**, aplicados à [ServeRest](https://serverest.dev), uma API pública que simula uma loja virtual.

## 🎯 Objetivo

Demonstrar práticas de automação de testes de API:

- Cenários **positivos e negativos** (status code, mensagens e contrato do JSON)
- **Autenticação** com token Bearer e controle de permissão (admin x usuário comum)
- **Massa de dados dinâmica**, para que os testes sejam independentes e possam rodar em paralelo
- Fluxo **E2E** de CRUD completo
- **Integração contínua** com GitHub Actions e relatório HTML
- **Regressão local no CI** em pushes e pull requests, sem depender da disponibilidade da API pública
- **Diagnóstico da API pública** diariamente às 06:00 (Brasília) e por disparo manual no GitHub Actions

## 📋 Cobertura

| Recurso | Cenários |
|---|---|
| `GET /usuarios` | Listagem, contrato dos campos, header, filtros por email e por perfil, busca por ID, ID inexistente |
| `POST /usuarios` | Cadastro válido, email duplicado, email inválido, campos obrigatórios, campos em branco, perfil inválido |
| `PUT /usuarios/{id}` | Alteração com verificação, email já em uso, criação via PUT com ID inexistente |
| `DELETE /usuarios/{id}` | Exclusão com verificação, ID inexistente |
| `POST /login` | Login válido com token Bearer, senha incorreta, email não cadastrado, campos obrigatórios |
| `/produtos` | Cadastro como admin, sem token, token inválido, usuário sem permissão (403), nome duplicado, fluxo E2E |

## 🗂️ Estrutura

```
├── .github/workflows/playwright.yml   # Pipeline de CI
├── tests/
│   ├── helpers/dados.js               # Geração de massa e funções reutilizáveis
│   ├── usuarios.spec.js
│   ├── login.spec.js
│   └── produtos.spec.js
├── playwright.config.js               # configuração padrão (API pública ou URL informada)
├── playwright.local.config.js         # inicia ServeRest local para a regressão
├── package.json
└── package-lock.json
```

## ▶️ Como executar

Pré-requisito: [Node.js](https://nodejs.org) 24, mesma versão utilizada no CI.

```bash
git clone https://github.com/Demetrios10/serverest-api-playwright.git
cd serverest-api-playwright
npm ci

npm run test:local       # recomendado: inicia e encerra a API local automaticamente
npm test                 # todos os testes contra a API pública por padrão
npm run test:usuarios    # apenas usuários
npm run test:login       # apenas login
npm run test:produtos    # apenas produtos
npm run report           # abre o relatório HTML
```

> Como são testes só de API, não é preciso instalar navegadores (`npx playwright install`).

A regressão local inicia uma instância nova do ServeRest 3.8.0 na porta `3392`. Ela usa dados descartáveis, não exige conta ou credenciais e não reaproveita uma instância já aberta. A primeira execução precisa de internet para obter o pacote pelo npm.

Os comandos `npm test` e `npm run test:usuarios` (assim como os de login e produtos) usam a demonstração pública por padrão. Essa suíte cria e altera registros de teste; não aponte para ambientes com dados reais. Para usar uma instância de teste que você já iniciou:

```bash
SERVEREST_BASE_URL=http://127.0.0.1:3000 npm test
```

No PowerShell, defina `$env:SERVEREST_BASE_URL = "http://127.0.0.1:3000"` antes de executar `npm test`.

## 🛠️ Tecnologias

- [Playwright Test](https://playwright.dev/docs/api-testing)
- JavaScript (ES Modules)
- GitHub Actions

## 👤 Autor

**Demetrios** — Analista de QA
[GitHub](https://github.com/Demetrios10)

[Guia de manutenção e qualidade](docs/GUIA-MANUTENCAO.md) — arquitetura, comandos de verificação e checklist de revisão.
