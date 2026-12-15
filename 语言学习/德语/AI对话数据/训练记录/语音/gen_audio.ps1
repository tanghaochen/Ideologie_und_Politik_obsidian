# Generate German dialogue audio for one message, archive to audio\<ID>.mp3
# Usage:
#   powershell -ExecutionPolicy Bypass -File gen_audio.ps1 -Script <json> -Id s01-m04
#   powershell -ExecutionPolicy Bypass -File gen_audio.ps1 -Script <json> -Id s01-m04 -Play
param(
  [Parameter(Mandatory = $true)][string]$Script,
  [Parameter(Mandatory = $true)][string]$Id,
  [switch]$Play,
  [double]$Gap = 0.5
)

$ErrorActionPreference = 'Stop'

# Sanitize NO_PROXY: a bracketed "[::1]" entry makes httpx fail with
# "Invalid port: ':1]'"; keep a clean localhost bypass list instead.
foreach ($name in @('NO_PROXY', 'no_proxy')) {
  $cur = [Environment]::GetEnvironmentVariable($name)
  if ($cur) {
    $clean = ($cur -split ',' | Where-Object { $_ -and $_ -notmatch '^\[' }) -join ','
    [Environment]::SetEnvironmentVariable($name, 'localhost,127.0.0.1,::1,' + $clean, 'Process')
  }
}

$Relay = 'E:\AI workpace\voice-relay'
$Py = Join-Path $Relay '.venv\Scripts\python.exe'
$Tool = Join-Path $Relay 'tools\scene_voice.py'
$Api = 'http://127.0.0.1:8792'

$Here = $PSScriptRoot
# Wrapper cleans the injected NO_PROXY "[::1]" entry before httpx parses it.
$ToolRunner = Join-Path $Here 'run_scene_voice_clean.py'
$Audio = Join-Path $Here 'audio'
$OutDir = Join-Path $Here ('out_' + $Id)

if (-not (Test-Path -LiteralPath $Audio)) { New-Item -ItemType Directory -Force -Path $Audio | Out-Null }
if (-not (Test-Path -LiteralPath $Script)) { throw "script not found: $Script" }

& $Py $ToolRunner --script $Script --out $OutDir --gap $Gap | Out-Null
if ($LASTEXITCODE -ne 0) { throw "scene_voice.py failed, exit=$LASTEXITCODE" }

$src = Join-Path $OutDir 'combined.mp3'
if (-not (Test-Path -LiteralPath $src)) { throw "combined.mp3 missing: $src" }
$tl = Join-Path $OutDir 'timeline.json'
if (-not (Test-Path -LiteralPath $tl)) { throw "timeline.json missing: $tl" }

$dst = Join-Path $Audio ($Id + '.mp3')
# Atomic publish: copy to <ID>.mp3.part (never matched by *.mp3), then rename.
# So /latest can never see a half-written file.
$tmp = $dst + '.part'
Copy-Item -LiteralPath $src -Destination $tmp -Force
Move-Item -LiteralPath $tmp -Destination $dst -Force

# Timeline sidecar lives next to the mp3 with the same ID (real durations only).
$sidecar = Join-Path $Audio ($Id + '.cues.json')
$sidecarPart = $sidecar + '.part'
Copy-Item -LiteralPath $tl -Destination $sidecarPart -Force
Move-Item -LiteralPath $sidecarPart -Destination $sidecar -Force

$kb = [math]::Round((Get-Item -LiteralPath $dst).Length / 1KB, 0)
Write-Output ('OK  ' + $Id + '.mp3 (' + $kb + 'KB) -> ' + $dst)
Write-Output ('OK  ' + $Id + '.cues.json -> ' + $sidecar)

if ($Play) {
  try {
    $r = Invoke-RestMethod -Uri ($Api + '/play?id=' + $Id) -TimeoutSec 10
    Write-Output ('PLAY ' + ($r | ConvertTo-Json -Compress))
  } catch {
    Write-Output 'WARN player server not responding (start player_server.py)'
  }
}
