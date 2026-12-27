@echo off
rem Starts Porthole 95. The first time, it downloads the program (about 140 MB). Nothing else is needed.
cd /d "%~dp0"
set "NAME=Porthole95-win32-x64"
set "URL=https://github.com/ksox99/fake95/releases/download/latest/%NAME%.zip"

if exist "dist\%NAME%\Porthole95.exe" goto run
echo First run: downloading Porthole 95. This happens once.
if not exist "dist\new" mkdir "dist\new"
curl -fL --progress-bar -o "dist\new\p.zip" "%URL%"
if errorlevel 1 goto browser
echo Unpacking...
tar -xf "dist\new\p.zip" -C "dist\new"
if errorlevel 1 goto browser
if exist "dist\%NAME%" rmdir /s /q "dist\%NAME%"
move "dist\new\%NAME%" "dist\%NAME%" >nul
rmdir /s /q "dist\new"
if not exist "dist\%NAME%\Porthole95.exe" goto browser

:run
start "" "dist\%NAME%\Porthole95.exe" %*
exit /b 0

:browser
if exist "dist\new" rmdir /s /q "dist\new"
echo Opening in your browser instead. Press F11 there for full screen.
start "" "index.html"
