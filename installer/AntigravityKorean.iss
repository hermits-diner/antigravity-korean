; Antigravity 2.0 한글 패치 설치 프로그램 (Inno Setup 6)
; 빌드: installer\build_installer.bat 실행 → dist\ 폴더에 설치 파일이 생깁니다.

#define AppName "Antigravity 한글 패치"
#define AppVersion "2.2.2"
#define AppPublisher "hermits-diner"
#define AppURL "https://github.com/hermits-diner/antigravity-korean"

[Setup]
AppId={{6C1E2B7A-4F3D-4E8B-9A51-2D7C0F4B8E13}
AppName={#AppName}
AppVersion={#AppVersion}
AppVerName={#AppName} {#AppVersion}
AppPublisher={#AppPublisher}
AppPublisherURL={#AppURL}
AppSupportURL={#AppURL}/issues
; 관리자 권한 없이 사용자 폴더에 설치합니다. 학교 PC처럼 권한이 제한된 곳에서도 설치됩니다.
PrivilegesRequired=lowest
DefaultDirName={localappdata}\Antigravity-Korean
DisableDirPage=yes
DisableProgramGroupPage=yes
OutputDir=..\dist
OutputBaseFilename=Antigravity-Korean-Patch-Setup-{#AppVersion}
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
UninstallDisplayName={#AppName}
LicenseFile=..\LICENSE
SetupLogging=yes

[Languages]
Name: "korean"; MessagesFile: "compiler:Languages\Korean.isl"

[Messages]
korean.WelcomeLabel2=Google Antigravity 2.0 데스크톱 앱과 Antigravity IDE의 화면을 한국어로 바꿉니다.%n%n설치하면 켜져 있는 Antigravity 앱과 IDE가 종료됩니다. 작업 중인 내용이 있으면 먼저 저장해 주세요.%n%n원래 영문 화면으로 되돌리려면 [설정 → 앱]에서 이 프로그램을 제거하면 됩니다.

[Tasks]
Name: "modekorean"; Description: "순수 한글 (권장) - 예: 일반설정, 글꼴 크기"; GroupDescription: "화면 언어:"; Flags: exclusive
Name: "modebilingual"; Description: "한영 병기 - 예: 일반설정 (General), 글꼴 크기 (Font size)"; GroupDescription: "화면 언어:"; Flags: exclusive unchecked
Name: "autorepatch"; Description: "앱이 업데이트되면 자동으로 다시 패치 (권장)"; GroupDescription: "추가 설정:"
Name: "rules"; Description: "AI 에이전트가 항상 한국어로 답하도록 규칙 설정 (기존 ~/.gemini/GEMINI.md는 백업 후 덮어씀)"; GroupDescription: "추가 설정:"; Flags: unchecked

[Files]
Source: "..\patch_asar.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\patch_ide.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\ko_ide_hook.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\ko_hook.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\standalone_injector.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\auto_repatch.ps1"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\auto_repatch.vbs"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\auto_repatch_setup.ps1"; DestDir: "{app}"; Flags: ignoreversion
Source: "install_core.ps1"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\LICENSE"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\docs\*.pdf"; DestDir: "{app}\docs"; Flags: ignoreversion
Source: "..\docs\*.md"; DestDir: "{app}\docs"; Flags: ignoreversion
Source: "..\docs\images\*.png"; DestDir: "{app}\docs\images"; Flags: ignoreversion

[Run]
Filename: "{localappdata}\Programs\Antigravity\Antigravity.exe"; Description: "Antigravity 2.0 실행"; Flags: postinstall nowait skipifsilent; Check: HasAntigravityApp
Filename: "{localappdata}\Programs\Antigravity IDE\Antigravity IDE.exe"; Description: "Antigravity IDE 실행"; Flags: postinstall nowait skipifsilent unchecked; Check: HasAntigravityIde

[UninstallRun]
Filename: "powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{app}\install_core.ps1"" -Uninstall"; Flags: runhidden waituntilterminated; RunOnceId: "RestoreOriginal"

[UninstallDelete]
Type: filesandordirs; Name: "{app}"

[Code]
function AntigravityExe(): String;
begin
  Result := ExpandConstant('{localappdata}\Programs\Antigravity\Antigravity.exe');
end;

function AntigravityIdeExe(): String;
begin
  Result := ExpandConstant('{localappdata}\Programs\Antigravity IDE\Antigravity IDE.exe');
end;

function HasAntigravityApp(): Boolean;
begin
  Result := FileExists(AntigravityExe());
end;

function HasAntigravityIde(): Boolean;
begin
  Result := FileExists(AntigravityIdeExe());
end;

function InitializeSetup(): Boolean;
begin
  Result := HasAntigravityApp() or HasAntigravityIde();
  if not Result then
    MsgBox('Antigravity 2.0 또는 Antigravity IDE가 설치되어 있지 않습니다.' + #13#10 + #13#10 +
           'Antigravity를 먼저 설치한 뒤 다시 실행해 주세요.' + #13#10 +
           '(확인한 위치: ' + AntigravityExe() + ')', mbError, MB_OK);
end;

function CoreArgs(): String;
begin
  Result := '-NoProfile -ExecutionPolicy Bypass -File "' + ExpandConstant('{app}\install_core.ps1') + '"';
  if WizardIsTaskSelected('modebilingual') then
    Result := Result + ' -Mode bilingual'
  else
    Result := Result + ' -Mode korean';
  if WizardIsTaskSelected('autorepatch') then
    Result := Result + ' -AutoRepatch';
  if WizardIsTaskSelected('rules') then
    Result := Result + ' -Rules';
end;

procedure CurStepChanged(CurStep: TSetupStep);
var
  ResultCode: Integer;
begin
  if CurStep = ssPostInstall then
  begin
    WizardForm.StatusLabel.Caption := 'Antigravity에 한글 패치를 적용하는 중입니다...';
    if not Exec('powershell.exe', CoreArgs(), '', SW_HIDE, ewWaitUntilTerminated, ResultCode) or (ResultCode <> 0) then
      MsgBox('한글 패치를 적용하지 못했습니다. (코드: ' + IntToStr(ResultCode) + ')' + #13#10 + #13#10 +
             '자세한 내용은 아래 파일에 기록되어 있습니다.' + #13#10 +
             ExpandConstant('{app}\install.log'), mbError, MB_OK);
  end;
end;
