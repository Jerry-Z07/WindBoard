# 实施清单：Pixso 设计同步

## 0. 启动前

- [x] 确认任务状态切换为 `in_progress`。
- [x] 复核 Pixso 文件状态：初始 1 个空页面、0 变量/样式/组件。
- [x] 准备事实源清单（见 `research/design-facts.md`）。

## 1. 页面骨架

- [x] 重命名 `页面 1` 为 `00 · 封面 Cover`。
- [x] 创建 `01 · 设计系统 Design System`、`02 · 设计标准 Design Standards`、`03 · 桌面端页面 Desktop`、`04 · 网页端页面 Web`。
- [x] 回读 5 个 Page 的名称与顺序。

## 2. 设计系统

- [x] 创建变量集合 `WindBoard Tokens`（Light / Dark 双模式），写入 43 个颜色变量与 41 个数值变量（space / radius / size）。
- [x] 文本样式 `WB/Type/*` 完整集（10 个：Display / TitleLarge / Title / Subtitle / BodyStrong / Body / Caption / CaptionStrong / Small / Mono）。
- [x] 效果样式 `WB/Elevation/Flyout`、`WB/Elevation/Dialog`。
- [x] 关键颜色 Paint Styles 12 个（Canvas Background、Dock Plate、Dock Checked、Accent Selection、Accent Fill Light/Dark、Surface Light/Dark、Text Primary Light/Dark、Focus Outer Light/Dark）。
- [x] 生成 `DS/Cover`、`DS/Colors`、`DS/Typography`、`DS/Spacing & Radius`、`DS/Components`。
- [x] 生成 14 个可复用主组件：Button ×3、Dock/Button ×2、Dock/Plate、ToggleSwitch ×2、ComboBox、SettingsCard、Flyout/Panel、Pages/Item、Dialog/Frame、Selection/Handle、Dock/PageIndicator、Badge/Info。
- [x] 回读变量/样式/组件数量。

## 3. 设计标准

- [x] `ST/Cover`
- [x] `ST/Platform & Language`
- [x] `ST/Layout & Grid`
- [x] `ST/Color Usage`
- [x] `ST/Typography`
- [x] `ST/Shape & Elevation`
- [x] `ST/States`
- [x] `ST/Accessibility`
- [x] `ST/Platform Differences`
- [x] `ST/Copy`

## 4. 桌面端页面

- [x] `Desktop/MainWindow-Empty`（1440×900）
- [x] `Desktop/MainWindow-Content`
- [x] `Desktop/DockEditOverlay`
- [x] `Desktop/ScreenAnnotation-Toolbar`
- [x] `Desktop/Flyout-Pen`、`Flyout-Eraser`、`Flyout-Shape`、`Flyout-Pages`
- [x] `Desktop/Settings-General`、`Appearance`、`Writing`、`Shortcuts`、`Dock`、`About`、`Camouflage`、`Debug`
- [x] `Desktop/Dialog-Export`、`Dialog-Import`、`Dialog-Confirm`、`Dialog-ShortcutEdit`
- [x] 共 20 个顶层 Frame，已回读尺寸与名称。

## 5. 网页端页面

- [x] `Web/Shell-Wide-Empty`（1024×681，无标题栏）
- [x] `Web/Shell-Wide-Content`
- [x] `Web/Shell-Narrow`（360×640）
- [x] `Web/Flyout-NarrowMore`
- [x] `Web/Flyout-Pen`、`Flyout-Eraser`、`Flyout-Shape`、`Flyout-Pages`
- [x] `Web/Settings-General`、`Appearance`、`Writing`、`Shortcuts`、`Dock`、`About`（900×640）
- [x] `Web/Dialog-Export`、`Dialog-Import`、`Dialog-Confirm`、`Dialog-CanvasColor`、`Dialog-ElementCardTheme`、`Dialog-Recovery`
- [x] `Web/Overlay-SelectionActionBar`、`Overlay-ShapeProperties`、`ReminderStack`、`DockEditOverlay`
- [x] 共 24 个顶层 Frame，已回读尺寸与名称。

## 6. 验证与收尾

- [x] 结构校验：5 个 Page、60 个 Frame、16 个组件、84 个变量（43 颜色 + 41 数值）、10 个文本样式、12 个 Paint Style、2 个 Effect Style。
- [x] 视觉抽查（截图）：Cover、DS/Colors、DS/Typography、DS/Spacing、DS/Components、ST/States、Desktop/MainWindow-Empty/Content、Desktop/Settings-General/Shortcuts/Writing、Desktop/Flyout-Pen、Web/Shell-Wide-Empty、Web/Settings-General/Writing、Web/Shell-Narrow、Web/DockEditOverlay。
- [x] 事实源抽样核对：Dock 尺寸/圆角/选中色、三强调色、画布背景、文案。
- [x] 记录已知限制与未覆盖项（见 `research/status.md`）。
- [x] 补全数值变量、完整文本样式/效果样式/Paint Styles。
- [ ] 补查剩余 Frame 截图（可选）。

## 校验命令

```bash
python ./.trellis/scripts/task.py current --source
```

## 回滚点

- 页面骨架 → 设计系统 → 设计标准 → 桌面端页面 → 网页端页面。
- 回滚方式：按 Frame 名称前缀（`Desktop/`、`Web/`、`DS/`、`ST/`）删除对应顶层 Frame。
