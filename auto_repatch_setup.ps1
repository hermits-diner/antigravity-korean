# 업데이트 후 자동 재패치 작업 등록/해제
#   등록: powershell -ExecutionPolicy Bypass -File auto_repatch_setup.ps1 -Install
#   해제: powershell -ExecutionPolicy Bypass -File auto_repatch_setup.ps1 -Uninstall
#   -KeepFiles: 해제할 때 파일은 남깁니다. (설치 프로그램이 직접 지울 때)
param([switch]$Install, [switch]$Uninstall, [switch]$KeepFiles)

$ErrorActionPreference = 'Stop'
$TaskName = 'Antigravity Korean Auto Repatch'
$Src      = Split-Path -Parent $MyInvocation.MyCommand.Path
$Dest     = Join-Path $env:LOCALAPPDATA 'Antigravity-Korean'
$Files    = 'auto_repatch.ps1', 'auto_repatch.vbs', 'patch_asar.js', 'ko_hook.js',
            'standalone_injector.js', 'korean_dict.json'

if ($Uninstall) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
    # 설치 프로그램으로 설치한 폴더(unins000.exe가 있음)는 설치 프로그램이 지우도록 남겨 둡니다.
    $byInstaller = Test-Path (Join-Path $Dest 'unins000.exe')
    if (-not $KeepFiles -and -not $byInstaller -and (Test-Path $Dest)) { Remove-Item $Dest -Recurse -Force }
    Write-Host '     - 자동 재패치 작업을 해제했습니다.'
    exit 0
}

if (-not $Install) { Write-Host '사용법: -Install 또는 -Uninstall'; exit 1 }

# 프로젝트 폴더를 옮기거나 지워도 동작하도록 필요한 파일을 고정 위치에 복사합니다.
New-Item -ItemType Directory -Force -Path $Dest | Out-Null
# 설치 프로그램처럼 이미 고정 위치에서 실행 중이면 복사하지 않습니다.
if ((Resolve-Path $Src).Path.TrimEnd('\') -ne (Resolve-Path $Dest).Path.TrimEnd('\')) {
    foreach ($f in $Files) { Copy-Item (Join-Path $Src $f) $Dest -Force }
}

$action = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument ('"{0}"' -f (Join-Path $Dest 'auto_repatch.vbs'))
$logon  = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
$logon.Delay = 'PT1M'
$hourly = New-ScheduledTaskTrigger -Once -At (Get-Date).Date -RepetitionInterval (New-TimeSpan -Hours 1)
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
            -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 5)
$principal = New-ScheduledTaskPrincipal -UserId "$env:USERDOMAIN\$env:USERNAME" -LogonType Interactive -RunLevel Limited

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger @($logon, $hourly) `
    -Settings $settings -Principal $principal -Force `
    -Description 'Antigravity 업데이트로 한글 패치가 풀리면 앱이 꺼져 있을 때 다시 적용합니다.' | Out-Null
Write-Host "     - 자동 재패치 작업 등록 완료 (로그인할 때, 1시간마다): $Dest"
