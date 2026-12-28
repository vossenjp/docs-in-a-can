---
title: JP's Docs-in-a-can
---
## Introduction

This is my showcase of one way to set up a "Docs-in-a-can" website implementation of a "Docs-as-code" that should Just Work on Linux with two high-level steps:

1. Clone this repository
1. Run the setup script and start the development server

It uses the [Hugo](https://gohugo.io/) [static site generator](https://en.wikipedia.org/wiki/Static_site_generator) with a customized [Hugo Relearn Theme](https://mcshelby.github.io/hugo-theme-relearn/) theme.

## Self-contained

This is self-contained in that everything you need is included except the actual Hugo binary, which `mk-site.sh` will sort out for x86_64 Linux.  That could be extended to handle other Linux, Windows via Git-bash, possibly WSL2, or even `mk-site.bat` or `mk-site.ps` if needed.

> [!IMPORTANT]
> The version of Hugo and the version of the Relearn theme are interrelated.  Updating one may or may not break the other, so watch out.  The Hugo version is hard-coded into `mk-site.sh` and the theme is hard-coded into this repo itself.  See below and {{< xref "site-maintenance" >}} for more.

### Theme

I have hard-coded the [Relearn](https://mcshelby.github.io/hugo-theme-relearn/) theme into this Git repository, where the more common method is Git sub-modules.  I did that to make the repository and setup simpler and harder to break, but the cost is more difficult theme maintenance.  See {{< xref "site-maintenance" >}} for more.

## Resilient

This site is resilient, because:
1. Any push the the main repo may trigger a CI/CD pipeline to build and deploy the site to any number of static web servers in any location.
1. Any user who may need to access the data may be required to `git clone` the repo, then periodically `git pull`.  If they have done that, they have the site and can run it using `../hugo server` at worst.

## Contents

The contents are hopefully clear and self-explanatory.

----

## Using the site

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

## Special Features

Markdown is great, but it is lacking a few features required for documentation sites, like includes, cross-references, and other ways to reduce redundant material.  These are implemented as Hugo [shortcodes](https://mcshelby.github.io/hugo-theme-relearn/shortcodes/index.html) as interpreted by the Relearn theme.

As an example, this _site_ "readme" (Hugo) and the _repo_ (Github Markdown) share some common sections, but since there is not a common way to do an include, I have duplicated text.  You can avoid that internal to this site using the `include` below.

There is a similar discussion in the [DR page](dr/#linking), which I wrote at a different time for a different purpose and audience.  Arguably I should merge these, but I haven't needed to spend that time yet.

| Name    | Usage                                             | Description                                                               |
|------   |-------                                            |-------------                                                              |
| catlist | `{{</* catlist "Category-name" */>}}`             | List pages in a given category, for example in a data center rebuild page |
| conf    | `{{</* conf "ABC/pages/123456789" "Text" */>}}`   | Link to a Confluence page                                                 |
| contact | `{{</* contact "JP" */>}}`                        | "Mailto" link to a contact in the `code/data/contacts.yaml` file          |
| include | `{{%/* include "File name" */%}}`                 | Include the file (snippet), **note** `%` instead of `>`!                  |
| jira    | `{{</* jira "PREFIX-12345" "Optional Text" */>}}` | Link to a Jira ticket                                                     |
| xref    | `{{</* xref "File name" */>}}`                    | Cross-reference to the basename of a different page                       |

The following two sections are actually _included_ from `Includes/new-node-cats-tags.md` below and in [the DR page](dr/#creating-a-new-node-page).

{{% include "Includes/new-node-cats-tags.md" %}}
