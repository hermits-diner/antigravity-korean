@echo off
chcp 65001 > nul
setlocal enabledelayedexpansion
rem 테스트용: 메뉴 선택 없이 지금 작업 중인 사전과 스크립트로 바로 패치하고 앱을 실행합니다.
rem 설치된 최신 app.asar에 주입하므로 앱이 업데이트된 뒤에도 그대로 쓰면 됩니다.
rem 되돌리려면 uninstall.bat을 실행합니다.

set "APP_DIR=%LOCALAPPDATA%\Programs\Antigravity"
set "RES_DIR=%APP_DIR%\resources"
set "IDE_EXT=%LOCALAPPDATA%\Programs\Antigravity IDE\resources\app\extensions\antigravity"

taskkill /f /im Antigravity.exe >nul 2>&1
taskkill /f /im "Antigravity IDE.exe" >nul 2>&1
timeout /t 2 /nobreak >nul

if exist "%RES_DIR%\app.asar" (
    set "ELECTRON_RUN_AS_NODE=1"
    "%APP_DIR%\Antigravity.exe" "%~dp0patch_asar.js" "%RES_DIR%"
    set "PATCH_RESULT=!errorlevel!"
    set "ELECTRON_RUN_AS_NODE="
    if not "!PATCH_RESULT!"=="0" (
        echo [오류] app.asar 패치 실패
        pause
        exit /b 1
    )
    if not exist "%RES_DIR%\korean_dict.json" (
        > "%RES_DIR%\korean_dict.json" echo {"mode":"korean"}
    )
    copy /y "%~dp0standalone_injector.js" "%RES_DIR%\" >nul
    echo [OK] Antigravity 2.0 적용
    start "" "%APP_DIR%\Antigravity.exe"
)

if exist "%IDE_EXT%" (
    copy /y "%~dp0standalone_injector.js" "%IDE_EXT%\" >nul
    echo [OK] Antigravity IDE 적용
)
timeout /t 3 >nul
