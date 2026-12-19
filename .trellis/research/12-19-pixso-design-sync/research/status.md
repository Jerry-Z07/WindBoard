# 交付状态与验证记录（2026-12-20 更新）

## 已交付

### Pixso 文件 `mVXh4uGTaNhRgRNlGzuPgA`

| Page | 顶层 Frame 数 | 内容 |
|---|---:|---|
| `00 · 封面 Cover` | 1 | 封面（标题、平台徽标、目录、事实源） |
| `01 · 设计系统 Design System` | 5 | DS/Cover、DS/Colors、DS/Typography、DS/Spacing & Radius、DS/Components |
| `02 · 设计标准 Design Standards` | 10 | 平台语言、布局栅格、色彩分工、字体、形状与高度、状态、无障碍、双端差异、文案 |
| `03 · 桌面端页面 Desktop` | 20 | 主窗口 ×2、Dock 编辑层、屏幕批注工具栏、浮层 ×4、设置页 ×8、对话框 ×4 |
| `04 · 网页端页面 Web` | 24 | 宽屏外壳 ×2、窄屏、更多浮层、浮层 ×4、设置对话框 ×6、对话框 ×6、选区操作栏、形状属性、提醒栈、Dock 编辑层 |

合计 **60 个顶层 Frame**。

### 设计系统资产

- 变量集合 `WindBoard Tokens`：Light / Dark 双模式，**84 个变量**。
  - 颜色变量 43 个：winui 语义令牌 + WindBoard 固定令牌。
  - 数值变量 41 个：space/*（2–48）、radius/*（4–22）、size/*（Dock、页面、浮层、设置页、提醒栈等）。
- 文本样式 **10 个**：`WB/Type/Display` 32/40 Bold、`TitleLarge` 28/36 Bold、`Title` 20/28 Bold、`Subtitle` 16/22 Bold、`BodyStrong` 14/20 Bold、`Body` 14/20 Regular、`Caption` 12/16 Regular、`CaptionStrong` 12/16 Bold、`Small` 11/14 Regular、`Mono` 13/18 Inter Regular。
- 颜色样式（Paint Styles）**12 个**：Canvas Background、Dock Plate、Dock Checked、Accent Selection、Accent Fill Light/Dark、Surface Light/Dark、Text Primary Light/Dark、Focus Outer Light/Dark。
- 效果样式（Effect Styles）**2 个**：`WB/Elevation/Flyout`（0 8 24 / 12%）、`WB/Elevation/Dialog`（0 16 40 / 18%）。
- 主组件 **16 个**：Button/Primary、Button/Standard、Button/Subtle、Dock/Button、Dock/Button Checked、Dock/Plate、ToggleSwitch/On、ToggleSwitch/Off、ComboBox、SettingsCard、Flyout/Panel、Pages/Item、Dialog/Frame、Selection/Handle、Dock/PageIndicator、Badge/Info。

## 生成方式

- 设计系统页与设计标准页：`eval_script` 原生节点 + 变量/样式/组件 API。
- 页面稿：`code_to_design`（HTML/CSS → 可编辑 Frame/Text/Rect），再通过 `eval_script` 拆分到目标 Page、命名、定位；模板 CSS 统一使用 Microsoft YaHei UI 与事实源色值。
- 通过截图抽查：封面、颜色/字体/间距/组件页、状态矩阵、桌面主窗口（空/含内容）、桌面设置（常规/快捷键/书写）、桌面画笔浮层、网页宽屏外壳、网页设置（常规/书写）、网页窄屏、网页 Dock 编辑层。

## 已知限制

- 设计稿字体使用 Microsoft YaHei UI（Pixso 无 Segoe UI Variable），字重以 Bold 近似 SemiBold；等宽样式使用 Inter。
- 图标以几何符号/字符近似（Pixso 无 Segoe Fluent Icons），如 `✒`、`▷`、`◻`、`◇`、`←`、`→`。
- HTML 转换产生的图层为嵌套 Frame（div 结构），文本与形状均可编辑，但不是变量绑定；变量、样式与主组件集中在设计系统页。
- 网页端设置对话框按代码约定为 900×640；桌面端按 900×660 绘制。
- Pixso 同一文件当前仅允许 1 个变量集合，因此颜色与数值变量统一放在 `WindBoard Tokens`（按 `winui/`、`wb/`、`space/`、`radius/`、`size/` 分组）。
