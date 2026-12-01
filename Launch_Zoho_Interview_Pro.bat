@echo off
setlocal
title Zoho Interview Pro - Personal AI Training Tutor
echo ======================================================================
echo   ZOHO INTERVIEW PRO - PERSONAL AI TRAINING TUTOR
echo   Candidate: Kelwin Mariyaraj S.
echo   Target Role: Technical Support Engineer (Zoho Corporation)
echo   Interview Date: 23 November 2026
echo ======================================================================
echo.
echo Launching standalone GUI application window...

:: Resolve absolute path to index.html with forward slashes
set "APP_DIR=%~dp0"
set "APP_PATH=%APP_DIR%index.html"
set "APP_URL=file:///%APP_PATH:\=/%"

:: 1. Try Microsoft Edge in App Mode (Dedicated GUI window, no tabs, no address bar)
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="%APP_URL%" --window-size=1366,850
    exit /b
)

:: 2. Try 64-bit Edge
if exist "C:\Program Files\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files\Microsoft\Edge\Application\msedge.exe" --app="%APP_URL%" --window-size=1366,850
    exit /b
)

:: 3. Try Google Chrome in App Mode
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="%APP_URL%" --window-size=1366,850
    exit /b
)

:: 4. Fallback: Default browser
start "" "%APP_PATH%"
exit /b
