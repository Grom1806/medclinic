@echo off
chcp 65001 >nul
REM ============================================================
REM  Commit and push the latest changes to GitHub.
REM  Vercel will then auto-deploy the new version.
REM  Just double-click this file.
REM ============================================================

cd /d "%~dp0"

if not exist ".git" (
  echo No git repository found. Run push-to-github.bat first.
  pause
  exit /b 1
)

echo Building check is done on Vercel. Pushing changes...
git add -A
git commit -m "Fix header menu wrapping + add RU/EN/DE i18n"
git push

if errorlevel 1 goto :fail

echo.
echo ============================================================
echo  DONE! Pushed. Vercel is deploying the new version.
echo  Live: https://medclinic-one.vercel.app
echo ============================================================
pause
exit /b 0

:fail
echo.
echo Push failed. Check the messages above (login / network / nothing to commit).
pause
exit /b 1
