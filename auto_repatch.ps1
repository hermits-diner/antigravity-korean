# Antigravity 2.0 & Antigravity IDE 한글 패치 자동 재적용
#
# 작업 스케줄러가 로그인할 때와 1시간마다 실행합니다.
# 앱 업데이트로 패치가 풀렸고 앱이 꺼져 있으면 다시 패치합니다.
# 앱이 켜져 있으면 파일이 잠겨 있으므로 건드리지 않고 다음 확인 때 처리합니다.
#
# 이 파일은 auto_repatch_setup.ps1이 %LOCALAPPDATA%\Antigravity-Korean에 복사해 씁니다.

$ErrorActionPreference = 'Stop'
$Here       = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir     = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity'
$ResDir     = Join-Path $AppDir 'resources'
$Exe        = Join-Path $AppDir 'Antigravity.exe'
$IdeDir     = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity IDE'
$IdeAppDir  = Join-Path $IdeDir 'resources\app'
$IdeExe     = Join-Path $IdeDir 'Antigravity IDE.exe'
$LogFile    = Join-Path $Here 'auto_repatch.log'

function Write-Log($msg) {
    $line = '{0:yyyy-MM-dd HH:mm:ss} {1}' -f (Get-Date), $msg
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
    # 로그가 너무 커지지 않게 최근 200줄만 남깁니다.
    $all = Get-Content -Path $LogFile -Encoding UTF8
    if ($all.Count -gt 200) { $all | Select-Object -Last 200 | Set-Content -Path $LogFile -Encoding UTF8 }
}

function Invoke-NodeScript([string]$NodeExe, [string]$ScriptName, [string[]]$ScriptArgs) {
    # Electron GUI 실행 파일은 & 로 부르면 기다리지 않으므로
    # Start-Process -Wait로 끝날 때까지 기다려 종료 코드와 출력을 받습니다.
    $outFile = [IO.Path]::GetTempFileName()
    $errFile = [IO.Path]::GetTempFileName()
    $env:ELECTRON_RUN_AS_NODE = '1'
    try {
        $argList = @('"{0}"' -f (Join-Path $Here $ScriptName)) + ($ScriptArgs | ForEach-Object { '"{0}"' -f $_ })
        $p = Start-Process -FilePath $NodeExe -ArgumentList $argList -Wait -PassThru -WindowStyle Hidden `
             -RedirectStandardOutput $outFile -RedirectStandardError $errFile
        $out = ((Get-Content $outFile -Raw -Encoding UTF8) + (Get-Content $errFile -Raw -Encoding UTF8))
        return @{ Code = $p.ExitCode; Output = "$out".Trim() }
    } finally {
        Remove-Item Env:\ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
        Remove-Item $outFile, $errFile -ErrorAction SilentlyContinue
    }
}

function Get-SavedMode {
    $p = Join-Path $Here 'korean_dict.json'
    if (-not (Test-Path $p)) { return 'korean' }
    try {
        $d = (Get-Content $p -Raw -Encoding UTF8) | ConvertFrom-Json
        if ($d.mode -eq 'bilingual') { return 'bilingual' }
    } catch {}
    return 'korean'
}

try {
    # 1. Antigravity 2.0 자동 재패치
    if ((Test-Path $Exe) -and (Test-Path (Join-Path $ResDir 'app.asar'))) {
        $check = Invoke-NodeScript $Exe 'patch_asar.js' @($ResDir, '--check')
        if ($check.Code -eq 3) {
            if (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue) {
                Write-Log 'Antigravity 2.0 패치가 풀린 것을 발견했지만 앱이 실행 중이라 다음 확인 때 다시 시도합니다.'
            } else {
                $result = Invoke-NodeScript $Exe 'patch_asar.js' @($ResDir)
                if ($result.Code -ne 0) {
                    Write-Log "Antigravity 2.0 재패치 실패: $($result.Output)"
                } else {
                    # 번역 스크립트는 최신으로, 사전(모드)은 사용자가 고른 모드를 지키기 위해 없을 때만 복사합니다.
                    Copy-Item (Join-Path $Here 'standalone_injector.js') $ResDir -Force
                    if (-not (Test-Path (Join-Path $ResDir 'korean_dict.json'))) {
                        Copy-Item (Join-Path $Here 'korean_dict.json') $ResDir -Force
                    }
                    Write-Log "Antigravity 2.0 업데이트 후 한글 패치를 다시 적용했습니다. $($result.Output -replace "`r?`n", ' / ')"
                }
            }
        } elseif ($check.Code -ne 0) {
            Write-Log "Antigravity 2.0 확인 실패: $($check.Output)"
        }
    }

    # 2. Antigravity IDE 자동 재패치
    if ((Test-Path $IdeExe) -and (Test-Path $IdeAppDir) -and (Test-Path (Join-Path $Here 'patch_ide.js'))) {
        $ideCheck = Invoke-NodeScript $IdeExe 'patch_ide.js' @($IdeAppDir, '--check')
        if ($ideCheck.Code -eq 3) {
            if (Get-Process -Name 'Antigravity IDE' -ErrorAction SilentlyContinue) {
                Write-Log 'Antigravity IDE 패치가 풀린 것을 발견했지만 IDE가 실행 중이라 다음 확인 때 다시 시도합니다.'
            } else {
                $mode = Get-SavedMode
                $ideResult = Invoke-NodeScript $IdeExe 'patch_ide.js' @($IdeAppDir, $mode)
                if ($ideResult.Code -ne 0) {
                    Write-Log "Antigravity IDE 재패치 실패: $($ideResult.Output)"
                } else {
                    Write-Log "Antigravity IDE 업데이트 후 한글 패치를 다시 적용했습니다. $($ideResult.Output -replace "`r?`n", ' / ')"
                }
            }
        } elseif ($ideCheck.Code -ne 0) {
            Write-Log "Antigravity IDE 확인 실패: $($ideCheck.Output)"
        }
    }
} catch {
    Write-Log "오류: $($_.Exception.Message)"
    exit 1
}
