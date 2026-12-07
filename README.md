# chocofly233

基于 [Axi-Theme](https://github.com/Axi404/Axi-Theme) 的 Astro 个人网站。默认使用英文，中文版位于 `/zh`。首页展示关注方向、教育经历、论文、博客和奖项，`/blog` 是博客页面，`/life` 记录电竞和音乐日常。网站支持深浅色切换、文章归档、标签和 Pagefind 搜索。

## 本地预览

使用 Node.js 24 与 pnpm 10.28.2。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

用 `pnpm build` 运行类型检查、生成静态站点并构建搜索索引。使用 `pnpm preview` 查看构建后的站点。

## 更新内容

- 站名、作者名、描述和公开联系方式在 `src/site.config.ts`。
- 显示名、头像链接、公开邮箱、关注方向和教育经历在 `src/profile.ts`。
- 日常页的歌曲榜单在构建时读取网易云公开周榜。GitHub Pages 的发布工作流每六小时尝试刷新，接口暂不可用时页面显示随源码保存的快照和对应更新时间。
- 中文文章放在 `src/content/blogs/文章目录/index.md`。英文译文可放在同目录的 `index-en.md`。
- favicon 在 `public/favicon/`。默认分享封面在 `public/images/social-card.webp`。

## 发布到 GitHub Pages

1. 在 GitHub 创建名为 `你的用户名.github.io` 的公开仓库。
2. 将本项目推送到新仓库的 `main` 分支。仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 进入 **Actions → Deploy blog to GitHub Pages**。如果首次推送早于启用 Pages，手动运行工作流一次。成功后打开 `https://你的用户名.github.io/`。

工作流自动从 GitHub 仓库所有者确定站点域名。此配置面向个人站点的根路径。以后推送到 `main` 会自动更新线上站点。

## 主题与许可证

本项目修改自 [Axi404/Axi-Theme](https://github.com/Axi404/Axi-Theme)，附有上游的 [Apache-2.0 许可证](LICENSE)。改动涉及首页、站点内容和 GitHub Pages 部署配置。

仓库中的山景照片由 [Daniel R.](https://unsplash.com/photos/mountain-ridges-above-clouds-at-golden-hour-RJngzT0LRJE) 拍摄，使用 [Unsplash License](https://unsplash.com/license)。

校徽素材来自[西安电子科技大学党委宣传网](https://xcb.xidian.edu.cn/info/1008/1094.htm)和[天津大学官网](https://www.tju.edu.cn/tdgk/tdbs.htm)。
