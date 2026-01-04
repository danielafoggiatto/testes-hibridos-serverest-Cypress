// Testes de API - Validação de endpoints do ServeRest
describe('Testes de API - ServeRest', () => {
  const apiUrl = 'https://serverest.dev';

  describe('GET /produtos', () => {
    it('Deve retornar lista de produtos com status 200', () => {
      cy.request(`${apiUrl}/produtos`).then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property('produtos');
        expect(response.body.produtos).to.be.an('array');
      });
    });

    it('Deve validar estrutura de cada produto', () => {
      cy.request(`${apiUrl}/produtos`).then((response) => {
        if (response.body.produtos.length > 0) {
          response.body.produtos.forEach((produto) => {
            expect(produto).to.have.property('_id');
            expect(produto).to.have.property('nome');
            expect(produto).to.have.property('preco');
            expect(produto).to.have.property('descricao');
            expect(produto).to.have.property('quantidade');
          });
        }
      });
    });

    it('Deve validar tipos de dados dos produtos', () => {
      cy.request(`${apiUrl}/produtos`).then((response) => {
        if (response.body.produtos.length > 0) {
          const produto = response.body.produtos[0];
          expect(produto._id).to.be.a('string');
          expect(produto.nome).to.be.a('string');
          expect(produto.preco).to.be.a('number');
          expect(produto.descricao).to.be.a('string');
          expect(produto.quantidade).to.be.a('number');
        }
      });
    });
  });

  describe('GET /produtos/:_id', () => {
    it('Deve obter um produto específico', () => {
      cy.request(`${apiUrl}/produtos`).then((response) => {
        if (response.body.produtos.length > 0) {
          const produtoId = response.body.produtos[0]._id;
          cy.request(`${apiUrl}/produtos/${produtoId}`).then((prodResponse) => {
            expect(prodResponse.status).to.equal(200);
            expect(prodResponse.body).to.have.property('_id');
            expect(prodResponse.body).to.have.property('nome');
          });
        }
      });
    });
  });

  describe('POST /usuarios', () => {
    it('Deve permitir cadastro de novo usuário', () => {
      const novoUsuario = {
        nome: `Teste Usuario ${Date.now()}`,
        email: `usuario${Date.now()}@test.com`,
        password: '123456',
        administrador: 'false'
      };

      cy.request({
        method: 'POST',
        url: `${apiUrl}/usuarios`,
        body: novoUsuario
      }).then((response) => {
        expect(response.status).to.equal(201);
        expect(response.body).to.have.property('_id');
      });
    });
  });

  describe('POST /login', () => {
    it('Deve retornar erro com credenciais inválidas', () => {
      cy.request({
        method: 'POST',
        url: `${apiUrl}/login`,
        body: {
          email: 'invalido@test.com',
          password: 'senhaerrada'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401);
      });
    });
  });

  describe('GET /carrinhos', () => {
    it('Deve retornar lista de carrinhos', () => {
      cy.request(`${apiUrl}/carrinhos`).then((response) => {
        expect(response.status).to.equal(200);
        expect(response.body).to.have.property('carrinhos');
        expect(response.body.carrinhos).to.be.an('array');
      });
    });
  });
});
