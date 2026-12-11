# Build two self-contained HTML voice cards from an existing mp3 for click-to-play testing.
$ErrorActionPreference = 'Stop'
$voiceRoot = 'E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\训练记录\语音'
$srcMp3 = Join-Path $voiceRoot 'audio\s02-m15.mp3'
$outDir = Join-Path $voiceRoot '_试听测试'
New-Item -ItemType Directory -Path $outDir -Force | Out-Null

$bytes = [System.IO.File]::ReadAllBytes($srcMp3)
$b64 = [Convert]::ToBase64String($bytes)
$duration = 3.86
$id = 's02-m15'

$style = @'
:root{color-scheme:dark}
html,body{margin:0;height:100%}
body{background:#111318;color:#e8e8e8;font:15px/1.6 -apple-system,'Segoe UI',system-ui,sans-serif;display:grid;place-items:center;padding:24px;box-sizing:border-box}
.card{width:min(560px,100%);text-align:center}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#7f8aa3;margin-bottom:10px}
h1{font-size:20px;font-weight:600;margin:0 0 4px}
.meta{color:#8b94a7;font-size:13px;margin-bottom:22px}
.play{width:92px;height:92px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(145deg,#5a9bff,#2f6fe4);color:#fff;font-size:34px;line-height:1;box-shadow:0 10px 30px rgba(47,111,228,.35);transition:transform .12s ease}
.play:active{transform:scale(.96)}
.status{margin-top:14px;color:#9aa4b8;font-size:13px;min-height:20px}
audio{width:100%;margin-top:20px}
.note{margin-top:18px;color:#65708a;font-size:12px}
'@

$templateA = @'
<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>试听 A · 桌面播放器</title><style>__STYLE__</style></head>
<body><div class="card" data-id="__ID__">
  <div class="kicker">实验 A · 桌面播放器链路</div>
  <h1>德语台词试听</h1>
  <div class="meta">__ID__ · __DUR__ 秒 · 点击卡片后应自动起播</div>
  <button class="play" id="btn" aria-label="播放">▶</button>
  <div class="status" id="st">页面已载入，正在尝试起播…</div>
  <audio id="a" controls preload="auto" src="data:audio/mpeg;base64,__B64__"></audio>
  <div class="note">若没有声音，点上面的 ▶ 或播放条。</div>
</div>
<script>
(function(){
  var id='__ID__', st=document.getElementById('st'), a=document.getElementById('a'), btn=document.getElementById('btn');
  function webFallback(){
    a.play().then(function(){ st.textContent='已在网页内播放'; }).catch(function(){ st.textContent='自动播放被拦：请点上方 ▶ 或播放条'; });
  }
  function start(){
    st.textContent='正在呼叫本机播放器…';
    var ctl=new AbortController(); var t=setTimeout(function(){ctl.abort();},2500);
    fetch('http://127.0.0.1:8792/play?id='+encodeURIComponent(id)+'&start=0',{cache:'no-store',signal:ctl.signal})
      .then(function(r){return r.json();})
      .then(function(j){ clearTimeout(t); if(j&&j.ok){ st.textContent='已在本机播放（桌面播放器）'; } else { webFallback(); } })
      .catch(function(){ clearTimeout(t); webFallback(); });
  }
  btn.addEventListener('click', start);
  addEventListener('load', function(){ setTimeout(start, 350); });
})();
</script></body></html>
'@

$templateB = @'
<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>试听 B · 网页内播放</title><style>__STYLE__</style></head>
<body><div class="card" data-id="__ID__">
  <div class="kicker">实验 B · 网页内播放器</div>
  <h1>德语台词试听</h1>
  <div class="meta">__ID__ · __DUR__ 秒 · 点击卡片后尝试自动播放</div>
  <audio id="a" controls autoplay preload="auto" src="data:audio/mpeg;base64,__B64__"></audio>
  <div class="status" id="st">正在尝试自动播放…</div>
  <div class="note">若没有声音，点播放条上的 ▶。</div>
</div>
<script>
(function(){
  var st=document.getElementById('st'), a=document.getElementById('a');
  a.addEventListener('playing', function(){ st.textContent='正在网页内播放'; });
  a.addEventListener('pause', function(){ if(!a.ended) st.textContent='已暂停'; });
  a.play().then(function(){ st.textContent='正在网页内播放'; }).catch(function(){ st.textContent='自动播放被拦：请点播放条上的 ▶'; });
})();
</script></body></html>
'@

function Make-Html($template, $file) {
  $html = $template.Replace('__STYLE__', $style).Replace('__ID__', $id).Replace('__DUR__', "$duration").Replace('__B64__', $b64)
  [System.IO.File]::WriteAllText((Join-Path $outDir $file), $html, [System.Text.UTF8Encoding]::new($false))
  $info = Get-Item (Join-Path $outDir $file)
  "WROTE $($info.Name) $([math]::Round($info.Length/1KB,1)) KB"
}

Make-Html $templateA 'A_桌面播放器_点击试听.html'
Make-Html $templateB 'B_网页内播放_点击试听.html'
