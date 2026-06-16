import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "EDAcation",
  tagline: "A learning environment for digital hardware design",
  favicon: "img/logo.svg",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://edacation.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "EDAcation", // Usually your GitHub org/user name.
  projectName: "vscode-edacation", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "EDAcation",
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Documentation",
        },
        {
          to: "/projects",
          label: "Projects",
          position: "left",
        },
        {
          href: "https://github.com/EDAcation/EDAcation.github.io",
          label: "GitHub",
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
              to: "/docs/get-started/installation",
            },
            {
              label: "Reference",
              to: "/docs/category/reference",
            },
            {
              label: "Troubleshooting",
              to: "/docs/troubleshooting/common-issues",
            },
          ],
        },
        {
          title: "VSCode Extensions",
          items: [
            {
              label: "EDAcation",
              href: "https://marketplace.visualstudio.com/items?itemName=edacation.edacation",
            },
            {
              label: "Pin Constraint Editor",
              href: "https://marketplace.visualstudio.com/items?itemName=edacation.pincfg-editor",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/EDAcation",
            },
            {
              label: "Nextpnr Viewer",
              href: "https://edacation.github.io/nextpnr-viewer/",
            },
            {
              label: "FPGA Tool bundles",
              href: "https://github.com/EDAcation/native-fpga-tools/releases",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} EDAcation. Made with ❤️ at the <a href="https://www.utwente.nl" target="_blank" rel="noopener noreferrer">University of Twente</a>.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["verilog", "vhdl"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
