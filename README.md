# HuHuKey's Blog

Personal technical blog powered by **Hexo** & **Butterfly**, automatically built and deployed via GitHub Actions to [huhukey.github.io](https://huhukey.github.io).

## Features

- **Theme**: Hexo Butterfly (`v5.x`) with custom Quiet Twilight & Brass Study glassmorphism styling (`source/css/custom.css`).
- **Auto-Cover Plugin (`scripts/auto-cover.js`)**: Automatically uses the first embedded image as a post's cover, or generates a center-safe `4:3` editorial typography title card when a post has no images.
- **Math & Code**: Built-in KaTeX formula rendering, Mac-style syntax highlighting with one-click copy, local search, and reading time estimation.
- **CI/CD**: Automated build and deployment via `.github/workflows/pages.yml`.

## Writing a New Post

Add a Markdown file under `source/_posts/` with front matter:

```yaml
---
title: 文章标题
date: 2026-12-08 12:00:00
categories:
  - 分类名
tags:
  - 标签1
  - 标签2
---
```

Push to `main` and GitHub Actions will build and publish automatically.
