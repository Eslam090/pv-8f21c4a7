#!/usr/bin/env bash
# النشر الرسمي: بيحدّث status.json من البيانات ثم يدفع
set -e
cd "$(dirname "$0")"
MSG="${1:-update}"
node scripts/status-auto.mjs || echo "status step skipped — publish continues"
git add -A
git commit -q -m "$MSG" || echo "nothing to commit"
git push -q origin HEAD:main
echo "published: $MSG"
