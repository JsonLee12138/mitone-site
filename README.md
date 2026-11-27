# 米调云创官网 (MiTone Cloud Site)

面向小米与 Redmi 手机摄影用户的专业模式预设创作与分享平台 **米调云创** 官方网站，基于 Astro 7、React Islands 与 UnoCSS 构建。

- 线上地址：https://mitone.jsonlee12138.com
- 代码仓库：https://github.com/JsonLee12138/mitone-site
- 开源协议：MIT License

## 常用命令

- `pnpm dev`: 启动本地开发服务器
- `pnpm sync`: 从官方服务端同步最新 APK 发布状态与隐私政策、用户协议文本
- `pnpm build`: 先执行 `pnpm sync`，再构建静态产物至 `dist/`
- `pnpm preview`: 本地预览 `dist/` 构建结果
- `pnpm check`: 运行 `astro check` 与 `vp check`（类型、Lint 与格式化校验）
- `pnpm test`: 运行 `node --test` 单元测试（接口解析与多语言完整性校验）

## 环境变量

- `SITE_URL`: 生产环境完整域名，默认 `https://mitone.jsonlee12138.com`。用于构建 `canonical`、`hreflang`、绝对路径 `og:image`、JSON-LD 以及 `sitemap.xml` / `robots.txt`。
- `MITONE_API_BASE_URL`: 服务端接口地址，默认 `https://mitone-api.chiyu.site`。

## 重新生成 OG 分享图

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --hide-scrollbars --allow-file-access-from-files \
  --window-size=1200,630 --force-device-scale-factor=1 \
  --screenshot=public/og-image.png \
  "file://$(pwd)/scripts/og/og.html"
```

## 部署（Cloudflare Pages）

仓库已接入 **Cloudflare Pages** Git 自动部署，推送代码至 `main` 分支后将自动触发构建与上线：

- 生产分支：`main`
- 构建命令：`pnpm build`
- 构建输出目录：`dist`
- Node 版本：`NODE_VERSION=24.4.1`
- 自定义域名：`mitone.jsonlee12138.com`
