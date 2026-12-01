@echo off
setlocal
title Create Desktop Shortcut - ApexPrep AI
echo Creating desktop shortcut for ApexPrep AI...

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $desktop = [Environment]::GetFolderPath('Desktop'); $shortcut = $ws.CreateShortcut(\"$desktop\ApexPrep AI.lnk\"); $shortcut.TargetPath = 'wscript.exe'; $shortcut.Arguments = \"\"\"%~dp0Launch_Silent.vbs\"\"\"; $shortcut.WorkingDirectory = '%~dp0'; $shortcut.Description = 'ApexPrep AI - Personal Lifetime Career & Interview Mentor'; $shortcut.Save()"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ======================================================================
    echo   SUCCESS! Desktop Shortcut created: 'ApexPrep AI'
    echo   You can now launch the app directly from your Windows Desktop!
    echo ======================================================================
) else (
    echo.
    echo Failed to create desktop shortcut automatically.
    echo You can simply double-click Launch_ApexPrep_AI.bat or Launch_Silent.vbs!
)
echo.
pause
