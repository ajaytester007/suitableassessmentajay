describe('Activity Management Core Flow', () => {

  const VALID_EMAIL = 'student@example.edu'; 
  const VALID_PASSWORD = 'password123'; 
  const NEW_ACTIVITY = 'Cypress E2E Task';
  const POINTS = '15';

  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('should successfully login and add a new Planned activity', () => {
    cy.log('--- Step 1: Logging in ---');
    cy.get('input[placeholder*="example.edu"]').type(VALID_EMAIL);
    cy.get('input[placeholder*="min 6 chars"]').type(VALID_PASSWORD);
    cy.contains('Sign In').click();              

    cy.contains('Welcome').should('be.visible');
    cy.log('--- Step 2: Adding a new activity using form submit ---');
    cy.get('input[placeholder*="Activity name (e.g."]').type(NEW_ACTIVITY);
    cy.get('input[placeholder*="Points (e.g."]').type(POINTS);
    cy.contains('Add Activity').parent().find('select').select('Planned');        
    cy.log('--- Step 2.5: Submitting the form ---');
    cy.get('#activityForm').submit();

    cy.log('--- Step 3: Verification of added activity ---');
    cy.contains(NEW_ACTIVITY).should('be.visible'); 
    cy.contains(NEW_ACTIVITY).parent().contains(`${POINTS} pts`).should('be.visible');
    cy.contains(NEW_ACTIVITY).parent().contains('Planned').should('be.visible');
  });
});