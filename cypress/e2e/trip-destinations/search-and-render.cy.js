/// <reference types="cypress" />
import { TripDestinationsPage } from "../../pages/TripDestinationsPage";
import { SEL } from "../../support/selectors";

describe("Trip Destinations – Search & Render Scenarios (AS1 - AS10", () => {
  const page = new TripDestinationsPage();
  let data;

  before(() => cy.fixture("destinations.json").then((fx) => (data = fx)));
  beforeEach(() => page.open());

  it("AS1 – renders page with search & popular", () => {
    cy.location("pathname").should("eq", "/quote/au/trip-destinations");
  });

  it('AS2 – typing "Jap" shows Japan in autocomplete', () => {
    page.typeInSearch(data.japan);
  });

  it("AS3 – select country by click (Japan) shows non-cruise info", () => {
    page.typeInSearch(data.japan).pickFromAutocomplete(data.japan);
    page.expectSelected(data.japan.pick);
    page.expectInfo("non-cruise");
  });

  it("AS4 – select city by click (Bangkok) selects Thailand and shows non-cruise info", () => {
    page.typeInSearch(data.bangkok).pickFromAutocomplete(data.bangkok);
    page.expectSelected(data.bangkok.country);
    page.expectInfo("non-cruise");
  });

  it("AS5 – Enter selects Japan and shows non-cruise info", () => {
    cy.get(SEL.SEARCH_INPUT).type(data.japan.pick + "{enter}");
    page.expectSelected(data.japan.pick);
    page.expectInfo("non-cruise");
  });

  it("AS6 – select Domestic Cruise shows cruise info", () => {
    page
      .typeInSearch(data.domesticCruise)
      .pickFromAutocomplete(data.domesticCruise);
    page.expectSelected(data.domesticCruise.pick);
    page.expectInfo("cruise");
  });

  it("AS7 – select a country then Domestic Cruise shows cruise info appropriately", () => {
    page
      .typeInSearch(data.japan)
      .pickFromAutocomplete(data.japan)
      .expectSelected(data.japan.pick)
      .expectInfo("non-cruise");

    page
      .typeInSearch(data.domesticCruise)
      .pickFromAutocomplete(data.domesticCruise)
      .expectSelectedMany(data.japan.pick, data.domesticCruise.pick)
      .expectInfo("cruise");
  });

  it("AS8 – select from Popular Destinations (country and cruise)", () => {
    page
      .pickPopular(data.japan)
      .expectSelected(data.japan.pick)
      .expectInfo("non-cruise");
    page
      .pickPopular(data.domesticCruise)
      .expectSelectedMany(data.japan.pick, data.domesticCruise.pick)
      .expectInfo("cruise");
  });

  it("AS9 – remove selected destination chip hides info when none remain", () => {
    page
      .typeInSearch(data.japan)
      .pickFromAutocomplete(data.japan)
      .expectSelected(data.japan.pick);
    page
      .removeSelected(data.japan.selector)
      .expectRemoved(data.japan.selector)
      .expectInfoRemoved();
  });

  it("AS10 – unknown query shows empty state", () => {
    page.typeInSearch(data.noResult).expectEmpty();
  });
});
