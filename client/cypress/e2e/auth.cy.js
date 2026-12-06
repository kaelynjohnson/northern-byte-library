// auth.cy.js - end-to-end test: sign up, sign in and view the books on the live site
describe('Northern Byte Library - user journey', () => {
  const email = `tester${Date.now()}@example.com`;
  const password = 'Test12345!';

  it('loads the home page', () => {
    cy.visit('/');
    cy.contains('Northern Byte').should('be.visible');
  });

  it('signs up a new user and then signs in', () => {
    cy.visit('/signup');
    cy.get('#name').type('Test User');
    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('button[type="submit"]').click();

    // After signing up, the app sends the user to the Sign In page
    cy.url().should('include', '/signin');

    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('button[type="submit"]').click();

    // Signing in is finished once the app leaves the Sign In page
    cy.url().should('not.include', '/signin');
  });

  it('shows the list of books after signing in', () => {
    cy.visit('/signin');
    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/signin');

    // Use the Books link in the navigation bar, like a real user
    cy.contains('a', 'Books').click();
    cy.url().should('include', '/books');
    cy.contains('The Hobbit').should('be.visible');
  });
});