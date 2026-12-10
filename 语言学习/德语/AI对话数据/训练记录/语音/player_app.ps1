# ============================================================
#  DE Scene Audio Player - thin client for player_server.py
#  Usage: powershell -ExecutionPolicy Bypass -File player_app.ps1
#  Requires: player_server.py on http://127.0.0.1:8792
#            voice-relay  on http://127.0.0.1:8790 (STT)
#
#  Features:
#    - polls /status; new audio id -> seek to start and play
#    - playlist: Prev / Next / dropdown list, Replay
#    - Mic: record German, STT, copy text to clipboard
# ============================================================

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

# --- DPI awareness so the window is crisp on scaled displays ---
try {
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Text;
public class DpiHelper {
    [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
    [DllImport("dwmapi.dll")] public static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int value, int size);
    [DllImport("kernel32.dll")] public static extern bool FreeConsole();
    [DllImport("kernel32.dll")] public static extern IntPtr GetConsoleWindow();
    [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("kernel32.dll", SetLastError = true)] public static extern uint GetConsoleProcessList(uint[] list, uint count);
}
public class Mci {
    [DllImport("winmm.dll", CharSet = CharSet.Auto)] public static extern int mciSendString(string cmd, StringBuilder ret, int retLen, IntPtr hwnd);
    [DllImport("winmm.dll", CharSet = CharSet.Auto)] public static extern bool mciGetErrorString(int err, StringBuilder msg, int len);
}
'@
    [void][DpiHelper]::SetProcessDPIAware()
} catch { }

# Console handling:
# - double-click / a console created only for us -> hide it, then detach
# - launched from an existing terminal (other processes attached) -> detach only,
#   so the user's terminal stays open
try {
    $h = [DpiHelper]::GetConsoleWindow()
    if ($h -ne [IntPtr]::Zero) {
        $buf = New-Object 'uint32[]' 64
        $n = [DpiHelper]::GetConsoleProcessList($buf, 64)
        if ($n -le 1) { [void][DpiHelper]::ShowWindow($h, 0) }
        [void][DpiHelper]::FreeConsole()
    }
} catch { }

$API    = 'http://127.0.0.1:8792'
$RELAY  = 'http://127.0.0.1:8790'
$HERE   = $PSScriptRoot
$PYTHONW = 'E:\AI workpace\voice-relay\.venv\Scripts\pythonw.exe'
$SERVER  = Join-Path $HERE 'player_server.py'
$MIC_WAV = Join-Path $env:TEMP 'de_stt.wav'

$BG     = [System.Drawing.Color]::FromArgb(13, 17, 23)
$PANEL  = [System.Drawing.Color]::FromArgb(22, 27, 34)
$LINE   = [System.Drawing.Color]::FromArgb(48, 54, 61)
$FG     = [System.Drawing.Color]::FromArgb(230, 237, 243)
$DIM    = [System.Drawing.Color]::FromArgb(125, 133, 144)
$ACC    = [System.Drawing.Color]::FromArgb(63, 185, 80)
$BLUE   = [System.Drawing.Color]::FromArgb(31, 111, 235)
$GREEN  = [System.Drawing.Color]::FromArgb(35, 134, 54)
$RED    = [System.Drawing.Color]::FromArgb(248, 81, 73)
$WARN   = [System.Drawing.Color]::FromArgb(210, 153, 34)
$BADGE  = [System.Drawing.Color]::FromArgb(11, 42, 67)

function Api($path) {
    try { return Invoke-RestMethod -Uri ($API + $path) -TimeoutSec 3 } catch { return $null }
}

function Fmt($sec) {
    if ($null -eq $sec) { return '0:00' }
    $n = [int][math]::Max(0, [math]::Floor($sec))
    return ([math]::Floor($n / 60)).ToString() + ':' + ($n % 60).ToString('00')
}

