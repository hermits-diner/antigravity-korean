# Antigravity 2.0 한글 패치 설치/제거 핵심 스크립트
# 설치 프로그램(AntigravityKorean.iss)이 이 스크립트를 부릅니다.
#
#   설치: install_core.ps1 -Mode korean|bilingual [-AutoRepatch] [-Rules]
#   제거: install_core.ps1 -Uninstall
#
# 종료 코드: 0 성공, 1 실패, 2 Antigravity 2.0이 설치되어 있지 않음
param(
    [ValidateSet('korean', 'bilingual')][string]$Mode = 'korean',
    [switch]$AutoRepatch,
    [switch]$Rules,
    [switch]$Uninstall
)

$ErrorActionPreference = 'Stop'
$Here     = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir   = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity'
$ResDir   = Join-Path $AppDir 'resources'
$Exe      = Join-Path $AppDir 'Antigravity.exe'
$LogFile  = Join-Path $Here 'install.log'
$RuleFile = Join-Path $env:USERPROFILE '.gemini\GEMINI.md'
$RuleMark = Join-Path $Here 'rules_installed.txt'

function Write-Log($msg) {
    $line = '{0:yyyy-MM-dd HH:mm:ss} {1}' -f (Get-Date), $msg
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
    Write-Host $msg
}

function Invoke-Patcher([string[]]$PatcherArgs) {
    # Antigravity.exe는 GUI 프로그램이라 Start-Process -Wait로 끝날 때까지 기다립니다.
    $outFile = [IO.Path]::GetTempFileName()
    $errFile = [IO.Path]::GetTempFileName()
    $env:ELECTRON_RUN_AS_NODE = '1'
    try {
        $argList = @('"{0}"' -f (Join-Path $Here 'patch_asar.js')) + ($PatcherArgs | ForEach-Object { '"{0}"' -f $_ })
        $p = Start-Process -FilePath $Exe -ArgumentList $argList -Wait -PassThru -WindowStyle Hidden `
             -RedirectStandardOutput $outFile -RedirectStandardError $errFile
        $out = (Get-Content $outFile -Raw -Encoding UTF8) + (Get-Content $errFile -Raw -Encoding UTF8)
        return @{ Code = $p.ExitCode; Output = "$out".Trim() }
    } finally {
        Remove-Item Env:\ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
        Remove-Item $outFile, $errFile -ErrorAction SilentlyContinue
    }
}

function Stop-Antigravity {
    $procs = Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue
    if ($procs) {
        Write-Log 'Antigravity를 종료합니다.'
        $procs | Stop-Process -Force
        Start-Sleep -Seconds 2
    }
}

function Install-Patch {
    if (-not (Test-Path $Exe) -or -not (Test-Path (Join-Path $ResDir 'app.asar'))) {
        Write-Log 'Antigravity 2.0이 설치되어 있지 않습니다.'
        exit 2
    }
    Stop-Antigravity

    # 1. 고른 언어 모드의 사전을 korean_dict.json으로 둡니다.
    $dictName = if ($Mode -eq 'bilingual') { 'korean_dict_bilingual.json' } else { 'korean_dict_pure.json' }
    Copy-Item (Join-Path $Here $dictName) (Join-Path $Here 'korean_dict.json') -Force

    # 2. 설치된 app.asar에 한글 훅을 넣습니다.
    $r = Invoke-Patcher @($ResDir)
    if ($r.Code -ne 0) { Write-Log "app.asar 패치 실패: $($r.Output)"; exit 1 }
    Write-Log ($r.Output -replace "`r?`n", ' / ')

    # 3. 번역 스크립트와 사전을 앱 폴더에 둡니다.
    Copy-Item (Join-Path $Here 'standalone_injector.js') $ResDir -Force
    Copy-Item (Join-Path $Here 'korean_dict.json') $ResDir -Force
    Write-Log "번역 파일 복사 완료 (모드: $Mode)"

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
        $r = Invoke-Patcher @($ResDir, '--check')
        if ($r.Code -eq 0 -and (Test-Path $bak)) {
            Copy-Item $bak $asar -Force
            Write-Log '원본 app.asar 복원'
        }
    }
    Remove-Item $bak -ErrorAction SilentlyContinue
    Remove-Item (Join-Path $ResDir 'standalone_injector.js'), (Join-Path $ResDir 'korean_dict.json') -ErrorAction SilentlyContinue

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
