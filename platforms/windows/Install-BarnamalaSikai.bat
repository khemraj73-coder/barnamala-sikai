@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Install-BarnamalaSikai.ps1" %*
if errorlevel 1 (
  echo.
  echo Installation could not be completed. Check that Microsoft Edge is installed.
  pause
  exit /b 1
)
echo.
echo Barnamala Sikai is ready. Open it from the Start Menu or Desktop.
pause
