#!/bin/sh
# ぜんぶ の テスト を 動かす（リポジトリ の 一番上 で  sh tests/run.sh）
cd "$(dirname "$0")/.." || exit 1
fail=0
node tests/rec.test.js || fail=1
node tests/lex.test.js || fail=1
node tests/qdata.test.js || fail=1
node tests/pics.test.js || fail=1
python3 -m http.server 8766 >/dev/null 2>&1 &
SRV=$!
sleep 1
python3 tests/pages.test.py || fail=1
python3 tests/p3.test.py || fail=1
python3 tests/p5.test.py || fail=1
python3 tests/p6.test.py || fail=1
python3 tests/p7.test.py || fail=1
python3 tests/p8.test.py || fail=1
python3 tests/p9.test.py || fail=1
python3 tests/p10.test.py || fail=1
python3 tests/p11.test.py || fail=1
kill $SRV 2>/dev/null
[ $fail = 0 ] && echo "ぜんぶ OK" || echo "NG が あります"
exit $fail
