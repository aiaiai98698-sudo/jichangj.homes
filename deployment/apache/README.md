# Apache 静态部署指南（首选托管方式）

1. **生成生产构建产物**（仅在获得正式上线授权后执行）：
   ```bash
   INDEXABLE=true npm run build
   ```
2. **上传产物**：将 `docs/.vitepress/dist/` 目录内全部静态文件（包含隐藏文件或配合 `deployment/apache/.htaccess`）上传至 Apache 站点根目录（`DocumentRoot`），不要上传 `data/` 源码或原始知识库 TXT。
3. **检查模块启用**：确保 Apache 已启用 `mod_rewrite`、`mod_headers`、`mod_deflate` 与 `mod_mime`，且站点配置 `AllowOverride All`。
4. **上线后 HTTP 核验清单**：
   - `curl -I https://jichangj.homes/` → HTTP `200`，响应头不含 `X-Robots-Tag: noindex`。
   - `curl -s https://jichangj.homes/robots.txt` → 允许抓取并指向 `https://jichangj.homes/sitemap.xml`。
   - `curl -I https://jichangj.homes/sitemap.xml` → `200 OK`、`Content-Type: application/xml`，不回退首页 HTML。
   - `curl -I https://jichangj.homes/brands/guangsuyun/` → `200 OK`。
   - `curl -I https://jichangj.homes/non-existent-check-404/` → 真实 HTTP `404`。
   - `curl -I https://jichangj.homes/pagefind/pagefind.js` → `200 OK`。
