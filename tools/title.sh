# 使い方: bash tools/title.sh 出力先 時刻 → タイトル画面を画像にする
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$1/edge" --window-size=1928,1088 --virtual-time-budget=6000 --screenshot="$1/title.png" "file:///$(cygpath -m "$PWD")/tools/title.html#$2" 2>/dev/null
