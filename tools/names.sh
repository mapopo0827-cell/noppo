# 別々のファイルで同じ名前の関数を作っていないか（後から読む方が前を上書きしてしまう）
D=$(cat js/*.js | grep -oE '^function [A-Za-z]+' | sort | uniq -d); [ -z "$D" ] && echo "名前の重なりなし" || { echo "重なり: $D"; exit 1; }
