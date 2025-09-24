# 用於驗證 unified.js/remark-parse 處理 Markdown 文件的測試程式

一個基於 [unified.js](https://unifiedjs.com/) 生態系統的 Markdown 處理工具，專門用於解析和處理 Markdown 文件，支援 GitHub Flavored Markdown (GFM) 功能，但不包含 AutoLink 功能以避免不必要的自動連結轉換。

## 專案概述

這個專案主要用於研究和解決 Markdown 處理中的特定問題，特別是反斜線轉義字符的處理和空白字符的保留。透過客製化 GFM 擴展套件的組合，避免了一些常見的格式轉換問題。

## 主要功能

- ✅ **GFM 表格支援** - 支援 GitHub 風格的表格語法
- ✅ **任務列表** - 支援 `- [ ]` 和 `- [x]` 格式的任務列表
- ✅ **刪除線** - 支援 `~~text~~` 刪除線語法
- ✅ **腳註** - 支援 GFM 腳註功能
- ❌ **停用 AutoLink** - 刻意停用自動連結功能以避免不當轉換

## 技術架構

### 核心依賴

- **unified** - 統一的文本處理框架
- **remark-parse** - Markdown 解析器
- **remark-stringify** - Markdown 序列化器
- **remark-rehype** - Markdown 轉 HTML 的橋樑

### GFM 擴展套件

本專案使用分離式的 GFM 套件安裝，而非整合的 `remark-gfm`：

```javascript
// 分別安裝的 GFM 套件
"mdast-util-gfm-footnote": "^2.1.0",
"mdast-util-gfm-strikethrough": "^2.0.0",
"mdast-util-gfm-table": "^2.0.0",
"mdast-util-gfm-task-list-item": "^2.0.0",
"micromark-extension-gfm-footnote": "^2.1.0",
"micromark-extension-gfm-strikethrough": "^2.1.0",
"micromark-extension-gfm-table": "^2.1.1",
"micromark-extension-gfm-task-list-item": "^2.1.0"
```

## 安裝與使用

### 安裝依賴

```bash
npm install
```

### 執行程式

```bash
node index.js
```

## 核心程式碼說明

### 處理器配置

```javascript
const file = await unified()
  .use(remarkParse)

  // 個別加入 GFM 擴展，不使用整合的 remark-gfm
  .data('micromarkExtensions', [
    gfmTable(),
    gfmTaskListItem(),
    gfmStrikethrough(),
    gfmFootnote()
    // 注意：這裡故意不包含 autolink literal extension
  ])

  .data('fromMarkdownExtensions', [
    gfmTableFromMarkdown(),
    gfmTaskListItemFromMarkdown(),
    gfmStrikethroughFromMarkdown(),
    gfmFootnoteFromMarkdown()
  ])

  .use(remarkStringify, {
    emphasis: '_',
    bullet: '-',
    rule: '-',
  })
  .processSync(value)
  .toString();
```

## 已知問題與解決方案

### 1. 反斜線轉義字符問題

根據 [CommonMark 規範 0.31.2 版本的 2.4 節](https://spec.commonmark.org/0.31.2/#backslash-escapes)，任何 ASCII 標點符號都可以使用反斜線進行轉義。

**可轉義的 ASCII 標點符號**：

```text
! " # $ % & ' ( ) * + , - . / : ; < = > ? @ [ \ ] ^ _ ` { | } ~
```

**但實際上 remarkParse 只轉義**：

```text
* [ _ ` ~
```

**問題範例**：

- 輸入：`C:\Users\<user>\.gitconfig`
- 錯誤輸出：`C:\Users\<user>.gitconfig`
- 正確應為：`C:\Users\<user>\.gitconfig`

### 2. 空白字符被誤刪問題

**問題範例**：

- 輸入：`如何让 git pull / push / fetch 不用输入账号、密码`
- 錯誤輸出：`如何让 git pull /push/fetch 不用输入账号、密码`
- 正確應為：`如何让 git pull / push / fetch 不用输入账号、密码`

### 3. AutoLink 自動轉換問題

當使用完整的 `remark-gfm` 時，email 地址會被自動轉換為 HTML 連結：

**問題範例**：

- 輸入：`git config user.email "will@example.com"`
- 錯誤輸出：`git config user.email "<will@example.com>"`
- 正確應為：`git config user.email "will@example.com"`

**解決方案**： 停用 AutoLink 功能，分別安裝需要的 GFM 擴展套件。

## 開發歷程

本專案的開發歷程可以透過 Git 提交記錄查看：

```bash
git log --oneline --all
```

**提交歷史**：

- `6891730` - 新增反斜線轉義的說明文件
- `f557df0` - Update dependencies for enhanced Markdown processing
- `3e28576` - Initial commit

## 專案結構

```text
remark1/
├── README.md                    # 專案說明文件
├── ESCAPE_SYMBOL_ANALYSIS.md    # 反斜線轉義分析文件
├── package.json                 # 套件配置文件
└── index.js                     # 主要程式邏輯
```

## 測試範例

專案內建了一個包含各種 Markdown 語法的測試字串，用於驗證處理器的行為：

- Mercury 行星介紹 (基本 Markdown)
- 反斜線轉義字符測試
- 路徑字串處理測試
- 空白字符保留測試
- Email 地址處理測試

## 貢獻指南

1. Fork 此專案
2. 建立功能分支 (`git checkout -b feature/新功能`)
3. 提交變更 (`git commit -am '新增某功能'`)
4. 推送到分支 (`git push origin feature/新功能`)
5. 建立 Pull Request

## 授權

MIT License

## 作者

Will 保哥
