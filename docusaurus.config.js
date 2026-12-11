// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion
const path = require("path");
const rootPackageJson = require("./package.json");
import { themes as prismThemes } from "prism-react-renderer";

const BIEL_PROJECT = "w30c27l8fg";
const BIEL_WARNING =
  'AI-generated answers may contain errors. Verify the information before use. For more information, see <a href="https://docs.etherlink.com/overview/chatbot">Using the chatbot</a>.';
const BIEL_SEARCH_HEADER_TITLE =
  "Search or use AI to learn about octez.connect and Tezos";
const BIEL_SEARCH_BOX_TEXT = "Search all docs/Ask AI";
const ALGOLIA_SEARCH_BOX_TEXT = "Search octez.connect docs";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Octez Connect Docs",
  tagline: "Connecting dApps with wallets.",
  favicon: "img/favicon.ico",

  customFields: {
    octezConnectSdkVersion: rootPackageJson?.dependencies?.[
      "@tezos-x/octez.connect-sdk"
    ]?.replace(/^[\^~]/, ""),
    algoliaSearchBoxText: ALGOLIA_SEARCH_BOX_TEXT,
  },

  // Set the production url of your site here
  url: "https://octez-connect.tezos.com",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",
  // Pages are served as path/index.html, so S3 redirects path to path/:
  // use the slash-ending URLs everywhere (links, sitemap) to avoid redirects
  trailingSlash: true,
  themes: ["@docusaurus/theme-live-codeblock"],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "trilitech", // Usually your GitHub org/user name.
  projectName: "octez.connect-docs", // Usually your repo name.

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  scripts: [{ src: "/js/force-light.js", type: "text/javascript" }],

  plugins: [
    "docusaurus-node-polyfills",
    function webpackFallbacks() {
      return {
        name: "webpack-fallbacks",
        configureWebpack() {
          return {
            resolve: {
              fallback: {
                fs: false,
                module: false,
              },
            },
          };
        },
      };
    },
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          {
            to: "/supported-wallets",
            from: ["/supported-wallets.html", "/beacon/wallets"], // string | string[]
          },
        ],
      },
    ],
    [
      "docusaurus-biel",
      {
        project: BIEL_PROJECT,
        headerTitle: "octez.connect/Tezos documentation chatbot (beta)",
        buttonPosition: "center-right",
        version: "latest",
        // The widget expects a JSON string: with an array, it fails to parse the questions
        suggestedQuestions: JSON.stringify([
          "How do I migrate from Beacon?",
          "How do I connect my dApp to a wallet?",
        ]),
        welcomeMessage:
          "Hi! How can I help you learn about octez.connect and Tezos?",
        footerText: BIEL_WARNING,
      },
    ],
  ],

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            "https://github.com/trilitech/octez.connect-docs/edit/main/src/",
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: "light",
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        logo: {
          alt: "octez.connect Logo",
          src: "img/logo.svg",
        },
        items: [
          {
            type: "doc",
            position: "left",
            docId: "getting-started/simple-example",
            label: "dApps",
          },
          {
            type: "doc",
            position: "left",
            docId: "wallet/getting-started/web/getting-started",
            label: "Wallets",
          },
          { to: "playground/", label: "Playground", position: "right" },
          {
            href: "https://debug.octez-connect.tezos.com",
            label: "Debug Wallet",
            position: "right",
            className: "button_link",
          },
          {
            href: "https://docs.tezos.com/overview/resources#documentation-map",
            label: "Doc map",
            position: "right",
          },
          {
            href: "https://github.com/trilitech/octez.connect",
            label: "GitHub",
            position: "right",
          },
          {
            type: "search",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Docs",
            items: [
              {
                label: "Getting Started",
                to: "/",
              },
              {
                label: "Typedoc Reference",
                href: "https://typedocs.octez-connect.tezos.com",
              },
            ],
          },
          {
            title: "Community",
            items: [
              {
                label: "Telegram",
                href: "https://t.me/tezos",
              },
              {
                label: "Discord",
                href: "https://discord.gg/tezos",
              },
              {
                label: "Twitter",
                href: "https://twitter.com/tezos",
              },
              {
                label: "Blog",
                href: "https://medium.com/tezos",
              },
            ],
          },
          {
            title: "Octez Connect Components",
            items: [
              {
                label: "Octez Connect SDK",
                href: "https://github.com/trilitech/octez.connect",
              },
              {
                label: "Octez Connect Android SDK",
                href: "https://github.com/trilitech/octez.connect-android-sdk",
              },
              {
                label: "Octez Connect iOS SDK",
                href: "https://github.com/trilitech/octez.connect-ios-sdk",
              },
              {
                label: "Octez Connect Node",
                href: "https://github.com/trilitech/beacon-node",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Trilitech - Open Source MIT License`,
      },
      prism: {
        additionalLanguages: ["kotlin", "groovy", "swift", "ruby"],
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      metadata: [
        { name: "algolia-site-verification", content: "D73F4509CC837981" },
      ],
      algolia: {
        // The application ID provided by Algolia
        appId: process.env.NEXT_PUBLIC_DOCSEARCH_APP_ID || "3XU399N3JS",
        // Public API key: it is safe to commit it
        apiKey:
          process.env.NEXT_PUBLIC_DOCSEARCH_API_KEY ||
          "92eed4384e60adb9f4ee767822637a12",
        indexName:
          process.env.NEXT_PUBLIC_DOCSEARCH_INDEX_NAME ||
          "index octez.connect-docs",
        contextualSearch: true,
        searchPagePath: false,
        disableUserPersonalization: true,
      },
    }),
};

module.exports = config;
