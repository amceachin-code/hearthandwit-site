#!/bin/sh
# Copies what the public site is made of, and nothing else, into a new folder.
#
# Usage: sh tools/gather-site.sh _site        (from the repository root)
#
# The site used to be served straight from the repository, so the working notes, plans, tests and drawings in it
# were public pages too. This is a list of what goes out, not of what stays in: a new file at the top level is
# private until it is named here, and tests/publish.test.js fails if a page needs one that is not.
set -eu
out=${1:?name the folder to make}
[ ! -e "$out" ] || { echo "$out is already there" >&2; exit 1; }
mkdir -p "$out"
cp ./*.html ./*.css logo.svg favicon.svg CNAME "$out/"
cp -R apps art clickers fonts math-hound support video "$out/"
# Notes kept beside the files they are about, such as video/README.md.
find "$out" \( -name '*.md' -o -name '.DS_Store' \) -exec rm {} +
