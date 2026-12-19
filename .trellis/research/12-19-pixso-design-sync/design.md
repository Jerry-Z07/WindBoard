# 技术设计：WindBoard 设计系统同步至 Pixso

## 1. 背景与现状

- Pixso 文件：`mVXh4uGTaNhRgRNlGzuPgA`（`pixso.cn/app/design/...`），当前仅 1 个空页面 `页面 1`（id `0:1`），0 变量、0 样式、0 组件。
- 可用能力（已通过 MCP 探测）：
  - Plugin API：`pixso.createPage`、`createFrame`、`createText`、`createRectangle`、`createEllipse`、`createLine`、`createComponent`、`createPaintStyle`、`createTextStyle`、`createEffectStyle`、`group`、`loadFontAsync`、`listAvailableFontsAsync`。
  - 变量：`pixso.variables.createVariableCollection`、`createVariable`、`createVariableAlias`、`getLocalVariableCollectionsAsync`。
  - 写入工具：`apply_design`（操作语句 + `E(script)`）与 `eval_script`（可直接写，需回读校验）。
- 字体：可用列表含 `Microsoft YaHei UI`、`Microsoft YaHei`、`Noto Sans SC`、`Source Han Sans CN`、`Inter`、`Noto Sans`；不含 `Segoe UI Variable`。

## 2. Page 架构

| Page 名 | 内容 | 主要 Frame |
|---|---|---|
| `00 · 封面 Cover` | 标题、版本、事实源、目录、平台说明 | `Cover` |
| `01 · 设计系统 Design System` | 变量、颜色、字体、间距/圆角、效果、组件库 | `Tokens/Colors`、`Tokens/Typography`、`Tokens/Spacing & Radius`、`Components/...` |
| `02 · 设计标准 Design Standards` | 平台语言、布局、色彩、字体、形状、状态、无障碍、双端差异、文案 | `Standards/...` 分区 Frame |
| `03 · 桌面端页面 Desktop` | WinUI 3 主窗口、浮层、Dock 编辑层、设置窗口、对话框 | `Desktop/MainWindow-Empty` 等 |
| `04 · 网页端页面 Web` | React 应用外壳（宽/窄）、浮层、设置对话框、对话框、浮层控件 | `Web/Shell-Wide-Empty` 等 |

坐标约定：每个 Page 内 Frame 按 80px 间距网格排布，单行不超过 4 个标准宽 Frame；分区标题用 32px 字号 + 说明文本。

## 3. 令牌映射

### 3.1 颜色变量

- 集合：`WindBoard Colors`，模式 `Light` / `Dark`（若 Pixso 变量模式不可用，则退化为两个集合 `WindBoard Colors / Light`、`WindBoard Colors / Dark`）。
- 命名：`winui/<token>`、`wb/<token>`，与 CSS 变量一一对应，去掉 `--winui-` / `--wb-` 前缀。
- 来源：`web/src/styles/winui-tokens.css` 的 Light/Dark 两套字典 + `web/src/styles/tokens.css` 的固定令牌。
- 关键语义：
  - 强调色三分：`wb/accent-selection` `#0078D4`、`winui/accent-fill-default`（浅 `#0067C0` / 深 `#4CC2FF`）、`wb/dock-checked` `#1976D2`。
  - Dock 强制浅色：`wb/dock-plate-color` `#F2F2F2`、`wb/dock-text-primary` `rgba(0,0,0,0.894)`、`wb/dock-foreground` `#000000`、`wb/dock-hover` `rgba(255,255,255,0.078)`、`wb/dock-pressed` `rgba(255,255,255,0.133)`。
  - 画布默认背景：`wb/canvas-background` `#2E2F33`。

### 3.2 数值变量

- 集合：`WindBoard Dimensions`（`FLOAT`）。
- 分组：`space/*`（2,4,6,8,10,12,14,16,24）、`radius/*`（4,7,8,10,12,14,22）、`size/dock-*`（按钮 60×52、图标 20、文字 11、间距 3、底板内边距 5、按钮间距 4）、`size/page-*`（按钮 52、指示器 84×52、缩略图 104、删除 24）、`size/selection-handle` 14、`size/flyout/pages-width` 280、`size/reminder-stack` 420 宽 / 间距 10。

### 3.3 文本样式

