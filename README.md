# 光之本命职业测试

FF14 玩家向娱乐同人人格测试。项目是纯静态网页，可以直接部署到 Netlify、Vercel、GitHub Pages 等平台。

## 发布前检查

- 分享标题与描述已写在 `index.html` 的 meta 标签里。
- 结果页二维码会在公网部署后自动生成；本地 `file://` 打开时只显示占位提示。
- 页面包含同人免责声明：本测试与 SQUARE ENIX 或《最终幻想 XIV》官方无关联。

## 当前远程素材

- 首页背景使用国服官方资源页的 7.0 壁纸：
  - 桌面：`https://static.web.sdo.com/jijiamobile/pic/ff14/wallpaper/20240927patch70/ffxiv_7.0patch_01_2560x1440.jpg`
  - 手机：`https://static.web.sdo.com/jijiamobile/pic/ff14/wallpaper/20240927patch70/ffxiv_7.0patch_01_1080x1920.jpg`
- 职业图标通过 Gamer Escape 文件重定向加载，并带有单字兜底。
- 二维码通过 `api.qrserver.com` 生成。

正式发布或长期传播时，建议把背景图和职业图标下载到本地 `assets/` 目录，再把 CSS/JS 里的 URL 改成本地路径，避免外链失效。
