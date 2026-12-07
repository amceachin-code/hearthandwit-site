#!/bin/sh
# Checks every outside link on the site's pages (PROJECTPLAN.md, steps 4.5 and 6): each must answer 200.
#
# Usage: sh tools/check-links.sh        (from the repository root)
#
# It reads every page's https:// links, follows redirects, and prints each status. Etsy refuses automated
# requests with a 403 but opens in a browser, so its 403 counts as expected and is marked as such; anything
# else that is not 200 makes the script exit 1, so it can gate a merge.
set -u
pages="index.html 404.html math-hound/index.html clickers/index.html support/index.html"
failed=0
for url in $(cat $pages | grep -o 'href="https://[^"]*"' | cut -d'"' -f2 | sort -u); do
  code=$(curl -s -o /dev/null -L --max-time 20 -A 'Mozilla/5.0' -w '%{http_code}' "$url")
  case "$code:$url" in
    200:*) echo "200 $url" ;;
    403:https://www.etsy.com/*) echo "403 $url (expected: Etsy refuses curl; check it in a browser)" ;;
    *) echo "$code $url  <-- not 200"; failed=1 ;;
  esac
done
exit $failed
