import { defineConfig } from "vitepress";

const rawBase = process.env.DOCS_BASE || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ["link", { rel: "icon", type: "image/png", href: `${base}assets/telior-icon.png` }],
    ["meta", { name: "theme-color", content: "#ffffff", media: "(prefers-color-scheme: light)" }],
    ["meta", { name: "theme-color", content: "#101214", media: "(prefers-color-scheme: dark)" }],
  ],
  themeConfig: {
    logo: { light: "/assets/mark-black.svg", dark: "/assets/mark-black.svg" },
    siteTitle: "Telior Docs",
    search: {
      provider: "local",
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
              modal: {
                noResultsText: "未找到相关内容",
                resetButtonTitle: "清除关键词",
                footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
              },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: "github", link: "https://github.com/telior-app/telior-docs" }],
  },
  locales: {
    root: {
      label: "简体中文",
      lang: "zh-CN",
      title: "Telior 文档",
      description: "Telior 个人移动 PC 官方文档：安装上手、免驱适配屏、网络中继、CLI 与 MCP 接入。",
      themeConfig: {
        nav: [
          { text: "快速上手", link: "/guide/getting-started" },
          { text: "网络与中继", link: "/network/connections" },
          { text: "CLI 与 MCP", link: "/developer/cli" },
          { text: "安全与开源", link: "/security/security-and-privacy" },
          { text: "官网", link: "https://cn.telior.app" },
        ],
        sidebar: [
          {
            text: "上手与使用",
            items: [
              { text: "快速上手", link: "/guide/getting-started" },
              { text: "全平台安装与权限", link: "/guide/platforms" },
              { text: "画质、引擎与适配屏", link: "/guide/display-and-engine" },
              { text: "手机操控与 iPhone Duo", link: "/guide/mobile-and-duo" },
            ],
          },
          {
            text: "网络与中继",
            items: [
              { text: "连接路径与选路", link: "/network/connections" },
              { text: "一键自建中继", link: "/network/self-hosted-relay" },
              { text: "社区节点共建", link: "/network/community-relays" },
            ],
          },
          {
            text: "CLI、MCP 与开发",
            items: [
              { text: "CLI 命令行指南", link: "/developer/cli" },
              { text: "MCP 跨机接入", link: "/developer/mcp" },
              { text: "SDK 与插件生态", link: "/developer/sdk-and-plugins" },
            ],
          },
          {
            text: "安全、开源与问答",
            items: [
              { text: "安全、隐私与反诈", link: "/security/security-and-privacy" },
              { text: "开源共创与兑换", link: "/security/open-source" },
              { text: "常见问题", link: "/security/faq" },
            ],
          },
        ],
        editLink: {
          pattern: "https://github.com/telior-app/telior-docs/edit/main/docs/:path",
          text: "在 GitHub 上编辑此页",
        },
        outline: { label: "本页目录", level: [2, 3] },
        docFooter: { prev: "上一篇", next: "下一篇" },
        returnToTopLabel: "返回顶部",
        sidebarMenuLabel: "目录",
        darkModeSwitchLabel: "深浅外观",
        langMenuLabel: "切换语言",
      },
    },
    en: {
      label: "English",
      lang: "en-US",
      link: "/en/",
      title: "Telior Docs",
      description: "Official Telior documentation for personal mobile PC setup, adaptive displays, networking, relays, CLI and MCP.",
      themeConfig: {
        nav: [
          { text: "Guide", link: "/en/guide/getting-started" },
          { text: "Networking", link: "/en/network/connections" },
          { text: "CLI & MCP", link: "/en/developer/cli" },
          { text: "Security", link: "/en/security/security-and-privacy" },
          { text: "Website", link: "https://telior.app" },
        ],
        sidebar: [
          {
            text: "Getting Started",
            items: [
              { text: "Quick Start", link: "/en/guide/getting-started" },
              { text: "Platforms & Permissions", link: "/en/guide/platforms" },
              { text: "Display & Native Engine", link: "/en/guide/display-and-engine" },
              { text: "Mobile & iPhone Duo", link: "/en/guide/mobile-and-duo" },
            ],
          },
          {
            text: "Networking & Relays",
            items: [
              { text: "Connection Paths", link: "/en/network/connections" },
              { text: "Self-Hosted Relay", link: "/en/network/self-hosted-relay" },
              { text: "Community Relays", link: "/en/network/community-relays" },
            ],
          },
          {
            text: "CLI, MCP & SDK",
            items: [
              { text: "CLI Guide", link: "/en/developer/cli" },
              { text: "MCP Bridge Setup", link: "/en/developer/mcp" },
              { text: "SDK & Plugins", link: "/en/developer/sdk-and-plugins" },
            ],
          },
          {
            text: "Security & Open Source",
            items: [
              { text: "Security & Privacy", link: "/en/security/security-and-privacy" },
              { text: "Open Source & Redeem", link: "/en/security/open-source" },
              { text: "FAQ", link: "/en/security/faq" },
            ],
          },
        ],
        editLink: {
          pattern: "https://github.com/telior-app/telior-docs/edit/main/docs/:path",
          text: "Edit this page on GitHub",
        },
        outline: { label: "On this page", level: [2, 3] },
        docFooter: { prev: "Previous", next: "Next" },
        returnToTopLabel: "Back to top",
        sidebarMenuLabel: "Menu",
        darkModeSwitchLabel: "Appearance",
        langMenuLabel: "Language",
      },
    },
  },
});
