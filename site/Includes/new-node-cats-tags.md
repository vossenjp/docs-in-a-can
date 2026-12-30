The following two sections are actually _included_ from `_Includes/new-node-cats-tags.md` in the [landing](/#creating-a-new-node-page) and [DR](dr/#creating-a-new-node-page) pages.

### Creating a new "node" page

To create a new "node" page for a new Linux role/VM:
1. `cd code`
1. `../hugo new content ../site/<New path/name>.md`
    1. For a DR node`../hugo new content --kind node ../site/dr/nodes/new-server.md`
    1. Note the template is `./archetypes/node.md` if you need to modify it.
1. Edit the file Hugo creates for you, from the template.

### Categories and Tags

You may need to update the categories and tags in the _frontmatter_ (the top section between `---`) of your new page.  Check the lists of existing {{< xref "categories" >}} and {{< xref "tags" >}} and use what makes sense.  Create new ones if required.

**This is important** because the *DC-Rebuild-PartN categories* are used to populate the {{< xref "data-center" >}} page!

I use **categories** only for the data center rebuild page.

I use **tags** for grouping in other ways, such as critical, hardware, security, etc., see the {{< xref "tags" >}} list.  One _extremely_ useful tag is `EXTERNAL`, `INTERNET_ACCESSIBLE`, or similar so <http://localhost:1313/tags/external/> gives you a list of critical nodes.
