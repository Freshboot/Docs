import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const REPO = "https://github.com/Freshboot/Freshboot";

const config: Config = {
  title: "Freshboot",
  tagline:
    "Test your app on brand new computers and phones, right in your browser",
  favicon: "img/favicon.ico",

  url: "https://docs.freshboot.site",
  baseUrl: "/",
  trailingSlash: true,

  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",

  markdown: {
    format: "detect",
    hooks: {
      onBrokenMarkdownLinks: "throw",
      onBrokenMarkdownImages: "throw",
    },
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "apple-touch-icon",
        href: "/img/apple-touch-icon.png",
      },
    },
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "api",
        path: "api",
        routeBasePath: "api",
        sidebarPath: "./sidebars-api.ts",
        docItemComponent: "@theme/ApiItem",
      },
    ],
    [
      "docusaurus-plugin-openapi-docs",
      {
        id: "openapi",
        docsPluginId: "api",
        config: {
          freshboot: {
            specPath: "openapi/freshboot.json",
            outputDir: "api",
            sidebarOptions: { groupPathsBy: "tag" },
          },
        },
      },
    ],
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
          editUrl: "https://github.com/Freshboot/Docs/edit/main/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    "docusaurus-theme-openapi-docs",
    [
      // The index is built with the site, so search needs no other service.
      "@easyops-cn/docusaurus-search-local",
      {
        hashed: true,
        indexBlog: false,
        indexPages: false,
        docsRouteBasePath: ["/"],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    image: "img/social.png",
    metadata: [{ name: "twitter:card", content: "summary_large_image" }],
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: { hideable: false, autoCollapseCategories: false },
    },
    navbar: {
      title: "Freshboot",
      logo: {
        alt: "",
        src: "img/logo.svg",
        href: "https://freshboot.site",
        target: "_self",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Docs",
        },
        { to: "/api/freshboot-api/", position: "left", label: "API" },
        { type: "search", position: "right" },
        {
          href: REPO,
          position: "right",
          className: "navbar-github-link",
          "aria-label": "GitHub",
        },
      ],
    },
    footer: {
      style: "light",
      links: [
        {
          title: "Docs",
          items: [
            { label: "Install", to: "/start/install/" },
            { label: "Your first test", to: "/start/first-test/" },
            { label: "API", to: "/api/freshboot-api/" },
          ],
        },
        {
          title: "Code",
          items: [
            { label: "Freshboot", href: REPO },
            {
              label: "GitHub Action",
              href: "https://github.com/Freshboot/Action",
            },
            { label: "Docs", href: "https://github.com/Freshboot/Docs" },
          ],
        },
        {
          title: "Help",
          items: [
            { label: "Report a bug", href: `${REPO}/issues/new/choose` },
            {
              label: "Security",
              href: "https://github.com/Freshboot/.github/blob/main/SECURITY.md",
            },
            { label: "Email", href: "mailto:mail@freshboot.site" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Luke Gustafson. Freshboot is licensed under the Apache License, Version 2.0.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ["bash", "json", "yaml", "nginx", "powershell"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
