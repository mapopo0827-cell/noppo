# 使い方: bash tools/check.sh 出力先 "番号…" → 通しプレイの記録と、場面ごとの画像（4つずつ同時に動かす）
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; O=$(cygpath -m "$1"); U="file:///$(cygpath -m "$PWD")/test.html"
"$E" --headless=new --disable-gpu --user-data-dir="$O/edge" --virtual-time-budget=20000 --dump-dom "$U" 2>/dev/null | sed -n '/id="log"/,/<\/pre>/p' > "$O/log.txt" &
n=0; for i in $2; do n=$((n+1)); rm -f "$O/s$i.png"; "$E" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$O/edge$((n%4))" --window-size=640,420 --virtual-time-budget=20000 --screenshot="$O/s$i.png" "$U#$i" >/dev/null 2>&1 & [ $((n%4)) = 0 ] && wait; done; wait
for i in $2; do [ -f "$O/s$i.png" ] || echo "画像なし: $i"; done; cat "$O/log.txt"
