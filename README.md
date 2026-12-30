# Telior Docs

Official bilingual documentation site for **Telior** — your personal mobile PC. Built with **VitePress** and published via **GitHub Pages** from [`telior-app/telior-docs`](https://github.com/telior-app/telior-docs) to [Telior Docs](https://telior-app.github.io/telior-docs/en/).

Telior 个人移动 PC 的中英双语官方文档站，基于 **VitePress** 构建，通过 [`telior-app/telior-docs`](https://github.com/telior-app/telior-docs) 经 **GitHub Pages** 发布至 [Telior 文档](https://telior-app.github.io/telior-docs/)。

## Local Development / 本地开发

```bash
pnpm install
pnpm dev      # http://127.0.0.1:8192
```

## Build & Verify / 构建与校验

```bash
pnpm test     # 验证中英文页面对齐、导航/侧栏链接与术语边界
pnpm build    # 构建默认根路径产物（docs/.vitepress/dist）
```

Test GitHub Pages subpath builds / 测试子路径构建：

```bash
DOCS_BASE=/telior-docs/ pnpm build
```

## GitHub Pages Deployment / 部署到 GitHub Pages

1. Push this directory as a standalone repository (`telior-app/telior-docs`) with `main` as the default branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml) reads `steps.pages.outputs.base_path` automatically as `DOCS_BASE`, runs `pnpm test`, builds VitePress, and publishes to GitHub Pages.
4. Optional custom domain: once the DNS-only CNAME for `docs.telior.app` resolves to `telior-app.github.io`, set **Settings → Pages → Custom domain** to `docs.telior.app` and rerun the workflow to build with `base_path` set to `/`.
