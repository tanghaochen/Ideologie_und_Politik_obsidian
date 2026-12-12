' start_voice_stack.vbs -- voice stack launcher AND fast play-command client (v2)
'
' Hot path is pure COM HTTP: no PowerShell, no Python, no console window.
' Play returns in ~1-15 ms; audio starts ~10-30 ms later (winsound engine).
'
' Usage (works from cmd, PowerShell, Explorer "Run", or another script):
'   wscript start_voice_stack.vbs                          ensure stack is up (old behaviour)
'   wscript start_voice_stack.vbs --play s02-m20           play audio id
'   wscript start_voice_stack.vbs --play "full\path\x.mp3" play by absolute/relative path
'   wscript start_voice_stack.vbs --play s02-m20 --start 1.5
'   wscript start_voice_stack.vbs --warm s02-m20           pre-convert to WAV (no playback)
'   wscript start_voice_stack.vbs --pause | --resume | --stop
'   wscript start_voice_stack.vbs --status [--id s02-m20]
'   wscript start_voice_stack.vbs --toggle                 pause if playing, else resume
'   wscript start_voice_stack.vbs --play-latest            play the newest archived clip
'   wscript start_voice_stack.vbs --echo --play s02-m20    print JSON result (use cscript)
'
' Exit codes: 0 ok, 1 stack not reachable, 2 bad arguments.
Option Explicit

Dim fso, sh, here, BASE
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
here = fso.GetParentFolderName(WScript.ScriptFullName)
BASE = "http://127.0.0.1:8792"

Dim args, idx, a, action, target, haveTarget, startAt, engine, echoOut
Set args = WScript.Arguments
action = "ensure"
target = ""
haveTarget = False
startAt = 0
engine = "fast"
echoOut = False

idx = 0
Do While idx < args.Count
  a = LCase(Trim(args(idx)))
  Select Case a
    Case "--play", "-p"
      action = "play"
      If idx + 1 < args.Count Then
        target = Trim(args(idx + 1))
        haveTarget = True
        idx = idx + 1
      End If
    Case "--play-latest"
      action = "playlatest"
    Case "--warm"
      action = "warm"
      If idx + 1 < args.Count Then
        target = Trim(args(idx + 1))
        haveTarget = True
        idx = idx + 1
      End If
    Case "--start", "-s"
      If idx + 1 < args.Count Then
        startAt = CDbl(Replace(Trim(args(idx + 1)), ",", "."))
        idx = idx + 1
      End If
    Case "--engine"
      If idx + 1 < args.Count Then
        engine = LCase(Trim(args(idx + 1)))
        idx = idx + 1
      End If
    Case "--pause"
      action = "pause"
    Case "--resume"
      action = "resume"
    Case "--stop"
      action = "stop"
    Case "--status"
      action = "status"
    Case "--toggle"
      action = "toggle"
    Case "--ensure", "--start-stack"
      action = "ensure"
    Case "--echo", "-e"
      echoOut = True
    Case "--help", "-h", "/?"
      WScript.Echo "usage: start_voice_stack.vbs [--play <id|path>] [--warm <id|path>] [--start s] [--engine fast|ffplay] [--pause|--resume|--stop|--status|--toggle|--play-latest] [--echo]"
      WScript.Quit 0
    Case Else
      If Not haveTarget And Left(a, 1) <> "-" And Left(a, 1) <> "/" Then
        target = Trim(args(idx))
        haveTarget = True
        If action = "ensure" Then action = "play"
      End If
  End Select
  idx = idx + 1
Loop

If Not ServerUp() Then BootStack()
If Not ServerUp() Then
  If echoOut Then WScript.Echo "{""ok"":false,""error"":""voice stack not reachable""}"
  WScript.Quit 1
End If

Dim url, body, res
body = ""
res = ""

If action = "playlatest" Then
  body = HttpGet(BASE & "/latest?_=" & Timer)
  Dim latestId
  latestId = JsonString(body, "id")
  If latestId = "" Then
    If echoOut Then WScript.Echo "{""ok"":false,""error"":""no archived audio""}"
    WScript.Quit 1
  End If
  target = latestId
  haveTarget = True
  action = "play"
End If

