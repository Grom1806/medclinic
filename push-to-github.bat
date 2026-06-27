@echo off
chcp 65001 >nul
REM ============================================================
REM  Push MedClinic to GitHub: Grom1806/medclinic
REM  Just double-click this file. A GitHub login window may open
REM  the first time (handled by Git Credential Manager).
REM ============================================================

cd /d "%~dp0"

echo Removing any broken local git data...
if exist ".git" rmdir /s /q ".git"

echo Initializing repository...
git init
if errorlevel 1 goto :nogit

git add .
git commit -m "Initial commit: MedClinic site"
git branch -M main
git remote add origin https://github.com/Grom1806/medclinic.git
git push -u origin main

if errorlevel 1 goto :pushfail

echo.
echo ============================================================
echo  DONE! Code pushed to https://github.com/Grom1806/medclinic
echo ============================================================
pause
exit /b 0

:nogit
echo.
echo ERROR: Git is not installed or not in PATH.
echo Install Git from https://git-scm.com/download/win and run again.
pause
exit /b 1

:pushfail
echo.
echo Push failed. Check the messages above (login / network).
pause
exit /b 1
