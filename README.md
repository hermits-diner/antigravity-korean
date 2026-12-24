# Google Antigravity 에코시스템 통합 한글 패치 🇰🇷
> **Google Antigravity 2.0(데스크톱 앱)**, **Antigravity IDE(VS Code 기반)** 및 **Antigravity 웹앱(Chrome/Edge 확장 프로그램)**을 모두 지원하는 비침습적 오픈소스 한글 패치 프로젝트입니다.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows-0078D6.svg)](https://github.com/hermits-diner)
[![Antigravity](https://img.shields.io/badge/Antigravity-2.0%20%26%20IDE-orange.svg)](https://antigravity.google)

---

## ✨ 주요 특징

1. **설치 프로그램 하나로 끝 (관리자 권한 불필요)**
   - **Antigravity 2.0**: 데스크톱 앱 메뉴, 채팅 화면, 설정창 전체 UI 한글화
   - 설치 파일을 실행해 "다음"만 누르면 됩니다. 관리자 권한이 없는 학교·회사 PC에서도 설치됩니다.
   - Python, Node.js 같은 개발 도구를 설치하지 않아도 됩니다. 패처는 Antigravity 앱 실행 파일로 실행됩니다.
   - **Antigravity IDE**: 설치 프로그램과 배치 파일 모두 최신 IDE(v2.10+, Jetski AI 에이전트 패널 및 워크벤치)의 한글화·체크섬 갱신·자동 재패치·한국어 로캘을 지원합니다.

2. **앱 업데이트에도 깨지지 않는 패치**
   - 미리 만들어 둔 파일을 덮어쓰지 않고, **지금 설치된 최신 `app.asar`에 직접 주입**합니다. 앱 버전이 바뀌어도 그 버전에 맞게 패치됩니다.
   - 앱 내부 코드의 특정 줄이 아니라 Electron 전역 이벤트에 연결하므로, 앱 구조가 바뀌어도 잘 깨지지 않습니다.

3. **업데이트 후 자동 재패치**
   - 앱이 업데이트되면 한글 패치가 풀립니다. 설치할 때 자동 재패치를 켜 두면 **로그인할 때와 1시간마다** 확인해, 풀렸으면 앱이 꺼져 있을 때 다시 패치합니다.
   - 관리자 권한이 필요 없고, 확인할 때 창이 뜨지 않습니다.

4. **간편한 원본 복원**
   - 패치 전 원본 `app.asar`를 자동으로 백업(`app.asar.original.bak`)합니다. 앱이 업데이트되면 백업도 새 버전으로 바뀝니다.
   - 문제가 생기면 **설정 → 앱**에서 제거하면 원래대로 돌아갑니다. 자동 재패치도 함께 해제됩니다.

5. **안전한 비침습적(Non-invasive) 구조**
   - **코딩 영역 보호**: Monaco 코드 에디터, xterm 터미널, 마크다운 코드 블록 등 개발 관련 영역은 번역하지 않아 AI 에이전트 작업에 영향을 주지 않습니다.
   - 입력창에 직접 쓴 글은 건드리지 않고 안내 문구만 번역합니다.
   - 텍스트 노드 단위로 바꾸므로 React DOM 트리가 깨지지 않습니다. 앱이 화면을 다시 그려 영어로 돌아가도 다시 번역합니다.
   - 앱 화면에만 번역을 넣고, 내장 브라우저로 여는 일반 웹페이지는 번역하지 않습니다.

6. **상단 메뉴바 & 툴팁 지원**
   - 파일, 편집, 보기, 윈도우, 도움말 등 상위 메뉴와 하위 메뉴(확대, 축소, 원래 크기로, 전체 화면 전환 등)를 번역합니다.
   - 버튼 `aria-label`, 툴팁(`title`, `data-tooltip`), 입력창 안내 문구(`placeholder`)도 번역합니다.

7. **한국어 & 영문 명칭 병기 (Bilingual Notation)**
   - 설정 메뉴, 사이드바, 버튼, 단축키 등에 `한국어 (English)` 형식(예: `일반설정 (General)`, `앱설정 (Application)`, `단축키 (Shortcuts)`, `글꼴 크기 (Font size)`)으로 병기합니다. 공식 영문 문서나 해외 커뮤니티 팁을 볼 때도 헷갈리지 않습니다.
   - 긴 설명문은 병기하지 않고 한국어로만 보여 줍니다.

8. **AI 에이전트 한국어 전역 규칙(Global Rules) 자동 설정**
   - AI 에이전트가 항상 **한국어로 대화**하고, 코드의 **주석과 docstring을 한국어로 작성**하며, **기술 용어를 병기**하도록 전역 규칙(`~/.gemini/GEMINI.md`)을 설정할 수 있습니다. 설치할 때 고르며, 기본으로 꺼져 있습니다.

---

## 📖 플랫폼별 사용설명서 (스크린샷 가이드 · PDF 지원)

사용 중인 플랫폼에 맞는 상세 사용설명서를 확인하세요. 실제 실행 화면 캡처와 함께 설치·언어 전환·업데이트·복원 방법을 단계별로 안내합니다.

| 플랫폼 | 웹 열람 (Markdown) | 오프라인 문서 (PDF) | 설치 방식 |
|---|---|---|---|
| **Antigravity 2.0 데스크톱 앱** | [📘 데스크톱 앱 사용설명서](docs/GUIDE_DESKTOP.md) | [📄 PDF 보기/받기](docs/Antigravity_2.0_%EB%8D%B0%EC%8A%A4%ED%81%AC%ED%86%B1_%EC%82%AC%EC%9A%A9%EC%84%A4%EB%AA%85%EC%84%9C.pdf) | 설치 프로그램(`.exe`) 또는 `install.bat` |
| **Antigravity IDE (v2.10+)** | [📗 Antigravity IDE 사용설명서](docs/GUIDE_IDE.md) | [📄 PDF 보기/받기](docs/Antigravity_IDE_%EC%82%AC%EC%9A%A9%EC%84%A4%EB%AA%85%EC%84%9C.pdf) | 설치 프로그램(`.exe`) 또는 `install.bat` |
| **Antigravity 웹앱 (Chrome / Edge)** | [📙 웹앱 확장 프로그램 사용설명서](docs/GUIDE_WEBAPP.md) | [📄 PDF 보기/받기](docs/Antigravity_%EC%9B%B9%EC%95%B1_%ED%99%95%EC%9E%A5%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%A8_%EC%82%AC%EC%9A%A9%EC%84%A4%EB%AA%85%EC%84%9C.pdf) | 확장 프로그램 ZIP 로드 (`chrome://extensions`) |

---

## 🚀 빠른 시작 (일반 사용자)

### 1. 다운로드
[**최신 릴리스 페이지**](https://github.com/hermits-diner/antigravity-korean/releases/latest)에서 **`Antigravity-Korean-Patch-Setup-버전.exe`** 를 내려받습니다.

### 2. 설치
1. 내려받은 설치 파일을 실행합니다.
   - **"Windows의 PC 보호" 창이 뜨면** **추가 정보 → 실행**을 누르세요. 코드 서명을 하지 않은 프로그램이라 처음 실행할 때 나오는 경고입니다.
2. 옵션을 고릅니다.
   - **화면 언어**: `순수 한글`(권장, 예: `글꼴 크기`) 또는 `한영 병기`(예: `글꼴 크기 (Font size)`)
   - **앱이 업데이트되면 자동으로 다시 패치**: 켜 두시길 권합니다.
   - **AI 에이전트 한국어 규칙**: 에이전트가 항상 한국어로 답하게 합니다. 기존 `~/.gemini/GEMINI.md`를 백업한 뒤 덮어쓰므로 기본으로 꺼져 있습니다.
3. **설치**를 누릅니다. 켜져 있는 Antigravity는 자동으로 종료되니, 작업 중인 내용은 먼저 저장해 주세요.
4. 설치가 끝나면 Antigravity를 실행합니다.

<details>
<summary>웹앱용 Chrome / Edge 확장 프로그램으로 설치하기</summary>

1. 릴리스 페이지에서 `Antigravity-Korean-Extension-버전.zip`을 내려받아 압축을 풉니다. (또는 저장소의 `extension/` 폴더를 그대로 사용합니다.)
2. Chrome(`chrome://extensions`) 또는 Edge(`edge://extensions`)를 열고 우측 상단의 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 눌러 압축을 푼 폴더(또는 `extension/` 폴더)를 선택합니다.
4. `https://antigravity.google.com/remote`에 접속하면 자동으로 한글화되며, 브라우저 툴바 아이콘 팝업·화면 우측 하단 위젯·`Ctrl + Shift + L` 단축키로 모드를 전환할 수 있습니다.

</details>

<details>
<summary>배치 파일로 설치하기 (고급 사용자)</summary>

1. 릴리스 페이지에서 `Antigravity-Korean-Patch-버전.zip`을 내려받아 **압축을 풉니다.** zip 안에서 바로 실행하면 동작하지 않습니다.
2. `install.bat`을 실행하고 언어 모드를 고릅니다.
   - `[1] 순수 한글 모드`, `[2] 한영 병기 모드`, `[3] 영문 원본 복원`
3. 자동 재패치를 켤지 묻습니다. 그냥 Enter를 누르면 켜집니다.
4. 되돌리려면 `uninstall.bat`을 실행하거나 `install.bat`에서 `3`을 고릅니다.

</details>

### 3. 언어 설정 변경 방법 (4가지 지원)
설치 후 언제든 원하는 방식으로 모드를 바꿀 수 있습니다:
- **방법 1 (화면 위젯)**: 앱 우측 하단의 **`[🌐 순수 한글 ▾]`** 버튼을 클릭하여 원하는 언어 모드로 즉시 전환 (위젯을 숨긴 경우 **`Alt` → `언어 (Language)` → `언어 위젯 표시/숨기기`**로 다시 표시 가능)
- **방법 2 (단축키)**: 키보드 **`Ctrl + Shift + L`**을 누르면 [한영 병기] ↔ [순수 한글] ↔ [영문 원본]으로 순환 변경
- **방법 3 (메뉴바)**: **`Alt`** 키를 누르면 상단 메뉴바가 나타나며, **`언어 (Language)`** 메뉴에서 원하는 모드 선택 및 위젯 표시/숨기기 전환
- **방법 4 (다시 설치)**: 설치 파일을 다시 실행해 화면 언어를 바꿔 고르면, 앱을 처음 켤 때의 기본 모드가 바뀝니다.

### 4. 삭제 및 원본 복구
- **설정 → 앱 → 설치된 앱**에서 **"Antigravity 한글 패치"** 를 찾아 제거합니다.
- 영문 원본으로 돌아가고, 자동 재패치 작업과 설치 폴더(`%LOCALAPPDATA%\Antigravity-Korean`)도 함께 지워집니다.
- AI 에이전트 한국어 규칙을 켜고 설치했다면, 규칙 파일도 설치 전 상태로 되돌립니다.

---

## 🛠️ 번역 기여하기 (Contributing)

이 프로젝트는 오픈소스로 운영되며, 번역 제안과 기여를 언제나 환영합니다!

번역은 `standalone_injector.js` 한 곳에서 관리합니다. **`add_translations.js` 도구로 추가**하면 순수 한글·한영 병기 사전과 정규식 패턴에 한꺼번에 반영됩니다. (이 도구를 실행하려면 Node.js가 필요합니다.)

1. 저장소를 Fork합니다.
2. `translations` 폴더에 번역 목록 파일을 만듭니다. (예: `translations/2026-12-20-chat.json`)
   ```json
   {
     "exact": {
       "Font size": "글꼴 크기",
       "Choose a font for the chat.": "채팅에 쓸 글꼴을 고릅니다.",
       "Turbo": { "ko": "터보", "bilingual": false }
     },
     "patterns": [
       { "regex": "^Rules: ([\\d,]+) tokens$", "ko": "규칙: $1 토큰", "bilingual": "규칙 (Rules): $1 토큰" }
     ]
   }
   ```
   - **`exact`**: 화면 문구와 정확히 같은 영문을 키로 씁니다. 짧은 이름은 한영 병기 모드에서 `글꼴 크기 (Font size)`처럼 자동으로 병기되고, 마침표로 끝나는 설명문은 한국어로만 표시됩니다. 병기를 끄거나 직접 정하려면 `{ "ko": ..., "bilingual": false 또는 "병기 문구" }`로 씁니다.
   - **`patterns`**: 숫자처럼 바뀌는 부분이 있는 문구는 정규식으로 씁니다. `$1`, `$2`는 괄호로 묶은 부분입니다.
3. 도구를 실행합니다. `standalone_injector.js`의 사전과 패턴에 자동으로 반영됩니다.
   ```
   node add_translations.js translations/2026-12-20-chat.json
   ```
4. 변경 사항을 커밋하고 Pull Request(PR)를 생성해 주세요.

### 바뀐 번역 바로 확인하기
`test-patch.bat`을 실행하면 메뉴 선택 없이 지금 작업 중인 스크립트와 번역으로 바로 패치하고 앱을 다시 실행합니다. 현재 설정된 언어 모드는 그대로 유지됩니다.

---

## ⚙️ 동작 원리 (개발자용)

| 파일 | 역할 |
|---|---|
| `patch_asar.js` | 설치된 `app.asar`의 시작 파일 맨 앞에 `ko_hook.js`를 붙입니다. 패치 전 상태면 원본을 백업하고, 이미 패치된 상태면 백업에서 다시 만듭니다. `--check`를 붙이면 패치 여부만 확인합니다(패치됨 0, 패치 안 됨 3). |
| `patch_ide.js` | Antigravity IDE(v2.10+)의 `out/main.js` 맨 앞에 `ko_ide_hook.js`를 연결해 워크벤치·Jetski 창·사이드바 AI 패널(`vscode-webview://`)까지 한글화합니다. `--check`(확인)와 `--restore`(안전 복원)를 지원합니다. |
| `ko_hook.js` | 앱 화면이 로드되면 `standalone_injector.js`를 넣고, 상단 메뉴를 번역하고 `언어 (Language)` 메뉴를 추가합니다. |
| `standalone_injector.js` | 화면의 영문을 사전에 따라 한글로 바꿉니다. 화면이 바뀔 때마다 다시 확인합니다. |
| `auto_repatch.ps1` | 패치가 풀렸는지 확인하고, 앱이 꺼져 있으면 다시 패치합니다. |
| `auto_repatch_setup.ps1` | 자동 재패치 작업을 작업 스케줄러에 등록(`-Install`)하거나 해제(`-Uninstall`)합니다. |
| `add_translations.js` | 번역 목록 JSON을 `standalone_injector.js`의 사전과 동적 패턴에 추가합니다. |
| `installer/` | 설치 프로그램입니다. `AntigravityKorean.iss`가 설치 화면을, `install_core.ps1`이 실제 설치·제거를 맡습니다. `build_installer.bat`을 실행하면 `dist\`에 설치 파일이 만들어집니다(Inno Setup 6 필요). |
| `extension/` | Chrome/Edge(Manifest V3) 웹앱용 확장 프로그램입니다. `node extension/build_extension.js`를 실행하면 `standalone_injector.js`를 동기화하고 `dist\`에 배포용 ZIP을 생성합니다. |

패처는 Node.js 대신 `ELECTRON_RUN_AS_NODE=1`을 설정하고 `Antigravity.exe`로 실행합니다. 번역 스크립트와 언어 모드 설정(`korean_dict.json`)은 asar 밖(`resources` 폴더)에서 읽으므로, 번역만 바꿀 때는 asar를 다시 만들 필요가 없습니다.

---

## ❓ 자주 묻는 질문 (FAQ)

#### Q. Antigravity가 업데이트되었더니 한글 패치가 풀렸어요.
- 앱이 업데이트되면 `app.asar`가 Google 공식 새 버전으로 바뀌기 때문입니다.
- **자동 재패치를 켜 두셨다면** 앱을 끄고 기다리시면 됩니다. 1시간 안에, 또는 다음 로그인 때 다시 패치됩니다. 앱이 켜져 있는 동안에는 파일을 바꿀 수 없어 기다립니다.
- 바로 적용하려면 설치 파일을 다시 실행하세요. 새 버전에 맞게 다시 패치됩니다.

#### Q. 자동 재패치를 끄고 싶어요.
- 설치 파일을 다시 실행해 **앱이 업데이트되면 자동으로 다시 패치**의 체크를 풀고 설치하면 꺼집니다.
- 배치 파일로 설치하셨다면 `install.bat`을 다시 실행해 자동 재패치 질문에 `N`을 입력합니다.
- 재패치 기록은 `%LOCALAPPDATA%\Antigravity-Korean\auto_repatch.log`에서 볼 수 있습니다.

#### Q. 업데이트 뒤 다시 패치했는데도 한글이 안 나와요.
- 앱 구조가 크게 바뀌었을 수 있습니다. 앱을 끄고 명령 프롬프트에서 아래처럼 실행하면, 어느 화면에 번역을 넣었는지 바탕화면의 `agy-debug.log`에 기록됩니다. 앱이 뜨고 30초쯤 뒤에 앱을 닫고, 이 파일을 이슈에 첨부해 주세요.
  ```
  set AGY_KO_DEBUG=1
  "%LOCALAPPDATA%\Programs\Antigravity\Antigravity.exe" --enable-logging > "%USERPROFILE%\Desktop\agy-debug.log" 2>&1
  ```

#### Q. 보안 경고(Windows Defender 등)가 발생하나요?
- 이 패치는 오픈소스로 모든 코드가 공개되어 있으며, 악성 코드나 외부 네트워크 통신을 포함하지 않습니다.
- 윈도우 SmartScreen 경고가 뜰 경우 `추가 정보` -> `실행`을 누르시면 됩니다.

---

## 📄 라이선스
이 프로젝트는 [MIT License](LICENSE)를 따릅니다.
Google Antigravity는 Google LLC의 등록 상표입니다. 본 프로젝트는 공식 Google 제품이 아닌 비공식 커뮤니티 오픈소스 프로젝트입니다.
