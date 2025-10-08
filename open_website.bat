@echo off
echo Starting USTP Website...
start http://localhost:8000/index.html
timeout /t 3 > nul
echo Website should open in your browser at: http://localhost:8000/index.html
pause
