# Antigravity IDE (v2.10+) 사용설명서

> [← 프로젝트 메인(README)](../README.md) · [데스크톱 앱 사용설명서](GUIDE_DESKTOP.md) · **Antigravity IDE 사용설명서** · [웹앱 확장 프로그램 사용설명서](GUIDE_WEBAPP.md)

이 문서는 VS Code 기반의 **Antigravity IDE (v2.10 이상)**에 한글 패치를 설치하고 사용하는 방법을 안내합니다.

---

## 목차

1. [지원 범위 및 동작 방식](#1-지원-범위-및-동작-방식)
2. [설치 방법](#2-설치-방법)
3. [한글화 적용 화면 미리보기](#3-한글화-적용-화면-미리보기)
4. [언어 모드 전환 및 위젯 제어](#4-언어-모드-전환-및-위젯-제어)
5. [IDE 업데이트 및 자동 재패치](#5-ide-업데이트-및-자동-재패치)
6. [삭제 및 영문 원본 복원](#6-삭제-및-영문-원본-복원)
7. [자주 묻는 질문 (FAQ)](#7-자주-묻는-질문-faq)

---

## 1. 지원 범위 및 동작 방식

- **전체 영역 한글화**:
  - IDE 상단 메뉴바 및 워크벤치(탐색기·개요·타임라인 등) 한국어 로캘(`~/.antigravity-ide/argv.json`의 `"locale": "ko"`) 자동 설정
  - 우측 **AI 에이전트 사이드바 패널** (`vscode-webview://` 크로스 오리진 iframe 내부까지 완벽 번역)
  - **Antigravity Settings** 전용 설정 탭 및 **Jetski 에이전트 창** 번역
- **체크섬 경고 없음 (비침습적 ESM 훅)**:
  - `product.json`이나 HTML 체크섬을 건드리지 않고, `out/main.js` 맨 앞에 2줄의 경량 훅(`ko_ide_hook.js`)만 연결하여 Electron 메인 프로세스에서 모든 웹뷰 프레임에 안전하게 번역을 주입합니다. 따라서 **"설치가 손상되었습니다"** 경고가 발생하지 않습니다.
- **코딩 영역 완전 보호**:
  - 코드 에디터(Monaco), 파일 탐색기 트리(파일/폴더명), 에디터 탭, 자동완성 팝업, 터미널 영역은 번역 대상에서 제외되어 코딩·디버깅에 전혀 영향을 주지 않습니다.

---

## 2. 설치 방법

### 방법 A: 설치 프로그램으로 간편 설치 (권장)

Antigravity 2.0 데스크톱 앱과 Antigravity IDE를 **한 번에 자동 감지하여 패치**합니다.

1. [**최신 릴리스 페이지**](https://github.com/hermits-diner/antigravity-korean/releases/latest)에서 **`Antigravity-Korean-Patch-Setup-버전.exe`** 파일을 내려받아 실행합니다.
   - Windows SmartScreen 창이 나타나면 **추가 정보 → 실행**을 클릭합니다.
2. 라이선스 동의 후 **추가 작업 선택** 화면에서 화면 언어(`순수 한글` 또는 `한영 병기`)와 자동 재패치 옵션을 고릅니다.

![설치 프로그램 추가 작업 선택 화면](images/installer-options.png)

3. **다음 → 설치**를 클릭합니다.
   - 안전한 패치를 위해 실행 중인 Antigravity IDE가 자동으로 종료되므로, 편집 중인 파일은 미리 저장해 주세요.
4. 설치 완료 화면에서 **`Antigravity IDE 실행`**에 체크하고 **완료**를 누릅니다.

### 방법 B: 포터블 ZIP(배치 파일)로 설치 (고급 사용자)

1. 릴리스 페이지에서 **`Antigravity-Korean-Patch-버전.zip`**을 내려받아 **압축을 풉니다.**
2. **`install.bat`**을 실행하고 `1`(순수 한글) 또는 `2`(한영 병기)를 선택합니다.
3. Antigravity IDE 설치 경로(`%LOCALAPPDATA%\Programs\Antigravity IDE`)를 자동으로 감지해 AI 패널 패치와 한국어 로캘 설정을 함께 완료합니다.

---

## 3. 한글화 적용 화면 미리보기

### 메인 워크벤치 & 우측 AI 사이드바 패널

상단 메뉴바·탐색기가 한국어로 표시되고, 중앙 코드 에디터의 소스 코드는 그대로 보호되며, 우측 AI 에이전트 패널(인사말·입력창 안내·모델·권한 모드)과 우측 하단 언어 위젯이 한국어로 표시됩니다.

![Antigravity IDE 메인 및 AI 사이드바 한글화 화면](images/ide-main.png)

### IDE 내부 Antigravity Settings 탭

하단 상태바의 **`Antigravity` → `설정`**을 눌러 여는 전용 설정 탭(`vscode-webview://`) 내부의 환경설정·에이전트·모델·사용량·권한·브라우저 항목까지 모두 한국어로 번역됩니다.

![Antigravity IDE 내부 설정 탭 한글화 화면](images/ide-settings.png)

---

## 4. 언어 모드 전환 및 위젯 제어

IDE에서도 데스크톱 앱과 동일하게 실시간으로 모드를 바꿀 수 있습니다. (단, IDE에서는 중복 표시를 막기 위해 우측 하단 언어 위젯이 메인 워크벤치에 1개만 표시됩니다.)

1. **화면 우측 하단 언어 위젯**
   - 우측 하단의 **`[🌐 순수 한글 ▾]`** 버튼을 클릭하면 `한영 병기 (Bilingual)`, `순수 한글 (Pure Korean)`, `영문 원본 (English)`, `위젯 숨기기` 메뉴가 펼쳐집니다.

   ![Antigravity IDE 우측 하단 언어 위젯 메뉴](images/ide-widget.png)

2. **키보드 단축키**
   - **`Ctrl + Shift + L`**을 누르면 `순수 한글` ↔ `한영 병기` ↔ `영문 원본` 모드가 순환 전환됩니다.
   - 참고: 에디터에 포커스가 있을 때 IDE 기본 단축키(`Ctrl + Shift + L`: 모든 일치 항목 선택)가 먼저 동작할 수 있으므로, **우측 하단 언어 위젯 클릭**을 권장합니다.

3. **기본 모드 변경**
   - 설치 파일 또는 `install.bat`을 다시 실행해 원하는 모드를 선택하면 IDE 시작 시 기본 언어 모드가 변경됩니다.

---

## 5. IDE 업데이트 및 자동 재패치

Antigravity IDE가 새 버전으로 업데이트되면 `resources\app\out\main.js`가 공식 새 버전으로 교체되어 한글 패치가 풀립니다.

- **자동 재패치를 켜 둔 경우**: IDE를 종료해 두면 **Windows 로그인 시** 또는 **1시간마다** 작업 스케줄러가 자동으로 감지하여 IDE와 데스크톱 앱을 함께 다시 패치합니다.
- **즉시 재적용**: 설치 파일(`Antigravity-Korean-Patch-Setup-버전.exe`)이나 `install.bat`을 다시 실행하면 새 IDE 버전에 맞게 즉시 다시 패치됩니다.

---

## 6. 삭제 및 영문 원본 복원

- **설치 프로그램으로 설치한 경우**:
  - Windows **설정 → 앱 → 설치된 앱**에서 **`Antigravity 한글 패치`**를 제거하면 `out/main.js` 원본 복원(`--restore`) 및 훅 파일 정리까지 자동으로 완료됩니다.
- **배치 파일로 설치한 경우**:
  - **`uninstall.bat`**을 실행하거나 `install.bat`에서 **`3` (영문 원본 복원)**을 선택합니다.
- **수동 복원 명령(개발자용)**:
  ```bat
  set ELECTRON_RUN_AS_NODE=1
  "%LOCALAPPDATA%\Programs\Antigravity IDE\Antigravity IDE.exe" patch_ide.js "%LOCALAPPDATA%\Programs\Antigravity IDE\resources\app" --restore
  ```

---

## 7. 자주 묻는 질문 (FAQ)

### Q. 에디터의 코드나 파일명까지 번역되지 않나요?
- 아니요. 코드 에디터(`.monaco-editor`), 탐색기 트리(`.explorer-viewlet`), 탭(`.tabs-container`), 경로 표시줄(`.monaco-breadcrumbs`), 자동완성(`.suggest-widget`), 터미널(`.xterm`) 영역은 철저히 제외되어 있어 소스 코드와 파일 이름이 절대 바뀌지 않습니다.

### Q. 우측 AI 패널이나 설정 탭만 영어로 나와요.
- Antigravity IDE가 방금 업데이트되어 `out/main.js`가 초기화되었을 가능성이 높습니다. IDE를 완전히 종료한 뒤 설치 파일 또는 `install.bat`을 다시 실행해 주세요.

### Q. 설치 후 IDE에서 "설치가 손상되었습니다(Installation appears to be corrupt)" 경고가 뜨나요?
- v2.1.0 이후 버전은 `workbench.html`이나 `product.json`을 수정하지 않는 메인 프로세스 훅 방식을 사용하므로 손상 경고가 표시되지 않습니다. 만약 구버전 패치를 사용하셨다면 먼저 `uninstall.bat`으로 정리한 뒤 최신 버전으로 설치해 주세요.