function Invoke-Mci([string]$cmd, [switch]$Quiet) {
    $sb = New-Object System.Text.StringBuilder 512
    $code = [Mci]::mciSendString($cmd, $sb, 512, [IntPtr]::Zero)
    if ($code -ne 0 -and -not $Quiet) {
        $msg = New-Object System.Text.StringBuilder 512
        [void][Mci]::mciGetErrorString($code, $msg, 512)
        throw ('MCI ' + $code + ': ' + $msg.ToString())
    }
    return $code
}

$LOG = Join-Path $HERE 'player_app.log'
function Log($m) {
    try { Add-Content -LiteralPath $LOG -Value ("[" + (Get-Date -Format 'HH:mm:ss') + "] " + $m) -Encoding UTF8 } catch { }
}

# ---------- form ----------
$form = New-Object System.Windows.Forms.Form
$form.Text            = 'DE Player'
$form.ClientSize      = New-Object System.Drawing.Size(380, 140)
$form.FormBorderStyle = 'FixedToolWindow'
$form.TopMost         = $true
$form.BackColor       = $BG
$form.ForeColor       = $FG
$form.Font            = New-Object System.Drawing.Font('Segoe UI', 9)
$form.KeyPreview      = $true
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
    $b.SetBounds($x, 48, $w, 27)
    $b.Text = $text
    $b.FlatStyle = 'Flat'
    $b.BackColor = $bg
    $b.ForeColor = [System.Drawing.Color]::White
    $b.FlatAppearance.BorderSize = 0
    $b.Cursor = 'Hand'
    $b.Font = New-Object System.Drawing.Font('Segoe UI', 9)
    $b.Add_MouseEnter({ param($s, $e)
        if ($s.Tag -ne 'hero' -and $s.Tag -ne 'rec') { $s.BackColor = [System.Drawing.Color]::FromArgb(63, 70, 80) }
    })
    $b.Add_MouseLeave({ param($s, $e)
        if ($s.Tag -ne 'hero' -and $s.Tag -ne 'rec') { $s.BackColor = [System.Drawing.Color]::FromArgb(48, 54, 61) }
    })
    return $b
}

$btnPrev = New-Btn '<'      12  44 ([System.Drawing.Color]::FromArgb(48, 54, 61))
$btnT    = New-Btn '播放'   62  78 $BLUE
$btnT.Tag = 'hero'
$btnR    = New-Btn '重播' 146 62 ([System.Drawing.Color]::FromArgb(48, 54, 61))
$btnNext = New-Btn '>'      214 44 ([System.Drawing.Color]::FromArgb(48, 54, 61))
$btnS    = New-Btn '停止'   264 48 ([System.Drawing.Color]::FromArgb(48, 54, 61))
$btnMic  = New-Btn '识别'    318 48 $GREEN
$btnMic.Tag = 'hero'

# ---------- audio list ----------
$combo = New-Object System.Windows.Forms.ComboBox
$combo.SetBounds(12, 82, 356, 23)
$combo.DropDownStyle = 'DropDownList'
$combo.FlatStyle = 'Flat'
$combo.BackColor = $PANEL
$combo.ForeColor = $FG
$combo.Font = New-Object System.Drawing.Font('Consolas', 9)

# ---------- message ----------
$lblMsg = New-Object System.Windows.Forms.Label
$lblMsg.SetBounds(12, 110, 356, 18)
$lblMsg.ForeColor = $DIM
$lblMsg.Font = New-Object System.Drawing.Font('Consolas', 8)
$lblMsg.Text = 'connecting...'

$form.Controls.AddRange(@($dot, $lblId, $lblTime, $track, $btnPrev, $btnT, $btnR, $btnNext, $btnS, $btnMic, $combo, $lblMsg))

# tooltips
$tip = New-Object System.Windows.Forms.ToolTip
$tip.SetToolTip($btnPrev, '上一句')
$tip.SetToolTip($btnNext, '下一句')
$tip.SetToolTip($btnMic, '口语识别 → 剪贴板')
$tip.SetToolTip($combo, '选择任意一句重听')

