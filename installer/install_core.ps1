# Antigravity 2.0 & Antigravity IDE 한글 패치 설치/제거 핵심 스크립트
# 설치 프로그램(AntigravityKorean.iss)이 이 스크립트를 부릅니다.
#
#   설치: install_core.ps1 -Mode korean|bilingual [-AutoRepatch] [-Rules]
#   제거: install_core.ps1 -Uninstall
#
# 종료 코드: 0 성공, 1 실패, 2 Antigravity 2.0 및 Antigravity IDE가 모두 설치되어 있지 않음
param(
    [ValidateSet('korean', 'bilingual')][string]$Mode = 'korean',
    [switch]$AutoRepatch,
    [switch]$Rules,
    [switch]$Uninstall
)

$ErrorActionPreference = 'Stop'
$Here       = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir     = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity'
$ResDir     = Join-Path $AppDir 'resources'
$Exe        = Join-Path $AppDir 'Antigravity.exe'
$IdeDir     = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity IDE'
$IdeAppDir  = Join-Path $IdeDir 'resources\app'
$IdeExe     = Join-Path $IdeDir 'Antigravity IDE.exe'
$IdeArgv    = Join-Path $env:USERPROFILE '.antigravity-ide\argv.json'
$LogFile    = Join-Path $Here 'install.log'
$RuleFile   = Join-Path $env:USERPROFILE '.gemini\GEMINI.md'
$RuleMark   = Join-Path $Here 'rules_installed.txt'

function Write-Log($msg) {
    $line = '{0:yyyy-MM-dd HH:mm:ss} {1}' -f (Get-Date), $msg
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
    Write-Host $msg
}

function Invoke-NodeScript([string]$NodeExe, [string]$ScriptName, [string[]]$ScriptArgs) {
    # Electron GUI 실행 파일은 Start-Process -Wait로 끝날 때까지 기다립니다.
    $outFile = [IO.Path]::GetTempFileName()
    $errFile = [IO.Path]::GetTempFileName()
    $env:ELECTRON_RUN_AS_NODE = '1'
    try {
        $argList = @('"{0}"' -f (Join-Path $Here $ScriptName)) + ($ScriptArgs | ForEach-Object { '"{0}"' -f $_ })
        $p = Start-Process -FilePath $NodeExe -ArgumentList $argList -Wait -PassThru -WindowStyle Hidden `
             -RedirectStandardOutput $outFile -RedirectStandardError $errFile
        $out = (Get-Content $outFile -Raw -Encoding UTF8) + (Get-Content $errFile -Raw -Encoding UTF8)
        return @{ Code = $p.ExitCode; Output = "$out".Trim() }
    } finally {
        Remove-Item Env:\ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
        Remove-Item $outFile, $errFile -ErrorAction SilentlyContinue
    }
}

function Stop-Antigravity {
    $stopped = $false
    foreach ($procName in @('Antigravity', 'Antigravity IDE')) {
        $procs = Get-Process -Name $procName -ErrorAction SilentlyContinue
        if ($procs) {
            Write-Log "$procName 프로세스를 종료합니다."
            $procs | Stop-Process -Force
            $stopped = $true
        }
    }
    if ($stopped) { Start-Sleep -Seconds 2 }
}

function Install-Patch {
    $hasApp20 = (Test-Path $Exe) -and (Test-Path (Join-Path $ResDir 'app.asar'))
    $hasIde   = (Test-Path $IdeExe) -and (Test-Path $IdeAppDir)
    if (-not $hasApp20 -and -not $hasIde) {
        Write-Log 'Antigravity 2.0과 Antigravity IDE가 모두 설치되어 있지 않습니다.'
        exit 2
    }
    Stop-Antigravity

    # 1. 고른 언어 모드 설정을 korean_dict.json으로 저장합니다 (BOM 없는 UTF-8).
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText((Join-Path $Here 'korean_dict.json'), ('{"mode":"' + $Mode + '"}'), $utf8NoBom)

    # 2. Antigravity 2.0 패치
    if ($hasApp20) {
        $r = Invoke-NodeScript $Exe 'patch_asar.js' @($ResDir)
        if ($r.Code -ne 0) { Write-Log "Antigravity 2.0 app.asar 패치 실패: $($r.Output)"; exit 1 }
        Write-Log ($r.Output -replace "`r?`n", ' / ')
        Copy-Item (Join-Path $Here 'standalone_injector.js') $ResDir -Force
        Copy-Item (Join-Path $Here 'korean_dict.json') $ResDir -Force
        Write-Log "Antigravity 2.0 번역 파일 복사 완료 (모드: $Mode)"
    } else {
        Write-Log 'Antigravity 2.0이 감지되지 않아 건너뜁니다.'
    }

    # 3. Antigravity IDE 패치 (AI 패널 + 워크벤치 + 로캘)
    if ($hasIde) {
        $rIde = Invoke-NodeScript $IdeExe 'patch_ide.js' @($IdeAppDir, $Mode)
        if ($rIde.Code -ne 0) { Write-Log "Antigravity IDE 패치 실패: $($rIde.Output)"; exit 1 }
        Write-Log ($rIde.Output -replace "`r?`n", ' / ')
        $ideCfgDir = Split-Path -Parent $IdeArgv
        if ((Test-Path $ideCfgDir) -and -not (Test-Path $IdeArgv)) {
            [System.IO.File]::WriteAllText($IdeArgv, "{`r`n    `"locale`": `"ko`"`r`n}`r`n", $utf8NoBom)
            Write-Log "Antigravity IDE 한국어 로캘 설정: $IdeArgv"
        }
    } else {
        Write-Log 'Antigravity IDE가 감지되지 않아 건너뜁니다.'
    }

    # 4. 자동 재패치
    $setup = Join-Path $Here 'auto_repatch_setup.ps1'
    if ($AutoRepatch) {
        & $setup -Install | ForEach-Object { Write-Log $_.Trim() }
    } else {
        & $setup -Uninstall -KeepFiles | Out-Null
        Write-Log '자동 재패치를 켜지 않았습니다.'
    }

    # 5. AI 에이전트 한국어 규칙 (기존 파일은 처음 한 번만 백업)
    if ($Rules) {
        $dir = Split-Path -Parent $RuleFile
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
        if ((Test-Path $RuleFile) -and -not (Test-Path "$RuleFile.bak") -and -not (Test-Path $RuleMark)) {
            Copy-Item $RuleFile "$RuleFile.bak" -Force
        }
        @(
            '# Global Rules',
            '',
            '## Language & Communication',
            '- 모든 대화, 질문 답변, 코드 분석 및 설명은 반드시 한국어로 작성합니다.',
            '- 생성하거나 수정하는 코드의 주석 및 문서(docstring)는 명확한 한국어로 작성합니다.',
            '- 기술 용어는 필요 시 한글 표기와 원문을 병기합니다.'
        ) | Set-Content -Path $RuleFile -Encoding UTF8
        Set-Content -Path $RuleMark -Value (Test-Path "$RuleFile.bak") -Encoding UTF8
        Write-Log "AI 에이전트 한국어 규칙 설정: $RuleFile"
    }
    Write-Log '설치 완료'
}

