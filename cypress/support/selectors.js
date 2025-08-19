export const SEL = {
  REGION_SELECTOR_TOP: '[data-testid="open-region-modal-button-AU"]',
  REGION_SELECTOR_HEADER:
    '[data-testid="change-region-residency-modal-button-Your residency is set to Australia - "]',
  SEARCH_INPUT: '[data-testid="dropdown-input"]',
  DESTINATION_PREFIX: '[data-testid^="select-country-destination"]',
  DESTINATION_NEXT_BUTTON:
    '[data-testid="country-destination-select-next-button"]',
  AUTOCOMPLETE_PANEL: '[data-headlessui-state="open"]',
  AUTOCOMPLETE_ITEM: '[data-testid^="option-"]',
  SELECTED_TAGS: '[data-testid^="selected-country-destination-button-"]',
  SELECTED_SNIPPET_TITLE: '[data-testid="notification-title"]',
  SELECTED_SNIPPET_BODY: '[data-testid="notification-body"]',
  NONCRUISE_SNIPPET_TITLE: "Stopping over somewhere?",
  NONCRUISE_SNIPPET_BODY:
    "No need to enter or select a country if less than 72 hours.",
  CRUISE_SNIPPET_TITLE: "You will need Cruise Cover for this trip",
  CRUISE_SNIPPET_BODY:
    "If you are cruising for 2 or more nights, you will require a Cruise Cover Boost to be fully covered.",

  NO_RESULT_MESSAGE: "No results found",

  TAG_REMOVE_BTN: (text) => `[data-testid="remove-tag"][data-tag="${text}"]`,
  POPULAR_SECTION: '[data-testid^="select-country-destination-"]',

  NEXT_BUTTON: '[data-testid="next-button"]',
};