# ---------- state ----------
$script:lastId  = ''
$script:lastLatest = ''
$script:dotOn = $false
$script:autoStarted = $false
$script:startupLoaded = $false
$script:listKey = ''
$script:comboUpdating = $false
$script:recording = $false
$script:transcribing = $false
$script:recStart = $null
$script:tick = 0

function Try-StartServer {
    if ($script:autoStarted) { return }
    $script:autoStarted = $true
    try {
        if ((Test-Path $PYTHONW) -and (Test-Path $SERVER)) {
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

function Update-AudioList {
    $l = Api '/list'
    if ($null -eq $l -or -not $l.ok) { return }
    $ids = @()
    foreach ($it in @($l.items)) { $ids += [string]$it.id }
    [array]::Reverse($ids)   # oldest -> newest
    $key = $ids -join '|'
    if ($key -eq $script:listKey) { return }
    $script:listKey = $key
    $script:comboUpdating = $true
    $combo.Items.Clear()
    foreach ($id in $ids) { [void]$combo.Items.Add($id) }
    if ($script:lastId -and $combo.Items.Contains($script:lastId)) {
        $combo.SelectedItem = $script:lastId
    }
    $script:comboUpdating = $false
}

function Play-ById([string]$id) {
    if (-not $id) { return }
    Api ('/play?id=' + [uri]::EscapeDataString($id) + '&start=0') | Out-Null
    $script:lastId = $id
    Refresh-State
}

function Set-ControlsEnabled([bool]$on) {
    $btnT.Enabled = $on
    $btnR.Enabled = $on
    $btnS.Enabled = $on
    $btnPrev.Enabled = $on
    $btnNext.Enabled = $on
    $combo.Enabled = $on
}

function Show-Status([string]$text, $color) {
    $lblMsg.ForeColor = $color
    $lblMsg.Text = $text
}

function Show-Toast([string]$title, [string]$body) {
    try {
        if ($script:toastForm) {
            try { $script:toastForm.Close() } catch { }
            $script:toastForm = $null
        }
        $wa = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
        $toast = New-Object System.Windows.Forms.Form
        $toast.FormBorderStyle = 'None'
        $toast.StartPosition = 'Manual'
        $toast.TopMost = $true
        $toast.ShowInTaskbar = $false
        $toast.BackColor = [System.Drawing.Color]::FromArgb(22, 27, 34)
        $toast.ClientSize = New-Object System.Drawing.Size(360, 92)
        $toast.Location = New-Object System.Drawing.Point([int]($wa.Right - 376), [int]($wa.Bottom - 108))

        $accent = New-Object System.Windows.Forms.Panel
        $accent.SetBounds(0, 0, 4, 92)
        $accent.BackColor = $ACC
        $toast.Controls.Add($accent)

        $icon = New-Object System.Windows.Forms.Label
        $icon.SetBounds(14, 12, 28, 28)
        $icon.Text = [string][char]0x2713
        $icon.Font = New-Object System.Drawing.Font('Segoe UI', 16, [System.Drawing.FontStyle]::Bold)
        $icon.ForeColor = $ACC
        $icon.BackColor = $toast.BackColor
        $toast.Controls.Add($icon)

        $t = New-Object System.Windows.Forms.Label
        $t.SetBounds(46, 10, 300, 20)
        $t.Text = $title
        $t.Font = New-Object System.Drawing.Font('Segoe UI', 9.5, [System.Drawing.FontStyle]::Bold)
        $t.ForeColor = $FG
        $t.BackColor = $toast.BackColor
        $toast.Controls.Add($t)

        $b = New-Object System.Windows.Forms.Label
        $b.SetBounds(46, 32, 300, 48)
        $b.Text = $body
        $b.Font = New-Object System.Drawing.Font('Segoe UI', 8.5)
        $b.ForeColor = [System.Drawing.Color]::FromArgb(201, 209, 217)
        $b.BackColor = $toast.BackColor
        $b.AutoEllipsis = $true
        $toast.Controls.Add($b)

        $close = {
            try { if ($script:toastForm) { $script:toastForm.Close() } } catch { }
        }
        $toast.Add_Click($close)
        $icon.Add_Click($close)
        $t.Add_Click($close)
        $b.Add_Click($close)

        $script:toastForm = $toast
        $tm = New-Object System.Windows.Forms.Timer
        $tm.Interval = 5000
        $script:toastTimer = $tm
        $tm.Add_Tick({
            try {
                $script:toastTimer.Stop()
                if ($script:toastForm) { $script:toastForm.Close() }
            } catch { }
        })
        $toast.Add_FormClosed({
            try { $script:toastTimer.Dispose() } catch { }
            $script:toastForm = $null
        })
        $toast.Add_Shown({ $script:toastTimer.Start() })
        $toast.Show()
        $form.Activate()
    } catch { }
}

function Start-Recording {
    Log 'start recording'
    try {
        [void](Invoke-Mci 'close drec' -Quiet)
        Remove-Item -LiteralPath $MIC_WAV -Force -ErrorAction SilentlyContinue
        $c = Invoke-Mci 'open new type waveaudio alias drec'
        Log ('mci open=' + $c)
        [void](Invoke-Mci 'set drec time format milliseconds' -Quiet)
        [void](Invoke-Mci 'set drec channels 2' -Quiet)
        [void](Invoke-Mci 'set drec samplespersec 44100' -Quiet)
        [void](Invoke-Mci 'set drec bitspersample 16' -Quiet)
        $c = Invoke-Mci 'record drec'
        Log ('mci record=' + $c)
        if ($c -ne 0) { throw ('MCI record code ' + $c) }
    } catch {
        Log ('start error: ' + $_.Exception.Message)
        Show-Status ('麦克风不可用: ' + $_.Exception.Message) $RED
        try { [void](Invoke-Mci 'close drec' -Quiet) } catch { }
        return
    }
    Api '/stop' | Out-Null
    $script:recording = $true
    $script:recStart = Get-Date
    $btnMic.Text = '录音中'
    $btnMic.BackColor = $RED
    $btnMic.Tag = 'rec'
    Set-ControlsEnabled $false
    Show-Status '录音中… 再点 Mic 停止' $WARN
}

function Stop-Recording {
    Log 'stop recording'
    $script:recording = $false
    $mciError = ''
    try {
        [void](Invoke-Mci 'stop drec' -Quiet)
        $saveCmd = 'save drec "' + $MIC_WAV + '"'
        Log ('save cmd=' + $saveCmd)
        [void](Invoke-Mci $saveCmd)
        Log 'save ok'
    } catch {
        $mciError = $_.Exception.Message
        Log ('mci stop/save error: ' + $mciError)
    }
    try { [void](Invoke-Mci 'close drec' -Quiet) } catch { }

    $btnMic.Text = '识别'
    $btnMic.BackColor = $GREEN
    $btnMic.Tag = 'hero'
    Set-ControlsEnabled $true

    if ($mciError) {
        Show-Status ('录音保存失败: ' + $mciError) $RED
        return
    }
    if (-not (Test-Path -LiteralPath $MIC_WAV)) {
        Log 'no wav file'
        Show-Status '没有录到声音，请再试一次' $RED
        return
    }
    $size = (Get-Item -LiteralPath $MIC_WAV).Length
    Log ('wav size=' + $size)
    if ($size -lt 2000) {
        Show-Status '录音太短，请说完整一句' $RED
        return
    }

    $script:transcribing = $true
    $btnMic.Enabled = $false
    Show-Status '识别中…' $WARN
    [System.Windows.Forms.Application]::DoEvents()

    try {
        $curl = 'C:\Windows\System32\curl.exe'
        if (-not (Test-Path $curl)) { $curl = 'curl.exe' }
        $jsonPath = Join-Path $env:TEMP 'de_stt.json'
        Remove-Item -LiteralPath $jsonPath -Force -ErrorAction SilentlyContinue
        & $curl --silent --show-error --max-time 60 -o $jsonPath -X POST "$RELAY/v1/audio/transcriptions" -F "file=@$MIC_WAV;type=audio/wav" -F "language=de" -F "provider=volcengine" 2>&1 | Out-Null
        if (-not (Test-Path -LiteralPath $jsonPath)) { throw 'STT 请求失败（语音服务无响应）' }
        # read the response as UTF-8; capturing curl stdout in PowerShell 5
        # decodes it with the OEM code page and mangles ä/ö/ü/ß
        $json = [IO.File]::ReadAllText($jsonPath, [Text.UTF8Encoding]::new($false))
        Log ('stt raw=' + $json)
        $obj = $json | ConvertFrom-Json
        if ($obj.error) {
            $m = [string]$obj.error.message
            if ($m -match 'silence|no valid speech|20000003') {
                throw '没有识别到德语，请靠近麦克风再说一遍'
            }
            throw ('STT: ' + $m)
        }
        if (-not $obj.text) { throw '没有识别到德语，请靠近麦克风再说一遍' }
        $text = [string]$obj.text
        Log ('stt text=' + $text)

        try { [System.Windows.Forms.Clipboard]::SetText($text) }
        catch { Start-Sleep -Milliseconds 250; [System.Windows.Forms.Clipboard]::SetText($text) }

        Show-Status ('已写入剪贴板: ' + $text) $ACC
        $tipText = [string]$text
        if ($tipText.Length -gt 200) { $tipText = $tipText.Substring(0, 200) + '…' }
        Show-Toast '口语识别 · 已复制到剪贴板' $tipText
    } catch {
        Log ('stt error: ' + $_.Exception.Message)
        Show-Status ('识别失败: ' + $_.Exception.Message) $RED
    } finally {
        Remove-Item -LiteralPath $MIC_WAV -Force -ErrorAction SilentlyContinue
        Remove-Item -LiteralPath (Join-Path $env:TEMP 'de_stt.json') -Force -ErrorAction SilentlyContinue
        $script:transcribing = $false
        $btnMic.Enabled = $true
    }
}

function Refresh-State {
    if ($script:recording) {
        $secs = 0
        if ($script:recStart) { $secs = [int]((Get-Date) - $script:recStart).TotalSeconds }
        Show-Status ("录音中… ${secs}s  再点 Mic 停止") $WARN
        return
    }
    if ($script:transcribing) { return }

    $s = Api '/status'
    if ($null -eq $s) {
        Try-StartServer
        $s = Api '/status'
    }
    if ($null -eq $s) {
        $script:dotOn = $false; $dot.Invalidate()
        Show-Status 'player_server offline  (will retry)' $RED
        return
    }

    # first successful contact after launch: show newest audio as ready
    if (-not $script:startupLoaded) {
        $script:startupLoaded = $true
        if (-not $script:lastLatest) { $script:lastLatest = Get-Latest }
        if (-not $s.id -and $script:lastLatest) {
            Api ('/load?id=' + [uri]::EscapeDataString($script:lastLatest)) | Out-Null
            $s = Api '/status'
            if ($null -eq $s) { return }
            $script:lastId = $s.id
        }
        Update-AudioList
    }

    # brand-new archived audio -> locate and play
    $latest = Get-Latest
    if ($latest -and -not $script:lastLatest) { $script:lastLatest = $latest }
    if ($latest -and $latest -ne $script:lastLatest -and $latest -ne $script:lastId) {
        $script:lastLatest = $latest
        $script:lastId = $latest
        Api ('/play?id=' + [uri]::EscapeDataString($latest) + '&start=0') | Out-Null
        $s = Api '/status'
        if ($null -eq $s) { return }
        Update-AudioList
    }

    # follow an id pushed by /play
    if ($s.id -and ($s.id -ne $script:lastId)) {
        $script:lastId = $s.id
        if (-not $s.playing -and $s.position -lt 0.4) {
            Api ('/play?id=' + [uri]::EscapeDataString($s.id) + '&start=0') | Out-Null
            $s = Api '/status'
            if ($null -eq $s) { return }
        }
    }

    if ($s.id) {
        if ($script:lastId -ne $s.id) { $script:lastId = $s.id }
        if ($combo.Items.Contains($s.id) -and $combo.SelectedItem -ne $s.id) {
            $script:comboUpdating = $true
            $combo.SelectedItem = $s.id
            $script:comboUpdating = $false
        }
    }

    $script:tick++
    if (($script:tick % 10) -eq 0) { Update-AudioList }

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

    if ($s.playing) {
        $btnT.Text = '暂停'
        $btnT.Tag = 'hero'
        $lblMsg.ForeColor = $DIM
        $lblMsg.Text = 'playing'
    }
    elseif ($s.finished) {
        $btnT.Text = '播放'
        $btnT.Tag = 'hero'
        $lblMsg.ForeColor = $DIM
        $lblMsg.Text = 'finished - click 重播'
    }
    elseif ($s.position -gt 0.1) {
        $btnT.Text = '播放'
        $lblMsg.ForeColor = $DIM
        $lblMsg.Text = ('paused at ' + (Fmt $s.position))
    }
    else {
        $btnT.Text = '播放'
        $lblMsg.ForeColor = $DIM
        $lblMsg.Text = 'ready'
    }
}

# ---------- events ----------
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

$btnPrev.Add_Click({
    $l = Api '/list'
    if ($null -eq $l -or -not $l.ok) { return }
    $ids = @()
    foreach ($it in @($l.items)) { $ids += [string]$it.id }
    [array]::Reverse($ids)
    $cur = $script:lastId
    if (-not $cur) { $s = Api '/status'; if ($s) { $cur = $s.id } }
    $idx = [array]::IndexOf($ids, $cur)
    if ($idx -gt 0) { Play-ById $ids[$idx - 1] }
})

$btnNext.Add_Click({
    $l = Api '/list'
    if ($null -eq $l -or -not $l.ok) { return }
    $ids = @()
    foreach ($it in @($l.items)) { $ids += [string]$it.id }
    [array]::Reverse($ids)
    $cur = $script:lastId
    if (-not $cur) { $s = Api '/status'; if ($s) { $cur = $s.id } }
    $idx = [array]::IndexOf($ids, $cur)
    if ($idx -ge 0 -and $idx -lt ($ids.Count - 1)) { Play-ById $ids[$idx + 1] }
})

$combo.Add_SelectedIndexChanged({
    if ($script:comboUpdating) { return }
    if ($combo.SelectedItem) { Play-ById ([string]$combo.SelectedItem) }
})

$btnMic.Add_Click({
    try {
        if ($script:recording) { Stop-Recording } else { Start-Recording }
    } catch {
        Log ('mic click error: ' + $_.Exception.Message)
        $script:recording = $false
        $btnMic.Text = '识别'
        $btnMic.BackColor = $GREEN
        $btnMic.Tag = 'hero'
        Set-ControlsEnabled $true
        Show-Status ('录音出错: ' + $_.Exception.Message) $RED
    }
})

$form.Add_KeyDown({
    if ($_.KeyCode -eq 'Space') { $btnT.PerformClick(); $_.Handled = $true }
    if ($_.KeyCode -eq 'R')     { $btnR.PerformClick(); $_.Handled = $true }
    if ($_.KeyCode -eq 'Left')  { $btnPrev.PerformClick(); $_.Handled = $true }
    if ($_.KeyCode -eq 'Right') { $btnNext.PerformClick(); $_.Handled = $true }
})

$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 700
$timer.Add_Tick({ try { Refresh-State } catch { } })

$form.Add_FormClosing({
    try {
        [void](Invoke-Mci 'stop drec' -Quiet)
        [void](Invoke-Mci 'close drec' -Quiet)
    } catch { }
})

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
