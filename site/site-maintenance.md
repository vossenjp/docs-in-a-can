---
title: Site Maintenance
tags:
- Development
- HowTos
- Hugo
- Maintenance
- Relearn
- Theme
- Updates
---
## Introduction

This is how to maintain this Docs-in-a-can repo, and how to create it from scratch.

## Maintaining Hugo

This is both easy and tricky at once.  It's easy because Hugo is a single Go binary, so you just download it and change a symlink.  It's tricky because you never know when that will break the Relearn theme or the `code/hugo.toml` config file.  Also, the theme will periodically update `code/themes/hugo-theme-relearn/hugo.yaml` to require a new `hugoVersion:min` version.

This is best to do in a sacrificial clean repo.

1. `git pull` or `git clone https://github.com/vossenjp/docs-in-a-can` as needed.
1. `cd docs-in-a-can`
1. Visit <https://github.com/gohugoio/hugo/releases> and **read** the notes!
1. `vi mk-site.sh` and update `HUGO_VERSION` as needed.
1. `rm hugo`
1. `./mk-site.sh`
1. `cd code`
1. `rm -rf public resources ; ../hugo server` and see what broke, then fix it.
    1. Note the `rm -rf public resources` solves a _lot_ of odd hangs or errors after significant changes.  It never hurts, the entire idea of Hugo is to re-create those things at run-time, and it often helps.  There is also `../hugo server --gc` for garbage collection, but while the `rm` is far more brute-force, it also seems to work better.
1. Open <http://localhost:1313/>

## Maintaining the Theme

