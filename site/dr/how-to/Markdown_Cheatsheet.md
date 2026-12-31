---
title: Markdown Cheatsheet
tags:
- HowTos
- Markdown
---
## Introduction

John Gruber, co-creator of the Markdown markup language, says _Markdown is a text-to-HTML conversion tool for web writers._  We are using it for that, since theis DR documentation is a web site.  But there are a lot of "flavors" of Markdown, and this page will demonstrate most of what you can do with the flavor we're using here.

See <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html> for all of the details.

This is similar to my smaller {{< xref "/readmes/Readme_Cheatsheet.md" >}}, but written at a different time for a different audience.  I should arguably try to merge them.


## Headings

Don't use "Header 1" (`#`), that's reserved for the site or page title and is handled by Hugo, using the theme and the `title:` frontmatter.

Also, here's a sentence with a footnote. [^1]

[^1]: This is the footnote.


## Heading 2 Bullet List

You may use `*`, `-`, or `+` as the leading symbol, but stay consistent.  Markdown can be picky about blank lines.  You often need a blank line before lists or they will be merged into the preceding text.  The exception is headers, you may have a header followed by a list with no intervening blank line.  Pandoc is very quirky here, the Hugo Relearn theme is more robust.

* Bullet
* List


### Heading 3 Bullet List
* List with
* No blank line

But this is a
* Broken List in Pandoc
* But not some other renders!


### Heading 3 Number List

You may use any number-then-period, and the numbers will be corrected.  Convention is to use all `1.` which makes it easy to move items around, or manually number, which is more readable but painful to reorganize.

1. Number
2. List
99. Item


### Checklists

But only:

- [x] Complete
- [ ] Incomplete
    * [ ] More stuff
    * [ ] For later


### None of these symbols work

None of these symbols work in the Relearn theme.

(c) (C) (r) (R) (tm) (TM) (p) (P) +- :-) :-( 8-)


### Terms

Simple:

term
: definition one.
: definition two.


More complicated, and note the syntax here is picky, be careful:

term
: definition one.

  More words for definition one
: definition two.


#### Heading 4

But heading 4 won't show in the ToC by default!

You can do _italic_ or *italic*, __bold__ or **bold**, `code`, ~~strikeout~~, and  [link text](https://www.example.com "with tooltips").  You can't ==highlight== text, show ++new text++ in a line, or have ~sub~script or ^super^scripts though, unless you tweak the config for `markup.goldmark.extensions.extras.subscript` and/or `markup.goldmark.extensions.extras.superscript`.

> You can have block quotes,
> > Even nested ones,

```
And code blocks.
```

## Links

* Regular: [link text](https://www.example.com)
* Tooltip: [link text](https://www.example.com "with tooltips")
* By reference (great in tables or for more than 1 use!):
    * Ref to [LinkID]
    * Ref to [Link Text][LinkID]
* [Open in a new window](https://www.example.com?target=_blank)
* [Right to download](https://www.example.com/images/magic.gif?download)

[LinkID]: https://www.jpsdomain.org/jp/ "Optional Tooltip"


## Tables

| Syntax      | Description |
| ----------- | ----------- |
| Header      | Title       |
| Paragraph   | Text        |

| Centered    | Left Justified | Right Justified |
|:-----------:|:-------------- |---------------: |
| Header      |          Title | More            |
| Paragraph   |           Text | More            |


## Images

Images look just like links with a `!` prefix.  See:

1. Basic: <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#images>.
1. Effects like sizing, boarder, justification, etc.: <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#image-effects>.


## More Blocks

There's a trivial `code block` above, but you can do more.  See more in <https://mcshelby.github.io/hugo-theme-relearn/shortcodes/highlight/index.html>.


### Bash

```bash
#!/bin/bash -

var='var'
echo "This is a Bash script, using '$var'"
```

### Perl

```perl
#!/usr/bin/perl -

$var = 'var';
print("This is a Perl script, using '$var'");
```

### Python

```python
#!/usr/bin/python -
var = 'var'

print(f"This is a Python script, using '{var}'")
```


### Tabs

These do not have to be code, that's just the demo.

{{< tabs title="demo." >}}
{{% tab title="sh" %}}
```bash
#!/bin/bash -

var='var'
echo "This is a Bash script, using '$var'"
```
{{% /tab %}}
{{% tab title="perl" %}}
```perl
#!/usr/bin/perl -

$var = 'var';
print("This is a Perl script, using '$var'");
```
{{% /tab %}}
{{% tab title="py" %}}
```python
#!/usr/bin/python -

var = 'var'
print(f"This is a Python script, using '{var}'")
```
{{% /tab %}}
{{< /tabs >}}


### Dir and File Trees

(From <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#tree>)

```tree
- home | folder
  - .config | folder
  - My Documents | folder | gold
    - index.html
    - resume.odt | file-word | #df6f40
  - Images | folder
    - pic1.jpg
    - pic2.jpg | file-image | secondary
  - Code | folder
    - home.php | fa-fw fab fa-php | #888cc4
```

More details in <https://mcshelby.github.io/hugo-theme-relearn/shortcodes/tree/index.html>.


## Mermaid

```mermaid {align="center" zoom="true"}
graph LR;
  If --> Then
  Then --> Else
```

## Callouts

### GitHub Alerts

(From <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#github-alerts>)

> [!CAUTION]
> Advises about risks or negative outcomes of certain actions.

> [!IMPORTANT]
> Key information users need to know to achieve their goal.

> [!INFO]
> Information that users _might_ find interesting.

> [!NOTE]
> Useful information that users should know, even when skimming content.

> [!TIP]
> Helpful advice for doing things better or more easily.

> [!WARNING]
> Urgent info that needs immediate user attention to avoid problems.


### Obsidian Callouts

(From <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#obsidian-callouts>)

> [!tip] Callouts can have custom titles
> Like this one.

> [!tip] Title-only callout

> [!note]- Are callouts foldable?  (folded by default)
> Yes! In a foldable callout, the contents are hidden when the callout is collapsed

> [!note]+ Are callouts foldable?  (unfolded by default)
> Yes! In a foldable callout, the contents are hidden when the callout is collapsed
