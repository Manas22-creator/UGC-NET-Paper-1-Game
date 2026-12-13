@echo off
setlocal
cd /d "%~dp0"
echo.
echo  ======================================
echo       RECALL QUEST - UGC NET PAPER 1
echo  ======================================
echo.
echo Starting the local game server at http://127.0.0.1:8000
start "Recall Quest" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:8000"
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8000 --bind 127.0.0.1
) else (
  py -3 -m http.server 8000 --bind 127.0.0.1
)
echo.
echo Server stopped. You can close this window.
pause