As I discussed in the {{< xref "_index.md" >}} landing page, I have hard-coded the [Relearn](https://mcshelby.github.io/hugo-theme-relearn/) theme into this Git repository, so this is slightly more complicated than it might be.  On the other hand, I find it the overall theme process simpler and harder to break.

1. In the parent of the `docs-in-a-can/` dir, `git pull` or `git clone https://github.com/McShelby/hugo-theme-relearn.git` as needed.
1. `cd hugo-theme-relearn`
1. `git tag | tail` and decide what tag/version to use.
1. `git checkout <tag>` as needed.
1. `git status` to sanity check, you might need:
    1. `git checkout -f <tag>` and note the `-f` to force, and/or...
    1. `git clean -fdn` to test a forced recursive cleanup, and then the `-n` if it looks good.
1. `cd ../docs-in-a-can`, adjust the path as needed.
1. `git pull` as needed.
1. Make sure you're in the right place and `rm -rf code/themes/hugo-theme-relearn/*`
1. `cp -a ../hugo-theme-relearn/{README.md,archetypes,assets,content,i18n,layouts} code/themes/hugo-theme-relearn`
    1. You can also `meld ../hugo-theme-relearn code/themes/hugo-theme-relearn` but there will be a lot of noise for things I've deliberately omitted, see also the [`.gitignore`](#gitignore) discussion below.
1. `git status` and sanity check, `git diff` as needed to understand what changed.
1. `../hugo sever` and see what broke, then fix it.
    1. You may want an intermediate commit for the "pristine" update, then fixes needed.
1. Open <http://localhost:1313/>
1. `git add` as needed.
1. `git commit -m'Updated to Relearn theme vN.N.N'` as needed.

## Creating this repo from scratch

1. Create a parent directory, such as `Docs-As-Code`
1. `cd Docs-As-Code`
1. `git clone https://github.com/McShelby/hugo-theme-relearn.git`
1. `mkdir docs-in-a-can`
1. `cd docs-in-a-can`
1. `git init`
1. Get the right Hugo binary somehow, since we don't yet have `./mk-site.sh`
1. `path/to/hugo new site code`
1. `mkdir -p code/themes/hugo-theme-relearn`
1. `cp -a ../hugo-theme-relearn/{README.md,archetypes,assets,content,i18n,layouts} code/themes/hugo-theme-relearn`
    1. Or do the Git sub-modules bit, if that's your thing.
1. Create a repo `.gitignore` as needed.
1. Git add and commit as needed.
1. Tweak code or theme and commit as needed.
1. Create content and commit as needed.

### Structure

See the **repository** top-level `README.md` file's "Structure" section for descriptions.  I wish I could use the `include` shortcode for that, but I can't since the repo README is plain (Github) Markdown.

This is a neat [Relearn feature](https://mcshelby.github.io/hugo-theme-relearn/shortcodes/tree/index.html):

```tree
* Docs-As-Code/ | fa fa-project-diagram
    * hugo-theme-relearn/ | fas fa-book | gold
    * docs-in-a-can/ | fa fa-toolbox
        * .git | fa-brands fa-git
        * .gitignore | fa-brands fa-git
        * README.md | file | green
        * bin/ | fa fa-gears
        * code/ | folder-plus
            * archetypes/ | fa fa-copy
            * assets/images/ | image
            * data/contacts.yaml | fa fa-database
            * hugo.toml | fa fa-gear
            * layouts/partials/ | folder
            * layouts/shortcodes/ | folder
            * public/ | folder-open
            * static/css/ | fa-brands fa-css
            * static/images/ | image
            * static/js/ | folder
            * themes/hugo-theme-relearn/ | fas fa-book | gold
                * hugo.yaml | fa fa-gear
        * hugo@ | fa fa-external-link-square
        * mk-site.sh | fa fa-gears
        * site/ | fa fa-home | red
            * _index.md | file-code
            * site-dirs | folder-tree
```

Or, annotated with the repo README descriptions, but this is much noisier and harder to read:

```tree
* `Docs-As-Code/` | fa fa-project-diagram
    * `hugo-theme-relearn/`  _The pristine, upstream theme (see the [landing](_index.md) page for why)_ | fas fa-book | gold
    * `docs-in-a-can/` | fa fa-toolbox
        * `.git` _This repo_ | fa-brands fa-git
        * `.gitignore _Omit` cruft_ | fa-brands fa-git
        * `README.md`        _This file_ | file | green
        * `bin/`             _Hugo binaries_ | fa fa-gears
        * `code/`            _Hugo code and resources_ | folder-plus
            * `archetypes/`                 _New page template_| fa fa-copy
            * `assets/images/`              _Images available to Hugo's asset pipeline_ | image
            * `data/contacts.yaml`          _The contacts database_ | fa fa-database
            * `hugo.toml`                   _**The site config file**_ | fa fa-gear
            * `layouts/partials/`           _Overrides for parts of the theme_ | folder
            * `layouts/shortcodes/`         _Hugo/theme "shortcodes" or macros_ | folder
            * `public/`                     _The generated site to deploy to a web server (omitted from Git)_ | folder-open
            * `static/css/`                 _CSS overrides_ | fa-brands fa-css
            * `static/images/`              _Images copied directly to the generated site_ | image
            * `static/js/`                  _JS overrides_ | folder
            * `themes/hugo-theme-relearn/`  _The theme (**non**-trivial to change)_ | fas fa-book | gold
        * `hugo@`            _Symlink to the current Hugo binary version_ | fa fa-external-link-square
        * `mk-site.sh`       _Basic "Docs-in-a-can" setup_ | fa fa-gears
        * `site/`            _Your website_ | fa fa-home | red
            * `_index.md`   _The site's home page_ | file-code
            * `site-dirs` | folder-tree
```

### `.gitignore`

The `.gitignore` file is worth a glance, because, while the repo is intended to be as self-contained as possible, there are things we do not want included, such as:
1. Hugo binaries (that may vary and are large)
1. Various cruft generated by Hugo and the theme
1. Various cruft included in the theme (e.g., docs, exampleSite); I omit that with the `cp` command above, but just in case

If you have static `.zip`, `.pdf` or possibly other files that you need to include, you may need to tweak this file.
