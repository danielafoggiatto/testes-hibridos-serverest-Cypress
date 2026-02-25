# Testes Híbridos com Cypress - ServeRest API

🎯 **Projeto focado em Testes Híbridos (API + UI)** - Validação completa de fluxos end-to-end integrando camada de API e interface web.

## 🤝 O que são Testes Híbridos?

Testes híbridos combinam validação de **API** e **Interface de Usuário** em um mesmo teste. Isso permite:

✅ **Validar dados** que vêm da API aparecem corretamente na UI  
✅ **Testar fluxos completos** de forma realista (cadastro → login → navegação)  
✅ **Detectar problemas** de integração entre back e front  
✅ **Garantir confiabilidade** de dados em toda a cadeia

### Exemplo de Teste Híbrido:

```javascript
// 1. Cadastra usuário via API
cy.request('POST', '/usuarios', { email: 'teste@test.com', ... })

// 2. Tenta fazer login na UI com esses dados
cy.visit('/login')
cy.get('input[type="email"]').type('teste@test.com')

// 3. Valida que está autenticado
cy.url().should('not.include', '/login')
```

## 📋 Estrutura do Projeto 

```
testes-hibridos-FakeStore-API/
├── cypress/
│   ├── e2e/
│   │   ├── api/
│   │   │   └── products.cy.js              # Testes isolados de API
│   │   ├── ui/
│   │   │   └── home.cy.js                  # Testes isolados de UI
│   │   └── hybrid/ ⭐ FOCO PRINCIPAL
│   │       └── api-ui-integration.cy.js    # Testes Híbridos (API + UI)
│   ├── support/
│   │   ├── e2e.js                         # Configuração de testes
│   │   └── commands.js                    # Comandos customizados
│   └── fixtures/                          # Dados de teste
├── cypress.config.js                      # Configuração do Cypress
├── package.json                           # Dependências do projeto
└── README.md                              # Este arquivo
```

## 🚀 Como Usar

### 1. Instalação

```bash
npm install
```

### 2. Executar Testes

**⭐ Testes Híbridos (RECOMENDADO - Foco Principal):**

```bash
npm run test:hybrid
```

**Testes de API (suporte):**

```bash
npm run test:api
```

**Testes de UI (suporte):**

```bash
npm run test:ui
```

**Todos os testes:**

```bash
npm test
```

**Interface interativa do Cypress:**

```bash
npm run cypress:open
```

## 🧪 Tipos de Testes do Projeto

### 🔗 **Testes Híbridos** (API + UI) - FOCO PRINCIPAL ⭐

Arquivo: `cypress/e2e/hybrid/api-ui-integration.cy.js`

| Teste                           | Descrição                                                                 |
| ------------------------------- | ------------------------------------------------------------------------- |
| Produtos da API aparecem        | Valida que dados da API existem e estão acessíveis                        |
| Login com credenciais inválidas | Testa validação de erro na API e exibição na UI                           |
| **Cadastro E2E**                | 1️⃣ Cadastra usuário via API → 2️⃣ Faz login na UI → 3️⃣ Valida autenticação |
| Fluxo de navegação              | Carrega home e login, validando estrutura básica                          |
| Integridade de dados            | Valida que produtos têm campos obrigatórios na API                        |

### 📡 **Testes de API** (Suporte)

Arquivo: `cypress/e2e/api/products.cy.js`

- GET /produtos - Lista com validação de status 200
- Estrutura de produtos - Validação de campos obrigatórios
- Tipos de dados - Int, String, Number, etc
- GET /produtos/:\_id - Acesso a produto específico
- POST /usuarios - Cadastro de novo usuário
- POST /login - Validação de login com erro 401
- GET /carrinhos - Lista de carrinhos

### 🎨 **Testes de UI** (Suporte)

Arquivo: `cypress/e2e/ui/home.cy.js`

- Carregamento de página de login
- Campos de email e senha visíveis
- Responsividade (mobile, tablet, desktop)
- Navegação básica

## 📡 Endpoints Testados

**Base URL API:** `https://serverest.dev`  
**Base URL UI:** `https://front.serverest.dev`

| Endpoint         | Método | Descrição               |
| ---------------- | ------ | ----------------------- |
| `/produtos`      | GET    | Lista todos os produtos |
| `/produtos/:_id` | GET    | Produto específico      |
| `/usuarios`      | POST   | Criar novo usuário      |
| `/login`         | POST   | Autenticar usuário      |
| `/carrinhos`     | GET    | Listar carrinhos        |

## 📊 Resultados Esperados

### ✅ Testes Híbridos

```
9 testes no total
✓ 8+ passando
✗ Possível 1 falha em validações de UI dinâmicas
```

### ✅ Testes de API

```
7 testes
✓ 7 passando
```

### ✅ Testes de UI

```
6 testes
✓ Depende da disponibilidade do site
```

## 🎯 Casos de Teste Principais (Híbridos)

### 1️⃣ Validação de Dados API → UI

```
API: GET /produtos
     ↓
UI: Verifica se produtos aparecem visíveis
```

### 2️⃣ Fluxo de Cadastro E2E

```
API: POST /usuarios (cria novo usuário)
     ↓
UI: /login (tenta fazer login)
     ↓
Validação: URL não contém "/login" (sucesso)
```

### 3️⃣ Validação de Erro

```
API: POST /login (credenciais inválidas)
     ↓
UI: Tenta login com mesmos dados
     ↓
Validação: Permanece na página de login ou mostra erro
```

### 4️⃣ Integridade de Dados

```
API: GET /produtos
     ↓
Validação: Todos os campos obrigatórios presentes (_id, nome, preco)
           Tipos corretos (string, number, etc)
           Valores válidos (preco > 0)
```

## 🔧 Configuração (cypress.config.js)

```javascript
baseUrl: "https://front.serverest.dev"; // URL da UI
apiUrl: "https://serverest.dev"; // URL da API
defaultCommandTimeout: 15000; // Espera por elementos
requestTimeout: 15000; // Timeout de requisições
pageLoadTimeout: 30000; // Carregamento de página
```

## 🐛 Troubleshooting

| Problema                | Solução                                                   |
| ----------------------- | --------------------------------------------------------- |
| API não responde        | Verifique `https://serverest.dev` está online             |
| Testes de UI falham     | Site UI pode estar indisponível, tente `npm run test:api` |
| Timeout em requisições  | Aumente `requestTimeout` em `cypress.config.js`           |
| Elemento não encontrado | Verifique seletores CSS com `npm run cypress:open`        |

## 📚 O que Aprender com Este Projeto

✅ **Testes Híbridos** - Combinar API + UI  
✅ **Cypress Requests** - Fazer requisições HTTP direto em testes  
✅ **E2E Testing** - Testar fluxos completos do sistema  
✅ **Assertions** - Validações de dados e comportamento  
✅ **Cypress Selectors** - Encontrar elementos na página  
✅ **Test Organization** - Estruturar testes por tipo

## 📖 Recursos Úteis

- 📘 [Documentação Cypress](https://docs.cypress.io)
- 🔌 [ServeRest API Docs](https://serverest.dev)
- 🌐 [ServeRest UI](https://front.serverest.dev)
- 📋 [GitHub ServeRest](https://github.com/ServeRest/ServeRest)

## 👨‍💻 Autor

QA Automation - Testes Híbridos com Cypress

## 📄 Licença

MIT
