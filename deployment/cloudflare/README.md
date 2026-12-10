# Cloudflare Pages 备用部署指南

1. **零配置自动识别**：仓库根目录已放置 `.node-version`（`22`）及 `package.json` `engines.node >= 20`。
2. **Cloudflare Pages 控制台配置**：
   - **构建命令**：`npm run build`
   - **构建输出目录**：`docs/.vitepress/dist`
   - **生产环境变量**（仅在正式上线授权后设置）：`INDEXABLE=true`
   - **预览分支（Preview）**：保持 `INDEXABLE=false`（默认即输出 `noindex, nofollow` 与受限 `robots.txt`），防止 `*.pages.dev` 预览链接被搜索引擎索引。
3. **静态头与重定向**：构建产物自动携带 `_headers` 与 `_redirects`，确保安全头、XML 实时缓存及 `404.html` 正常工作。
