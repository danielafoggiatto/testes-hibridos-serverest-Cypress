// Arquivo de suporte para testes do Cypress
import './commands';

Cypress.on('uncaught:exception', (err, runnable) => {
  // Retorna false para não falhar o teste ao encontrar exceções não capturadas
  return false;
});