function Uninstall-Patch {
    Stop-Antigravity
    & (Join-Path $Here 'auto_repatch_setup.ps1') -Uninstall -KeepFiles | Out-Null
    Write-Log '자동 재패치 해제'

    # 지금 asar가 패치된 상태일 때만 원본으로 되돌립니다.
    # (앱이 업데이트돼 패치가 풀린 상태에서 예전 백업을 덮으면 앱 버전이 되돌아갑니다.)
    $asar = Join-Path $ResDir 'app.asar'
    $bak  = Join-Path $ResDir 'app.asar.original.bak'
    if ((Test-Path $Exe) -and (Test-Path $asar)) {
        $r = Invoke-NodeScript $Exe 'patch_asar.js' @($ResDir, '--check')
        if ($r.Code -eq 0 -and (Test-Path $bak)) {
            Copy-Item $bak $asar -Force
            Write-Log 'Antigravity 2.0 원본 app.asar 복원'
        }
    }
    Remove-Item $bak -ErrorAction SilentlyContinue
    Remove-Item (Join-Path $ResDir 'standalone_injector.js'), (Join-Path $ResDir 'korean_dict.json') -ErrorAction SilentlyContinue

    # Antigravity IDE 원본 복원
    if ((Test-Path $IdeExe) -and (Test-Path $IdeAppDir) -and (Test-Path (Join-Path $Here 'patch_ide.js'))) {
        $rIde = Invoke-NodeScript $IdeExe 'patch_ide.js' @($IdeAppDir, '--restore')
        if ($rIde.Code -eq 0) {
            Write-Log ($rIde.Output -replace "`r?`n", ' / ')
        } else {
            Write-Log "Antigravity IDE 복원 경고: $($rIde.Output)"
        }
    }

    # 이 설치 프로그램이 규칙을 설정했다면 되돌립니다.
    if (Test-Path $RuleMark) {
        if (Test-Path "$RuleFile.bak") {
            Copy-Item "$RuleFile.bak" $RuleFile -Force
            Remove-Item "$RuleFile.bak"
        } else {
            Remove-Item $RuleFile -ErrorAction SilentlyContinue
        }
        Write-Log 'AI 에이전트 규칙 복원'
    }
    Write-Log '제거 완료'
}

try {
    if ($Uninstall) { Uninstall-Patch } else { Install-Patch }
    exit 0
} catch {
    Write-Log "오류: $($_.Exception.Message)"
    exit 1
}
