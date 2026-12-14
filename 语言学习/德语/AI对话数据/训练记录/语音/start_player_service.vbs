' start_player_service.vbs - ensure the local voice player service is running.
'
' The service is player_server.py (winsound engine) on http://127.0.0.1:8792.
' DeepSeek Harness chat voice cards (@local/devoice-click) call it through
' GET /api/devoice-click/play; the DE Player window uses it as well.
'
' Idempotent and silent: if the port already answers, the script exits at once.
'
' Usage:
'   wscript start_player_service.vbs             silent, for logon / startup
'   wscript start_player_service.vbs --notify    same, plus a confirmation box
'
' Exit codes: 0 = service reachable, 1 = could not start it.
Option Explicit

Dim fso, sh, here, pyw, notify, arg, ok, i

Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
here = fso.GetParentFolderName(WScript.ScriptFullName)
pyw = "E:\AI workpace\voice-relay\.venv\Scripts\pythonw.exe"

notify = False
For Each arg In WScript.Arguments
  If LCase(Trim(arg)) = "--notify" Then notify = True
Next

If ServerUp() Then
  If notify Then MsgBox "Voice player service is already running:" & vbCrLf & _
    "http://127.0.0.1:8792", vbInformation, "Harness voice playback"
  WScript.Quit 0
End If

If Not fso.FileExists(pyw) Then
  If notify Then MsgBox "pythonw.exe not found:" & vbCrLf & pyw, vbExclamation, _
    "Harness voice playback"
  WScript.Quit 1
End If

If Not fso.FileExists(here & "\player_server.py") Then
  If notify Then MsgBox "player_server.py not found in:" & vbCrLf & here, vbExclamation, _
    "Harness voice playback"
  WScript.Quit 1
End If

' Launch detached, no console window. The server holds a single-instance lock,
' so a duplicate start is harmless.
sh.CurrentDirectory = here
sh.Run """" & pyw & """ player_server.py", 0, False

ok = False
For i = 1 To 60
  WScript.Sleep 250
  If ServerUp() Then
    ok = True
    Exit For
  End If
Next

If notify Then
  If ok Then
    MsgBox "Voice player service started:" & vbCrLf & "http://127.0.0.1:8792", _
      vbInformation, "Harness voice playback"
  Else
    MsgBox "Could not start the voice player service." & vbCrLf & _
      "Folder: " & here, vbExclamation, "Harness voice playback"
  End If
End If

If ok Then
  WScript.Quit 0
End If
WScript.Quit 1

Function ServerUp()
  Dim x
  ServerUp = False
  On Error Resume Next
  Set x = CreateObject("MSXML2.ServerXMLHTTP.6.0")
  If Err.Number <> 0 Then
    Err.Clear
    Exit Function
  End If
  x.setTimeouts 300, 300, 1000, 1000
  x.Open "GET", "http://127.0.0.1:8792/online.png?_=" & Timer, False
  x.Send
  If Err.Number <> 0 Then
    Err.Clear
    Exit Function
  End If
  ServerUp = (x.Status = 200)
  On Error GoTo 0
End Function
