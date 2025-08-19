import { SEL } from "../support/selectors";

export class TripDestinationsPage {
  open() {
    cy.openTripDestinations();
  }

  typeInSearch(q) {
    cy.get(SEL.SEARCH_INPUT).clear().type(q.query);
    cy.get(SEL.AUTOCOMPLETE_PANEL).should("be.visible");

    return this;
  }

  pickFromAutocomplete(q) {
    cy.get(`[data-testid="option-${q.selector}"]`).should("be.visible");
    cy.contains(SEL.AUTOCOMPLETE_ITEM, q.pick, { matchCase: false }).click();
    return this;
  }

  pickPopular(q) {
    cy.contains(SEL.POPULAR_CARD, q.pick, { matchCase: false })
      .should("be.visible")
      .click();

    return this;
  }

  expectSelected(text) {
    cy.get(SEL.SELECTED_TAGS).within(() =>
      cy.contains(text, { matchCase: false }).should("exist")
    );
    return this;
  }

  expectSelectedMany(text1, text2) {
    cy.contains(SEL.SELECTED_TAGS, text1, { matchCase: false }).should("exist");

    cy.contains(SEL.SELECTED_TAGS, text2, { matchCase: false }).should("exist");

    return this;
  }

  removeSelected(text) {
    cy.contains(SEL.SELECTED_TAGS, text, { matchCase: false })
      .should("exist")
      .click();
    return this;
  }

  expectRemoved(text) {
    cy.contains(SEL.SELECTED_TAGS, text, { matchCase: false }).should(
      "not.exist"
    );
    return this;
  }

  expectInfoRemoved() {
    cy.get(SEL.SELECTED_SNIPPET_BODY).should("not.exist");
    cy.get(SEL.SELECTED_SNIPPET_TITLE).should("not.exist");

    return this;
  }

  expectInfo(type) {
    if (type == "non-cruise") {
      cy.get(SEL.SELECTED_SNIPPET_BODY)
        .should("be.visible")
        .and("contain.text", SEL.NONCRUISE_SNIPPET_BODY);
      cy.get(SEL.SELECTED_SNIPPET_TITLE)
        .should("be.visible")
        .and("contain.text", SEL.NONCRUISE_SNIPPET_TITLE);

      return this;
    } else {
      cy.get(SEL.SELECTED_SNIPPET_BODY)
        .should("be.visible")
        .and("contain.text", SEL.CRUISE_SNIPPET_BODY);
      cy.get(SEL.SELECTED_SNIPPET_TITLE)
        .should("be.visible")
        .and("contain.text", SEL.CRUISE_SNIPPET_TITLE);

      return this;
    }
  }

  expectEmpty() {
    cy.get(SEL.AUTOCOMPLETE_PANEL)
      .should("be.visible")
      .and("contain.text", SEL.NO_RESULT_MESSAGE);
    return this;
  }
}
