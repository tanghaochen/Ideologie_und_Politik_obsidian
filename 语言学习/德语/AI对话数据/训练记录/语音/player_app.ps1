# ============================================================
#  DE Scene Audio Player - thin client for player_server.py
#  Usage: powershell -ExecutionPolicy Bypass -File player_app.ps1
#  Requires: player_server.py on http://127.0.0.1:8792
#
#  Behaviour:
#    - polls /status every 700 ms
#    - when a NEW audio id appears (new message), seeks to its
#      beginning and plays it automatically
#    - Play / Pause / Replay / Stop buttons, Space and R hotkeys
# ============================================================

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

# --- DPI awareness so the window is crisp on scaled displays ---
try {
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class DpiHelper {
    [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
    [DllImport("dwmapi.dll")] public static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int value, int size);
}
'@
    [void][DpiHelper]::SetProcessDPIAware()
} catch { }

$API = 'http://127.0.0.1:8792'
$HERE = $PSScriptRoot
$PYTHONW = 'E:\AI workpace\voice-relay\.venv\Scripts\pythonw.exe'
$SERVER  = Join-Path $HERE 'player_server.py'

$BG    = [System.Drawing.Color]::FromArgb(13, 17, 23)
$PANEL = [System.Drawing.Color]::FromArgb(22, 27, 34)
$LINE  = [System.Drawing.Color]::FromArgb(48, 54, 61)
$FG    = [System.Drawing.Color]::FromArgb(230, 237, 243)
$DIM   = [System.Drawing.Color]::FromArgb(125, 133, 144)
$ACC   = [System.Drawing.Color]::FromArgb(63, 185, 80)
$BLUE  = [System.Drawing.Color]::FromArgb(31, 111, 235)
$RED   = [System.Drawing.Color]::FromArgb(248, 81, 73)
$BADGE = [System.Drawing.Color]::FromArgb(11, 42, 67)
$BADGEB = [System.Drawing.Color]::FromArgb(31, 78, 120)

function Api($path) {
    try { return Invoke-RestMethod -Uri ($API + $path) -TimeoutSec 3 } catch { return $null }
}

function Fmt($sec) {
    if ($null -eq $sec) { return '0:00' }
    $n = [int][math]::Max(0, [math]::Floor($sec))
    return ([math]::Floor($n / 60)).ToString() + ':' + ($n % 60).ToString('00')
}

# ---------- form ----------
$form = New-Object System.Windows.Forms.Form
$form.Text            = 'DE Player'
$form.ClientSize      = New-Object System.Drawing.Size(380, 118)
$form.FormBorderStyle = 'FixedToolWindow'
$form.TopMost         = $true
$form.BackColor       = $BG
$form.ForeColor       = $FG
$form.Font            = New-Object System.Drawing.Font('Segoe UI', 9)
$form.StartPosition   = 'Manual'
$form.ShowInTaskbar   = $true
$form.MinimizeBox     = $true
$form.MaximizeBox     = $false
$wa = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
$form.Location = New-Object System.Drawing.Point([int]($wa.Right - 396), [int]($wa.Top + 40))

# drag the whole window by its background
$script:drag = $false
$script:dragPt = New-Object System.Drawing.Point(0, 0)
$form.Add_MouseDown({ param($s, $e) $script:drag = $true; $script:dragPt = $e.Location })
$form.Add_MouseUp({ param($s, $e) $script:drag = $false })
$form.Add_MouseMove({ param($s, $e)
    if ($script:drag) {
        $form.Location = New-Object System.Drawing.Point(
            ($form.Location.X + $e.X - $script:dragPt.X),
            ($form.Location.Y + $e.Y - $script:dragPt.Y))
    }
})

# ---------- status dot ----------
$dot = New-Object System.Windows.Forms.Panel
$dot.SetBounds(12, 12, 9, 9)
$dot.BackColor = $BG
$dot.Add_Paint({
    param($s, $e)
    $g = $e.Graphics
    $g.SmoothingMode = 'AntiAlias'
    if ($script:dotOn) {
        $b = New-Object System.Drawing.SolidBrush($ACC)
        $g.FillEllipse($b, 0, 0, 8, 8); $b.Dispose()
    } else {
        $b = New-Object System.Drawing.SolidBrush($LINE)
        $g.FillEllipse($b, 0, 0, 8, 8); $b.Dispose()
    }
})

