/// <reference types = 'cypress'/>

describe('Search elements', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('find', () => {
    cy.get('header').find('button');
  });

  it('Filling out the registration form', () => {
    cy.get('.btn-primary').click();

    cy.contains('.modal', 'Registration').within(() => {
      cy.get('#signupName').clear().type('Albina');
      cy.get('#signupLastName').clear().type('Leonova');
      cy.get('#signupEmail').clear().type('albina.leonova@gmail.com');

      cy.get('#signupPassword').clear().type('Qwerty1a', { log: false });
      cy.get('#signupRepeatPassword').clear().type('Qwerty1a', { log: false });

      cy.contains('button', 'Register').click();
    });
  });

  context('Multiple elements', () => {
    it('first, last, eq', () => {
      cy.get('.socials_icon');
      cy.get('.socials_icon').first();
      cy.get('.socials_icon').last();
      cy.get('.socials_icon').eq(2);
    });
  });

  it.only('filter', () => {
    cy.get('.socials_icon').filter('.icon-instagram');
    cy.get('.socials_icon').not('.icon-instagram');
  });
});
