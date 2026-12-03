# 12 / Feather — 本地离线版（蜂鸟 + 树麻雀）

基于 [Theo Tillberg 的 Codevember 2026 / 12 · Feather](https://github.com/ttillberg/codevember-2026) 的本地复刻与二次扩展。原项目 MIT 许可，版权归原作者所有（见 `LICENSE`）。

## 运行

双击 `index.html` 即可，**完全离线**，无需服务器、无需代理。

- 默认：紫喉蜂鸟（mountain-gem）
- 右上角 `⇄ 蜂鸟/麻雀` 按钮，或地址栏末尾加 `?sparrow`：树麻雀（Passer montanus）

交互：鼠标拖拽旋转视角；右上全屏按钮隐藏 UI；手机可开陀螺仪倾斜环视；键盘快捷键 `空格` 惊飞、`F` 飞走、`R` 炸毛、`C` 换配色、`G` 放虫子、`D` 演示时间线、`P` 暂停、`W` 图纸模式、`H` 头部线框。

## 目录

| 文件 | 说明 |
|---|---|
| `index.html` / `style.css` | 页面入口与 UI（含鸟类切换按钮） |
| `app.js` | 打包后的 Three.js 主程序，树枝模型已 base64 内嵌，可离线运行 |
| `app-hummingbird-backup.js` | 原版蜂鸟 JS 备份（切换麻雀前的版本） |
| `branch.glb` | 树枝模型原始文件（已内嵌进 `app.js`，可删） |
| `source-ts/` | 完整 TypeScript 源码 + 新增的 `bird/sparrow.ts` |
| `SOURCE-README.md` | 原作者的项目说明（How / Learned） |

## 关于麻雀

`source-ts/bird/sparrow.ts` 是新增的物种数据文件——树麻雀（*Passer montanus*）的完整 `Species` 对象：14cm 体长、短粗圆锥喙、栗褐头顶、白颊黑耳斑、黑喉白颈环、褐背灰腹。麻雀几乎没有结构色，所有 `iriStrength` 设为 0，靠色素色和纹理出效果。

改动通过 `bird/index.ts` 导出、`main.ts` 中 `?sparrow` 参数选择物种；`tsc --noEmit` 零错误、`vite build` 构建通过。

## 技术栈

Three.js 0.187 + TypeScript 5.9 + Vite 7。79 根骨骼、约 1.1 万片程序化羽毛、顶点着色器绕羽根 hinging、艺术化结构色、分级景深 + 胶片调色后处理。