# ---------- id badge ----------
$lblId = New-Object System.Windows.Forms.Label
$lblId.SetBounds(28, 8, 220, 18)
$lblId.ForeColor = [System.Drawing.Color]::FromArgb(121, 192, 255)
$lblId.BackColor = $BADGE
$lblId.Font = New-Object System.Drawing.Font('Consolas', 9)
$lblId.Text = ' - '
$lblId.TextAlign = 'MiddleLeft'
$lblId.Padding = New-Object System.Windows.Forms.Padding(5, 0, 5, 0)

# ---------- time ----------
$lblTime = New-Object System.Windows.Forms.Label
$lblTime.SetBounds(250, 8, 118, 18)
$lblTime.TextAlign = 'MiddleRight'
$lblTime.ForeColor = $DIM
$lblTime.Font = New-Object System.Drawing.Font('Consolas', 9)
$lblTime.Text = '0:00 / 0:00'

# ---------- progress ----------
$track = New-Object System.Windows.Forms.Panel
$track.SetBounds(12, 34, 356, 5)
$track.BackColor = [System.Drawing.Color]::FromArgb(33, 38, 45)

$fill = New-Object System.Windows.Forms.Panel
$fill.SetBounds(0, 0, 0, 5)
$fill.BackColor = $ACC
$track.Controls.Add($fill)

function New-Btn($text, $x, $w, $bg) {
    $b = New-Object System.Windows.Forms.Button
    $b.SetBounds($x, 48, $w, 28)
    $b.Text = $text
    $b.FlatStyle = 'Flat'
    $b.BackColor = $bg
    $b.ForeColor = [System.Drawing.Color]::White
    $b.FlatAppearance.BorderSize = 0
    $b.Cursor = 'Hand'
    $b.Font = New-Object System.Drawing.Font('Segoe UI', 9)
    $b.Add_MouseEnter({ param($s, $e)
        if ($s.Tag -ne 'hero') { $s.BackColor = [System.Drawing.Color]::FromArgb(63, 70, 80) }
    })
    $b.Add_MouseLeave({ param($s, $e)
        if ($s.Tag -ne 'hero') { $s.BackColor = [System.Drawing.Color]::FromArgb(48, 54, 61) }
    })
    return $b
}

$btnT = New-Btn 'Play'   12  96  $BLUE
$btnT.Tag = 'hero'
$btnR = New-Btn 'Replay' 114 78 ([System.Drawing.Color]::FromArgb(48, 54, 61))
$btnS = New-Btn 'Stop'   198 64 ([System.Drawing.Color]::FromArgb(48, 54, 61))

$lblMsg = New-Object System.Windows.Forms.Label
$lblMsg.SetBounds(12, 84, 356, 18)
$lblMsg.ForeColor = $DIM
$lblMsg.Font = New-Object System.Drawing.Font('Consolas', 8)
$lblMsg.Text = 'connecting...'

$form.Controls.AddRange(@($dot, $lblId, $lblTime, $track, $btnT, $btnR, $btnS, $lblMsg))

# ---------- state ----------
$script:lastId  = ''      # last audio id seen from server
$script:lastLatest = ''   # baseline: newest archived audio at startup
$script:startedAt = Get-Date
$script:dotOn = $false
$script:autoStarted = $false
$script:startupLoaded = $false

function Try-StartServer {
    if ($script:autoStarted) { return }
    $script:autoStarted = $true
    try {
        if ((Test-Path $PYTHONW) -and (Test-Path $SERVER)) {
            # Win32_Process.Create spawns a fully detached process; Start-Process
            # can keep the parent shell alive because the child inherits handles.
            $cmd = '"' + $PYTHONW + '" -u "' + $SERVER + '"'
            Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{
                CommandLine      = $cmd
                CurrentDirectory = $HERE
            } | Out-Null
            Start-Sleep -Milliseconds 900
        }
    } catch { }
}

function Get-Latest {
    $l = Api '/latest'
    if ($null -eq $l -or -not $l.ok) { return '' }
    return [string]$l.id
}

