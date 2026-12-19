# 设计事实源与页面清单（调研记录）

## 1. Pixso 环境

- 文件：`mVXh4uGTaNhRgRNlGzuPgA`，MCP `pixso-desktop-mcp v3.0.10.2`，seat=creator，permission=editable。
- 初始状态：1 个页面 `页面 1`（id `0:1`），0 子节点、0 变量、0 样式、0 组件。
- 可用写 API：`createPage` / `createFrame` / `createText` / `createRectangle` / `createEllipse` / `createLine` / `createComponent` / `createPaintStyle` / `createTextStyle` / `createEffectStyle` / `group` / `loadFontAsync` / `listAvailableFontsAsync`。
- 变量 API：`pixso.variables.createVariableCollection` / `createVariable` / `createVariableAlias` / `getLocalVariableCollectionsAsync`。
- 字体（211 个 family）：含 `Microsoft YaHei UI`、`Microsoft YaHei`、`Noto Sans SC`、`Source Han Sans CN`、`Inter`、`Noto Sans`；不含 `Segoe UI Variable`。
- 注意：`eval_script` 中不要枚举 `pixso` 全部键或访问 `pixso.root`（会触发 `get_currentUser`/`get_activeUsers` 被拒）；用 `pixso.currentPage` 与具体 API 调用。

## 2. 颜色令牌（来源 `web/src/styles/winui-tokens.css`、`tokens.css`）

### Light（:root / .wb-winui-light）

- 表面：base `#F3F3F3`、secondary `#EEEEEE`、tertiary `#F9F9F9`、quarternary `#FFFFFF`
- 卡片/控件：card bg `rgba(255,255,255,.702)`、card stroke `rgba(0,0,0,.059)`、surface stroke `rgba(117,117,117,.40)`、control fill `rgba(255,255,255,.702)`、control stroke `rgba(0,0,0,.059)`、control strong stroke `rgba(0,0,0,.447)`、divider `rgba(0,0,0,.059)`
- 文本：primary `rgba(0,0,0,.894)`、secondary `rgba(0,0,0,.62)`、tertiary `rgba(0,0,0,.447)`、disabled `rgba(0,0,0,.361)`、inverse `#FFFFFF`
- 微妙填充：secondary `rgba(0,0,0,.035)`、tertiary `rgba(0,0,0,.023)`
- 焦点：inner `rgba(255,255,255,.702)`、outer `rgba(0,0,0,.894)`
- 遮罩：`rgba(0,0,0,.302)`
- 强调：system accent `#0078D4`、dark-1 `#0067C0`、dark-2 `#003E92`、dark-3 `#001A68`、light-2 `#4CC2FF`、light-3 `#99EBFF`
- accent fill default `#0067C0`、secondary 90%、tertiary 80%；accent text primary `#003E92`、secondary `#001A68`、tertiary `#0067C0`；accent tint `#EBF3FA` / `#E0EDF7` / `#D6E7F5`、tint stroke `#B3D1EC`
- 圆角：control 4、overlay 8

### Dark（:root[data-theme='dark']）

- 表面：base `#202020`、secondary `#1C1C1C`、tertiary `#282828`、quarternary `#2C2C2C`
- 卡片/控件：card bg `rgba(255,255,255,.051)`、card stroke `rgba(0,0,0,.098)`、surface stroke `rgba(117,117,117,.40)`、control fill `rgba(255,255,255,.059)`、control stroke `rgba(255,255,255,.071)`、control strong stroke `rgba(255,255,255,.549)`、divider `rgba(255,255,255,.082)`
- 文本：primary `#FFFFFF`、secondary `rgba(255,255,255,.773)`、tertiary `rgba(255,255,255,.529)`、disabled `rgba(255,255,255,.365)`、inverse `#000000`、on-accent `#000000`
- 微妙填充：secondary `rgba(255,255,255,.059)`、tertiary `rgba(255,255,255,.039)`
- 焦点：inner `rgba(0,0,0,.702)`、outer `#FFFFFF`
- 强调：accent fill `#4CC2FF`、secondary 90%、tertiary 80%；accent text primary/secondary `#99EBFF`、tertiary `#4CC2FF`；accent tint `#30414A` / `#334B58` / `#355667`、tint stroke `#3D7B9B`

### WindBoard 固定令牌（`tokens.css`）

