// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import { SEL } from "./selectors";

Cypress.Commands.add("openTripDestinations", () => {
  cy.visit("/quote/au/trip-destinations");
  cy.get(SEL.REGION_SELECTOR_TOP).should("be.visible");
  cy.get(SEL.REGION_SELECTOR_HEADER).should("be.visible");
  cy.get(SEL.SEARCH_INPUT).should("be.visible");
  cy.get(SEL.DESTINATION_PREFIX).should("be.visible");
  cy.get(SEL.DESTINATION_NEXT_BUTTON).should("be.visible");
});
