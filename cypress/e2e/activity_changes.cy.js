const VALID_EMAIL = 'student@example.edu';
const VALID_PASSWORD = 'password123';
const E2E_ACTIVITY = 'E2E Status Check Task';

describe('Activity Management: State Change and Filtering (TC-004, TC-005)', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5173');
    cy.get('input[placeholder*="example.edu"]').type(VALID_EMAIL);
    cy.get('input[placeholder*="min 6 chars"]').type(VALID_PASSWORD);
    cy.contains('Sign In').click();
    cy.contains('Welcome').should('be.visible');

    cy.log('--- Setup: Adding a Planned activity for state change testing ---');
    cy.get('input[placeholder*="Activity name (e.g."]').type(E2E_ACTIVITY);
    cy.get('input[placeholder*="Points (e.g."]').type('5');
    cy.contains('Add Activity').parent().find('select').select('Planned');
    
    cy.get('#activityForm').submit(); 
    cy.contains(E2E_ACTIVITY).should('be.visible');
  });

  it('should toggle status on the correct row and verify visibility via filter', () => {
    
    cy.log('--- Step 1: Isolate the activity row and toggle status ---');
    cy.contains(E2E_ACTIVITY)
      .parent()               
      .parent()               
      .as('E2ERow');         
    cy.get('@E2ERow').contains('Planned').should('be.visible');
    cy.log('--- Step 1.5: Toggling Status within the specific row ---');
    cy.get('@E2ERow')
      .contains('Toggle Status') 
      .click();

    cy.log('--- Step 2: Assert status change strictly within the isolated row ---');
    cy.get('@E2ERow').contains('Completed').should('be.visible');
      
    cy.log('--- Step 3: Filter by "Completed" and verify visibility ---');
    cy.get('select#filterStatus').select('Completed');
    cy.contains(E2E_ACTIVITY).should('be.visible');
    cy.log('--- Step 4: Filter by "Planned" and verify invisibility ---');
    cy.get('select#filterStatus').select('Planned');
    cy.contains(E2E_ACTIVITY).should('not.exist');
  });
});