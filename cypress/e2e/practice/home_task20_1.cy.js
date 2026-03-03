/// <reference types = 'cypress'/>

describe('Registration modal', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  context('Sign up process', () => {
    it('Sign up button is visible', () => {
      cy.get('div.hero-descriptor').contains('Sign up').should('be.visible');
    });

    it('Opens Registration modal after clicking Sign up', () => {
      cy.get('div.hero-descriptor').contains('Sign up').click();
      cy.get('.modal-content').should('be.visible');
    });

    it('Registration modal has all fields', () => {
      cy.get('div.hero-descriptor').contains('button', 'Sign up').click();

      cy.get('ngb-modal-window').within(() => {
        cy.get('h4.modal-title').should('have.text', 'Registration');
        cy.get('#signupName').should('be.visible');
        cy.get('#signupLastName').should('be.visible');
        cy.get('#signupEmail').should('be.visible');
        cy.get('#signupPassword').should('be.visible');
        cy.get('#signupRepeatPassword').should('be.visible');
        cy.contains('button', 'Register').should('be.visible');
        cy.get('button[aria-label="Close"]').should('be.visible');
      });
    });

    context('Sign up process', () => {
      it('Success sign up', () => {
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
        cy.get('#signupName').type('Albina');
        cy.get('#signupLastName').type('Leonova');
        cy.get('#signupEmail').type(`albina.leonova.kh+${Date.now()}@gmail.com`);
        cy.get('#signupPassword').type('1234567aA');
        cy.get('#signupRepeatPassword').type('1234567aA');
        cy.get('.modal-content').contains('button', 'Register').click();
        cy.get('h1').should('have.text', 'Garage');
      });

      it('Registration with existing email', () => {
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
        cy.get('#signupName').type('Albina');
        cy.get('#signupLastName').type('Leonova');
        cy.get('#signupEmail').type('albina.leonova.kh@gmail.com');
        cy.get('#signupPassword').type('1234567aA');
        cy.get('#signupRepeatPassword').type('1234567aA');
        cy.get('.modal-content').contains('button', 'Register').click();
        cy.get('.alert-danger').should('have.text', 'User already exists');
      });
    });

    context('Name Validation', () => {
      beforeEach(() => {
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });

      const nameError = () => cy.get('#signupName').parents('.form-group').find('.invalid-feedback');

      it('Verify Name is valid with 2 characters (min boundary)', () => {
        // cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
        cy.get('#signupName').type('Al').blur();
        nameError().should('not.exist');
      });

      it('Verify Name is valid with 20 characters (max boundary)', () => {
        cy.get('#signupName').type('A'.repeat(20)).blur();
        nameError().should('not.exist');
      });

      it('Verify error message and red border for empty Name', () => {
        cy.get('#signupName').focus();
        cy.get('#signupName').blur();
        nameError().should('have.text', 'Name required');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        // cy.get('.invalid-feedback').should('have.text', 'Name required');
      });

      it('Verify error message and red border when Name has 1 character', () => {
        cy.get('#signupName').type('A');
        cy.get('#signupName').blur();
        nameError().should('have.text', 'Name has to be from 2 to 20 characters long');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('“Verify error and red border when Name exceeds 20 characters', () => {
        cy.get('#signupName').type('A'.repeat(21));
        cy.get('#signupName').blur();
        nameError().should('have.text', 'Name has to be from 2 to 20 characters long');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message and red border when Name contains digits', () => {
        cy.get('#signupName').type('Albina1').blur();
        nameError().should('have.text', 'Name is invalid');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message and red border when Name contains special characters', () => {
        cy.get('#signupName').type('Albina@').blur();
        nameError().should('have.text', 'Name is invalid');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Name ignores leading/trailing spaces', () => {
        cy.get('#signupName').type(' Albina ');
        cy.get('#signupName').blur();
        // Очікуємо, що пробіли прибрались
        // cy.get('#signupName').should('have.value', 'Albina');
        cy.get('#signupName').should('have.value', ' Albina ');
        nameError().should('have.text', 'Name is invalid');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message and red borderfor Name entered in Cyrillic', () => {
        cy.get('#signupName').type('Альбіна');
        cy.get('#signupName').blur();
        nameError().should('have.text', 'Name is invalid');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });
    //_________________________________________________________________________________

    context('Last name Validation', () => {
      beforeEach(() => {
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });

      const nameError = () => cy.get('#signupLastName').parents('.form-group').find('.invalid-feedback');

      it('Verify Last name is valid with 2 characters (min boundary)', () => {
        // cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
        cy.get('#signupLastName').type('Al').blur();
        nameError().should('not.exist');
      });

      it('Verify Last name is valid with 20 characters (max boundary)', () => {
        cy.get('#signupLastName').click().should('be.focused');
        cy.wait(3000);
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(92, 179, 253)');
        cy.get('#signupLastName').type('A'.repeat(20)).blur();
        nameError().should('not.exist');
      });

      it('Verify error message for empty Last name', () => {
        cy.get('#signupLastName').focus();
        cy.get('#signupLastName').blur();
        nameError().should('have.text', 'Last name required');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        // cy.get('.invalid-feedback').should('have.text', 'Name required');
      });

      it('Verify error when Last name has 1 character', () => {
        cy.get('#signupLastName').type('A');
        cy.get('#signupLastName').blur();
        nameError().should('have.text', 'Last name has to be from 2 to 20 characters long');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error when Last name has 21 characters', () => {
        cy.get('#signupLastName').type('A'.repeat(21));
        cy.get('#signupLastName').blur();
        nameError().should('have.text', 'Last name has to be from 2 to 20 characters long');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error when Last name contains digits', () => {
        cy.get('#signupLastName').type('Leonova1').blur();
        nameError().should('have.text', 'Last name is invalid');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error when Last name contains special characters', () => {
        cy.get('#signupLastName').type('Leonova@').blur();
        nameError().should('have.text', 'Last name is invalid');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Last name ignores leading/trailing spaces', () => {
        cy.get('#signupLastName').type(' Leonova ');
        cy.get('#signupLastName').blur();
        // Очікуємо, що пробіли прибрались
        // cy.get('#signupLastName').should('have.value', 'Leonova');
        cy.get('#signupLastName').should('have.value', ' Leonova ');
        nameError().should('have.text', 'Last name is invalid');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error for Last name entered in Cyrillic', () => {
        cy.get('#signupLastName').type('Альбіна');
        cy.get('#signupLastName').blur();
        nameError().should('have.text', 'Last name is invalid');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });
    //_________________________________________________________________________________
    context('Email Validation', () => {
      beforeEach(() => {
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });

      const emailError = () => cy.get('#signupEmail').parents('.form-group').find('.invalid-feedback');

      it('Verify error message for empty Email', () => {
        cy.get('#signupEmail').focus();
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email required');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for missing @', () => {
        cy.get('#signupEmail').type('albina.leonova.khgmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for missing domain', () => {
        cy.get('#signupEmail').type('albina.leonova@');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for missing local part', () => {
        cy.get('#signupEmail').type('@gmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Email error for missing TLD', () => {
        cy.get('#signupEmail').type('albina.leonova.kh@gmail');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Email error for double @', () => {
        cy.get('#signupEmail').type('albina.leonova.kh@@gmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for spaces inside email', () => {
        cy.get('#signupEmail').type('albina leonova.kh@gmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for multiple dots in domain', () => {
        cy.get('#signupEmail').type('albina.leonova.kh@gmail..com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });

    context('Password Validation', () => {
      beforeEach(() => {
        cy.visit('/');
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });
      const passwordError = () => cy.get('#signupPassword').parents('.form-group').find('.invalid-feedback');

      it('Verify Password is valid with correct format', () => {
        cy.get('#signupPassword').click().should('be.focused');
        cy.wait(3000);
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(92, 179, 253)');
        cy.get('#signupPassword').type('Aa1aaa_d').blur();
        passwordError().should('not.exist');
      });

      it('Verify Password is valid with correct format', () => {
        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        passwordError().should('have.text', 'Password required');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message for empty Password', () => {
        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        passwordError().should('have.text', 'Password required');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message when Password has 7 characters (below minimum)', () => {
        cy.get('#signupPassword').type('Aa1aaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has 16 characters (above maximum)', () => {
        cy.get('#signupPassword').type('Aa1aaa_12345678d');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message when Password doesn’t have an uppercase letter', () => {
        cy.get('#signupPassword').type('aaa1aaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password doesn’t have a lowercase letter', () => {
        cy.get('#signupPassword').type('AAA1AAA_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password doesn’t have a digit', () => {
        cy.get('#signupPassword').type('AAAaaaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only uppercase letters', () => {
        cy.get('#signupPassword').type('AAAAAAAA');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only lowercase letters', () => {
        cy.get('#signupPassword').type('aaaaaaaa');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only digits', () => {
        cy.get('#signupPassword').type('12345678');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });

    context('Password Validation', () => {
      beforeEach(() => {
        cy.visit('/');
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });
      const passwordError = () => cy.get('#signupPassword').parents('.form-group').find('.invalid-feedback');

      it('Verify Password is valid with correct format', () => {
        cy.get('#signupPassword').click().should('be.focused');
        cy.wait(3000);
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(92, 179, 253)');
        cy.get('#signupPassword').type('Aa1aaa_d').blur();
        passwordError().should('not.exist');
      });

      it('Verify Password is valid with correct format', () => {
        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        passwordError().should('have.text', 'Password required');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message for empty Password', () => {
        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        passwordError().should('have.text', 'Password required');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message when Password has 7 characters (below minimum)', () => {
        cy.get('#signupPassword').type('Aa1aaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has 16 characters (above maximum)', () => {
        cy.get('#signupPassword').type('Aa1aaa_12345678d');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message when Password doesn’t have an uppercase letter', () => {
        cy.get('#signupPassword').type('aaa1aaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password doesn’t have a lowercase letter', () => {
        cy.get('#signupPassword').type('AAA1AAA_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password doesn’t have a digit', () => {
        cy.get('#signupPassword').type('AAAaaaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only uppercase letters', () => {
        cy.get('#signupPassword').type('AAAAAAAA');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only lowercase letters', () => {
        cy.get('#signupPassword').type('aaaaaaaa');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only digits', () => {
        cy.get('#signupPassword').type('12345678');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });
    //_______________________________________________________________________________
    //_________________________________________________________________________________
    context('Email Validation', () => {
      beforeEach(() => {
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });

      const emailError = () => cy.get('#signupEmail').parents('.form-group').find('.invalid-feedback');

      it('Verify error message for empty Email', () => {
        cy.get('#signupEmail').focus();
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email required');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for missing @', () => {
        cy.get('#signupEmail').type('albina.leonova.khgmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for missing domain', () => {
        cy.get('#signupEmail').type('albina.leonova@');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for missing local part', () => {
        cy.get('#signupEmail').type('@gmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Email error for missing TLD', () => {
        cy.get('#signupEmail').type('albina.leonova.kh@gmail');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Email error for double @', () => {
        cy.get('#signupEmail').type('albina.leonova.kh@@gmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for spaces inside email', () => {
        cy.get('#signupEmail').type('albina leonova.kh@gmail.com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify Email error for multiple dots in domain', () => {
        cy.get('#signupEmail').type('albina.leonova.kh@gmail..com');
        cy.get('#signupEmail').blur();
        emailError().should('have.text', 'Email is incorrect');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });

    context('Password Validation', () => {
      beforeEach(() => {
        cy.visit('/');
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });
      const passwordError = () => cy.get('#signupPassword').parents('.form-group').find('.invalid-feedback');

      it('Verify Password is valid with correct format', () => {
        cy.get('#signupPassword').click().should('be.focused');
        cy.wait(3000);
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(92, 179, 253)');
        cy.get('#signupPassword').type('Aa1aaa_d').blur();
        passwordError().should('not.exist');
      });

      it('Verify “Password required” error is shown when Password is empty', () => {
        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        passwordError().should('have.text', 'Password required');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message for empty Password', () => {
        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        passwordError().should('have.text', 'Password required');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message when Password has 7 characters (below minimum)', () => {
        cy.get('#signupPassword').type('Aa1aaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has 16 characters (above maximum)', () => {
        cy.get('#signupPassword').type('Aa1aaa_12345678d');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify error message when Password doesn’t have an uppercase letter', () => {
        cy.get('#signupPassword').type('aaa1aaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password doesn’t have a lowercase letter', () => {
        cy.get('#signupPassword').type('AAA1AAA_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password doesn’t have a digit', () => {
        cy.get('#signupPassword').type('AAAaaaa_');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only uppercase letters', () => {
        cy.get('#signupPassword').type('AAAAAAAA');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only lowercase letters', () => {
        cy.get('#signupPassword').type('aaaaaaaa');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
      it('Verify error message when Password has only digits', () => {
        cy.get('#signupPassword').type('12345678');
        cy.get('#signupPassword').blur();
        passwordError().should(
          'have.text',
          'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });
    //____________________________________________________________________________________

    context('Repeat Password Validation', () => {
      beforeEach(() => {
        cy.visit('/');
        cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
      });
      const repeatPasswordError = () =>
        cy.get('#signupRepeatPassword').parents('.form-group').find('.invalid-feedback');

      it('Verify Repeat Password matches Password (no error)', () => {
        const pass = 'Aa1aaa_d';

        cy.get('#signupPassword').clear().type(pass).blur();
        cy.get('#signupRepeatPassword').clear().type(pass).blur();

        repeatPasswordError().should('not.exist');
      });

      it('Verify “Passwords do not match” error is shown when passwords differ', () => {
        const pass = 'Aa1aaa_d';
        const repeatpass = 'Aa1aaa_dd';

        cy.get('#signupPassword').clear().type(pass).blur();
        cy.get('#signupRepeatPassword').clear().type(repeatpass).blur();

        repeatPasswordError().should('have.text', 'Passwords do not match');
        cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Repeat Password field is required', () => {
        const pass = 'Aa1aaa_d';

        cy.get('#signupPassword').clear().type(pass).blur();
        cy.get('#signupRepeatPassword').clear().blur();
        repeatPasswordError().should('have.text', 'Re-enter password required');
        cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });

      it('Verify Repeat Password shows mismatch error after Password is changed', () => {
        cy.get('#signupPassword').clear().type('Aa1aaa_d').blur();
        cy.get('#signupRepeatPassword').clear().type('Aa1aaa_d').blur();
        repeatPasswordError().should('not.exist');
        cy.get('#signupPassword').clear().type('Aa1aaa_dd').blur();
        repeatPasswordError().should('have.text', 'Passwords do not match');
        cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
      });
    });

    context('Register button Validation', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('div.hero-descriptor').contains('button', 'Sign up').click();
  });

  const registerBtn = () => cy.get('.modal-content').contains('button', 'Register');

  const fillValidForm = (email = `albina.leonova.kh+${Date.now()}@gmail.com`) => {
    cy.get('#signupName').clear().type('Albina').blur();
    cy.get('#signupLastName').clear().type('Leonova').blur();
    cy.get('#signupEmail').clear().type(email).blur();
    cy.get('#signupPassword').clear().type('Aa1aaa_d').blur();
    cy.get('#signupRepeatPassword').clear().type('Aa1aaa_d').blur();
  };

  it('Verify Register button is disabled initially', () => {
    registerBtn().should('be.disabled');
  });

  it('Verify Register button remains disabled if form is invalid', () => {
    // заповнити частково
    cy.get('#signupName').type('Albina').blur();
    cy.get('#signupLastName').type('Leonova').blur();

    registerBtn().should('be.disabled');

    // email невалідний
    cy.get('#signupEmail').type('bad-email').blur();
    registerBtn().should('be.disabled');

   
    cy.get('#signupPassword').clear().type('Aa1aaa_d').blur();
    cy.get('#signupRepeatPassword').clear().type('Aa1aaa_dd').blur();
    registerBtn().should('be.disabled');
  });

  it('Verify Register button becomes enabled when form is valid', () => {
    fillValidForm();
    registerBtn().should('be.enabled');
  });

  it('Verify successful registration after clicking Register', () => {
    fillValidForm();
    registerBtn().click();

    cy.get('h1').should('have.text', 'Garage');
  });

  it('Verify error message when registering with existing email', () => {
    fillValidForm('albina.leonova.kh@gmail.com');
    registerBtn().click();

    cy.get('.alert-danger').should('have.text', 'User already exists');
  });
});
  });
});