Select Case action
  Case "ensure"
    body = HttpGet(BASE & "/online.png?_=" & Timer)
    If echoOut Then WScript.Echo "{""ok"":true,""action"":""ensure""}"
  Case "status"
    url = BASE & "/status"
    If haveTarget Then url = url & "?id=" & Enc(target)
    body = HttpGet(url)
    If echoOut Then WScript.Echo body
  Case "warm"
    If Not haveTarget Then BadArgs()
    body = HttpGet(BASE & "/warm?" & Key(target) & "&_=" & Timer)
    If echoOut Then WScript.Echo body
    If InStr(body, """ok"": false") > 0 Or InStr(body, """ok"":false") > 0 Then WScript.Quit 1
  Case "play"
    If Not haveTarget Then BadArgs()
    url = BASE & "/play?engine=" & engine & "&" & Key(target) & "&start=" & startAt & "&_=" & Timer
    body = HttpGet(url)
    If echoOut Then WScript.Echo body
    If InStr(body, """playing"": true") > 0 Or InStr(body, """playing"":true") > 0 Then
      WScript.Quit 0
    End If
    WScript.Quit 1
  Case "pause"
    body = HttpGet(BASE & "/pause?_=" & Timer)
    If echoOut Then WScript.Echo body
  Case "resume"
    body = HttpGet(BASE & "/resume?_=" & Timer)
    If echoOut Then WScript.Echo body
  Case "stop"
    body = HttpGet(BASE & "/stop?_=" & Timer)
    If echoOut Then WScript.Echo body
  Case "toggle"
    body = HttpGet(BASE & "/status?_=" & Timer)
    If InStr(body, """playing"":true") > 0 Or InStr(body, """playing"": true") > 0 Then
      body = HttpGet(BASE & "/pause?_=" & Timer)
    Else
      body = HttpGet(BASE & "/resume?_=" & Timer)
    End If
    If echoOut Then WScript.Echo body
  Case Else
    BadArgs()
End Select

WScript.Quit 0

' ---------------------------------------------------------------- helpers
Sub BadArgs()
  If echoOut Then WScript.Echo "{""ok"":false,""error"":""missing or bad arguments""}"
  WScript.Quit 2
End Sub

Function ServerUp()
  Dim r
  r = HttpGet(BASE & "/online.png?_=" & Timer)
  ServerUp = (Len(r) > 0)
End Function

Sub BootStack()
  Dim cmd, i
  cmd = "powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File """ & here & "\start_voice_stack.ps1"""
  sh.Run cmd, 0, False
  For i = 1 To 48
    WScript.Sleep 250
    If ServerUp() Then Exit Sub
  Next
End Sub

Function HttpGet(url)
  Dim x
  HttpGet = ""
  On Error Resume Next
  Set x = CreateObject("MSXML2.ServerXMLHTTP.6.0")
  If Err.Number <> 0 Then Err.Clear : Set x = CreateObject("MSXML2.XMLHTTP.6.0")
  If Err.Number <> 0 Then Err.Clear : Exit Function
  x.setTimeouts 300, 300, 3000, 3000
  x.Open "GET", url, False
  x.Send
  If Err.Number <> 0 Then
    Err.Clear
    On Error GoTo 0
    Exit Function
  End If
  HttpGet = x.ResponseText
  On Error GoTo 0
End Function

' id=<id> for a plain id, path=<path> when the argument looks like a path
Function Key(t)
  If InStr(t, "\") > 0 Or InStr(t, "/") > 0 Or InStr(t, ":") > 0 Then
    Key = "path=" & Enc(t)
  Else
    Key = "id=" & Enc(t)
  End If
End Function

' pull a top-level string field out of a tiny JSON body (no parser needed)
Function JsonString(body, field)
  Dim needle, p, q
  JsonString = ""
  needle = """" & field & """:"""
  p = InStr(body, needle)
  If p = 0 Then Exit Function
  p = p + Len(needle)
  If Mid(body, p, 1) = " " Then p = p + 1
  If Mid(body, p, 1) <> """" Then Exit Function
  p = p + 1
  q = InStr(p, body, """")
  If q = 0 Then Exit Function
  JsonString = Mid(body, p, q - p)
End Function

' UTF-8 percent-encoding, pure VBScript (no ADODB dependency).
' Chinese paths become %E6%94%BF... ; ASCII ids stay readable.
Function Enc(s)
  Dim i, code, out, b1, b2, b3
  out = ""
  For i = 1 To Len(s)
    code = AscW(Mid(s, i, 1))
    If code < 0 Then code = code + 65536
    If (code >= 48 And code <= 57) Or (code >= 65 And code <= 90) _
       Or (code >= 97 And code <= 122) Or code = 45 Or code = 46 _
       Or code = 95 Or code = 126 Then
      out = out & Chr(code)
    ElseIf code < 128 Then
      out = out & "%" & Right("0" & Hex(code), 2)
    ElseIf code < 2048 Then
      b1 = 192 + Int(code / 64)
      b2 = 128 + (code Mod 64)
      out = out & "%" & Right("0" & Hex(b1), 2) & "%" & Right("0" & Hex(b2), 2)
    Else
      b1 = 224 + Int(code / 4096)
      b2 = 128 + (Int(code / 64) Mod 64)
      b3 = 128 + (code Mod 64)
      out = out & "%" & Right("0" & Hex(b1), 2) & "%" & Right("0" & Hex(b2), 2) & "%" & Right("0" & Hex(b3), 2)
    End If
  Next
  Enc = out
End Function
