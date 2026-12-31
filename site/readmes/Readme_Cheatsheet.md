---
title: README Cheatsheet
tags:
- Cheatsheet
- Readme
---

This is similar to my larger {{< xref "/dr/how-to/Markdown_Cheatsheet.md" >}}, but written at a different time for a different audience.  I should arguably try to merge them.


## Header 2

Bullet lists may need a preceding new-line, depending on rendering tool!

* Item 1
* Item 2
* Item 3

Number lists may alsoneed a preceding new-line:

1. Item 1
1. Item 2
1. Item 3

Todo lists?  Github, Hugo, not Pandoc.

- [x] Complete
- [ ] Next


### Header 3

```shell
Shell code Block
```

Code types:
* shell
* ini
* Lots more, see:
    * <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#fenced-code-block>
    * <https://gohugo.io/content-management/syntax-highlighting/#languages>

> Quote
>
> More quote, and

>> Nested


#### Header 4

Body text.  Header not in ToC with my Pandoc settings.

*  **Bold** or __Bold__ or in**li**ne
*  *Italic* or _Italic_ or in*li*ne
* ***Both***
* ~~Strike-through~~
* `Code`
    * ``Code with inline `backticks` works``
* Sub~script~ and Super^script^
* ==Highlight==  Not in Pandoc.
* Footnote[^1]  Not in Pandoc.

Term
: Definition


## Including pictures or images

See more details in <https://mcshelby.github.io/hugo-theme-relearn/authoring/markdown/index.html#images>.

![Relearn Logo](images/relearn-logo.svg?width=5vw&height=auto&classes=left "The Relearn Logo")


## Rendering

Use:

* `pandoc ...`
* `pd2html README.md` per my `/opt/bin/settings/bashrc::function pd2html`


## URL / References / Links

Code and projects:

* <https://www.makeareadme.com/>
* <https://github.com/othneildrew/Best-README-Template>
* <https://gist.github.com/DomPizzie/7a5ff55ffa9081f2de27c315f5018afc>
* <https://www.markdownguide.org/cheat-sheet/>
    * <https://www.markdownguide.org/basic-syntax/>
* [Github Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
* [Link to example.com](https://www.example.com)
* [Other Page](README-Outline.md)
* Link to heading bookmark/anchor: [Including pictures or images](#including-pictures-or-images)

[^1]: Footnote text.  Not in Pandoc.
