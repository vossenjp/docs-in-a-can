---
title: zDisaster Recovery
---
## Introduction

This is resilient DR (Disaster Recovery) documentation, which is a part of an overall **Business Continuity Plan (BCP)**.

It has the "z" to make it sort last in this sample site, because it's a long and complicated section, and I'd rather have the other sections above.  Adding the "z" is a quick and dirty cheat because this is a demo.  In real documentation DR is probably its own site.


## Terms

- MTPD: Maximum Tolerable Period of Disruption
	* The Maximum Tolerable Period of Disruption (MTPD) refers to the maximum acceptable length of time that can elapse following an incident or disaster before the lack of a business service, product, activity, or contract severely impacts the company.
- RTO: Recovery Time Objective
	* A Recovery Time Objective (RTO) indicates the period following an incident within which a product of service must be resumed, or activity must be resumed, or resources must be recovered. The RTO should always be less than the MTPD.
- RPO: Recovery Point Objective
	* The age of files that must be recovered from backup storage for normal operations to resume if a computer, system, or network goes down because of a hardware, program, or communications failure. The RPO is expressed backward in time (that is, into the past) from the instant at which the failure occurs, and can be specified in seconds, minutes, hours, or days.


## Recovery

To recover an individual server or capability, see {{< xref "nodes" >}}.

To recover an entire data center, or to build a new one, see  {{< xref "data-center" >}}.


{{% include "Includes/new-node-cats-tags.md" %}}


### Linking

See also the [Special Features](/#special-features) discussion, which is a more concise superset of this section.

#### Contacts

Read or update the `data/contacts.yaml` file as needed, then add a contact using the "id" like:
1. `{{</* contact "JP" */>}}` for "{{< contact "JP" >}}".


#### Adding cross-reference links

Links to other pages in this site, i.e. cross-references, may use a Hugo [shortcode](https://gohugo.io/content-management/shortcodes/) which will automatically pull the page title for the link text.

Example: `See {{</* xref "apps" */>}}.`

**Note:** _the xref path must be relative to the root of the site!_


#### Adding External links

Links to `#anchors` or external sites may use the usual Markdown syntax, such as `[Link Text](Link URL)`, but you can also define "Reference-style Links" (search for that string in <https://www.markdownguide.org/basic-syntax/>).  To do that, create `[Link Text]: URL` lines at the bottom of the Markdown page, then use the link in-line like `[Link Text]` or `[Whatever][Link Text]`.  See examples in {{< xref "tenants" >}}.


## Recovering and using this DR documentation

If we need to recover this site because a hosting site is down, all you need is a reasonably current checkout of the DR repository.
1. See...your hosting site...
1. `git clone https://github.com/vossenjp/docs-in-a-can`


### Testing Markdown, site, or emergency use

1. `git clone https://github.com/vossenjp/docs-in-a-can`
1. `cd docs-in-a-can`
1. `./mk-site.sh`  # Will install Hugo for Linux
1. `cd code`
1. `../hugo server` and read the screen
	1. If things are wonky, try `rm -rf public resources ; ../hugo server`


## Creating this site

See {{< xref "_index.md" >}}.
