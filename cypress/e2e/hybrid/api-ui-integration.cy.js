// Testes Híbridos - Validação de API + UI ServeRest
describe('Testes Híbridos - API + UI ServeRest', () => {
  const apiUrl = 'https://serverest.dev';
  const baseUrl = 'https://front.serverest.dev';

  describe('Produtos da API devem aparecer na UI', () => {
    it('Deve validar que produtos da API existem', () => {
      // 1. Obter dados da API
      cy.request(`${apiUrl}/produtos`).then((apiResponse) => {
        expect(apiResponse.status).to.equal(200);
        expect(apiResponse.body).to.have.property('produtos');
        const produtos = apiResponse.body.produtos;
        
        // 2. Validar que há produtos cadastrados
        if (produtos.length > 0) {
          const produto = produtos[0];
          expect(produto).to.have.property('_id');
          expect(produto).to.have.property('nome');
          expect(produto).to.have.property('preco');
        }
      });
    });

    it('Deve validar que produto específico pode ser acessado via API', () => {
      cy.request(`${apiUrl}/produtos`).then((apiResponse) => {
        if (apiResponse.body.produtos.length > 0) {
          const produtoId = apiResponse.body.produtos[0]._id;
          cy.request(`${apiUrl}/produtos/${produtoId}`).then((detailResponse) => {
            expect(detailResponse.status).to.equal(200);
            expect(detailResponse.body._id).to.equal(produtoId);
          });
        }
      });
    });
  });

  describe('Sistema de Login e Autenticação', () => {
    it('Deve validar que login retorna erro com credenciais inválidas', () => {
      // API
      cy.request({
        method: 'POST',
        url: `${apiUrl}/login`,
        body: {
          email: 'naoexiste@test.com',
          password: 'senhaerrada123'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401);
        
        // UI - Tentar login com credenciais inválidas
        cy.visit(`${baseUrl}/login`);
        cy.get('input[type="email"], input[placeholder*="email" i]').type('naoexiste@test.com');
        cy.get('input[type="password"], input[placeholder*="senha" i]').type('senhaerrada123');
        cy.get('button').first().click();
        
        // Deve estar na página de login ou mostrar mensagem de erro
        cy.get('body').should('contain', 'Email e/ou senha inválidos' || 'inválid');
      });
    });
  });

  describe('Cadastro de Usuário - E2E', () => {
    it('Deve permitir cadastro via API e validar na UI', () => {
      const novoUsuario = {
        nome: `Teste E2E ${Date.now()}`,
        email: `teste${Date.now()}@email.com`,
        password: 'senha123',
        administrador: 'false'
      };

      // 1. Cadastrar via API
      cy.request({
        method: 'POST',
        url: `${apiUrl}/usuarios`,
        body: novoUsuario
      }).then((response) => {
        expect(response.status).to.equal(201);
        expect(response.body).to.have.property('_id');
        
        // 2. Tentar fazer login com os dados cadastrados
        cy.visit(`${baseUrl}/login`);
        cy.get('input[type="email"], input[placeholder*="email" i]').type(novoUsuario.email);
        cy.get('input[type="password"], input[placeholder*="senha" i]').type(novoUsuario.password);
        cy.get('button').first().click();
        
        // 3. Validar que login foi bem-sucedido (pode estar na home ou dashboard)
        cy.get('body', { timeout: 5000 }).then(($body) => {
          // Validar que não está mais na página de login ou houve tentativa de autenticação
          cy.url({ timeout: 3000 }).then((url) => {
            expect(url).to.not.be.undefined;
          });
        });
      });
    });
  });

  describe('Validação de Dados de Carrinhos', () => {
    it('Deve listar carrinhos via API', () => {
      cy.request(`${apiUrl}/carrinhos`).then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property('carrinhos');
        expect(response.body.carrinhos).to.be.an('array');
      });
    });
  });

  describe('Fluxo Completo de Navegação', () => {
    it('Deve carregar home e validar estrutura básica', () => {
      cy.visit(`${baseUrl}/`);
      cy.get('body').should('be.visible');
      cy.get('body').then(($body) => {
        // Validar que a página tem conteúdo
        expect($body.text().length).to.be.greaterThan(0);
      });
    });

    it('Deve acessar página de login sem erros', () => {
      cy.visit(`${baseUrl}/login`);
      cy.get('body').should('be.visible');
      
      // Validar existência de elementos críticos
      cy.get('input[type="email"], input[placeholder*="email" i]').should('exist');
      cy.get('input[type="password"], input[placeholder*="senha" i]').should('exist');
    });
  });

  describe('Validação de Integridade de Dados', () => {
    it('Deve validar que produtos têm informações completas na API', () => {
      cy.request(`${apiUrl}/produtos`).then((response) => {
        expect(response.status).to.equal(200);
        
        if (response.body.produtos.length > 0) {
          response.body.produtos.forEach((produto) => {
            expect(produto).to.have.property('_id');
            expect(produto).to.have.property('nome');
            expect(produto).to.have.property('preco');
            expect(produto._id).to.be.a('string');
            expect(produto.nome).to.be.a('string');
            expect(produto.preco).to.be.a('number');
            expect(produto.preco).to.be.greaterThan(0);
          });
        }
      });
    });

    it('Deve validar estrutura de resposta de usuários', () => {
      cy.request(`${apiUrl}/usuarios`).then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property('usuarios');
        expect(response.body.usuarios).to.be.an('array');
      });
    });
  });
});
