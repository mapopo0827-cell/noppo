E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
D=$(cygpath -m "$PWD"); "$E" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$(cygpath -m "$1")/edge" --window-size=${4:-1280,720} --virtual-time-budget=6000 --screenshot="$(cygpath -m "$1")/$2.png" "file:///$D/${3:-shot.html#$2}" 2>&1 | grep -i -E "written|error:" | head -3
