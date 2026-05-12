QA Challenge - UI & API Testing

Projeto de automação de testes desenvolvido para validação de uma aplicação web de e-commerce e APIs REST utilizando Playwright + TypeScript.

📌 Objetivo

Este projeto tem como objetivo validar funcionalidades críticas de:

Interface Web (UI Testing)
APIs REST (API Testing)
Acessibilidade
Responsividade
Segurança
Performance

🛠 Tecnologias Utilizadas:

Playwright
TypeScript
Visual Studio Code
Node.js
Postman

📂 Estrutura do Projeto
qa-challenge-ui-api-testing/
│
├── docs/
│   ├── api-test-plan.md
│   ├── bug-report.md
│   ├── improvements.md
│   ├── risk-analysis.md
│   ├── test-results.md
│   └── ui-test-plan.md
│
├── postman/
│   ├── environment.json
│   └── Restful-Booker-Collection.json
│
├── tests/
│   ├── api/
│   │   ├── auth.spec.ts
│   │   ├── booking-crud.spec.ts
│   │   ├── performance.spec.ts
│   │   ├── security.spec.ts
│   │   └── validation.spec.ts
│   │
│   └── ui/
│       ├── accessibility.spec.ts
│       ├── cart.spec.ts
│       ├── checkout.spec.ts
│       ├── login.spec.ts
│       ├── logout.spec.ts
│       ├── navigation.spec.ts
│       ├── products.spec.ts
│       └── responsive.spec.ts
│
├── playwright.config.ts
├── .gitignore
└── README.md

🚀 Como Executar o Projeto:

1️⃣ Clonar o repositório
git clone <URL_DO_REPOSITORIO>

2️⃣ Instalar dependências
npm install

3️⃣ Instalar navegadores do Playwright
npx playwright install

▶️ Executando os Testes
Executar todos os testes
npx playwright test

Executar apenas testes UI
npx playwright test tests/ui

Executar apenas testes API
npx playwright test tests/api

✅ Cobertura dos Testes

🔹 UI Testing:

Login com usuários válidos e inválidos
Navegação entre páginas
Ordenação e filtragem de produtos
Fluxo completo de compra
Remoção de itens do carrinho
Logout
Responsividade
Acessibilidade

🔹 API Testing:

Autenticação
CRUD de reservas
Validações de payload
Testes de segurança
Testes de performance

📄 Documentação

A pasta docs/ contém:

Arquivo	Descrição
ui-test-plan.md	Plano de testes UI
api-test-plan.md	Plano de testes API
bug-report.md	Relatório de bugs encontrados
improvements.md	Sugestões de melhoria
risk-analysis.md	Análise de riscos
test-results.md	Evidências e resultados

📬 Postman

A pasta postman/ contém:

Collection da API
Environment configurado

Importe os arquivos no Postman para executar os testes manualmente.

📊 Resultados

✔️ Testes UI executados com sucesso
✔️ Testes API executados com sucesso
✔️ Estrutura organizada seguindo boas práticas
✔️ Projeto preparado para CI/CD

💡 Melhorias Futuras
Integração com GitHub Actions
Geração automática de relatórios
Integração com Allure Reports
Testes cross-browser
Pipeline CI/CD completo

👩‍💻 Autor

Desenvolvido por Leticya Danielly para desafio técnico de QA.
