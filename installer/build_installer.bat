@echo off
chcp 65001 > nul
rem 설치 파일 만들기: Inno Setup 6이 필요합니다. (https://jrsoftware.org/isdl.php)
rem 결과물: dist\Antigravity-Korean-Patch-Setup-버전.exe

set "ISCC="
for %%P in ("%LOCALAPPDATA%\Programs\Inno Setup 6\ISCC.exe" "%ProgramFiles(x86)%\Inno Setup 6\ISCC.exe" "%ProgramFiles%\Inno Setup 6\ISCC.exe") do (
    if exist "%%~P" set "ISCC=%%~P"
)
if not defined ISCC (
    echo [오류] Inno Setup 6을 찾을 수 없습니다. https://jrsoftware.org/isdl.php 에서 설치해 주세요.
    pause
    exit /b 1
)

"%ISCC%" "%~dp0AntigravityKorean.iss"
if errorlevel 1 (
    echo [오류] 설치 파일을 만들지 못했습니다.
    pause
    exit /b 1
)
echo.
echo [OK] dist 폴더에 설치 파일을 만들었습니다.
