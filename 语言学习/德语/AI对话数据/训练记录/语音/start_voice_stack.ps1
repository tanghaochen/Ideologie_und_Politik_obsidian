# Start the whole voice stack in the background:
#   1) voice-relay TTS/STT server on 127.0.0.1:8790 (only if not running)
#   2) desktop player (it starts player_server.py on 8792 by itself)
# Safe to run repeatedly.

$ErrorActionPreference = 'SilentlyContinue'
$here = $PSScriptRoot

# sanitize NO_PROXY (bracketed IPv6 entries break httpx)
foreach ($name in @('NO_PROXY', 'no_proxy')) {
    $cur = [Environment]::GetEnvironmentVariable($name)
    if ($cur) {
        $clean = ($cur -split ',' | Where-Object { $_ -and $_ -notmatch '^\[' }) -join ','
        [Environment]::SetEnvironmentVariable($name, 'localhost,127.0.0.1,::1,' + $clean, 'Process')
    }
}

$relay = 'E:\AI workpace\voice-relay'
$pyw   = Join-Path $relay '.venv\Scripts\pythonw.exe'

$relayUp = $false
try {
    $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8790/health' -TimeoutSec 2 -UseBasicParsing
    $relayUp = ($r.StatusCode -eq 200)
} catch { }

if (-not $relayUp -and (Test-Path $pyw)) {
    # silent_server.py redirects stdout/stderr to a log; pythonw + uvicorn
    # crashes without that because sys.stdout is None.
    $cmd = '"' + $pyw + '" silent_server.py 8790'
    Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{
        CommandLine      = $cmd
        CurrentDirectory = $relay
    } | Out-Null
}

# start the desktop player only if it is not already running
$player = Get-Process | Where-Object { $_.MainWindowTitle -like '*DE Player*' } | Select-Object -First 1
if (-not $player) {
    $launcher = Join-Path $here 'player_launcher.vbs'
    $cmd2 = 'wscript.exe "' + $launcher + '"'
    Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{
        CommandLine      = $cmd2
        CurrentDirectory = $here
    } | Out-Null
}

# fast local media host (127.0.0.1:8794) for the inline chat player
$mediaUp = $false
try {
    $probe = Invoke-WebRequest -Uri 'http://127.0.0.1:8794/media?path=x' -TimeoutSec 2 -UseBasicParsing
    $mediaUp = $true
} catch {
    if ($_.Exception.Response -and [int]$_.Exception.Response.StatusCode -eq 404) { $mediaUp = $true }
}
if (-not $mediaUp -and (Test-Path $pyw -PathType Leaf)) {
    $cmd3 = '"' + $pyw + '" media_server.py'
    Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{
        CommandLine      = $cmd3
        CurrentDirectory = $here
    } | Out-Null
}
