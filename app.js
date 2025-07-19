const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="txt">id=1,name=Ada\nid=2,name=Linus\nid=3,name=Grace</textarea><button id="parse">Parse Rows</button>';
function run(){const rows=document.getElementById('txt').value.split('\n').filter(Boolean);const parsed=rows.map(r=>Object.fromEntries(r.split(',').map(pair=>pair.split('='))));out.textContent=JSON.stringify(parsed,null,2);}ui.onclick=e=>{if(e.target.id==='parse')run()};run();
