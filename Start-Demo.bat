@echo off
title Malaysia International Student Guide - Demo
cd /d "%~dp0"
echo Starting the local demo server...
echo The browser will open automatically. Keep this window open while demoing.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
echo.
echo The demo server has stopped.
pause
