// Wraps the Algolia search translations to customize the text of the search
// box and of the search pop-up input, set by customFields.algoliaSearchBoxText
// in docusaurus.config.js
import siteConfig from "@generated/docusaurus.config";
import translations from "@theme-original/SearchTranslations";

const searchBoxText = siteConfig.customFields?.algoliaSearchBoxText;

export default searchBoxText
  ? {
      ...translations,
      button: {
        ...translations.button,
        buttonText: searchBoxText,
        buttonAriaLabel: searchBoxText,
      },
      modal: {
        ...translations.modal,
        searchBox: {
          ...translations.modal?.searchBox,
          placeholderText: searchBoxText,
        },
      },
      placeholder: searchBoxText,
    }
  : translations;
