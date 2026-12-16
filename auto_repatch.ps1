# Antigravity 2.0 한글 패치 자동 재적용
#
# 작업 스케줄러가 로그인할 때와 1시간마다 실행합니다.
# 앱 업데이트로 패치가 풀렸고 앱이 꺼져 있으면 다시 패치합니다.
# 앱이 켜져 있으면 app.asar가 잠겨 있으므로 건드리지 않고 다음 확인 때 처리합니다.
#
# 이 파일은 register_auto_repatch.bat이 %LOCALAPPDATA%\Antigravity-Korean에 복사해 씁니다.

$ErrorActionPreference = 'Stop'
$Here    = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir  = Join-Path $env:LOCALAPPDATA 'Programs\Antigravity'
$ResDir  = Join-Path $AppDir 'resources'
$Exe     = Join-Path $AppDir 'Antigravity.exe'
$LogFile = Join-Path $Here 'auto_repatch.log'

function Write-Log($msg) {
    $line = '{0:yyyy-MM-dd HH:mm:ss} {1}' -f (Get-Date), $msg
    Add-Content -Path $LogFile -Value $line -Encoding UTF8
    # 로그가 너무 커지지 않게 최근 200줄만 남깁니다.
    $all = Get-Content -Path $LogFile -Encoding UTF8
    if ($all.Count -gt 200) { $all | Select-Object -Last 200 | Set-Content -Path $LogFile -Encoding UTF8 }
}

function Invoke-Patcher([string[]]$PatcherArgs) {
    # Antigravity.exe는 GUI 프로그램이라 & 로 부르면 기다리지 않으므로
    # Start-Process -Wait로 끝날 때까지 기다려 종료 코드와 출력을 받습니다.
    $outFile = [IO.Path]::GetTempFileName()
    $errFile = [IO.Path]::GetTempFileName()
    $env:ELECTRON_RUN_AS_NODE = '1'
    try {
        $argList = @('"{0}"' -f (Join-Path $Here 'patch_asar.js')) + ($PatcherArgs | ForEach-Object { '"{0}"' -f $_ })
        $p = Start-Process -FilePath $Exe -ArgumentList $argList -Wait -PassThru -WindowStyle Hidden `
             -RedirectStandardOutput $outFile -RedirectStandardError $errFile
        $out = ((Get-Content $outFile -Raw -Encoding UTF8) + (Get-Content $errFile -Raw -Encoding UTF8))
        return @{ Code = $p.ExitCode; Output = "$out".Trim() }
    } finally {
        Remove-Item Env:\ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
        Remove-Item $outFile, $errFile -ErrorAction SilentlyContinue
    }
}

try {
    if (-not (Test-Path (Join-Path $ResDir 'app.asar'))) { exit 0 }  # 앱이 설치되지 않음

    $check = Invoke-Patcher @($ResDir, '--check')
    if ($check.Code -eq 0) { exit 0 }  # 이미 패치됨: 기록하지 않고 조용히 끝냅니다.
    if ($check.Code -ne 3) { Write-Log "확인 실패: $($check.Output)"; exit 1 }

    if (Get-Process -Name 'Antigravity' -ErrorAction SilentlyContinue) {
        Write-Log '패치가 풀린 것을 발견했지만 앱이 실행 중이라 다음 확인 때 다시 시도합니다.'
        exit 0
    }

    $result = Invoke-Patcher @($ResDir)
    if ($result.Code -ne 0) { Write-Log "재패치 실패: $($result.Output)"; exit 1 }

    # 번역 스크립트는 최신으로, 사전은 사용자가 고른 모드를 지키기 위해 없을 때만 복사합니다.
    Copy-Item (Join-Path $Here 'standalone_injector.js') $ResDir -Force
    if (-not (Test-Path (Join-Path $ResDir 'korean_dict.json'))) {
        Copy-Item (Join-Path $Here 'korean_dict.json') $ResDir -Force
    }
    Write-Log "앱 업데이트 후 한글 패치를 다시 적용했습니다. $($result.Output -replace "`r?`n", ' / ')"
} catch {
    Write-Log "오류: $($_.Exception.Message)"
    exit 1
}
