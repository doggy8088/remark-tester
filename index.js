import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import remarkStringify from 'remark-stringify'
import {unified} from 'unified'

import {gfmTable} from 'micromark-extension-gfm-table';
import {gfmTableFromMarkdown, gfmTableToMarkdown} from 'mdast-util-gfm-table';

import {gfmTaskListItem} from 'micromark-extension-gfm-task-list-item';
import {
  gfmTaskListItemFromMarkdown,
  gfmTaskListItemToMarkdown
} from 'mdast-util-gfm-task-list-item';

import {gfmStrikethrough} from 'micromark-extension-gfm-strikethrough';
import {
  gfmStrikethroughFromMarkdown,
  gfmStrikethroughToMarkdown
} from 'mdast-util-gfm-strikethrough';

import {gfmFootnote} from 'micromark-extension-gfm-footnote';
import {
  gfmFootnoteFromMarkdown,
  gfmFootnoteToMarkdown
} from 'mdast-util-gfm-footnote';


const value = `
# Mercury

**Mercury** is the first planet from the [Sun](https://en.wikipedia.org/wiki/Sun)
and the smallest planet in the Solar System.

# 已知問題

## 以下格式轉換會有問題 (可能原本的格式就有問題)

\! \" \# \$ \% \& \' \( \) \* \+ \, \- \. \/ \: \; \< \= \> \? \@ \[ \\ \] \^ \_ \` \{ \| \} \~

! " # $ % & ' ( ) + , - . / : ; < = > ? @ \ ] ^ { | }

\*
\[
\_
\`
\~

## 以下內容：

"C:\\Users\\<user>\\.gitconfig"
**C:\\Users\\&lt;username&gt;\\\\.ssh\\github_rsa**

## 透過盤古之白轉換後會變成以下：

"C:\\Users\\<user>.gitconfig"
**C:\\Users\\&lt;username>\\\\.ssh\\github\\_rsa**

## 正確的轉換應該是這樣：

"C:\\Users\\\\&lt;user&gt;\\\\.gitconfig"
**C:\\Users\\\\&lt;username&gt;\\\\.ssh\\github\\_rsa**

## 以下格式轉換會有問題，會刪除原本就有的空白字元

如何让 git pull / push / fetch 不用输入账号、密码

會變成以下

## 如何让 git pull /push/fetch 不用输入账号、密码

正常應該是這樣

如何让 git pull / push / fetch 不用输入账号、密码

## 所有網址都會被 auto-link 修改掉，包含在 code block 裡面的內容

* git config user.email "will@example.com"

會變成以下

* git config user.email "<will@example.com>"

正常應該是這樣

* git config user.email "will@example.com"
`

const file = await unified()

  // add support for parsing from markdown
  // https://github.com/remarkjs/remark/tree/main/packages/remark-parse
  .use(remarkParse)

  // add support for GFM (GitHub flavored markdown)
  // (autolink literals, footnotes, strikethrough, tables, tasklists)
  // https://github.com/remarkjs/remark-gfm
  // 這個 plugin 不能單獨關閉特定功能 (AutoLink)，所以要分別安裝個別的套件
  // .use(remarkGfm)

  // npm i micromark-extension-gfm-table mdast-util-gfm-table micromark-extension-gfm-task-list-item mdast-util-gfm-task-list-item micromark-extension-gfm-strikethrough mdast-util-gfm-strikethrough micromark-extension-gfm-footnote mdast-util-gfm-footnote

  // Add micromark (tokenizer) extensions
  .data('micromarkExtensions', [
    gfmTable(),
    gfmTaskListItem(),
    gfmStrikethrough(),
    gfmFootnote()
    // NOTICE: no autolink literal extension here
  ])
  // Add mdast (AST mapping) extensions
  .data('fromMarkdownExtensions', [
    gfmTableFromMarkdown(),
    gfmTaskListItemFromMarkdown(),
    gfmStrikethroughFromMarkdown(),
    gfmFootnoteFromMarkdown()
  ])
  // (Optional) if you later serialize back to Markdown:
  .data('toMarkdownExtensions', [
    gfmTableToMarkdown(),
    gfmTaskListItemToMarkdown(),
    gfmStrikethroughToMarkdown(),
    gfmFootnoteToMarkdown()
  ])



  // turn markdown into HTML
  // .use(remarkRehype)

  // add support for serializing to markdown
  // https://github.com/remarkjs/remark/tree/main/packages/remark-stringify
  .use(remarkStringify, {
    emphasis: '_',
    bullet: '-',
    rule: '-',
  })
  .processSync(value)
  .toString();

console.log(String(file))
