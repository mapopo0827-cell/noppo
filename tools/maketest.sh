# index.html から確認用の test.html を作り直す
sed 's#<script src="js/core.js">#<script>window.TEST=1;window.onerror=(m,s,l)=>{document.title="ERR "+m+" @"+s+":"+l}</script><script src="js/core.js">#; s#</body>#<script src="tools/play.js"></script></body>#' index.html > test.html
