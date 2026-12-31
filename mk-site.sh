#!/bin/bash -
# JP, 2025-05-21, 2026-12-22: Trivial Make Site for Hugo Docs-in-a-can

# FIXME / To-DO:
# Sanity checking

HUGO_CODE_DIR='code'
HUGO_THEME_DIR="$HUGO_CODE_DIR/themes/hugo-theme-relearn"
SITE_DIR='site'
#HUGO_VERSION='0.145.0' because https://github.com/alex-shpak/hugo-book/issues/708
#HUGO_VERSION='0.147.4' 2025-05-21 base
#HUGO_VERSION='0.147.7'  # E.g.: hugo_extended_0.147.7_Linux-64bit.tar.gz
#HUGO_VERSION='0.152.2'  # 2025-10-24
#HUGO_VERSION='0.154.5'  # 2026-01-11, note 0.153.0 on 2025-12-19 was a BIG change
#HUGO_VERSION='0.173.0'  # 2026-12-22
HUGO_VERSION='0.173.2'   # 2026-12-27
#HUGO_VERSION='0.174.0'  # 2026-12-31; lots of changes, wait for 174.1+
HUGO_LONG="hugo_extended_${HUGO_VERSION}_Linux-64bit"
HUGO_TARBALL="$HUGO_LONG.tar.gz"
HUGO_URL="https://github.com/gohugoio/hugo/releases/download/v$HUGO_VERSION/$HUGO_TARBALL"

# Usage
if [ "$1" == '-h' -o "$1" == '--help' ]; then
    cat <<-EoN
		Trivial Make Site for Hugo Docs-in-a-can
		    usage: $0

		To re-download Hugo, remove the "hugo" symlink and re-run...
		EoN
    exit 0
fi

[ -d "$HUGO_THEME_DIR" ] || {
    echo "FATAL: I don't see './$HUGO_THEME_DIR/', are you in the root of the Docs-in-a-can repo?"
    exit 1
}

# Install the Linux Hugo binary
if [ -x bin/$HUGO_LONG -a -x hugo ]; then
    echo "Using '$HUGO_LONG'..."
else
    echo "Getting a new '$HUGO_LONG' binary..."
    [ -d ./bin ] || mkdir bin  # NOTE ignored by Git <<< DO NOT COMMIT!
    #wget "$HUGO_URL"
    curl -fL -o "$HUGO_TARBALL" "$HUGO_URL"
    tar --directory=bin -xf $HUGO_TARBALL hugo
    mv -v bin/hugo bin/$HUGO_LONG
    ln -fs bin/$HUGO_LONG hugo
    rm -fv $HUGO_TARBALL
fi

# Hugo creates a number of empty dirs that Git doesn't capture!  However,
# it also seems to work fine without them.  Just in case...
# for dir in archetypes assets content data i18n layouts public resources static themes; do
#    [ -d "$HUGO_THEME_DIR/$dir" ] || mkdir "$HUGO_THEME_DIR/$dir"
# done

# Can add sanity checks for page contents here...
#echo -e "\nNode pages ($SITE_DIR/nodes) MISSING a 'FOO' tag, if any:"
#grep -rL 'FOO' $SITE_DIR/nodes | grep -v '_index.md$'

# Actually do something here?
echo -e "\nTo run the dev server:"
echo "    cd $HUGO_CODE_DIR"
echo '    rm -rf public resources ; ../hugo server'
echo -e "\nTo build the static site to rsync (see this code) elsewhere:"
echo '    rm -rf public resources ; ../hugo --gc'
echo -e "\nThe 'rm' prevents occasional hangs or odd false-positive errors after big changes."

# Build logging/debugging SUCKS!  This is the least bad thing I could find:
# rm -rf public resources ; ../hugo --logLevel debug --printPathWarnings --printUnusedTemplates --templateMetrics
# hugo list all > pages.csv   # Then open in a spreadsheet

# Rsync the static contents someplace?
# REMOTE_TARGET='user@server:/path/to/site'
# rsync --archive --one-file-system --delete --stats --human-readable \
#   "$SITE_DIR/public/" $REMOTE_TARGET