function Refresh-State {
    $s = Api '/status'
    if ($null -eq $s) {
        Try-StartServer
        $s = Api '/status'
    }
    if ($null -eq $s) {
        $script:dotOn = $false; $dot.Invalidate()
        $lblMsg.Text = 'player_server offline  (will retry)'
        $lblMsg.ForeColor = $RED
        return
    }

    # first successful contact after launch: show the newest archived audio
    # as ready (do not play it automatically)
    if (-not $script:startupLoaded) {
        $script:startupLoaded = $true
        if (-not $script:lastLatest) { $script:lastLatest = Get-Latest }
        if (-not $s.id -and $script:lastLatest) {
            Api ('/load?id=' + [uri]::EscapeDataString($script:lastLatest)) | Out-Null
            $s = Api '/status'
            if ($null -eq $s) { return }
            # mark as seen so the "follow new id" branch below does not
            # auto-play yesterday's audio on every launch
            $script:lastId = $s.id
        }
    }

    # detect a brand-new archived audio (new message) and locate to it
    $latest = Get-Latest
    if ($latest -and -not $script:lastLatest) { $script:lastLatest = $latest }
    if ($latest -and $latest -ne $script:lastLatest -and $latest -ne $script:lastId) {
        $script:lastLatest = $latest
        $script:lastId = $latest
        Api ('/play?id=' + [uri]::EscapeDataString($latest) + '&start=0') | Out-Null
        $s = Api '/status'
        if ($null -eq $s) { return }
    }

    # if the agent pushed a new id via /play, follow it automatically
    if ($s.id -and ($s.id -ne $script:lastId)) {
        $script:lastId = $s.id
        if (-not $s.playing -and $s.position -lt 0.4) {
            Api ('/play?id=' + [uri]::EscapeDataString($s.id) + '&start=0') | Out-Null
            $s = Api '/status'
            if ($null -eq $s) { return }
        }
    }

    $script:dotOn = [bool]$s.playing
    $dot.Invalidate()

    $text = if ($s.id) { ' ' + $s.id + ' ' } else { ' - ' }
    if ($lblId.Text -ne $text) {
        $lblId.Text = $text
        $g = $lblId.CreateGraphics()
        $w = [int]($g.MeasureString($text, $lblId.Font).Width) + 16
        $g.Dispose()
        if ($w -lt 70) { $w = 70 }
        if ($w -gt 220) { $w = 220 }
        $lblId.Width = $w
    }
    $lblTime.Text = (Fmt $s.position) + ' / ' + (Fmt $s.duration)

    $w = 0
    if ($s.duration -gt 0) {
        $ratio = [math]::Min(1, $s.position / $s.duration)
        $w = [int](356 * $ratio)
    }
    $fill.Width = $w

    $lblMsg.ForeColor = $DIM
    if ($s.playing) {
        $btnT.Text = 'Pause'
        $btnT.Tag = 'hero'
        $lblMsg.Text = 'playing'
    }
    elseif ($s.finished) {
        $btnT.Text = 'Play'
        $btnT.Tag = 'hero'
        $lblMsg.Text = 'finished - click Replay'
    }
    elseif ($s.position -gt 0.1) {
        $btnT.Text = 'Play'
        $lblMsg.Text = ('paused at ' + (Fmt $s.position))
    }
    else {
        $btnT.Text = 'Play'
        $lblMsg.Text = 'ready'
    }
}

$btnT.Add_Click({
    $s = Api '/status'
    if ($null -eq $s) { Refresh-State; return }
    if ($s.playing) {
        Api '/pause' | Out-Null
    }
    elseif ($s.finished -or $s.position -le 0.1) {
        if ($s.id) { Api ('/play?id=' + [uri]::EscapeDataString($s.id) + '&start=0') | Out-Null }
    }
    else {
        Api '/resume' | Out-Null
    }
    Refresh-State
})

$btnR.Add_Click({
    $s = Api '/status'
    if ($null -eq $s -or -not $s.id) { Refresh-State; return }
    Api ('/play?id=' + [uri]::EscapeDataString($s.id) + '&start=0') | Out-Null
    Refresh-State
})

$btnS.Add_Click({
    Api '/stop' | Out-Null
    Refresh-State
})

$form.Add_KeyDown({
    if ($_.KeyCode -eq 'Space') { $btnT.PerformClick(); $_.Handled = $true }
    if ($_.KeyCode -eq 'R')     { $btnR.PerformClick(); $_.Handled = $true }
})

$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 700
$timer.Add_Tick({ try { Refresh-State } catch { } })

$form.Add_Shown({
    try {
        $dark = 1
        [void][DpiHelper]::DwmSetWindowAttribute($form.Handle, 20, [ref]$dark, 4)
    } catch { }
    $script:lastLatest = Get-Latest
    Refresh-State
    $timer.Start()
    $form.Activate()
})

[void]$form.ShowDialog()
