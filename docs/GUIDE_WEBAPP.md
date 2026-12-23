# Google Antigravity 웹앱 (Chrome / Edge 확장 프로그램) 사용설명서

> [← 프로젝트 메인(README)](../README.md) · [데스크톱 앱 사용설명서](GUIDE_DESKTOP.md) · [Antigravity IDE 사용설명서](GUIDE_IDE.md) · **웹앱 확장 프로그램 사용설명서**

이 문서는 **Chrome** 및 **Microsoft Edge** 브라우저에서 **Google Antigravity 웹앱(`https://antigravity.google.com/remote`)**을 실시간 한국어로 사용하는 확장 프로그램 설치 및 사용 방법을 안내합니다.

---

## 목차

1. [지원 범위 및 특징](#1-지원-범위-및-특징)
2. [설치 방법 (Chrome / Edge)](#2-설치-방법-chrome--edge)
3. [한글화 적용 화면 미리보기](#3-한글화-적용-화면-미리보기)
4. [언어 모드 전환 및 위젯 제어 (3가지)](#4-언어-모드-전환-및-위젯-제어-3가지)
5. [업데이트 및 제거 방법](#5-업데이트-및-제거-방법)
6. [자주 묻는 질문 (FAQ)](#6-자주-묻는-질문-faq)

---

## 1. 지원 범위 및 특징

- **지원 도메인**: `https://antigravity.google.com/*` 및 `https://antigravity.google/*` (원격 웹앱 `/remote` 포함)
- **데스크톱 앱과 동일한 번역 사전**: `standalone_injector.js` 단일 번역 사전을 공유하므로 데스크톱 앱과 일관된 한국어 UI(홈·대화·자동화·플러그인·리모컨·프로젝트·설정·음성 선택·피드백 등)를 제공합니다.
- **최소 권한(Manifest V3)**: 오직 브라우저 내부 설정 저장을 위한 `storage` 권한만 사용합니다. 외부 서버 통신이나 사용자 데이터 수집이 전혀 없습니다.
- **실시간 동기화**: 브라우저 툴바 팝업에서 변경한 언어 모드와 위젯 표시 여부가 열려 있는 모든 Antigravity 웹앱 탭에 즉시 반영됩니다.

---

## 2. 설치 방법 (Chrome / Edge)

아직 Chrome 웹 스토어 등록 전이므로, **개발자 모드 → 압축해제된 확장 프로그램 로드** 방식으로 간편하게 설치합니다.

### 1단계: 확장 프로그램 파일 준비

1. [**최신 릴리스 페이지**](https://github.com/hermits-diner/antigravity-korean/releases/latest)에서 **`Antigravity-Korean-Extension-버전.zip`**을 내려받습니다.
2. 내려받은 ZIP 파일의 압축을 **삭제되지 않는 고정 폴더**(예: `C:\Users\사용자명\Documents\Antigravity-Korean-Extension`)에 풉니다.
   - **주의**: 압축을 푼 폴더를 나중에 삭제하거나 이동하면 확장 프로그램이 동작하지 않습니다.

### 2단계: 브라우저에 확장 프로그램 로드

1. 브라우저 주소창에 아래 주소를 입력해 확장 프로그램 관리 페이지를 엽니다.
   - **Chrome**: `chrome://extensions`
   - **Microsoft Edge**: `edge://extensions`
2. 우측 상단(Edge는 좌측 하단)의 **개발자 모드** 스위치를 **켬(ON)**으로 전환합니다.
3. 좌측 상단의 **`압축해제된 확장 프로그램 로드`** 버튼을 클릭하고, 1단계에서 압축을 푼 폴더(`manifest.json`이 들어 있는 폴더)를 선택합니다.
4. 아래 화면처럼 **`Google Antigravity 한글 패치`** 카드가 표시되고 우측 하단 스위치가 켜져 있으면 설치 완료입니다.

![Chrome 확장 프로그램 관리 화면](images/webapp-extensions.png)

### 3단계: 툴바에 아이콘 고정하기 (권장)

1. 브라우저 우측 상단의 **퍼즐(확장 프로그램) 아이콘**을 클릭합니다.
2. **`Google Antigravity 한글 패치`** 옆의 **핀(고정) 아이콘**을 누르면 주소창 오른쪽 툴바에 항상 아이콘이 표시되어 팝업을 빠르게 열 수 있습니다.

---

## 3. 한글화 적용 화면 미리보기

설치를 마친 뒤 [**https://antigravity.google.com/remote**](https://antigravity.google.com/remote)에 접속(이미 열려 있다면 `F5` 새로고침)하면 메뉴, 사이드바, 원격 대화, 프로젝트, 자동화, 플러그인, 설정 화면이 자동으로 한국어로 표시됩니다.

![Antigravity 웹앱 한글화 적용 화면](images/webapp-remote.png)

---

## 4. 언어 모드 전환 및 위젯 제어 (3가지)

### 방법 1: 브라우저 툴바 팝업 UI (권장)

툴바에 고정한 **Antigravity 한글 패치 아이콘**을 클릭하면 전용 설정 팝업이 열립니다.

![확장 프로그램 팝업 UI](images/webapp-popup.png)

- **언어 모드 선택**: `순수 한글 (Pure Korean)` / `한영 병기 (Bilingual)` / `영문 원본 (English)` 중 하나를 클릭하면 열려 있는 웹앱 화면에 즉시 적용됩니다.
- **화면 우측 하단 언어 위젯 토글**: 웹앱 화면 구석의 위젯 버튼을 켜거나 숨길 수 있습니다.
- **Antigravity 웹앱 열기 ↗**: 클릭하면 새 탭으로 `https://antigravity.google.com/remote`를 바로 엽니다.

### 방법 2: 화면 우측 하단 언어 위젯

웹앱 화면 우측 하단의 **`[🌐 순수 한글 ▾]`** 버튼을 클릭해서도 팝업과 동일하게 언어 모드를 즉시 전환하거나 위젯을 숨길 수 있습니다.

### 방법 3: 키보드 단축키

웹앱 화면이 활성화된 상태에서 **`Ctrl + Shift + L`**을 누르면 `순수 한글` ↔ `한영 병기` ↔ `영문 원본` 모드가 순환 전환됩니다.

---

## 5. 업데이트 및 제거 방법

### 업데이트 방법

1. 새 버전의 **`Antigravity-Korean-Extension-버전.zip`**을 내려받아 기존에 압축을 풀어 둔 폴더에 덮어씁니다.
2. `chrome://extensions` (또는 `edge://extensions`) 페이지에서 **`Google Antigravity 한글 패치`** 카드의 **새로고침(`↻`)** 아이콘을 클릭합니다.
3. 열려 있는 Antigravity 웹앱 탭을 새로고침(`F5`)합니다.

### 제거 방법

1. `chrome://extensions` (또는 `edge://extensions`) 페이지로 이동합니다.
2. **`Google Antigravity 한글 패치`** 카드의 **`삭제`** 버튼을 클릭합니다.
3. 필요한 경우 압축을 풀어 두었던 로컬 폴더도 함께 삭제합니다.

---

## 6. 자주 묻는 질문 (FAQ)

### Q. 확장 프로그램을 로드했는데 웹앱이 여전히 영어로 나와요.
- 확장 프로그램을 설치하기 **전부터 열려 있던 탭**에는 스크립트가 아직 주입되지 않았을 수 있습니다. 해당 탭에서 **`F5`(새로고침)**를 한 번 눌러 주세요.
- 팝업에서 모드가 **`영문 원본 (English)`**으로 선택되어 있지 않은지 확인해 주세요.

### Q. Microsoft Edge에서도 사용할 수 있나요?
- 네, Chromium 기반 브라우저(Chrome, Edge, Brave, Arc 등) 모두 Manifest V3 확장 프로그램을 동일하게 지원합니다. Edge에서는 `edge://extensions`에서 동일한 절차로 로드하면 됩니다.

### Q. 웹앱의 다른 사이트(예: Gmail, GitHub 등)에도 영향을 주나요?
- 아니요. `manifest.json`의 `matches` 규칙이 `antigravity.google.com`과 `antigravity.google` 도메인으로만 엄격히 제한되어 있어 다른 웹사이트에서는 전혀 동작하지 않습니다.
