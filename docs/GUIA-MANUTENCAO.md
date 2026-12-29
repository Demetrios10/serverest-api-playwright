# Guia de manutenção e qualidade

## Responsabilidades e arquitetura

`tests/helpers/massa.js` gera dados exclusivos sem dependência de rede; `tests/helpers/dados.js` concentra operações auxiliares HTTP e reexporta a massa; `tests/*.spec.js` valida recursos REST. `quality_tests/` roda com o test runner nativo do Node.

## Verificação antes de enviar alterações

Execute na raiz do projeto, em um ambiente isolado. Consulte o README para a instalação e a suíte completa.

```bash
npm ci
npm run test:unit
npm run test:local
```

A execução rápida não substitui os testes de integração/E2E definidos nos workflows. Confira o resultado e os artefatos da revisão no GitHub Actions.

## Riscos específicos

O ambiente público é compartilhado. Prefira o serviço local no CI de PR, crie dados únicos, limpe apenas registros criados pelo próprio teste e não registre tokens de autenticação.

## Checklist de revisão

- [ ] Nomes claros e funções com uma responsabilidade; preservar contratos públicos e a arquitetura existente.
- [ ] Cobrir o comportamento alterado com testes determinísticos, incluindo caso negativo ou de fronteira quando aplicável.
- [ ] Evitar código duplicado, dependências desnecessárias e dados sensíveis em código, logs ou relatórios.
- [ ] Atualizar configuração/documentação quando a execução mudar; preservar evidências históricas.
- [ ] Revisar o diff e verificar todos os checks aplicáveis antes do merge. Não tratar validação parcial como aprovação da suíte completa.