- 画布背景 `#2E2F33`；浮层外边距 14；提醒栈宽 420、间距 10
- 文本别名：`--wb-text-*` → `--winui-text-fill-*`
- 强调分层：选区 `#0078D4`、设置/对话框 `AccentFillColorDefault`、Dock 选中 `#1976D2`
- Dock：底板圆角 14、不透明度 0.85、颜色 `#F2F2F2`、内边距 5、按钮间距 4
- Dock 按钮：60×52、圆角 10、内边距 8×6、图标 20、文字 11、文字间距 3、前景 `rgba(0,0,0,.894)`、hover `rgba(255,255,255,.078)`、pressed `rgba(255,255,255,.133)`、checked `#1976D2`、checked 前景 `#FFFFFF`
- Dock 分隔线：1×30、`rgba(0,0,0,.40)`
- 页面 Dock：按钮 52、指示器 84×52、字号 12
- 页面面板：宽 280、缩略图高 104、删除按钮 24、圆角 12、内边距 8、下边距 8
- 选择手柄：14×14、白色
- 画笔浮层：色块 44×44 圆角 22、边框 2、粗细按钮 44×44 圆角 10；标题 14 SemiBold、内边距 16/12/16/10、分隔线 `#1A000000`、内容内边距 14、间距 12、色块间距 14
- 擦除浮层：宽 232、间距 10、模式卡圆角 14 + 1px 描边 + 内边距 12×10、标题 12、单选间距 16；清屏条 232×52、圆角 14、文字 15 SemiBold、把手 44×44 圆角 22、底色 `#F2F2F2`、图标 16 `#6B6B6B`、左边距 6
- 形状浮层：内容横向间距 8、内边距 12、4 个 44×44 圆角 10 按钮
- 设置：页面内边距 24、卡片组间距 4、宽屏两列阈值 720
- 其它：设置管理图标预览 40×40 圆角 6、Dock 编辑徽标按钮 24×24 圆角 12、编辑层遮罩 `#33000000`、编辑提示条内边距 12×8 圆角 14 不透明度 0.95

## 3. 字体

- 字体栈：`'Segoe UI Variable', 'Segoe UI', system-ui, 'Microsoft YaHei UI', sans-serif`；等宽 `'Cascadia Mono', Consolas, ui-monospace, monospace`。
- 设计稿字体：`Microsoft YaHei UI`（中文正文/标题），拉丁可用 `Inter`。
- 常用字号：11（Dock 标签）、12（描述/小标题/页码）、14（正文/卡片标题/浮层标题）、15（清屏文字）、16（页面面板标题）、20（图标）、26（关于页应用名）、28（设置页标题）。

## 4. 桌面端页面清单（WinUI 3）

| 页面/组件 | 文件 | 关键结构 |
|---|---|---|
| 主窗口 | `MainWindow.xaml` | TitleBar + 画布 `#2E2F33` + 右上提醒栈 + 底部 Dock（左：更多/最小化/导入；中：选择/书写/擦除/形状 + 分隔线 + 撤销/重做；右：上一页/1 / 1/下一页/+） |
| 书写浮层 | `MainWindow.xaml:225-321` | 标题「画笔设置」+ 分隔线 + 3×3 色板 + 粗细三档 |
| 擦除浮层 | `MainWindow.xaml:332-450` | 模式卡（擦除模式 / 点擦 / 笔迹擦）+ 滑动清屏条 |
| 形状浮层 | `MainWindow.xaml:460-519` | 4 个形状按钮：直线/矩形/椭圆/箭头 |
| 页面管理浮层 | `MainWindow.xaml:601-699` | 宽 280、最大高 520、标题「页面管理」、页面卡片（页码 + 删除 + 104 高缩略图） |
| Dock 编辑层 | `DockEditOverlay.xaml` | 半透明遮罩、提示条（拖动排序；减号隐藏，加号恢复。/ 快捷入口显示开关 / 恢复默认 / 完成）、左中右三组编辑 Dock、隐藏/恢复徽标、虚线隐藏轮廓 |
| 设置窗口 | `SettingsWindow.xaml` | TitleBar + 搜索框（320 宽）+ 公告 InfoBar + NavigationView（常规/外观/书写/快捷键/关于，Debug 折叠）+ 内容 Frame |
| 设置-常规 | `GeneralSettingsPage.xaml` | 语言下拉、启动窗口形态、最小化进入屏幕批注开关、伪装入口卡片 |
| 设置-外观 | `AppearanceSettingsPage.xaml` | 画布背景色卡（色块 20×20 圆角 4 + HEX）、Dock 设置入口、元素卡片主题入口；宽屏两列 |
| 设置-书写 | `WritingSettingsPage.xaml` / `PenSettingsPage.xaml` | 预览卡（画笔设置浅色浮层）、色板数量 3~24、默认颜色、粗细滑条开关、三档粗细 |
| 设置-快捷键 | `ShortcutsSettingsPage.xaml` | 说明、键盘区（冲突提醒开关、撤销/重做绑定、恢复默认）、鼠标区（平移/缩放/缩放选区/旋转选区）；编辑对话框 |
| 设置-Dock | `DockSettingsPage.xaml` | 编辑 Dock 卡片、恢复 Dock 默认布局卡片 |
| 设置-关于 | `AboutSettingsPage.xaml` / `SettingsManagementPage.xaml` | 应用图标 56 + 应用名 26、版本、设置管理入口、自动检查更新、下载源、检查更新；设置管理页（导出/导入/恢复默认） |
| 设置-伪装 | `CamouflageSettingsPage.xaml` | 说明、启用开关、窗口标题、图标路径 + 选择 + 清除 + 40×40 预览、创建快捷方式 |
| 设置-调试 | `DebugSettingsPage.xaml` | 日志区 3 卡、设置文件区 3 卡、测试区 4 卡、会话区 1 卡 |
| 导出/导入/确认/快捷键编辑对话框 | `Features/Export`、`Features/Import`、`ShortcutsSettingsPage.xaml` | ContentDialog：格式/页范围/比例/分辨率/DPI/留白/提示/文件名；导入风险确认；快捷键捕获输入框 |
| 屏幕批注工具栏 | `ScreenAnnotationToolbarWindow.xaml` | 浅色底板圆角 14、内边距 6、44×44 按钮：拖动把手（应用图标）+ 分隔线 + 穿透/画笔/擦除/形状/返回应用 |

