@echo off
title Vighnesh Kulkarni - Developer Portfolio
cls
echo =====================================================================
echo   VIGHNESH KULKARNI - DEVELOPER PORTFOLIO
echo   "Building Intelligent Solutions Through Code, AI & Innovation."
echo =====================================================================
echo.
echo   1. Starting local Next.js server...
echo   2. Opening your browser at http://localhost:3001 ...
echo.
echo   Press Ctrl+C in this window anytime to stop the server.
echo =====================================================================
echo.

start "" http://localhost:3001
npx next start -p 3001
