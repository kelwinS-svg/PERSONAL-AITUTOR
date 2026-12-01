' ═══════════════════════════════════════════════════════════════════
' ApexPrep AI – Silent Standalone GUI Launcher
' Opens as an independent application window without a terminal popup
' ═══════════════════════════════════════════════════════════════════
Option Explicit

Dim objShell, objFSO, strDir, strHtml, strUrl
Dim strEdge32, strEdge64, strChrome

Set objShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

strDir = objFSO.GetParentFolderName(WScript.ScriptFullName)
strHtml = strDir & "\index.html"
strUrl = "file:///" & Replace(strHtml, "\", "/")

strEdge32 = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
strEdge64 = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
strChrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"

If objFSO.FileExists(strEdge32) Then
    objShell.Run """" & strEdge32 & """ --app=""" & strUrl & """ --window-size=1366,850", 1, False
ElseIf objFSO.FileExists(strEdge64) Then
    objShell.Run """" & strEdge64 & """ --app=""" & strUrl & """ --window-size=1366,850", 1, False
ElseIf objFSO.FileExists(strChrome) Then
    objShell.Run """" & strChrome & """ --app=""" & strUrl & """ --window-size=1366,850", 1, False
Else
    objShell.Run """" & strHtml & """", 1, False
End If
