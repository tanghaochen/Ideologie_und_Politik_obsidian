# One-shot German scene image generation.
# create -> wait -> download -> remove platform badge -> clean base in 底图/, grid in _work/.
# Fixed layout: 底图/<KEY>.png is the durable clean base; _work/<KEY>_grid.png is a
# transient recognition aid that label_scene.py --key <KEY> deletes after publishing.
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File gen_scene.ps1 -Prompt "<写实场景描述>" -Key "BAKERY_001_counter"
#
# Output (one line JSON):
#   {"ok":true,"path":"...底图\\KEY.png","raw":"...底图\\KEY.png","grid":"..._work\\KEY_grid.png",...}
param(
  [Parameter(Mandatory = $true)][string]$Prompt,
  [Parameter(Mandatory = $true)][string]$Key,
  [string]$Title,
  [string]$Model = 'seedream_5.5',
  [string]$Ratio = '16:9',
  [string]$Resolution = '1.5K',
  [string]$ProjectId = '07cc8a22-b9af-405e-a58f-bc0935deaa3f',
  [string]$OutDir,
  [switch]$NoWatermarkFix
)

$ErrorActionPreference = 'Stop'
$Dc = 'C:\Users\17741\bin\dreamina-canvas.exe'
$Py = 'D:\Users\17741\AppData\Local\Programs\DS Bot\resources\primary-runtime\dependencies\python\python.exe'
$Label = Join-Path $PSScriptRoot 'label_scene.py'
$WmTool = Join-Path $PSScriptRoot 'scene_tools.py'

if (-not $OutDir) {
  $OutDir = Join-Path (Split-Path $PSScriptRoot -Parent) '场景图片'
}
if (-not $Title) { $Title = $Key }
$BaseDir = Join-Path $OutDir '底图'
$WorkDir = Join-Path $OutDir '_work'
$FinalDir = Join-Path $OutDir '成品'
New-Item -ItemType Directory -Force -Path $BaseDir | Out-Null
New-Item -ItemType Directory -Force -Path $WorkDir | Out-Null
New-Item -ItemType Directory -Force -Path $FinalDir | Out-Null

function Fail([string]$step, [string]$msg) {
  [pscustomobject]@{ ok = $false; step = $step; error = $msg } | ConvertTo-Json -Compress
  exit 1
}

$t0 = Get-Date

$createArgs = @(
  'node', 'create', 'image', '--project-id', $ProjectId, '--mode', 't2i',
  '--model', $Model, '--ratio', $Ratio, '--resolution', $Resolution, '--count', '1',
  '--prompt', $Prompt, '--title', $Title, '--run', '--non-interactive',
  '--credit-ceiling', '20', '--format', 'json'
)
$raw = (& $Dc @createArgs 2>&1 | Out-String)
$j = $null
try { $j = $raw | ConvertFrom-Json } catch { }
if (-not $j -or -not $j.ok) { Fail 'create' $raw }
$submitId = $j.data.submission.submitId
$nodeId = $j.data.node.nodeId
if (-not $submitId) { Fail 'create' 'no submitId in response' }

$raw2 = (& $Dc operation wait $submitId --project-id $ProjectId --format json 2>&1 | Out-String)
$j2 = $null
try { $j2 = $raw2 | ConvertFrom-Json } catch { }
if (-not $j2 -or -not $j2.ok) { Fail 'wait' $raw2 }
$resourceId = $j2.data.resources[0].resourceId
if (-not $resourceId) { Fail 'wait' 'no resourceId in response' }

$path = Join-Path $BaseDir ($Key + '.png')
if (Test-Path -LiteralPath $path) { Remove-Item -LiteralPath $path -Force }
$raw3 = (& $Dc resource download $resourceId --project-id $ProjectId --output $path --format json 2>&1 | Out-String)
if (-not (Test-Path -LiteralPath $path)) { Fail 'download' $raw3 }

if (-not $NoWatermarkFix) {
  & $Py $WmTool --remove-watermark $path | Out-Null
  if ($LASTEXITCODE -ne 0) { Fail 'watermark' 'scene_tools.py failed' }
}

# The clean base stays in 底图/. The full-resolution grid is only a transient view
# for locating anchors and is removed together with the spec after publishing.
$rawPath = $path
$gridPath = Join-Path $WorkDir ($Key + '_grid.png')
& $Py $Label --grid-out $path $gridPath | Out-Null

$size = (Get-Item -LiteralPath $path).Length
$sec = [math]::Round(((Get-Date) - $t0).TotalSeconds, 1)
[pscustomobject]@{
  ok         = $true
  path       = $path
  raw        = $rawPath
  grid       = $gridPath
  key        = $Key
  resourceId = $resourceId
  nodeId     = $nodeId
  seconds    = $sec
  kb         = [math]::Round($size / 1KB, 1)
} | ConvertTo-Json -Compress