## 5. 网页端页面清单（React）

| 页面/组件 | 文件 | 与桌面关系 |
|---|---|---|
| 应用外壳 | `ui/shell/AppShell.tsx`、`BoardSurface.tsx` | 对应 MainWindow 画布 + 提醒栈 + Dock；**不渲染标题栏** |
| 宽屏 Dock | `ui/shell/DockBar.tsx` | 左：更多/导入（无最小化）；中：4 工具 + 分隔线 + 撤销/重做；右：翻页/指示器/新增 |
| 窄屏 Dock（≤700px） | `DockBar.tsx` NarrowDock | 4 工具 + 分隔线 + 撤销/重做 + 更多；更多浮层含页面行、导入/导出/设置/全屏/页面管理 |
| 浮层 | `ui/flyouts/{Pen,Eraser,Shape,Pages}Flyout.tsx` | 与桌面同构，强制浅色 |
| 设置对话框 | `ui/dialogs/SettingsWindow.tsx` | 900×640 模态 Dialog；标题栏「设置」+ 搜索 + 关闭；左侧导航 6 项；右侧页面标题 + 描述 + 卡片 |
| 设置-常规 | `settings/pages/GeneralPage.tsx` | 仅语言（跟随系统/中文/English）+ 提示 |
| 设置-外观 | `AppearancePage.tsx` | 画布背景颜色卡、Dock 设置卡、元素卡片主题卡 |
| 设置-书写 | `WritingPage.tsx` | 色板数量增删、色板网格、粗细滑条开关、三档粗细 |
| 设置-快捷键 | `ShortcutsPage.tsx` | 撤销/重做输入框 + 清除、冲突提醒、鼠标手势只读列表 |
| 设置-Dock | `DockPage.tsx` | 提示、编辑 Dock 卡、恢复默认布局卡 + 确认框 |
| 设置-关于 | `AboutPage.tsx` | 版本 0.1.0、导出/导入/恢复默认三卡 + 重置确认 |
| 导出/导入/确认/画布颜色/元素卡片主题/恢复 | `ui/dialogs/*` | 导出含格式/页范围/比例/分辨率/DPI/留白/校验提示/文件名；确认框危险态 |
| 选区操作栏 / 形状属性面板 | `ui/overlay/*` | 画布选中元素后的浮层操作 |
| 提醒条 | `ui/shell/ReminderStack.tsx` | 右上 420 宽、间距 10 |
| Dock 编辑层 | `ui/shell/DockEditOverlay.tsx` | 拖动排序、减号隐藏/加号恢复、窄屏纵向分组 |

## 6. 关键文案（zh-CN）

- 应用名：轻风白板；设置：设置；更多/最小化/导入/导出/全屏/退出/关闭/确定/取消/恢复默认/下一步
- 工具：选择、书写、擦除、形状、直线、矩形、椭圆、箭头、撤销、重做、上一页、下一页、添加页面
- 页面管理、页面指示器默认 `1 / 1`
- 画笔设置、粗细、擦除模式、点擦、笔迹擦、滑动清屏
- Dock 编辑：`拖动排序；减号隐藏，加号恢复。`、`完成`、`编辑 Dock`、`恢复 Dock 默认布局`
- 设置导航：常规、外观、书写、快捷键、关于（调试默认隐藏）
- 语言：语言 / 选择应用显示语言 / 跟随系统 / 中文 / English
- 伪装：伪装 / 替换软件图标和标题
- 导出对话框：导出

## 7. 双端有意差异（设计稿需标注）

- 网页端不渲染标题栏；设置用模态 Dialog 而非独立窗口。
- 网页端不伪造 Mica，使用 `SolidBackgroundFillColorBase`。
- 网页端不渲染「最小化」Dock 项、不实现快捷入口 Dock、不做伪装/屏幕批注/自动更新检查。
- 网页端窄屏（≤700px）使用单段紧凑栏与「更多」浮层；≤900px 中段改为非脱流居中。
- 网页端新增：自动保存/崩溃恢复、设置导出 JSON、`Ctrl+A`/`Esc`/`Delete` 快捷键、选择手柄方向光标与框选填充。
- 强调色三分不可互换：选区 `#0078D4`、设置/对话框 `AccentFillColorDefault`、Dock 选中 `#1976D2`。
