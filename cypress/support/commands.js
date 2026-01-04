// Comandos customizados para testes
// Exemplo de comando customizado para requisições de API
Cypress.Commands.add('apiRequest', (method, endpoint, options = {}) => {
  const apiUrl = Cypress.config('apiUrl');
  return cy.request({
    method,
    url: `${apiUrl}${endpoint}`,
    ...options
  });
});

// Comando para aguardar e fazer login (se necessário)
Cypress.Commands.add('visitAndWait', (url) => {
  cy.visit(url);
  cy.get('body', { timeout: 10000 }).should('be.visible');
});