- 字体：`Microsoft YaHei UI`（中文/正文），拉丁数字可用 `Inter`；等宽用 `Consolas`（如可用）或 `Inter`。
- 样式命名 `WB/Type/<Name>`：Display 32/40 Semibold、TitleLarge 28/36 Semibold、Title 20/28 Semibold、Subtitle 16/22 Semibold、BodyStrong 14/20 Semibold、Body 14/20 Regular、CaptionStrong 12/16 Semibold、Caption 12/16 Regular、Small 11/14 Regular、Mono 13/18 Regular。
- 对应 WinUI 控件默认：按钮/正文 14，设置卡片 Header 14 Semibold、Description 12，Dock 标签 11，页面标题 28 或 20（按页面层级）。

### 3.4 效果样式

- `WB/Elevation/Flyout`：`0 8px 24px rgba(0,0,0,0.12)`（Pixso DROP_SHADOW）。
- `WB/Elevation/Dialog`：`0 16px 40px rgba(0,0,0,0.18)`。

## 4. 组件库策略

- 用 `pixso.createComponent()` 创建主组件，放在「设计系统」Page 的 `Components/*` 分区；页面稿中使用 `component.createInstance()` 或等价引用。
- 组件清单（最小集）：
  1. `Button/Primary`、`Button/Standard`、`Button/Subtle`
  2. `ToggleButton/Dock`（Default / Checked）
  3. `Dock/Button`（60×52，图标 20 + 标签 11）
  4. `Dock/Plate`（圆角 14、`#F2F2F2` 85%、内边距 5、间距 4）
  5. `ToggleSwitch`（Off / On）
  6. `ComboBox`（Default）
  7. `SettingsCard`（图标 16 + Header 14 + Description 12 + 尾部控件）
  8. `Flyout/Panel`（圆角 14、1px 描边、内边距 14）
  9. `Pages/Item`（圆角 12、内边距 8、缩略图 104、删除按钮 24）
  10. `Dialog/Frame`（标题 + 内容 + 按钮区）
  11. `Selection/Handle`（14×14 白色圆角/方形手柄）
- 组件内使用变量绑定颜色/圆角（如 API 支持），否则在说明中标注对应 token。

## 5. 页面稿生成策略

- 采用原生节点（Frame / Rectangle / Text / Component）通过 `eval_script` 批量生成，保证可编辑、可检索、可复用。
- 每个 Page 定义一个脚本 prelude：`rect`、`text`、`frame`、`row`、`stack`、`paint`、`hex` 等辅助函数；脚本内不依赖外部文件。
- 页面 Frame 的尺寸：桌面主窗口 1440×900（或 1280×800），设置窗口 900×660（与网页端基线一致），窄屏 360×640；浮层按真实尺寸（画笔浮层约 176×?，擦除 232 宽，页面管理 280 宽，形状浮层约 220×68）。
- 每个 Frame 内部使用绝对定位，坐标按设计规格计算；文本使用 `textAutoResize='HEIGHT'` 或固定宽度 + 行高，避免溢出。
- 生成顺序：封面 → 设计系统（变量/样式/组件）→ 设计标准 → 桌面端页面 → 网页端页面。
- 每批 ≤ 1 个 Page 的一个分区；每批完成后回读节点数量、名称、关键尺寸与颜色，必要时截图抽查。

## 6. 风险与兜底

| 风险 | 兜底 |
|---|---|
| `eval_script` 写 API 被限制 | 改用 `apply_design` 的 `I(...)` 操作与 `E(script)`；必要时用 `code_to_design` 生成页面 Frame 再调整 |
| 变量模式 API 与 Figma 不完全一致 | 先做 1 个集合/1 个变量的最小探测，失败则用 Light/Dark 两套集合或纯样式兜底 |
| 字体加载失败或中文缺字 | 使用 `Microsoft YaHei UI` / `Noto Sans SC`；脚本中 `loadFontAsync` 失败时回退 `Inter` 并记录 |
| 单脚本过大/超时 | 拆分脚本（每个 Frame 或每 2-3 个 Frame 一次），失败批次独立重试，避免重复创建 |
| 节点重名/重复 | 以 Frame 名为幂等键，重跑前删除同名 Frame 或先查询再创建 |
| 画布已有用户内容 | 当前为空；创建前再次确认 `currentPage.children.length`，不删除非本次创建的节点 |

## 7. 验证

- 结构回读：每个 Page 的 `children` 名称、数量；关键 Frame 的 `width/height`、子节点数、文本内容。
- 视觉抽查：对封面、设计系统、设计标准、主窗口、设置窗口、网页外壳等关键 Frame 取截图检查。
- 事实源核对：颜色/尺寸/文案抽样与 `winui-tokens.css`、`tokens.css`、XAML、`.resw` 对照。
- 记录已知限制（字体差异、Pixso 与 WinUI 渲染差异、未覆盖的次要页面）。
