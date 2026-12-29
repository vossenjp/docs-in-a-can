# JP's Docs-in-a-can Demo

## Introduction

This is my showcase of one way to set up a "Docs-in-a-can" website implementation of a "Docs-as-code" that should Just Work on Linux with two high-level steps:

1. Clone this repository
1. Run the setup script and start the development server

It uses the [Hugo](https://gohugo.io/) [static site generator](https://en.wikipedia.org/wiki/Static_site_generator) with a customized [Hugo Relearn Theme](https://mcshelby.github.io/hugo-theme-relearn/) theme.

### Details

I love the idea of "Docs-as-Code" and have been doing that since before it had a name, and I wrote my own static website generator in Perl in the 1990s.  These days it's a lot easier, and there are many more tools and frameworks to choose from.  For simplicity, I like [MkDocs](https://www.mkdocs.org/) though it seems like that is being replaced by [Zensical](https://zensical.org).  I might also argue that [AsciiDoc](https://asciidoc.org) is much more capable than [Markdown](https://www.markdownguide.org) for non-trivial technical writing, but that may not matter--Git and Markdown have taken over the world.

There are now a large number of [static site generators](https://www.staticgen.com/), but the one I use is [Hugo](https://gohugo.io/), because it's popular, simple to install and run, and has a lot of support and resources.  I say it's simple to _run_, but it's arguably not as simple to _use_, though it's not terrible.  I've also chosen the [Hugo Theme Relearn](https://mcshelby.github.io/hugo-theme-relearn/) as my default theme.  Note that switching Hugo themes is complicated, so figure that out first.

I particularly appreciate the single Go binary and the standalone server, though many other tools have similar features.  This is useful because you can almost instantly have an entire website, _Just There and working_, with a single `git clone` command.  That's really useful in general, but for resilience in disaster recovery or business continuity planning, it's gold!  When you need your documentation most, you really don't want to discover that it lives inside the server or environment you need to recover.

## Quick Start

### Prerequisites

1. Linux (Linux-64bit)
1. Git
1. Bash
1. `curl`
1. `tar`

These are standard utilities on most Linux distributions, although you may need to install Git or `curl` on a minimal installation.

### Build and run

I said two steps above, but that's the high-level view. Here's what it actually looks like:

1. `git clone https://github.com/vossenjp/docs-in-a-can`
1. `cd docs-in-a-can`
1. `./mk-site.sh`
1. `cd code`
1. `../hugo server`
1. Open <http://localhost:1313/>

Use on Windows is possible, but my current code assumes a Linux/Bash environment.  It might work with Git Bash or WSL2, and a PowerShell or even `.bat` version of `mk-site` is probably possible too.  Or you could skip the script and just get Hugo working on Windows manually, just to play around.

### Production Deployment

Actual deployment is out of scope for this demo because it depends entirely on your environment. The point here is to demonstrate a quick-and-dirty documentation setup that Just Works.

1. `cd code`
1. `../hugo --gc`
1. Deploy the contents of `code/public/` to your web server

How you deploy those files is up to you. For example, you might use rsync, SCP, or a CI/CD pipeline.

## Structure

For more details, see my [Site Maintenance](site/site-maintenance.md) page.

* `Docs-As-Code/`
    * `hugo-theme-relearn/`  The pristine, upstream theme (see the [Site Maintenance](site/site-maintenance.md) page for why)
    * `docs-in-a-can/`
        * `README.md`        This file
        * `bin/`             Hugo binaries
        * `code/`            Hugo code and resources
            * `archetypes/`                 New page template
            * `assets/images/`              Images available to Hugo's asset pipeline
            * `data/contacts.yaml`          The contacts database
            * `hugo.toml`                   **The site config file**
            * `layouts/partials/`           Overrides for parts of the theme
            * `layouts/shortcodes/`         Hugo/theme "shortcodes" or macros
            * `public/`                     The generated site to deploy to a web server (omitted from Git)
            * `static/css/`                 CSS overrides
            * `static/images/`              Images copied directly to the generated site
            * `static/js/`                  JS overrides
            * `themes/hugo-theme-relearn/`  The theme (**non**-trivial to change)
        * `hugo@`            Symlink to the current Hugo binary version
        * `mk-site.sh`       Basic "Docs-in-a-can" setup
        * `site/`            Your website
        * `site/_index.md`   The site's home page

### `bin/`

This does not exist in the repo but will be created by the `mk-site.sh` script.  It stores the Hugo binary, and allows for multiple versions to be installed at the same time.  You choose which to use with a symlink.

### `code/`

This is the Hugo static site generator and _hugo-theme-relearn_ source and theme code.

### `site/`

**This is the meat of the site!**  You create Markdown pages with a bit of "frontmatter," in a directory tree, and Hugo and Relearn turn that into a standalone static website.

That's what this demo is about, so give it a try using the simple instructions above!

## Copyright and Licensing

Unless otherwise noted, the original documentation, text, and other creative contributions in this portfolio are licensed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**.

You are free to:
- Share and redistribute this material in any medium or format.
- Adapt, remix, and build upon this material.
- Use this material for commercial purposes.

Under the following conditions:
- **Attribution:** You must give appropriate credit, provide a link to the license, and indicate whether changes were made.
- **ShareAlike:** If you remix, transform, or build upon licensed material, you must distribute your contributions under the same or a compatible license.

### Third-party material

Certain sections contain third-party material reproduced or adapted under their respective licenses. These sections retain their original licensing terms and are identified individually with their respective sources and license information.

Material adapted from copyrighted publications is not included in the portfolio-wide license unless explicitly stated otherwise.

For more information, see the [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/).
