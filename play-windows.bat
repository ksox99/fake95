@echo off
rem Starts Porthole 95. Uses the built program if there is one, then Electron, then your browser.
cd /d "%~dp0"

if exist "dist\Porthole95-win32-x64\Porthole95.exe" (
  start "" "dist\Porthole95-win32-x64\Porthole95.exe" %*
  exit /b
)

if exist "node_modules\electron\dist\electron.exe" goto run
where npm >nul 2>nul
if errorlevel 1 goto browser
echo First run: fetching the parts for the full-screen window. This happens once.
call npm install --no-fund --no-audit
if not exist "node_modules\electron\dist\electron.exe" goto browser

:run
start "" "node_modules\electron\dist\electron.exe" . %*
exit /b

:browser
echo Opening in your browser instead. Press F11 there for full screen.
start "" "index.html"
