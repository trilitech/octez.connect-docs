// Wraps the Algolia search translations to customize the search box text,
// set by customFields.algoliaSearchBoxText in docusaurus.config.js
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
    }
  : translations;
