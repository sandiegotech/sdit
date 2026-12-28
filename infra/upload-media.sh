#!/usr/bin/env bash
# Upload lesson video to the site bucket, outside git.
#
# Video is too large to commit. It lives in ./media/ at the repository root
# (gitignored) and is served at https://learn.sandiegotech.org/media/...
# deploy.sh leaves the media/ prefix alone, so a site deploy neither uploads
# nor deletes it. This script is the only thing that writes there, and it never
# deletes: a replaced video gets a new file name, so cached copies are not reused.
#
#   ./upload-media.sh            # check ./media against the manifest, then upload
#   ./upload-media.sh --record   # rewrite the manifest from ./media, then upload
#
# media-manifest.txt (sha256, bytes, path) is committed. deploy.sh refuses to
# publish while a file listed there is missing from the bucket.
set -euo pipefail

STACK=sdit-learn-web
REGION=us-west-2

cd "$(dirname "$0")"
SITE_ROOT="$(cd .. && pwd)"
MEDIA="$SITE_ROOT/media"
MANIFEST="$PWD/media-manifest.txt"

if [ ! -d "$MEDIA" ]; then echo "error: no media/ folder at $MEDIA" >&2; exit 1; fi

listing() {
  (cd "$SITE_ROOT" && find media -type f ! -name '.DS_Store' | LC_ALL=C sort | while IFS= read -r f; do
    printf '%s  %s  %s\n' "$(shasum -a 256 "$f" | cut -d' ' -f1)" "$(stat -f %z "$f" 2>/dev/null || stat -c %s "$f")" "$f"
  done)
}

if [ "${1:-}" = "--record" ]; then
  listing > "$MANIFEST"
  echo "→ Recorded $(wc -l < "$MANIFEST" | tr -d ' ') file(s) in media-manifest.txt. Commit it."
fi

# Every file the manifest names must be here and unchanged. Extra local files
# are an error too: an unlisted video would go live with nothing guarding it.
if ! diff <(listing) "$MANIFEST" >/dev/null; then
  echo "error: ./media does not match media-manifest.txt:" >&2
  diff <(listing) "$MANIFEST" >&2 || true
  echo "Run with --record if the change is intended." >&2
  exit 1
fi

BUCKET=$(aws cloudformation describe-stacks --stack-name "$STACK" --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" --output text)
if [ -z "$BUCKET" ]; then echo "error: stack output BucketName is empty" >&2; exit 1; fi

echo "→ Uploading media/ to s3://$BUCKET/media (no deletes)"
aws s3 sync "$MEDIA" "s3://$BUCKET/media" --exclude ".DS_Store" --size-only
echo "Done."
