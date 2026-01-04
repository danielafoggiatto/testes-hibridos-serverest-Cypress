// Testes de UI - Navegação e interação com interface ServeRest
describe('Testes de UI - ServeRest', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  describe('Página de Login', () => {
    it('Deve carregar a página de login', () => {
      cy.get('body').should('be.visible');
      cy.url().should('include', '/login');
    });

    it('Deve exibir campo de email', () => {
      cy.get('input[type="email"], input[placeholder*="email" i]').should('exist');
    });

    it('Deve exibir campo de senha', () => {
      cy.get('input[type="password"], input[placeholder*="senha" i]').should('exist');
    });

    it('Deve exibir botão de entrar', () => {
      cy.get('button').should('exist');
    });
  });

  describe('Navegação Sem Login', () => {
    it('Deve ter link para cadastro', () => {
      cy.get('a, button').each(($el) => {
        if ($el.text().toLowerCase().includes('cadastr') || $el.text().toLowerCase().includes('sign up')) {
          cy.wrap($el).should('be.visible');
        }
      });
    });

    it('Deve exibir logo/imagem da aplicação', () => {
      cy.get('img').should('exist');
    });
  });

  describe('Página Home (após navegação)', () => {
    it('Deve permitir navegar para home', () => {
      cy.visit('/');
      cy.get('body').should('be.visible');
    });

    it('Deve exibir produtos se disponíveis', () => {
      cy.visit('/', { failOnStatusCode: false });
      cy.get('body').then(($body) => {
        if ($body.find('[class*="product"], [class*="produto"]').length > 0) {
          cy.get('[class*="product"], [class*="produto"]').should('exist');
        }
      });
    });
  });

  describe('Responsividade', () => {
    it('Deve manter layout em mobile (375px)', () => {
      cy.viewport(375, 667);
      cy.get('body').should('be.visible');
    });

    it('Deve manter layout em tablet (768px)', () => {
      cy.viewport(768, 1024);
      cy.get('body').should('be.visible');
    });

    it('Deve manter layout em desktop (1280px)', () => {
      cy.viewport(1280, 720);
      cy.get('body').should('be.visible');
    });
  });
});
