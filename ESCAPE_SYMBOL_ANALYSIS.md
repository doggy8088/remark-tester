根據 [CommonMark 規範 0.31.2 版本的 2.4 節的 Backslash escapes (反斜線轉義)](https://spec.commonmark.org/0.31.2/#backslash-escapes) 段落：

> Any ASCII punctuation character may be backslash-escaped.

這句話的意思是：「任何 ASCII 標點符號都可以使用反斜線進行轉義。」

可被轉義的 ASCII 標點符號列表如下：

`! " # $ % & ' ( ) * + , - . / : ; < = > ? @ [ \ ] ^ _ ` { | } ~`

然而，事實上 remarkParse 根據 Tokenizer 的設定，只會對以下這些標點符號進行轉義：

\*
\[
\_
\`
\~

其他符號都不會被轉義。

也因此，最終在輸出 Markdown 的時候，就會出現反斜線被移除的情況。

例如已下字串

C:\Users\<user>\.gitconfig

這裡的 `\.` 就會被視為是一個多餘的轉譯符號，因為 `.` 是不需要轉譯的。因此最終會輸出為：

C:\Users\<user>.gitconfig

移除字元之後，格式反而錯誤了！
