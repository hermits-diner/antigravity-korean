@echo off
chcp 65001 > nul
setlocal enabledelayedexpansion

echo ========================================================
echo     Google Antigravity 에코시스템 한글 패치 삭제 (원복)
echo ========================================================
echo.

set "APP20_DIR=%LOCALAPPDATA%\Programs\Antigravity\resources"
set "APP20_EXE=%LOCALAPPDATA%\Programs\Antigravity\Antigravity.exe"
set "IDE_DIR=%LOCALAPPDATA%\Programs\Antigravity IDE"
set "IDE_APP_DIR=%IDE_DIR%\resources\app"
set "IDE_EXE=%IDE_DIR%\Antigravity IDE.exe"
set "IDE_EXT_DIR=%IDE_DIR%\resources\app\extensions\antigravity"
set "GEMINI_DIR=%USERPROFILE%\.gemini"
set "RULE_FILE=%GEMINI_DIR%\GEMINI.md"

echo [1/4] 실행 중인 프로세스를 확인하고 종료합니다...
taskkill /f /im Antigravity.exe >nul 2>&1
taskkill /f /im "Antigravity IDE.exe" >nul 2>&1
timeout /t 1 /nobreak >nul
echo      - 완료되었습니다.
echo.

echo [2/4] Antigravity 2.0 원본 파일을 복원합니다...
rem 자동 재패치 작업을 먼저 해제해야 복원한 뒤 다시 패치되지 않습니다.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0auto_repatch_setup.ps1" -Uninstall
if exist "%APP20_DIR%\app.asar" (
    rem 현재 app.asar가 패치된 상태일 때만 원본 백업으로 복원합니다.
    rem 앱 업데이트로 이미 패치가 풀린 상태에서 예전 백업을 덮으면 앱 버전이 되돌아갑니다.
    if exist "%APP20_EXE%" (
        set "ELECTRON_RUN_AS_NODE=1"
        "%APP20_EXE%" "%~dp0patch_asar.js" "%APP20_DIR%" --check >nul 2>&1
        set "CHECK_RESULT=!errorlevel!"
        set "ELECTRON_RUN_AS_NODE="
        if "!CHECK_RESULT!"=="0" (
            if exist "%APP20_DIR%\app.asar.original.bak" (
                copy /y "%APP20_DIR%\app.asar.original.bak" "%APP20_DIR%\app.asar" >nul
                echo      - Antigravity 2.0 app.asar 원본 복원 완료.
            ) else (
                echo      - [경고] 원본 백업(app.asar.original.bak)을 찾을 수 없습니다.
            )
        ) else (
            echo      - Antigravity 2.0이 이미 원본 상태이므로 app.asar는 건드리지 않습니다.
        )
    )
    del /f /q "%APP20_DIR%\app.asar.original.bak" >nul 2>&1
    del /f /q "%APP20_DIR%\korean_dict.json" >nul 2>&1
    del /f /q "%APP20_DIR%\standalone_injector.js" >nul 2>&1
)
echo.

echo [3/4] Antigravity IDE 패치 내용을 복원합니다...
if exist "%IDE_APP_DIR%" (
    if exist "%IDE_EXE%" (
        set "ELECTRON_RUN_AS_NODE=1"
        "%IDE_EXE%" "%~dp0patch_ide.js" "%IDE_APP_DIR%" --restore
        set "ELECTRON_RUN_AS_NODE="
    )
)
rem 구버전(cascade-panel.html) 백업 잔재가 남아 있으면 함께 정리합니다.
if exist "%IDE_EXT_DIR%\cascade-panel.html.bak" (
    copy /y "%IDE_EXT_DIR%\cascade-panel.html.bak" "%IDE_EXT_DIR%\cascade-panel.html" >nul
    del /f /q "%IDE_EXT_DIR%\cascade-panel.html.bak" >nul 2>&1
    del /f /q "%IDE_EXT_DIR%\standalone_injector.js" >nul 2>&1
    echo      - 구버전 Antigravity IDE cascade-panel.html 원본 복원 완료.
)
echo.

echo [4/4] 공통 AI 에이전트 규칙 파일을 복원합니다...
if exist "%RULE_FILE%.bak" (
    copy /y "%RULE_FILE%.bak" "%RULE_FILE%" >nul 2>&1
    del /f /q "%RULE_FILE%.bak" >nul 2>&1
    echo      - GEMINI.md 규칙 파일 이전 백업 복원 완료.
)
echo.

echo 원본 복원이 성공적으로 완료되었습니다!
timeout /t 3 >nul
exit /b 0
