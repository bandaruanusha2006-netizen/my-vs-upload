@echo off
echo Starting EventAura AI Application...
echo.

echo Starting Backend Server...
start cmd /k "cd /d c:\Users\banda\PycharmProjects\PythonProject2\eventaura-ai\backend && npm run dev"

timeout /t 5 /nobreak > nul

echo Starting Frontend Server...
start cmd /k "cd /d c:\Users\banda\PycharmProjects\PythonProject2\eventaura-ai\frontend && npm start"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul