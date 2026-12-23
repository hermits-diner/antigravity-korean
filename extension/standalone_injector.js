(function () {
  'use strict';

  // --- 언어 모드 선택 (korean: 순수 한글, bilingual: 한영 병기, off: 영문 원본) ---
  const MODES = {
    KOREAN: 'korean',
    BILINGUAL: 'bilingual',
    OFF: 'off'
  };

  // utils.js에서 넘겨받은 사전 기본 모드 (__dict_mode)
  // install.bat에서 1번을 골랐으면 __dict_mode='korean', 2번을 골랐으면 __dict_mode='bilingual'
  const currentDictMode = window.__dict_mode || window.__default_lang_mode || 'korean';
  const savedDictMode = localStorage.getItem('antigravity_dict_mode');

  // install.bat 재실행 등으로 사전 모드가 변경되었으면 localStorage도 자동 동기화!
  if (savedDictMode !== currentDictMode) {
    localStorage.setItem('antigravity_dict_mode', currentDictMode);
    localStorage.setItem('antigravity_i18n_mode', currentDictMode);
  }

  // 전역 모드 스위처 등록
  window.__antigravity_set_lang_mode = function (mode) {
    if (Object.values(MODES).includes(mode)) {
      localStorage.setItem('antigravity_i18n_mode', mode);
      console.log('[Antigravity-i18n] Language mode changed to:', mode);
      window.location.reload();
    }
  };

  window.__antigravity_get_lang_mode = function () {
    return localStorage.getItem('antigravity_i18n_mode') || currentDictMode;
  };

  const currentMode = window.__antigravity_get_lang_mode();
  console.log('[Antigravity-i18n] Active localization mode:', currentMode);

  const isBilingual = currentMode === MODES.BILINGUAL;

  const KOREAN_EXACT = {
    "File": "파일",
    "파일 (File)": "파일",
    "파일": "파일",
    "Edit": "편집",
    "수정 (Edit)": "편집",
    "편집": "편집",
    "편집 (Edit)": "편집",
    "View": "보기",
    "보기 (View)": "보기",
    "보기": "보기",
    "Window": "윈도우",
    "윈도우 (Window)": "윈도우",
    "창크기": "윈도우",
    "Help": "도움말",
    "도움말 (Help)": "도움말",
    "도움말": "도움말",
    "New Window": "새 창",
    "새 창 (New Window)": "새 창",
    "새 창": "새 창",
    "Zoom In": "확대",
    "확대 (Zoom In)": "확대",
    "Zoom in": "확대",
    "확대": "확대",
    "Zoom Out": "축소",
    "축소 (Zoom Out)": "축소",
    "Zoom out": "축소",
    "축소": "축소",
    "Reset Zoom": "원래 크기로",
    "원래 크기로 (Reset Zoom)": "원래 크기로",
    "Reset zoom": "원래 크기로",
    "원래 크기로": "원래 크기로",
    "Actual Size": "실제 크기",
    "실제 크기 (Actual Size)": "실제 크기",
    "Actual size": "실제 크기",
    "실제 크기": "실제 크기",
    "Minimize": "최소화",
    "최소화 (Minimize)": "최소화",
    "minimize": "최소화",
    "최소화": "최소화",
    "Maximize": "최대화",
    "최대화 (Maximize)": "최대화",
    "maximize": "최대화",
    "최대화": "최대화",
    "Toggle Full Screen": "전체 화면 전환",
    "전체 화면 전환 (Toggle Full Screen)": "전체 화면 전환",
    "Reload": "새로고침",
    "새로고침 (Reload)": "새로고침",
    "Force Reload": "강제 새로고침",
    "강제 새로고침 (Force Reload)": "강제 새로고침",
    "Docs": "문서",
    "문서 (Docs)": "문서",
    "문서": "문서",
    "Quit Antigravity": "Antigravity 종료",
    "Antigravity 종료 (Quit Antigravity)": "Antigravity 종료",
    "Antigravity 종료": "Antigravity 종료",
    "Go Back": "이전",
    "이전 (Go Back)": "이전",
    "Go back": "이전",
    "이전": "이전",
    "Go Forward": "다음",
    "다음 (Go Forward)": "다음",
    "Go forward": "다음",
    "다음": "다음",
    "Toggle Sidebar": "사이드바",
    "사이드바 (Toggle Sidebar)": "사이드바",
    "Toggle sidebar": "사이드바",
    "Toggle Sidebar (Ctrl+B)": "사이드바",
    "사이드바 (Toggle Sidebar) (Ctrl+B)": "사이드바",
    "Toggle Sidebar (Cmd+B)": "사이드바",
    "사이드바 (Toggle Sidebar) (Cmd+B)": "사이드바",
    "Toggle Sidebar (Ctrl + B)": "사이드바",
    "Toggle Sidebar (Cmd + B)": "사이드바",
    "Collapse sidebar": "사이드바 접기",
    "사이드바 접기 (Collapse Sidebar)": "사이드바 접기",
    "Expand sidebar": "사이드바 펼치기",
    "사이드바 펼치기 (Expand Sidebar)": "사이드바 펼치기",
    "Collapse Sidebar": "사이드바 접기",
    "Expand Sidebar": "사이드바 펼치기",
    "사이드바": "사이드바",
    "사이드바 접기": "사이드바 접기",
    "사이드바 펼치기": "사이드바 펼치기",
    "Command Palette": "명령어모음",
    "명령어모음 (Command Palette)": "명령어모음",
    "Command palette": "명령어모음",
    "Open Command Palette": "명령어모음",
    "Open Command palette": "명령어모음",
    "Open command palette": "명령어모음",
    "Command Palette...": "명령어모음 (Command Palette)...",
    "Open Command Palette...": "명령어모음 (Command Palette)...",
    "Commmand Pallette": "명령어모음",
    "명령어모음": "명령어모음",
    "Commands": "명령어",
    "명령어 (Commands)": "명령어",
    "명령어": "명령어",
    "Files": "파일찾기",
    "파일찾기 (Files)": "파일찾기",
    "File Picker": "파일찾기",
    "파일찾기 (File Picker)": "파일찾기",
    "File picker": "파일찾기",
    "Open File Picker": "파일찾기",
    "Open file picker": "파일찾기",
    "파일찾기": "파일찾기",
    "View Usage": "사용량",
    "사용량 (View Usage)": "사용량",
    "View usage": "사용량",
    "Usage": "사용량",
    "사용량 (Usage)": "사용량",
    "사용량": "사용량",
    "New Conversation": "새 대화",
    "새 대화 (New Conversation)": "새 대화",
    "새 대화": "새 대화",
    "Projects": "프로젝트",
    "프로젝트 (Projects)": "프로젝트",
    "프로젝트": "프로젝트",
    "Not in Project": "프로젝트 외",
    "프로젝트 외 (Not in Project)": "프로젝트 외",
    "Not in project": "프로젝트 외",
    "프로젝트 외": "프로젝트 외",
    "Scheduled Tasks": "예약된 작업",
    "예약된 작업 (Scheduled Tasks)": "예약된 작업",
    "예약된 작업": "예약된 작업",
    "Skills & Customizations": "스킬 및 커스터마이징",
    "스킬 및 커스터마이징 (Skills & Customizations)": "스킬 및 커스터마이징",
    "스킬 및 커스터마이징": "스킬 및 커스터마이징",
    "Settings": "설정",
    "설정 (Settings)": "설정",
    "Open Settings": "설정",
    "설정": "설정",
    "Conversations": "최근대화",
    "최근대화 (Conversations)": "최근대화",
    "Conversation": "대화",
    "대화 (Conversation)": "대화",
    "Other Conversations": "다른 대화",
    "다른 대화 (Other Conversations)": "다른 대화",
    "최근대화": "최근대화",
    "대화": "대화",
    "다른 대화": "다른 대화",
    "Conversation History": "대화 기록",
    "대화 기록 (Conversation History)": "대화 기록",
    "Open Conversation History": "대화 기록",
    "대화 기록": "대화 기록",
    "Open IDE": "IDE 열기",
    "IDE 열기 (Open IDE)": "IDE 열기",
    "Open in IDE": "IDE에서 열기",
    "IDE에서 열기 (Open in IDE)": "IDE에서 열기",
    "IDE 열기": "IDE 열기",
    "IDE에서 열기": "IDE에서 열기",
    "Create Project": "프로젝트 생성",
    "프로젝트 생성 (Create Project)": "프로젝트 생성",
    "Create project": "프로젝트 생성",
    "프로젝트 생성": "프로젝트 생성",
    "Select Folder(s)": "폴더 선택",
    "폴더 선택 (Select Folder(s))": "폴더 선택",
    "Select folder(s)": "폴더 선택",
    "폴더 선택 (Select folder(s))": "폴더 선택",
    "Select Folder": "폴더 선택",
    "폴더 선택 (Select Folder)": "폴더 선택",
    "Select folder": "폴더 선택",
    "폴더 선택 (Select folder)": "폴더 선택",
    "Select Folders": "폴더 선택",
    "폴더 선택 (Select Folders)": "폴더 선택",
    "Select folders": "폴더 선택",
    "폴더 선택 (Select folders)": "폴더 선택",
    "폴더 선택": "폴더 선택",
    "Manage project folders, agent settings, and permissions.": "프로젝트 폴더, 에이전트 설정 및 권한을 관리합니다.",
    "Folders": "폴더",
    "폴더 (Folders)": "폴더",
    "folders": "폴더",
    "Folder": "폴더",
    "폴더 (Folder)": "폴더",
    "folder": "폴더",
    "폴더": "폴더",
    "Add Folder": "폴더 추가",
    "폴더 추가 (Add Folder)": "폴더 추가",
    "Add folder": "폴더 추가",
    "폴더 추가": "폴더 추가",
    "No folders added yet.": "아직 추가된 폴더가 없습니다.",
    "Inherit General": "일반 설정 상속",
    "일반 설정 상속 (Inherit General)": "일반 설정 상속",
    "Local Permissions": "로컬 권한",
    "로컬 권한 (Local Permissions)": "로컬 권한",
    "File Access Rules": "파일 접근 규칙",
    "파일 접근 규칙 (File Access Rules)": "파일 접근 규칙",
    "Configure allowed and denied paths for file reads and writes.": "파일 읽기 및 쓰기에 허용되거나 차단된 경로를 설정합니다.",
    "Terminal Commands": "터미널 명령어",
    "터미널 명령어 (Terminal Commands)": "터미널 명령어",
    "Configure allowed terminal commands.": "허용할 터미널 명령어를 설정합니다.",
    "MCP Tools": "MCP 도구",
    "MCP 도구 (MCP Tools)": "MCP 도구",
    "Configure external tools via Model Context Protocol.": "Model Context Protocol을 통해 외부 도구를 설정합니다.",
    "Also includes": "포함:",
    "global settings": "전역 설정",
    "전역 설정 (Global Settings)": "전역 설정",
    "when working in this project.": "(이 프로젝트에서 작업 시)",
    "Danger Zone": "위험 구역",
    "위험 구역 (Danger Zone)": "위험 구역",
    "위험 구역": "위험 구역",
    "Delete Project": "프로젝트 삭제",
    "프로젝트 삭제 (Delete Project)": "프로젝트 삭제",
    "Delete project": "프로젝트 삭제",
    "프로젝트 삭제": "프로젝트 삭제",
    "삭제 (Delete) Project": "프로젝트 삭제",
    "General": "일반설정",
    "일반설정 (General)": "일반설정",
    "general": "일반설정",
    "Application": "앱설정",
    "앱설정 (Application)": "앱설정",
    "application": "앱설정",
    "앱설정": "앱설정",
    "Appearance": "화면 테마",
    "화면 테마 (Appearance)": "화면 테마",
    "화면 테마": "화면 테마",
    "Theme": "테마",
    "테마 (Theme)": "테마",
    "theme": "테마",
    "테마": "테마",
    "Dark Theme": "어두운 테마",
    "어두운 테마 (Dark Theme)": "어두운 테마",
    "Dark theme": "어두운 테마",
    "어두운 테마": "어두운 테마",
    "Light Theme": "밝은 테마",
    "밝은 테마 (Light Theme)": "밝은 테마",
    "Light theme": "밝은 테마",
    "밝은 테마": "밝은 테마",
    "Chat Setting": "대화창 세팅",
    "대화창 세팅 (Chat Settings)": "대화창 세팅",
    "Chat Settings": "대화창 세팅",
    "chat setting": "대화창 세팅",
    "chat settings": "대화창 세팅",
    "대화창 세팅": "대화창 세팅",
    "Shortcuts": "단축키",
    "단축키 (Shortcuts)": "단축키",
    "Keyboard shortcuts": "단축키",
    "단축키 (Keyboard Shortcuts)": "단축키",
    "Open Keyboard Shortcuts": "단축키",
    "단축키": "단축키",
    "Feedback": "피드백",
    "피드백 (Feedback)": "피드백",
    "Provide Feedback": "피드백",
    "피드백 (Provide Feedback)": "피드백",
    "Provide feedback": "피드백",
    "피드백": "피드백",
    "Account": "계정",
    "계정 (Account)": "계정",
    "account": "계정",
    "계정": "계정",
    "Manage your plan, credentials, and general preferences.": "플랜, 자격 증명 및 일반 환경설정을 관리합니다.",
    "Enable Telemetry": "원격 분석 허용",
    "원격 분석 허용 (Enable Telemetry)": "원격 분석 허용",
    "Marketing Emails": "마케팅 이메일 수신",
    "마케팅 이메일 수신 (Marketing Emails)": "마케팅 이메일 수신",
    "Upgrade": "업그레이드",
    "업그레이드 (Upgrade)": "업그레이드",
    "Email": "이메일",
    "이메일 (Email)": "이메일",
    "Sign Out": "로그아웃",
    "로그아웃 (Sign Out)": "로그아웃",
    "Terms of Service": "서비스 이용약관",
    "서비스 이용약관 (Terms of Service)": "서비스 이용약관",
    "By using this app, you agree to its": "이 앱을 사용하면 다음에 동의하는 것으로 간주됩니다:",
    "Marketplace": "마켓플레이스",
    "마켓플레이스 (Marketplace)": "마켓플레이스",
    "Selection Actions": "선택 액션",
    "선택 액션 (Selection Actions)": "선택 액션",
    "Setup": "설치",
    "설치 (Setup)": "설치",
    "Recommended": "추천",
    "추천 (Recommended)": "추천",
    "Navigation": "탐색",
    "탐색 (Navigation)": "탐색",
    "Layout Controls": "레이아웃 제어",
    "레이아웃 제어 (Layout Controls)": "레이아웃 제어",
    "Editor Settings": "에디터 설정",
    "에디터 설정 (Editor Settings)": "에디터 설정",
    "Configure editor-specific behaviors and shortcuts.": "에디터 관련 동작 및 단축키를 설정합니다.",
    "Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.": "에디터에서 텍스트를 선택할 때 '편집' 및 '대화' 버튼을 표시합니다.",
    "To modify editor settings, open Settings within the editor window.": "에디터 설정을 수정하려면 에디터 창 내에서 설정을 여세요.",
    "Open Editor Settings": "에디터 설정 열기",
    "에디터 설정 열기 (Open Editor Settings)": "에디터 설정 열기",
    "Tab": "탭",
    "탭 (Tab)": "탭",
    "Configure tab completion, suggestions, and navigation behavior.": "탭 자동 완성, 제안 및 탐색 동작을 설정합니다.",
    "Go to General settings": "일반 설정으로 이동",
    "일반 설정으로 이동 (Go to General settings)": "일반 설정으로 이동",
    "Add MCP": "MCP 추가",
    "MCP 추가 (Add MCP)": "MCP 추가",
    "Open MCP Config": "MCP 설정 열기",
    "MCP 설정 열기 (Open MCP Config)": "MCP 설정 열기",
    "Customize": "사용자 지정",
    "사용자 지정 (Customize)": "사용자 지정",
    "Learn more": "자세히 알아보기",
    "자세히 알아보기 (Learn more)": "자세히 알아보기",
    "Marketplace Item URL": "마켓플레이스 항목 URL",
    "마켓플레이스 항목 URL (Marketplace Item URL)": "마켓플레이스 항목 URL",
    "Labs": "실험실",
    "실험실 (Labs)": "실험실",
    "Labs settings have moved": "실험실 설정 위치가 이동되었습니다",
    "Labs settings have moved to the Advanced section of General settings.": "실험실 설정이 일반 설정의 고급 섹션으로 이동되었습니다.",
    "Feedback Type": "피드백 유형",
    "피드백 유형 (Feedback Type)": "피드백 유형",
    "Bug Report": "버그 신고",
    "버그 신고 (Bug Report)": "버그 신고",
    "Feature Request": "기능 요청",
    "기능 요청 (Feature Request)": "기능 요청",
    "Auth and Billing": "인증 및 결제",
    "인증 및 결제 (Auth & Billing)": "인증 및 결제",
    "Remote Control Issue": "리모컨 문제",
    "리모컨 문제 (Remote Control Issue)": "리모컨 문제",
    "General Feedback": "일반 의견",
    "일반 의견 (General Feedback)": "일반 의견",
    "Description": "설명",
    "설명 (Description)": "설명",
    "Steps to reproduce the issue": "문제 재현 절차",
    "Expected behavior": "기대 동작",
    "Actual behavior": "실제 동작",
    "Any error messages": "오류 메시지",
    "Any relevant information": "관련 추가 정보",
    "Steps to Reproduce": "재현 절차",
    "재현 절차 (Steps to Reproduce)": "재현 절차",
    "Attach a screenshot (optional)": "스크린샷 첨부 (선택 사항)",
    "Attach Antigravity server logs": "Antigravity 서버 로그 첨부",
    "Submit": "제출",
    "제출 (Submit)": "제출",
    "Keyboard shortcuts for quick navigation and control.": "빠른 탐색과 제어를 위한 키보드 단축키입니다.",
    "Open Conversation Picker": "대화 선택기 열기",
    "대화 선택기 열기 (Open Conversation Picker)": "대화 선택기 열기",
    "Open File Search": "파일 검색 열기",
    "파일 검색 열기 (Open File Search)": "파일 검색 열기",
    "Focus Input": "입력창으로 포커스 이동",
    "입력창으로 포커스 이동 (Focus Input)": "입력창으로 포커스 이동",
    "Select Previous Conversation": "이전 대화 선택",
    "이전 대화 선택 (Select Previous Conversation)": "이전 대화 선택",
    "Select Next Conversation": "다음 대화 선택",
    "다음 대화 선택 (Select Next Conversation)": "다음 대화 선택",
    "Previous Pane Tab": "이전 창 탭",
    "이전 창 탭 (Previous Pane Tab)": "이전 창 탭",
    "Next Pane Tab": "다음 창 탭",
    "다음 창 탭 (Next Pane Tab)": "다음 창 탭",
    "Toggle Model Selector": "모델 선택창 전환",
    "모델 선택창 전환 (Toggle Model Selector)": "모델 선택창 전환",
    "Toggle Voice Recording": "음성 녹음 시작/중지",
    "음성 녹음 시작/중지 (Toggle Voice Recording)": "음성 녹음 시작/중지",
    "Find in Pane": "창 내 검색",
    "창 내 검색 (Find in Pane)": "창 내 검색",
    "Add to Chat/Quote": "대화에 추가/인용",
    "대화에 추가/인용 (Add to Chat/Quote)": "대화에 추가/인용",
    "Toggle Auxiliary Pane": "보조 창 전환",
    "보조 창 전환 (Toggle Auxiliary Pane)": "보조 창 전환",
    "Toggle Terminal": "터미널 전환",
    "터미널 전환 (Toggle Terminal)": "터미널 전환",
    "Execution": "실행",
    "실행 (Execution)": "실행",
    "실행": "실행",
    "Queued Messages": "대기열 메시지",
    "대기열 메시지 (Queued Messages)": "대기열 메시지",
    "대기열 메시지": "대기열 메시지",
    "Configure when follow-up messages are sent.": "후속 메시지가 전송되는 시점을 설정합니다.",
    "Configure agent execution, queued message delivery, and permissions.": "에이전트 실행, 대기열 메시지 전송 및 권한을 설정합니다.",
    "Queue": "대기열 추가",
    "대기열 추가 (Queue)": "대기열 추가",
    "Send Immediately": "즉시 전송",
    "즉시 전송 (Send Immediately)": "즉시 전송",
    "Agent Settings": "에이전트 설정",
    "에이전트 설정 (Agent Settings)": "에이전트 설정",
    "에이전트 설정": "에이전트 설정",
    "Security Preset": "보안 프리셋",
    "보안 프리셋 (Security Preset)": "보안 프리셋",
    "보안 프리셋": "보안 프리셋",
    "Controls the actions the agent can take.": "에이전트가 수행할 수 있는 작업을 제어합니다.",
    "Learn more about Default": "기본값(Default)에 대해 자세히 알아보기",
    "Default": "기본값",
    "기본값 (Default)": "기본값",
    "기본값": "기본값",
    "Tool Permissions": "도구 권한",
    "도구 권한 (Tool Permissions)": "도구 권한",
    "도구 권한": "도구 권한",
    "Modify permissions for file, terminal, and MCP tools.": "파일, 터미널 및 MCP 도구의 권한을 수정합니다.",
    "Agent Behavior": "에이전트 동작",
    "에이전트 동작 (Agent Behavior)": "에이전트 동작",
    "에이전트 동작": "에이전트 동작",
    "Artifact Review Policy": "아티팩트 검토 정책",
    "아티팩트 검토 정책 (Artifact Review Policy)": "아티팩트 검토 정책",
    "아티팩트 검토 정책": "아티팩트 검토 정책",
    "Whether the agent asks you to review its documents.": "에이전트가 문서 검토를 요청할지 여부를 설정합니다.",
    "Always Ask": "항상 묻기",
    "항상 묻기 (Always Ask)": "항상 묻기",
    "항상 묻기": "항상 묻기",
    "Network Permissions": "네트워크 권한",
    "네트워크 권한 (Network Permissions)": "네트워크 권한",
    "네트워크 권한": "네트워크 권한",
    "Network Access Rules": "네트워크 접근 규칙",
    "네트워크 접근 규칙 (Network Access Rules)": "네트워크 접근 규칙",
    "네트워크 접근 규칙": "네트워크 접근 규칙",
    "Configure allowed and denied URLs for reading.": "읽기를 허용하거나 차단할 URL을 설정합니다.",
    "Terminal & Tooling Permissions": "터미널 및 도구 권한",
    "터미널 및 도구 권한 (Terminal & Tooling Permissions)": "터미널 및 도구 권한",
    "터미널 및 도구 권한": "터미널 및 도구 권한",
    "Commands Outside Sandbox": "샌드박스 외부 명령어",
    "샌드박스 외부 명령어 (Commands Outside Sandbox)": "샌드박스 외부 명령어",
    "샌드박스 외부 명령어": "샌드박스 외부 명령어",
    "Configure allowed commands outside the sandbox.": "샌드박스 외부에서 허용할 명령어를 설정합니다.",
    "Browser": "브라우저",
    "브라우저 (Browser)": "브라우저",
    "브라우저": "브라우저",
    "Configure the browser subagent. It requires Google Chrome to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "브라우저 서브에이전트를 설정합니다. Google Chrome이 설치되어 있어야 합니다. 대화 입력창에 /browser를 입력하여 브라우저 서브에이전트를 실행할 수 있습니다.",
    "Browser Javascript Execution Policy": "브라우저 자바스크립트 실행 정책",
    "브라우저 자바스크립트 실행 정책 (Browser JS Execution Policy)": "브라우저 자바스크립트 실행 정책",
    "브라우저 자바스크립트 실행 정책": "브라우저 자바스크립트 실행 정책",
    "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "복잡한 브라우저 작업을 자동화하기 위해 에이전트가 사용자 지정 자바스크립트를 실행할 수 있는지 제어합니다.",
    "Request Review": "검토 요청",
    "검토 요청 (Request Review)": "검토 요청",
    "검토 요청": "검토 요청",
    "Browser Actuation Rules": "브라우저 제어 규칙",
    "브라우저 제어 규칙 (Browser Actuation Rules)": "브라우저 제어 규칙",
    "브라우저 제어 규칙": "브라우저 제어 규칙",
    "Configure allowed and denied URLs for browser actuation.": "브라우저 제어를 허용하거나 차단할 URL을 설정합니다.",
    "Browser Settings": "브라우저 설정",
    "브라우저 설정 (Browser Settings)": "브라우저 설정",
    "브라우저 설정": "브라우저 설정",
    "Browser settings have moved": "브라우저 설정 위치가 이동되었습니다",
    "Browser settings have moved to the Browser section of General settings.": "브라우저 설정이 일반 설정의 브라우저 섹션으로 이동되었습니다.",
    "Terminal Sandbox": "터미널 샌드박스",
    "터미널 샌드박스 (Terminal Sandbox)": "터미널 샌드박스",
    "Non-Workspace File Access": "외부 파일 접근 권한",
    "외부 파일 접근 권한 (Non-Workspace File Access)": "외부 파일 접근 권한",
    "Internet Access Policy": "인터넷 접근 정책",
    "인터넷 접근 정책 (Internet Access Policy)": "인터넷 접근 정책",
    "Permission Grants": "권한 부여 설정",
    "권한 부여 설정 (Permission Grants)": "권한 부여 설정",
    "Command Allowlist": "명령어 허용 목록",
    "명령어 허용 목록 (Command Allowlist)": "명령어 허용 목록",
    "Command Denylist": "명령어 차단 목록",
    "명령어 차단 목록 (Command Denylist)": "명령어 차단 목록",
    "Browser Allowlist": "브라우저 허용 목록",
    "브라우저 허용 목록 (Browser Allowlist)": "브라우저 허용 목록",
    "Artifact Review Mode": "아티팩트 검토 모드",
    "아티팩트 검토 모드 (Artifact Review Mode)": "아티팩트 검토 모드",
    "Allow": "허용",
    "허용 (Allow)": "허용",
    "Ask": "항상 묻기",
    "항상 묻기 (Ask)": "항상 묻기",
    "Deny": "차단",
    "차단 (Deny)": "차단",
    "Always-proceed": "항상 진행",
    "항상 진행 (Always-proceed)": "항상 진행",
    "Request-review": "검토 요청",
    "검토 요청 (Request-review)": "검토 요청",
    "Strict": "엄격 모드",
    "엄격 모드 (Strict)": "엄격 모드",
    "Manage Antigravity app settings.": "Antigravity 앱 설정을 관리합니다.",
    "Remote Control": "리모컨",
    "리모컨 (Remote Control)": "리모컨",
    "Remote control": "리모컨",
    "리모컨": "리모컨",
    "Enable Remote Control": "리모컨 활성화",
    "리모컨 활성화 (Enable Remote Control)": "리모컨 활성화",
    "리모컨 활성화": "리모컨 활성화",
    "Work with local agents from another device.": "다른 기기에서 로컬 에이전트와 연결하여 작업합니다.",
    "Version": "버전",
    "버전 (Version)": "버전",
    "version": "버전",
    "버전": "버전",
    "버젼": "버전",
    "App version": "앱 버전",
    "앱 버전 (App Version)": "앱 버전",
    "앱 버젼": "앱 버전",
    "앱 버전": "앱 버전",
    "Prevent Sleep": "절전 모드 방지",
    "절전 모드 방지 (Prevent Sleep)": "절전 모드 방지",
    "절전 모드 방지": "절전 모드 방지",
    "Prevent the computer from sleeping while the app is running.": "앱이 실행 중일 때 컴퓨터가 절전 모드로 들어가지 않도록 방지합니다.",
    "Keep In Menu Bar": "메뉴 표시줄에 유지",
    "메뉴 표시줄에 유지 (Keep in Menu Bar)": "메뉴 표시줄에 유지",
    "Keep in Menu Bar": "메뉴 표시줄에 유지",
    "메뉴 표시줄에 유지": "메뉴 표시줄에 유지",
    "메뉴 표시줄(트레이)에 유지": "메뉴 표시줄에 유지",
    "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "모든 창이 닫혀도 메뉴 표시줄에서 앱에 접근할 수 있도록 백그라운드에서 계속 실행합니다.",
    "Notification Settings": "알림 설정",
    "알림 설정 (Notification Settings)": "알림 설정",
    "알림 설정": "알림 설정",
    "Notifications": "알림",
    "알림 (Notifications)": "알림",
    "알림": "알림",
    "To modify notification settings, open your operating system's system preferences.": "알림 설정을 변경하려면 운영체제의 시스템 환경설정을 여세요.",
    "Open System Preferences": "시스템 환경설정 열기",
    "시스템 환경설정 열기 (System Preferences)": "시스템 환경설정 열기",
    "Advanced Settings": "고급 설정",
    "고급 설정 (Advanced Settings)": "고급 설정",
    "고급 설정": "고급 설정",
    "Automatic Check for Updates": "업데이트 자동 확인",
    "업데이트 자동 확인 (Automatic Check for Updates)": "업데이트 자동 확인",
    "업데이트 자동 확인": "업데이트 자동 확인",
    "Auto-check for updates": "업데이트 자동 확인",
    "업데이트 자동 확인 (Auto-check for updates)": "업데이트 자동 확인",
    "Check for updates": "업데이트 확인",
    "업데이트 확인 (Check for Updates)": "업데이트 확인",
    "Check for Updates": "업데이트 확인",
    "업데이트 확인": "업데이트 확인",
    "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.": "새 업데이트가 있으면 앱을 재시작하라는 알림을 자동으로 표시합니다. 비활성화하면 앱 메뉴에서 수동으로 업데이트를 확인할 수 있습니다.",
    "Configure the agent's visual theme and display preferences.": "에이전트의 시각적 테마와 디스플레이 환경설정을 지정합니다.",
    "Verbose Agent Chat": "상세 에이전트 대화",
    "상세 에이전트 대화 (Verbose Agent Chat)": "상세 에이전트 대화",
    "상세 에이전트 대화 (Verbose)": "상세 에이전트 대화",
    "Display and preserve intermediate thinking steps.": "중간 추론 및 생각 과정을 화면에 표시하고 유지합니다.",
    "Conversation Width": "대화창 너비",
    "대화창 너비 (Conversation Width)": "대화창 너비",
    "대화창 너비": "대화창 너비",
    "Configure the maximum width of the conversation panel.": "대화창 패널의 최대 너비를 설정합니다.",
    "Narrow": "좁게",
    "좁게 (Narrow)": "좁게",
    "Wide": "넓게",
    "넓게 (Wide)": "넓게",
    "Preset": "프리셋",
    "프리셋 (Preset)": "프리셋",
    "프리셋": "프리셋",
    "Default Dark": "기본 어두운 테마",
    "기본 어두운 테마 (Default Dark)": "기본 어두운 테마",
    "기본 어두운 테마": "기본 어두운 테마",
    "Default Light": "기본 밝은 테마",
    "기본 밝은 테마 (Default Light)": "기본 밝은 테마",
    "기본 밝은 테마": "기본 밝은 테마",
    "Background": "배경색",
    "배경색 (Background)": "배경색",
    "배경색": "배경색",
    "Foreground": "전경색",
    "전경색 (Foreground)": "전경색",
    "전경색(글자색)": "전경색",
    "Accent": "강조색",
    "강조색 (Accent)": "강조색",
    "강조색(액센트)": "강조색",
    "Dark": "다크 모드",
    "다크 모드 (Dark)": "다크 모드",
    "다크 모드": "다크 모드",
    "Light": "라이트 모드",
    "라이트 모드 (Light)": "라이트 모드",
    "라이트 모드": "라이트 모드",
    "System": "시스템",
    "시스템 (System)": "시스템",
    "시스템": "시스템",
    "Model & Usage": "모델 및 한도",
    "모델 및 한도 (Model & Usage)": "모델 및 한도",
    "Models & Usage": "모델 및 한도",
    "모델 및 한도 (Models & Usage)": "모델 및 한도",
    "Model and Usage": "모델 및 한도",
    "Models and Usage": "모델 및 한도",
    "모델 및 한도": "모델 및 한도",
    "Models": "모델",
    "모델 (Models)": "모델",
    "Model": "모델",
    "모델 (Model)": "모델",
    "모델": "모델",
    "Manage your model quota and credits.": "모델 할당량과 크레딧을 관리합니다.",
    "Plan": "플랜",
    "플랜 (Plan)": "플랜",
    "plan": "플랜",
    "플랜": "플랜",
    "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "더 높은 사용 한도를 이용하려면 Google AI Ultra 플랜으로 업그레이드할 수 있습니다.",
    "Model Credits": "크레딧사용여부",
    "크레딧사용여부 (Model Credits)": "크레딧사용여부",
    "Model credits": "크레딧사용여부",
    "크레딧사용여부": "크레딧사용여부",
    "Enable AI Credit Overages": "AI 크레딧 초과 사용 허용",
    "AI 크레딧 초과 사용 허용 (Enable AI Credit Overages)": "AI 크레딧 초과 사용 허용",
    "AI 크레딧 초과 사용 허용": "AI 크레딧 초과 사용 허용",
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "활성화하면 모델 할당량이 소진되었을 때 AI 크레딧을 사용하여 모델 요청을 처리합니다. Antigravity는 항상 AI 크레딧을 사용하기 전에 모델 할당량을 먼저 사용합니다.",
    "Gemini Models": "Gemini 모델",
    "Gemini 모델 (Gemini Models)": "Gemini 모델",
    "Gemini 모델": "Gemini 모델",
    "Claude and GPT models": "Claude 및 GPT 모델",
    "Claude 및 GPT 모델 (Claude & GPT Models)": "Claude 및 GPT 모델",
    "Claude 및 GPT 모델": "Claude 및 GPT 모델",
    "Weekly Limit Remaining": "주간 남은 한도",
    "주간 남은 한도 (Weekly Limit)": "주간 남은 한도",
    "주간 남은 한도": "주간 남은 한도",
    "Five Hour Limit Remaining": "5시간 남은 한도",
    "5시간 남은 한도 (5-Hour Limit)": "5시간 남은 한도",
    "5시간 남은 한도": "5시간 남은 한도",
    "Quota": "할당량",
    "할당량 (Quota)": "할당량",
    "할당량": "할당량",
    "Customizations": "커스터마이징",
    "커스터마이징 (Customizations)": "커스터마이징",
    "Customization": "커스터마이징",
    "커스터마이징 (Customization)": "커스터마이징",
    "커스터마이징": "커스터마이징",
    "Configure default behaviors, skills, and MCP servers. Learn more.": "기본 동작, 스킬 및 MCP 서버를 설정합니다. 자세히 알아보기.",
    "Configure default behaviors, skills, and MCP servers.": "기본 동작, 스킬 및 MCP 서버를 설정합니다.",
    "Token Usage": "토큰 사용량",
    "토큰 사용량 (Token Usage)": "토큰 사용량",
    "토큰 사용량": "토큰 사용량",
    "The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.": "아래 내역은 스킬, 규칙, MCP와 같은 커스터마이징의 토큰 사용량을 보여줍니다. 한도를 초과하면 용량이 큰 커스터마이징은 자동으로 잘립니다.",
    "Rules": "규칙",
    "규칙 (Rules)": "규칙",
    "규칙": "규칙",
    "Skills": "스킬",
    "스킬 (Skills)": "스킬",
    "스킬": "스킬",
    "Global": "전역",
    "전역 (Global)": "전역",
    "전역": "전역",
    "Installed MCP Servers": "설치된 MCP 서버",
    "설치된 MCP 서버 (Installed MCP Servers)": "설치된 MCP 서버",
    "설치된 MCP 서버": "설치된 MCP 서버",
    "Authenticate": "인증하기",
    "인증하기 (Authenticate)": "인증하기",
    "Plugins": "플러그인",
    "플러그인 (Plugins)": "플러그인",
    "플러그인": "플러그인",
    "Build With Google Plugins": "Build With Google 플러그인",
    "Build With Google 플러그인 (Build With Google Plugins)": "Build With Google 플러그인",
    "Browse and enable plugins from the Build With Google catalog.": "Build With Google 카탈로그에서 플러그인을 둘러보고 활성화하세요.",
    "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "Antigravity 커스터마이징 시스템에 대한 종합 안내 및 참조 문서입니다. 커스터마이징 동작 방식, 로딩 우선순위, 탐색 메커니즘을 설명하고 스킬, 규칙, 플러그인, 훅, MCP 서버 생성을 안내합니다.",
    "Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity (AGY), including the Antigravity CLI (agy), Antigravity 2.0, Antigravity IDE, Python SDK, slash commands, keybindings, and customizations (skills, rules, MCP, sidecars). Activate this skill when the user asks questions about how to use, configure, or customize Antigravity, AGY, the agy CLI, the Antigravity IDE, or Antigravity 2.0.": "Google Antigravity(AGY)의 CLI(agy), 2.0, IDE, Python SDK, 슬래시 명령어, 단축키 및 커스터마이징에 대한 종합 가이드와 빠른 참조를 제공합니다.",
    "Create stunning, animation-rich HTML presentations from scratch or by converting PowerPoint files. Use when the user wants to build a presentation, convert a PPT/PPTX to web, or create slides for a talk/pitch. Helps non-designers discover their aesthetic through visual exploration rather than abstract choices.": "처음부터 만들거나 파워포인트 파일을 변환하여 멋진 애니메이션 효과가 들어간 HTML 프레젠테이션을 생성합니다.",
    "How to render rich interactive HTML widgets inline in the chat or as standalone artifacts. Use this skill when you want to show the user diagrams, data visualizations, interactive controls, educational walkthroughs, or any rich visual content beyond plain text and markdown.": "채팅창 내부 인라인 또는 독립형 아티팩트로 인터랙티브 HTML 위젯을 렌더링하는 방법을 안내합니다.",
    "Automatically migrate legacy workflows to modern skills across global and workspace configurations. Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.": "기존 레거시 워크플로를 전역 및 워크스페이스 구성에 걸쳐 최신 스킬 형태로 자동 이전합니다.",
    "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.": "GitHub와의 상호작용 지침 및 에이전트 환경 제약으로 명령이 실패할 때 사용자에게 권한을 요청하는 가이드입니다.",
    "Active Agent": "활성 에이전트",
    "활성 에이전트 (Active Agent)": "활성 에이전트",
    "활성 에이전트": "활성 에이전트",
    "Idle": "대기 중",
    "대기 중 (Idle)": "대기 중",
    "대기 중": "대기 중",
    "Subagents": "서브에이전트",
    "서브에이전트 (Subagents)": "서브에이전트",
    "서브에이전트": "서브에이전트",
    "Background Tasks": "백그라운드 작업",
    "백그라운드 작업 (Background Tasks)": "백그라운드 작업",
    "백그라운드 작업": "백그라운드 작업",
    "Artifacts": "아티팩트",
    "아티팩트 (Artifacts)": "아티팩트",
    "아티팩트": "아티팩트",
    "Files Changed": "변경된 파일",
    "변경된 파일 (Files Changed)": "변경된 파일",
    "변경된 파일": "변경된 파일",
    "Terminal": "터미널",
    "터미널 (Terminal)": "터미널",
    "터미널": "터미널",
    "Terminals": "터미널",
    "터미널 (Terminals)": "터미널",
    "No running tasks": "실행 중인 작업이 없습니다",
    "No active subagents": "활성 서브에이전트가 없습니다",
    "No artifacts yet": "아직 생성된 아티팩트가 없습니다",
    "No changed files": "변경된 파일이 없습니다",
    "No conversations yet": "대화 기록이 없습니다",
    "Planning Mode": "기획 모드",
    "기획 모드 (Planning Mode)": "기획 모드",
    "기획 모드": "기획 모드",
    "Fast Mode": "빠른 모드",
    "빠른 모드 (Fast Mode)": "빠른 모드",
    "빠른 모드": "빠른 모드",
    "Agent Mode": "에이전트 모드",
    "에이전트 모드 (Agent Mode)": "에이전트 모드",
    "에이전트 모드": "에이전트 모드",
    "Review": "검토",
    "검토 (Review)": "검토",
    "검토": "검토",
    "Changes": "변경 사항",
    "변경 사항 (Changes)": "변경 사항",
    "변경 사항": "변경 사항",
    "Diff": "차이점",
    "차이점 (Diff)": "차이점",
    "차이점": "차이점",
    "Send": "전송",
    "전송 (Send)": "전송",
    "전송": "전송",
    "Proceed": "진행",
    "진행 (Proceed)": "진행",
    "진행": "진행",
    "Approve": "승인",
    "승인 (Approve)": "승인",
    "승인": "승인",
    "Reject": "거절",
    "거절 (Reject)": "거절",
    "거절": "거절",
    "Always Proceed": "항상 진행",
    "항상 진행 (Always Proceed)": "항상 진행",
    "항상 진행": "항상 진행",
    "Ask for Review": "검토 요청",
    "검토 요청 (Ask for Review)": "검토 요청",
    "Review Changes": "변경 사항 검토",
    "변경 사항 검토 (Review Changes)": "변경 사항 검토",
    "Cancel": "취소",
    "취소 (Cancel)": "취소",
    "취소": "취소",
    "Close": "닫기",
    "닫기 (Close)": "닫기",
    "닫기": "닫기",
    "Open": "열기",
    "열기 (Open)": "열기",
    "Save": "저장",
    "저장 (Save)": "저장",
    "저장": "저장",
    "Delete": "삭제",
    "삭제 (Delete)": "삭제",
    "삭제": "삭제",
    "수정": "수정",
    "Retry": "재시도",
    "재시도 (Retry)": "재시도",
    "재시도": "재시도",
    "Clear": "초기화",
    "초기화 (Clear)": "초기화",
    "초기화": "초기화",
    "Copy": "복사",
    "복사 (Copy)": "복사",
    "복사": "복사",
    "Copied": "복사됨",
    "복사됨 (Copied)": "복사됨",
    "복사됨": "복사됨",
    "Copied!": "복사 완료!",
    "복사 완료!": "복사 완료! (Copied!)",
    "Thinking...": "생각하는 중...",
    "생각하는 중... (Thinking...)": "생각하는 중...",
    "Working...": "작업 수행 중...",
    "작업 수행 중... (Working...)": "작업 수행 중...",
    "Generating...": "생성 중...",
    "생성 중... (Generating...)": "생성 중...",
    "Searching...": "검색 중...",
    "검색 중... (Searching...)": "검색 중...",
    "Reading...": "읽는 중...",
    "읽는 중... (Reading...)": "읽는 중...",
    "Running...": "실행 중...",
    "실행 중... (Running...)": "실행 중...",
    "창크기 (Window)": "윈도우",
    "윈도우": "윈도우",
    "일반 (General)": "일반",
    "Give Feedback": "피드백 보내기",
    "Enable telemetry": "사용 데이터 수집 허용",
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.\n\nTelemetry is turned off on this device because a Workspace, enterprise, or policy-restricted account has been used here. This means Antigravity does not collect any of your prompts, content, or model responses, but will still collect general usage patterns (e.g., feature adoption, active user counts).": "이 옵션을 켜면 Antigravity가 사용 데이터를 수집해 Google이 성능과 기능을 개선하는 데 씁니다.\n\n이 기기에서는 Workspace, 기업 또는 정책 제한 계정을 쓴 적이 있어 사용 데이터 수집이 꺼져 있습니다. 따라서 Antigravity는 프롬프트, 콘텐츠, 모델 응답을 수집하지 않지만, 일반적인 사용 패턴(예: 기능 사용률, 활성 사용자 수)은 계속 수집합니다.",
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "이 옵션을 켜면 Antigravity가 사용 데이터를 수집해 Google이 성능과 기능을 개선하는 데 씁니다.",
    "Telemetry is turned off on this device because a Workspace, enterprise, or policy-restricted account has been used here.": "이 기기에서는 Workspace, 기업 또는 정책 제한 계정을 쓴 적이 있어 사용 데이터 수집이 꺼져 있습니다.",
    "Marketing emails": "마케팅 이메일",
    "Receive product updates, tips, and promotions from Google Antigravity via email.": "Google Antigravity의 제품 소식, 팁, 프로모션을 이메일로 받습니다.",
    "This setting is turned off for your account.": "이 계정에서는 이 설정이 꺼져 있습니다.",
    "Hide name and email": "이름과 이메일 숨기기",
    "Hide your name, email, and profile photo from the greeting, settings, and feedback screens.": "인사말, 설정, 피드백 화면에서 이름, 이메일, 프로필 사진을 숨깁니다.",
    "Manage": "관리",
    "Interface Layout": "화면 구성",
    "Knowledge Work": "지식 업무",
    "Simplified interface for research, writing, and everyday tasks.": "조사, 글쓰기, 일상 업무에 맞춘 간단한 화면입니다.",
    "Software Engineering": "소프트웨어 개발",
    "Full interface for coding, developer tools, and managing agents.": "코딩, 개발 도구, 에이전트 관리를 위한 전체 화면입니다.",
    "Global Permissions": "전역 권한",
    "Configure global allowed and denied resource permissions.": "모든 작업에 적용되는 리소스 허용·차단 권한을 설정합니다.",
    "Permission preset": "권한 프리셋",
    "Tool permissions": "도구 권한",
    "Network access rules": "네트워크 접근 규칙",
    "Input Box": "입력창",
    "Queued messages": "대기 메시지",
    "Send message": "메시지 전송",
    "Choose which key sends a message in the chat composer.": "채팅 입력창에서 메시지를 보낼 키를 고릅니다.",
    "Voice mode": "음성 모드",
    "Voice Mode": "음성 모드",
    "Voice": "음성",
    "The voice used in Voice mode. Powered by Gemini Live.": "음성 모드에서 쓰는 목소리입니다. Gemini Live로 동작합니다.",
    "Not set": "설정 안 됨",
    "Change": "변경",
    "Change…": "변경…",
    "Microphone": "마이크",
    "Input device for voice mode and dictation.": "음성 모드와 받아쓰기에 쓸 입력 장치입니다.",
    "System default": "시스템 기본값",
    "Volume": "음량",
    "How loud Antigravity's voice is.": "Antigravity 목소리의 크기입니다.",
    "Chat": "채팅",
    "Conversation steps": "대화 진행 표시",
    "Choose how much detail is shown during a conversation.": "대화 중 진행 과정을 얼마나 자세히 보여 줄지 고릅니다.",
    "Verbose": "자세히",
    "Contrast": "대비",
    "Strong": "강하게",
    "Font": "글꼴",
    "Font size": "글꼴 크기",
    "Seasonal touches": "시즌 장식",
    "Small holiday details through Jan 1": "1월 1일까지 표시되는 작은 연말 장식",
    "Code Preview": "코드 미리보기",
    "Manage your notification preferences.": "알림 환경설정을 관리합니다.",
    "Enable notifications for agent": "에이전트 알림 사용",
    "Show system notifications when your action is needed or the agent finishes.": "확인이 필요하거나 에이전트 작업이 끝나면 시스템 알림을 띄웁니다.",
    "Sound": "소리",
    "Enable sounds for agent": "에이전트 알림음 사용",
    "Play a sound when your action is needed or the agent finishes.": "확인이 필요하거나 에이전트 작업이 끝나면 알림음을 재생합니다.",
    "Set the volume of agent sounds.": "에이전트 알림음의 음량을 설정합니다.",
    "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "아래는 규칙, 스킬, MCP 같은 커스터마이징이 쓰는 토큰 사용량입니다. 한도를 넘으면 큰 규칙은 파일 경로 안내로 바뀌고, 큰 커스터마이징은 자동으로 제외됩니다.",
    "Other Customizations": "기타 커스터마이징",
    "Mcp Tools": "MCP 도구",
    "Configure built-in browser, link opening, and browser subagent preferences.": "내장 브라우저, 링크 열기, 브라우저 하위 에이전트를 설정합니다.",
    "Built-in Browser": "내장 브라우저",
    "Open links in": "링크 열 위치",
    "Choose where links open by default when clicked.": "링크를 클릭했을 때 기본으로 열 곳을 고릅니다.",
    "External Browser": "외부 브라우저",
    "Download location": "다운로드 위치",
    "Folder where files downloaded in the built-in browser are saved.": "내장 브라우저에서 내려받은 파일을 저장할 폴더입니다.",
    "Browsing history": "방문 기록",
    "Clear visited URLs and autocomplete suggestions from the built-in browser.": "내장 브라우저의 방문 주소와 자동 완성 제안을 지웁니다.",
    "Browser Subagent": "브라우저 하위 에이전트",
    "Browser actuation rules": "브라우저 조작 규칙",
    "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.": "브라우저 하위 에이전트가 접근할 수 있는 URL과 막을 URL을 설정합니다. 내장 브라우저에서 실행되므로 브라우저를 따로 설치하지 않아도 됩니다.",
    "Prevent sleep": "절전 모드 방지",
    "Keep in menu bar": "메뉴 표시줄에 유지",
    "Notification settings": "알림 설정",
    "Windows Subsystem for Linux": "Linux용 Windows 하위 시스템",
    "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.": "Linux 환경에서 앱을 실행합니다. 연결하면 선택한 WSL 배포판에서 앱이 다시 시작됩니다.",
    "Connect": "연결",
    "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:": "문제를 자세히 설명해 주세요. 구체적으로 적어 주실수록 더 빨리 처리할 수 있습니다. 다음 정보를 적어 주시면 도움이 됩니다:",
    "Visit": "법적 사유로 콘텐츠 변경이 필요하면",
    "Legal Help": "법률 지원",
    "to ask for content changes for legal reasons.": "페이지를 방문하세요.",
    "Describe the bug you encountered...": "발생한 버그를 설명해 주세요...",
    "Please list the steps to reproduce the issue": "문제를 재현하는 단계를 적어 주세요",
    "Search settings": "설정 검색",
    "Search shortcuts...": "단축키 검색...",
    "Close Tab": "탭 닫기",
    "Automations": "자동화",
    "New Tab": "새 탭",
    "Reopen Closed Tab": "닫은 탭 다시 열기",
    "Move Conversation Up": "대화 위로 이동",
    "Move Conversation Down": "대화 아래로 이동",
    "Previous Side Panel Tab": "이전 사이드 패널 탭",
    "Next Side Panel Tab": "다음 사이드 패널 탭",
    "Search Settings": "설정 검색",
    "Submit Prompt (Alternate to Enter)": "프롬프트 전송 (Enter 대체 키)",
    "Enter always submits. This adds a second shortcut.": "Enter는 항상 전송합니다. 여기서는 두 번째 단축키를 추가합니다.",
    "Jump to Previous Prompt": "이전 프롬프트로 이동",
    "Jump to Next Prompt": "다음 프롬프트로 이동",
    "Cancel Generation": "생성 취소",
    "Toggle Project Selector": "프로젝트 선택창 전환",
    "Toggle Environment Selector": "실행 환경 선택창 전환",
    "Mute Voice Mic": "음성 마이크 끄기",
    "Mute Voice Speaker": "음성 스피커 끄기",
    "Find in Conversation": "대화에서 찾기",
    "Comment on Selection": "선택 영역에 댓글 달기",
    "Side Question Selection": "선택 영역으로 따로 질문하기",
    "Split Conversation Horizontally": "대화 가로 분할",
    "Split Conversation Vertically": "대화 세로 분할",
    "Pin / Unpin Conversation": "대화 고정/고정 해제",
    "Archive This Conversation": "이 대화 보관",
    "Toggle Side Panel": "사이드 패널 전환",
    "Toggle Maximize Side Panel": "사이드 패널 최대화 전환",
    "Toggle Overview Panel": "개요 패널 전환",
    "Split Terminal": "터미널 분할",
    "New Terminal Tab": "새 터미널 탭",
    "Terminal: Add to Chat": "터미널: 대화에 추가",
    "Terminal: Select All": "터미널: 모두 선택",
    "Upgrade to AI Ultra": "AI Ultra로 업그레이드",
    "Enable AI credit overages": "한도 초과 시 AI 크레딧 사용",
    "Orchestrator Settings": "오케스트레이터 설정",
    "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.": "오케스트레이터가 쓸 모델을 고릅니다. 크고 똑똑한 오케스트레이터 모델에 빠르고 저렴한 실행 모델을 함께 쓰면 적은 토큰으로 높은 품질을 얻을 수 있습니다.",
    "Orchestrator Model": "오케스트레이터 모델",
    "Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.": "작업을 계획하고, 설계를 결정하고, 결과를 검토합니다. 최상위 모델을 고르세요. 모델 메뉴의 오케스트레이터 항목에서 대화마다 따로 고를 수도 있습니다.",
    "Executor Model": "실행 모델",
    "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.": "검색, 수정, 빌드, 테스트로 계획을 실행합니다. 빠르고 저렴한 모델을 고르세요.",
    "Model Quota": "모델 할당량",
    "Developer": "개발자",
    "Developer-only tools. These settings do not affect other users.": "개발자 전용 도구입니다. 이 설정은 다른 사용자에게 영향을 주지 않습니다.",
    "Voice engine": "음성 엔진",
    "Whatever the voice-engine-addr flag serves you.": "voice-engine-addr 플래그가 지정한 엔진을 씁니다.",
    "Unread": "읽지 않음",
    "This Computer": "이 컴퓨터",
    "No Project": "프로젝트 없음",
    "Ask anything, @ to mention, / for actions": "무엇이든 물어보세요 (@: 멘션, /: 명령어)",
    "Environment": "실행 환경",
    "Remote Agents Data": "원격 에이전트 데이터",
    "Delete all Remote Agents data": "원격 에이전트 데이터를 모두 삭제합니다",
    "Delete All Data": "모든 데이터 삭제",
    "Permissions": "권한",
    "Configure what the agent can do in local and remote conversations.": "로컬 대화와 원격 대화에서 에이전트가 할 수 있는 작업을 설정합니다.",
    "This computer": "이 컴퓨터",
    "Remote": "원격",
    "Controls permissions for remote conversations.": "원격 대화의 권한을 설정합니다.",
    "Turbo": "터보",
    "Advanced": "고급",
    "Build With Google plugins": "Build With Google 플러그인",
    "Browsing data": "인터넷 사용 기록 데이터",
    "Clear history, cookies and site data from the built-in browser, or manage cookies for each site.": "내장 브라우저의 방문 기록, 쿠키, 사이트 데이터를 지우거나 사이트별 쿠키를 관리합니다.",
    "Keyboard Shortcut": "단축키",
    "Keyboard Shortcuts": "단축키",
    "Keyboard Shortcuts...": "단축키...",
    "Keyboard shortcut": "단축키",
    "Shortcut": "단축키",
    "Environments": "실행 환경",
    "Preferences": "환경설정",
    "Preferences...": "환경설정...",
    "Preference": "환경설정",
    "AGENT": "에이전트",
    "Agent": "에이전트",
    "AGENTS": "에이전트",
    "Agents": "에이전트",
    "Configure your interface layout, chat input, application behavior, and workspace defaults.": "화면 구성, 채팅 입력, 앱 동작 및 워크스페이스 기본값을 설정합니다.",
    "Automatic check for updates": "업데이트 자동 확인",
    "Main Agent": "메인 에이전트",
    "Main agent": "메인 에이전트",
    "Dismiss": "닫기",
    "Dismiss all": "모두 닫기",
    "Dismiss All": "모두 닫기",
    "Introducing Gemini Helium": "Gemini Helium 소개",
    "The next evolution of Gemini models for efficient, fast tasks.": "효율적이고 빠른 작업을 위한 차세대 Gemini 모델입니다.",
    "What should we build today?": "오늘은 무엇을 만들어 볼까요?",
    "Hey, what should we build today?": "안녕하세요, 오늘은 무엇을 만들어 볼까요?",
    "Hey there, what should we build today?": "안녕하세요, 오늘은 무엇을 만들어 볼까요?",
    ", what should we build today?": "님, 오늘은 무엇을 만들어 볼까요?",
    "What can I help you with today?": "오늘은 어떤 작업을 도와드릴까요?",
    "What can I help with today?": "오늘은 어떤 작업을 도와드릴까요?",
    "What would you like to build today?": "오늘은 무엇을 만들어 볼까요?",
    "What are we building today?": "오늘은 무엇을 만들어 볼까요?",
    "Configure voice mode and speech dictation preferences.": "음성 모드와 음성 받아쓰기를 설정합니다.",
    "Configure model selection, orchestrator routing, and API keys.": "모델 선택, 오케스트레이터 라우팅 및 API 키를 설정합니다.",
    "API Keys": "API 키",
    "API Key": "API 키",
    "Add your Google AI Studio key to use Gemini models at API pricing for chats on this computer.": "이 컴퓨터의 채팅에서 Gemini 모델을 API 요금으로 사용하려면 Google AI Studio 키를 추가하세요.",
    "Manage your plan, model quota, and credits.": "플랜, 모델 할당량 및 크레딧을 관리합니다.",
    "You are subscribed to the best Google AI plan.": "최상위 Google AI 플랜을 구독 중입니다.",
    "Control what the agent can access and run without asking for approval.": "에이전트가 승인 요청 없이 접근하고 실행할 수 있는 항목을 제어합니다.",
    "Cookies by Site": "사이트별 쿠키",
    "Cookies by site": "사이트별 쿠키",
    "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by Browsing data → Clear.": "내장 브라우저가 사이트별로 저장하는 쿠키입니다. 사이트의 쿠키를 삭제하면 보통 해당 사이트에서 로그아웃됩니다. 기타 사이트 데이터(로컬 스토리지, IndexedDB, 캐시)는 인터넷 사용 기록 데이터 → 지우기에서만 삭제됩니다.",
    "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by": "내장 브라우저가 사이트별로 저장하는 쿠키입니다. 사이트의 쿠키를 삭제하면 보통 해당 사이트에서 로그아웃됩니다. 기타 사이트 데이터(로컬 스토리지, IndexedDB, 캐시)는 다음 경로에서만 삭제됩니다:",
    "Browsing data → Clear": "인터넷 사용 기록 데이터 → 지우기",
    "No sites have cookies in the built-in browser.": "내장 브라우저에 쿠키가 저장된 사이트가 없습니다.",
    "Clear Browsing Data?": "인터넷 사용 기록 데이터를 지우시겠습니까?",
    "Clear Browsing Data": "인터넷 사용 기록 데이터 지우기",
    "Choose what to clear from the built-in browser. It can't be undone.": "내장 브라우저에서 삭제할 항목을 선택하세요. 이 작업은 되돌릴 수 없습니다.",
    "Visited URLs and autocomplete suggestions.": "방문한 URL 및 자동 완성 추천 항목입니다.",
    "Cookies and other site data": "쿠키 및 기타 사이트 데이터",
    "Cookies, site storage and cache. Signs you out of all sites in the built-in browser and reloads its open tabs.": "쿠키, 사이트 저장소 및 캐시입니다. 내장 브라우저의 모든 사이트에서 로그아웃되며 열려 있는 탭이 새로고침됩니다.",
    "Browser Actuation Permissions": "브라우저 조작 권한",
    "Execute URLs": "URL 실행",
    "Allow/deny agent browser actuation access to specific URLs.": "특정 URL에 대한 에이전트의 브라우저 조작 접근을 허용하거나 차단합니다.",
    "Download files": "파일 다운로드",
    "Download Files": "파일 다운로드",
    "Allow/deny agent browser file downloads from specific sites.": "특정 사이트에서 에이전트가 브라우저로 파일을 다운로드하도록 허용하거나 차단합니다.",
    "Add": "추가",
    "Configure remote control, network secrets, environment variables, and runtime settings for your local and remote environments.": "로컬 및 원격 환경의 원격 제어, 네트워크 시크릿, 환경 변수 및 런타임 설정을 구성합니다.",
    "Network secrets": "네트워크 시크릿",
    "Network Secrets": "네트워크 시크릿",
    "Never exposed inside your environment. Injected by the proxy only on requests to allowed hosts.": "실행 환경 내부에는 절대 노출되지 않으며, 허용된 호스트로의 요청에만 프록시가 주입합니다.",
    "No global network secrets saved yet.": "저장된 전역 네트워크 시크릿이 아직 없습니다.",
    "Environment variables": "환경 변수",
    "Environment Variables": "환경 변수",
    "Available directly inside your environment. Code running in the environment can read these values.": "실행 환경 내부에서 바로 사용할 수 있습니다. 환경에서 실행되는 코드가 이 값을 읽을 수 있습니다.",
    "No global environment variables saved yet.": "저장된 전역 환경 변수가 아직 없습니다.",
    "Add Network Secret": "네트워크 시크릿 추가",
    "Never exposed inside your environment. The proxy injects this secret only on requests to allowed hosts.": "실행 환경 내부에는 절대 노출되지 않습니다. 프록시가 허용된 호스트로의 요청에만 이 시크릿을 주입합니다.",
    "Paste a single KEY=VALUE line or fill fields below": "KEY=VALUE 한 줄을 붙여넣거나 아래 항목을 입력하세요",
    "Name": "이름",
    "Secret value": "시크릿 값",
    "Allowed hosts": "허용된 호스트",
    "At least one host is required (comma-separated). Leaving this empty does not allow all hosts.": "최소 1개 이상의 호스트가 필요합니다(쉼표로 구분). 비워 두어도 모든 호스트가 허용되지는 않습니다.",
    "Auth format": "인증 형식",
    "Placeholder env var": "플레이스홀더 환경 변수",
    "Your environment gets a fake placeholder value under this name. The proxy swaps in the real secret only on requests to allowed hosts.": "실행 환경에는 이 이름으로 가짜 플레이스홀더 값이 전달됩니다. 프록시가 허용된 호스트로의 요청에만 실제 시크릿으로 바꿔 넣습니다.",
    "Add Environment Variable": "환경 변수 추가",
    "Code in the environment can read this value directly. Use Network Secrets for API keys instead.": "환경에서 실행되는 코드가 이 값을 직접 읽을 수 있습니다. API 키에는 대신 네트워크 시크릿을 사용하세요.",
    "Key": "키",
    "Value": "값",
    "Save Variable": "변수 저장",
    "Save Environment Variable": "환경 변수 저장",
    "Save Secret": "시크릿 저장",
    "Save Network Secret": "네트워크 시크릿 저장",
    "Enter value (hidden after saving; multiline supported)": "값 입력 (저장 후 숨겨짐, 여러 줄 입력 가능)",
    "Local Windows environment": "로컬 Windows 환경",
    "The app is currently connected to a WSL distro. Reopening locally relaunches it directly on Windows.": "앱이 현재 WSL 배포판에 연결되어 있습니다. 로컬에서 다시 열면 Windows에서 직접 다시 시작됩니다.",
    "Local Windows Environment": "로컬 Windows 환경",
    "Reopen Locally": "로컬에서 다시 열기",
    "Reopen locally": "로컬에서 다시 열기",
    "Connect to WSL": "WSL에 연결",
    "connect": "연결",
    "Disconnect": "연결 해제",
    "disconnect": "연결 해제",
    "connected": "연결됨",
    "Connected": "연결됨",
    "disconnected": "연결 해제됨",
    "Disconnected": "연결 해제됨",
    "connecting": "연결 중",
    "Connecting": "연결 중",
    "Connecting...": "연결 중...",
    "Add Secret": "시크릿 추가",
    "Add secret": "시크릿 추가",
    "Add variable": "변수 추가",
    "Add Variable": "변수 추가",
    "Settings for conversations outside of projects.": "프로젝트 외부에서 진행되는 대화의 설정입니다.",
    "Customization token budget exceeded. Large customizations are excluded from context.": "커스터마이징 토큰 한도를 초과했습니다. 용량이 큰 커스터마이징 항목은 컨텍스트에서 제외됩니다.",
    "Needs review": "검토 필요",
    "Guide and live docs workflow for Google Antigravity (AGY, `agy` CLI, App, IDE, extensions, Python SDK). Activate for questions on Antigravity features, models, sign-in, plans, Google Workspace, Gemini for business (Team Standard and Team Premium), pay-as-you-go (PAYG), pricing, billing, quotas, AI credits, upgrades, releases, or customizations—including short names (\"Neon\", \"Carbon\", \"Hydrogen\", \"Orchestrator\") when asking about models or plans, not unrelated products like Neon Postgres.": "Google Antigravity(AGY, `agy` CLI, 앱, IDE, 확장 프로그램, Python SDK) 가이드 및 실시간 문서 워크플로입니다. Antigravity 기능, 모델, 로그인, 플랜, Google Workspace, 비즈니스용 Gemini, 종량제(PAYG), 요금·결제, 할당량, AI 크레딧, 업그레이드, 릴리스, 커스터마이징 관련 질문에 사용합니다.",
    "Interactive guide to design, create, verify, and troubleshoot scheduled background automations. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\") or diagnose why an existing scheduled automation missed or failed to deliver. Also triggered by the /automation slash command.": "예약된 백그라운드 자동화를 설계·생성·검증하고 문제를 해결하는 대화형 가이드입니다. 정기 예약 작업을 만들거나 기존 자동화 실행 실패를 진단할 때 사용하며, /automation 명령어로도 실행됩니다.",
    "Manage local Antigravity conversations programmatically over HTTP+JSON: create a new conversation (with an optional initial prompt), list conversations, read conversation metadata and run state, rename, archive, pin, star, tag, or group conversations, and delete conversations. Use when the user asks to list, rename, pin, star, archive, delete, or start conversations, including the current one, or when a script, plugin, or automation needs to manage conversations outside of subagent tool calls.": "HTTP+JSON으로 로컬 Antigravity 대화를 프로그래밍 방식으로 관리합니다. 대화 생성, 목록 조회, 메타데이터·실행 상태 확인, 이름 변경, 보관, 고정, 즐겨찾기, 태그·그룹 지정 및 삭제를 지원합니다.",
    "Produces and verifies spreadsheets (.xlsx), documents (.docx), slide decks (.pptx), and PDFs (.pdf). Use when creating, editing, or filling .xlsx, .docx, .pptx, or .pdf files. Don't use for plain Markdown, source code, JSON/CSV/YAML data files, or interactive HTML widgets.": "스프레드시트(.xlsx), 문서(.docx), 프레젠테이션(.pptx), PDF(.pdf) 파일을 생성하고 검증합니다. 일반 마크다운, 소스 코드, 데이터 파일이나 HTML 위젯에는 사용하지 않습니다.",
    "Migrates the user's MCP servers, skills, slash commands, subagents, and instruction files from other coding agents (Claude Code, Codex, Cursor, Gemini CLI) into one new Antigravity plugin. Use when the user wants to bring over, import, or migrate their setup or config from another agent or tool. Don't use for installing Marketplace plugins or authoring a new plugin from scratch (use the plugin skill).": "다른 코딩 에이전트(Claude Code, Codex, Cursor, Gemini CLI)의 MCP 서버, 스킬, 슬래시 명령어, 서브에이전트, 지침 파일을 하나의 새 Antigravity 플러그인으로 이전합니다.",
    "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill for those.": "스킬, 에이전트, 규칙, MCP 서버, 훅을 하나의 단위로 묶어 설치·관리하는 플러그인의 생성 및 관리 가이드입니다. 플러그인 설치·제거·활성화·비활성화 및 제작에 사용하며, /plugin 명령어로도 실행됩니다.",
    "(Preview & Quota Heavy) Run a swarm: several agents working in parallel on one task, each in its own conversation, collaborating through a shared message board. Use when the work splits into pieces that can be done at the same time, or when a second pair of eyes should check the first pair's work.": "(미리보기·할당량 집중 사용) 여러 에이전트가 각자의 대화에서 병렬로 작업하며 공유 메시지 보드로 협업하는 스웜(Swarm)을 실행합니다. 작업을 동시에 나누어 처리하거나 교차 검증이 필요할 때 사용합니다.",
    "ONLY for the native-swarm worker whose brief says it is the monitor. On a timer, it checks whether the whole swarm has stalled and calls on the one member who can unstick it. Coordinators and other workers: do not load this.": "네이티브 스웜에서 모니터 역할을 맡은 워커 전용 스킬입니다. 타이머를 통해 스웜 전체가 멈췄는지 점검하고 해결할 수 있는 담당 에이전트를 호출합니다.",
    "ONLY for the coordinator of an active /swarm session. What the coordinator writes so the Swarm UI's Overview can show the swarm's goal, its groups of work and a screenshot timeline; load it before you brief and add the first workers. Outside /swarm, do not load this.": "활성 /swarm 세션의 코디네이터 전용 스킬입니다. Swarm UI 개요 화면에 목표, 작업 그룹, 스크린샷 타임라인을 표시하기 위해 첫 워커를 추가하기 전에 불러옵니다.",
    "Unlock the power of agent swarms.": "에이전트 스웜(Swarm) 기능을 활성화합니다.",
    "Create, customize, and package UI theme plugins (color palettes, syntax highlighting, and optional Home and Chat wallpapers). Use when the user types /theme or asks to create, make, customize, change, tune, or fix a UI theme, restyle how the app looks, pick custom colors, or add a Home or Chat wallpaper. Don't use for general plugin lifecycle (use plugin) or styling standalone web apps.": "색상 팔레트, 구문 강조, 홈·채팅 배경화면을 포함한 UI 테마 플러그인을 만들고 커스터마이징·패키징합니다. /theme 명령어나 앱 테마 변경 요청 시 사용합니다.",
    "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy.": "현재 작업과 관련된 UI 플러그인 패널을 찾아 채팅창에 원클릭 바로가기 버튼을 표시하여 사이드 패널을 쉽게 열거나 닫을 수 있게 합니다.",
    "From settings": "설정 기본값",
    "Run commands in sandbox; ask before sensitive operations.": "샌드박스에서 명령을 실행하고, 민감한 작업 전에는 확인을 요청합니다.",
    "Auto": "자동",
    "Automatically decide if commands run.": "명령 실행 여부를 자동으로 판단합니다.",
    "Run all commands without restrictions.": "제한 없이 모든 명령을 실행합니다.",
    "Build me a web app": "웹 앱 만들어 보기",
    "Add a Gemini feature to my app": "내 앱에 Gemini 기능 추가하기",
    "Bring over my setup from other Agentic Developer Tools": "다른 에이전트 개발 도구에서 설정 가져오기",
    "Weekly limit": "주간 한도",
    "Weekly Limit": "주간 한도",
    "5h limit": "5시간 한도",
    "5-hour limit": "5시간 한도",
    "5-Hour Limit": "5시간 한도",
    "Thinking effort": "사고 수준",
    "Low": "낮음",
    "Medium": "보통",
    "High": "높음",
    "New": "신규",
    "Where should we pick up?": "어디서부터 이어서 할까요?",
    "Select Model": "모델 선택",
    "Select model": "모델 선택",
    "Open Folder": "폴더 열기",
    "Clone Repository": "저장소 복제",
    "Workspaces": "워크스페이스",
    "Show More...": "더 보기...",
    "Google Extensions": "Google 확장 프로그램",
    "Download": "다운로드",
    "Tab Settings": "탭 설정",
    "Show All": "모두 보기",
    "Show all": "모두 보기",
    "What's next?": "다음에는 무엇을 해볼까요?",
    "No automations yet": "아직 자동화가 없습니다",
    "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.": "어제의 변경 사항을 아침마다 요약하는 것처럼 일정에 따라 프롬프트를 실행할 수 있습니다. 실행 기록이 여기에 표시됩니다.",
    "Remote Conversations": "원격 대화",
    "Remote Control Instances": "원격 제어 인스턴스",
    "No instances yet.": "아직 인스턴스가 없습니다.",
    "No instances yet": "아직 인스턴스가 없습니다",
    "Get started": "시작하기",
    "Get Started": "시작하기",
    "Download Desktop App": "데스크톱 앱 다운로드",
    "Added plugins are available in new conversations and sync with Antigravity app.": "추가된 플러그인은 새 대화에서 사용할 수 있으며 Antigravity 앱과 동기화됩니다.",
    "Search plugins": "플러그인 검색",
    "Search plugins...": "플러그인 검색...",
    "Featured": "추천",
    "Installed": "설치됨",
    "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.": "Docs, Sheets, Slides, Drive, Calendar, Gmail 등 Google Workspace에 연결합니다.",
    "Build with Google": "Google과 함께 개발하기",
    "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.": "Android, Chrome, Gemini, Google Cloud 등 Google 개발자 플랫폼을 기반으로 개발합니다.",
    "Design, Creative & Media": "디자인 · 크리에이티브 · 미디어",
    "Design, creative, and media tools.": "디자인, 크리에이티브 및 미디어 도구입니다.",
    "Science": "과학 연구",
    "Agent skills, databases, and interactive viewers for scientific research.": "과학 연구를 위한 에이전트 스킬, 데이터베이스 및 인터랙티브 뷰어입니다.",
    "Productivity & Project Management": "생산성 및 프로젝트 관리",
    "Plan work, track issues, sign documents, and manage your notes and files.": "작업을 계획하고 이슈를 추적하며 문서 서명, 메모 및 파일을 관리합니다.",
    "Cloud Hosting & Deployment": "클라우드 호스팅 및 배포",
    "Deploy and host your apps, sites, and their backends.": "앱, 사이트 및 백엔드를 배포하고 호스팅합니다.",
    "Developer Tools": "개발자 도구",
    "APIs, services, and tools to build, test, secure, and run your apps.": "앱을 개발, 테스트, 보안 강화 및 실행하기 위한 API, 서비스 및 도구입니다.",
    "Business": "비즈니스",
    "Payments, CRM, accounting, data, identity, customer support, marketing, and workflow automation.": "결제, CRM, 회계, 데이터, 인증, 고객 지원, 마케팅 및 워크플로 자동화 도구입니다.",
    "More Plugins": "더 많은 플러그인",
    "Explore other marketplace plugins": "다른 마켓플레이스 플러그인 살펴보기",
    "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here: https://policies.google.com/privacy": "Google은 서드파티 개발자 도구의 가용성이나 기능을 제어하지 않습니다. Antigravity 인스턴스에 연결된 서드파티 개발자 도구의 데이터는 Google과 공유될 수 있으며, Google은 Google 개인정보처리방침(https://policies.google.com/privacy)에 따라 해당 데이터를 보호합니다.",
    "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here:": "Google은 서드파티 개발자 도구의 가용성이나 기능을 제어하지 않습니다. Antigravity 인스턴스에 연결된 서드파티 개발자 도구의 데이터는 Google과 공유될 수 있으며, Google은 다음 Google 개인정보처리방침에 따라 해당 데이터를 보호합니다:",
    "Read, create, and edit Google Docs documents": "Google Docs 문서를 읽고 생성하며 편집합니다.",
    "Read, create, and edit Google Sheets spreadsheets": "Google Sheets 스프레드시트를 읽고 생성하며 편집합니다.",
    "Read, create, and edit Google Slides presentations": "Google Slides 프레젠테이션을 읽고 생성하며 편집합니다.",
    "Read, search, and manage files in Google Drive": "Google Drive의 파일을 읽고 검색하며 관리합니다.",
    "Read, create, and manage Google Calendar events": "Google Calendar 일정을 읽고 생성하며 관리합니다.",
    "Search, read, draft, and send emails in Gmail": "Gmail에서 이메일을 검색·읽기·임시저장 및 전송합니다.",
    "Build applications and shell workflows with the Gemini Interactions API, Decisions API, Live API, Embeddings and File Search RAG, Genie 4 interactive worlds, and Gemini API CLI, including text, image, video, speech, and music generation, managed agents, and real-time multimodal streaming.": "Gemini Interactions API, Decisions API, Live API, 임베딩·File Search RAG, Genie 4 인터랙티브 월드, Gemini API CLI로 텍스트·이미지·영상·음성·음악 생성과 실시간 멀티모달 스트리밍 앱 및 워크플로를 구축합니다.",
    "Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer": "Chrome DevTools와 Puppeteer를 사용해 Chrome에서 안정적인 자동화, 심층 디버깅 및 성능 분석을 수행합니다.",
    "Core tools and knowledge required to develop for Android.": "Android 개발에 필요한 핵심 도구와 가이드를 제공합니다.",
    "Prototype, build & run modern apps that users love with Firebase's backend, AI, and operational infrastructure.": "Firebase의 백엔드, AI 및 운영 인프라로 최신 앱을 빠르게 프로토타이핑하고 구축·운영합니다.",
    "Using the Google Antigravity Python SDK to build AI agents": "Google Antigravity Python SDK를 사용해 AI 에이전트를 구축합니다.",
    "Keep your coding agent up to date with the latest web best practices.": "코딩 에이전트가 최신 웹 개발 모범 사례를 유지하도록 지원합니다.",
    "Build, deploy, and operate on Google Cloud from your coding agent: get a no-cost project (if eligible) and ship a full-stack web app using Cloud Run and Firebase, or work safely in an existing Google Cloud codebase with gcloud, authentication, and grounded Google Cloud documentation.": "코딩 에이전트에서 Google Cloud 앱을 구축·배포·운영합니다. 자격 충족 시 무료 프로젝트로 Cloud Run·Firebase 풀스택 웹앱을 배포하거나 기존 Google Cloud 코드베이스에서 gcloud·인증·공식 문서를 활용해 안전하게 작업합니다.",
    "Disable": "비활성화",
    "Enable": "활성화",
    "Remove": "제거",
    "Install": "설치",
    "Uninstall": "제거",
    "Most popular first": "인기순",
    "Alphabetical": "이름순",
    "Newest first": "최신순",
    "Recently added": "최근 추가순",
    "Category": "카테고리",
    "Categories": "카테고리",
    "All categories": "전체 카테고리",
    "All Categories": "전체 카테고리",
    "Project": "프로젝트",
    "Title": "제목",
    "Trigger": "트리거",
    "Instructions": "지침",
    "Runs even when your computer is off. Schedules only.": "컴퓨터가 꺼져 있어도 실행됩니다. 예약 일정만 지원합니다.",
    "Required to create: title, trigger, instructions": "생성에 필요한 항목: 제목, 트리거, 지침",
    "Scheduled": "예약 실행",
    "Manual": "수동 실행",
    "Create": "생성",
    "Connect your first instance": "첫 번째 인스턴스 연결",
    "Run Antigravity on your machine and drive it from here.": "내 컴퓨터에서 Antigravity를 실행하고 이곳에서 원격으로 제어하세요.",
    "Open Antigravity and sign in with this Google Account.": "Antigravity를 열고 이 Google 계정으로 로그인하세요.",
    "and sign in with this Google Account.": "— 이 Google 계정으로 로그인하세요.",
    "In Settings › Environments, turn on Remote Control.": "설정 › 실행 환경에서 원격 제어를 켜세요.",
    "In Settings › Environments, turn on": "설정 › 실행 환경에서 다음을 켜세요:",
    "Settings › Environments": "설정 › 실행 환경",
    ", turn on": "에서 다음을 켜세요:",
    "Leave it running. The instance will appear here within a minute.": "앱을 켜 두세요. 1분 안에 인스턴스가 여기에 표시됩니다.",
    "View the docs": "문서 보기",
    "Using the CLI?": "CLI를 사용 중이신가요?",
    "· Using the CLI?": "· CLI를 사용 중이신가요?",
    "CLI guide": "CLI 가이드",
    "Select Resource(s)": "리소스 선택",
    "Add Resource": "리소스 추가",
    "Uploaded files and connected resources are mounted in your cloud environment.": "업로드된 파일과 연결된 리소스는 클라우드 환경에 마운트됩니다.",
    "Skip": "건너뛰기",
    "Group By": "그룹 기준",
    "Sort Conversations": "대화 정렬",
    "Sort Projects": "프로젝트 정렬",
    "Filter": "필터",
    "Auto Pin": "자동 고정",
    "Archived Only": "보관된 항목만",
    "Mark All as Read": "모두 읽음으로 표시",
    "Status": "상태",
    "None": "없음",
    "Last Updated": "최근 업데이트순",
    "Last Prompt": "최근 질문순",
    "Custom Order": "사용자 지정 순서",
    "Last 7 days": "최근 7일",
    "Rename": "이름 변경",
    "Pin": "고정",
    "Unpin": "고정 해제",
    "Mark Unread": "읽지 않음으로 표시",
    "Mark Read": "읽음으로 표시",
    "Move to Group": "그룹으로 이동",
    "Move to Project": "프로젝트로 이동",
    "Open in New Tab": "새 탭에서 열기",
    "Fork": "대화 분기",
    "Split": "화면 분할",
    "Archive": "보관",
    "Unarchive": "보관 해제",
    "New Group": "새 그룹",
    "New Project...": "새 프로젝트...",
    "Conversation Name": "대화 이름",
    "Conversation ID": "대화 ID",
    "Project Name": "프로젝트 이름",
    "Fork in New Sandbox": "새 샌드박스에서 분기",
    "Split Right": "오른쪽으로 분할",
    "Split Down": "아래로 분할",
    "Display Options": "표시 옵션",
    "Display options": "표시 옵션",
    "Create New Project": "새 프로젝트 생성",
    "Create new project": "새 프로젝트 생성",
    "Archive Conversations": "대화 보관",
    "Archive Conversation": "대화 보관",
    "Unarchive Conversations": "대화 보관 해제",
    "Unarchive Conversation": "대화 보관 해제",
    "Search Conversations": "대화 검색",
    "Search conversations": "대화 검색",
    "Search Conversations...": "대화 검색...",
    "Search conversations...": "대화 검색...",
    "No projects found": "프로젝트를 찾을 수 없습니다",
    "No projects found.": "프로젝트를 찾을 수 없습니다.",
    "No conversations found": "대화를 찾을 수 없습니다",
    "No conversations found.": "대화를 찾을 수 없습니다.",
    "No results found": "검색 결과가 없습니다",
    "No results found.": "검색 결과가 없습니다.",
    "Add Context": "컨텍스트 추가",
    "Add context": "컨텍스트 추가",
    "Extra High": "매우 높음",
    "Extra high": "매우 높음",
    "Remote Permissions": "원격 권한",
    "Remote permissions": "원격 권한",
    "Record Audio": "음성 녹음",
    "Record audio": "음성 녹음",
    "Stop Recording": "녹음 중지",
    "Stop recording": "녹음 중지",
    "Start Voice Mode": "음성 모드 시작",
    "Start voice mode": "음성 모드 시작",
    "End Voice Mode": "음성 모드 종료",
    "Stop Voice Mode": "음성 모드 종료",
    "Google Account": "Google 계정",
    "Manage your Google Account": "Google 계정 관리",
    "Switch account": "계정 전환",
    "Switch Account": "계정 전환",
    "Sign out": "로그아웃",
    "Send feedback": "피드백 보내기",
    "Send Feedback": "피드백 보내기",
    "Toggle Right Panel": "오른쪽 패널 전환",
    "Toggle right panel": "오른쪽 패널 전환",
    "Toggle Side Panel (Ctrl+Alt+B)": "사이드 패널 전환",
    "What's the issue?": "어떤 문제가 발생했나요?",
    "Tell us more": "자세히 알려주세요",
    "We may email you for more information or updates": "추가 정보 확인이나 업데이트 안내를 위해 이메일을 보낼 수 있습니다",
    "description": "설명",
    "A diagnostics file will be attached with page logs. To include agent details, open the conversation before sending feedback.": "페이지 로그가 포함된 진단 파일이 첨부됩니다. 에이전트 세부 정보를 포함하려면 피드백을 보내기 전에 해당 대화를 여세요.",
    "Choose Antigravity's Voice": "Antigravity 음성 선택",
    "Powered by Gemini Live · You can change this in Settings later.": "Gemini Live 제공 · 나중에 설정에서 변경할 수 있습니다.",
    "Powered by Gemini Live · You can change this in": "Gemini Live 제공 · 나중에",
    "later.": "에서 변경할 수 있습니다.",
    "Clear and friendly": "맑고 친근한 목소리",
    "Confident and clear": "자신감 있고 또렷한 목소리",
    "Warm and engaging": "따뜻하고 생동감 있는 목소리",
    "Warm and approachable": "따뜻하고 편안한 목소리",
    "Deep and velvety": "깊고 부드러운 목소리",
    "Bright and expressive": "밝고 표현력이 풍부한 목소리",
    "Calm and steady": "차분하고 안정적인 목소리",
    "Smooth and natural": "부드럽고 자연스러운 목소리",
    "Voice dictation error": "음성 받아쓰기 오류",
    "Permission was denied. Allow microphone access in your browser or system settings and try again.": "권한이 거부되었습니다. 브라우저 또는 시스템 설정에서 마이크 접근을 허용한 뒤 다시 시도하세요.",
    "Chat Layout": "채팅 레이아웃",
    "Conversation width": "대화창 너비",
    "Markdown artifact width": "마크다운 아티팩트 너비",
    "Configure the default width of markdown artifacts.": "마크다운 아티팩트의 기본 너비를 설정합니다.",
    "Side Panel": "사이드 패널",
    "Floating chat input": "플로팅 채팅 입력창",
    "Show a floating input bar at the bottom when the side panel is maximized.": "사이드 패널을 최대화했을 때 하단에 플로팅 입력창을 표시합니다.",
    "Accessibility": "접근성",
    "Custom context menus": "사용자 지정 컨텍스트 메뉴",
    "Replace the default browser right-click menu with quick actions.": "기본 브라우저 우클릭 메뉴를 빠른 작업 메뉴로 대체합니다.",
    "Screen reader mode": "스크린 리더 모드",
    "Optimize the interface and terminal output for screen readers.": "인터페이스와 터미널 출력을 스크린 리더에 맞게 최적화합니다.",
    "Configure model selection and orchestrator routing.": "모델 선택 및 오케스트레이터 라우팅을 설정합니다.",
    "Download Antigravity": "Antigravity 다운로드",
    "Refresh": "새로고침",
    "Refreshing...": "새로고침 중...",
    "Google Workspace": "Google 워크스페이스",
    "See more": "더 보기",
    "See less": "접기",
    "Show less": "접기"
};
  const BILINGUAL_EXACT = {
    "File": "파일 (File)",
    "파일": "파일 (File)",
    "Edit": "편집 (Edit)",
    "편집": "편집 (Edit)",
    "View": "보기 (View)",
    "보기": "보기 (View)",
    "Window": "윈도우 (Window)",
    "창크기": "윈도우 (Window)",
    "Help": "도움말 (Help)",
    "도움말": "도움말 (Help)",
    "New Window": "새 창 (New Window)",
    "새 창": "새 창 (New Window)",
    "Zoom In": "확대 (Zoom In)",
    "Zoom in": "확대 (Zoom In)",
    "확대": "확대 (Zoom In)",
    "Zoom Out": "축소 (Zoom Out)",
    "Zoom out": "축소 (Zoom Out)",
    "축소": "축소 (Zoom Out)",
    "Reset Zoom": "원래 크기로 (Reset Zoom)",
    "Reset zoom": "원래 크기로 (Reset Zoom)",
    "원래 크기로": "원래 크기로 (Reset Zoom)",
    "Actual Size": "실제 크기 (Actual Size)",
    "Actual size": "실제 크기 (Actual Size)",
    "실제 크기": "실제 크기 (Actual Size)",
    "Minimize": "최소화 (Minimize)",
    "minimize": "최소화 (Minimize)",
    "최소화": "최소화 (Minimize)",
    "Maximize": "최대화 (Maximize)",
    "maximize": "최대화 (Maximize)",
    "최대화": "최대화 (Maximize)",
    "Toggle Full Screen": "전체 화면 전환 (Toggle Full Screen)",
    "Reload": "새로고침 (Reload)",
    "Force Reload": "강제 새로고침 (Force Reload)",
    "Docs": "문서 (Docs)",
    "문서": "문서 (Docs)",
    "Quit Antigravity": "Antigravity 종료 (Quit Antigravity)",
    "Antigravity 종료": "Antigravity 종료 (Quit Antigravity)",
    "Go Back": "이전 (Go Back)",
    "Go back": "이전 (Go Back)",
    "이전": "이전 (Go Back)",
    "Go Forward": "다음 (Go Forward)",
    "Go forward": "다음 (Go Forward)",
    "다음": "다음 (Go Forward)",
    "Toggle Sidebar": "사이드바 (Toggle Sidebar)",
    "Toggle sidebar": "사이드바 (Toggle Sidebar)",
    "Toggle Sidebar (Ctrl+B)": "사이드바 (Toggle Sidebar) (Ctrl+B)",
    "Toggle Sidebar (Cmd+B)": "사이드바 (Toggle Sidebar) (Cmd+B)",
    "Toggle Sidebar (Ctrl + B)": "사이드바 (Toggle Sidebar) (Ctrl+B)",
    "Toggle Sidebar (Cmd + B)": "사이드바 (Toggle Sidebar) (Cmd+B)",
    "Collapse sidebar": "사이드바 접기 (Collapse Sidebar)",
    "Expand sidebar": "사이드바 펼치기 (Expand Sidebar)",
    "Collapse Sidebar": "사이드바 접기 (Collapse Sidebar)",
    "Expand Sidebar": "사이드바 펼치기 (Expand Sidebar)",
    "사이드바": "사이드바 (Toggle Sidebar)",
    "사이드바 접기": "사이드바 접기 (Collapse Sidebar)",
    "사이드바 펼치기": "사이드바 펼치기 (Expand Sidebar)",
    "Command Palette": "명령어모음 (Command Palette)",
    "Command palette": "명령어모음 (Command Palette)",
    "Open Command Palette": "명령어모음 (Command Palette)",
    "Open Command palette": "명령어모음 (Command Palette)",
    "Open command palette": "명령어모음 (Command Palette)",
    "Command Palette...": "명령어모음 (Command Palette)...",
    "Open Command Palette...": "명령어모음 (Command Palette)...",
    "Commmand Pallette": "명령어모음 (Command Palette)",
    "명령어모음": "명령어모음 (Command Palette)",
    "Commands": "명령어 (Commands)",
    "명령어": "명령어 (Commands)",
    "Files": "파일찾기 (Files)",
    "File Picker": "파일찾기 (File Picker)",
    "File picker": "파일찾기 (File Picker)",
    "Open File Picker": "파일찾기 (File Picker)",
    "Open file picker": "파일찾기 (File Picker)",
    "파일찾기": "파일찾기 (Files)",
    "View Usage": "사용량 (View Usage)",
    "View usage": "사용량 (View Usage)",
    "Usage": "사용량 (Usage)",
    "사용량": "사용량 (View Usage)",
    "New Conversation": "새 대화 (New Conversation)",
    "새 대화": "새 대화 (New Conversation)",
    "Projects": "프로젝트 (Projects)",
    "프로젝트": "프로젝트 (Projects)",
    "Not in Project": "프로젝트 외 (Not in Project)",
    "Not in project": "프로젝트 외 (Not in Project)",
    "프로젝트 외": "프로젝트 외 (Not in Project)",
    "Scheduled Tasks": "예약된 작업 (Scheduled Tasks)",
    "예약된 작업": "예약된 작업 (Scheduled Tasks)",
    "Skills & Customizations": "스킬 및 커스터마이징 (Skills & Customizations)",
    "스킬 및 커스터마이징": "스킬 및 커스터마이징 (Skills & Customizations)",
    "Settings": "설정 (Settings)",
    "Open Settings": "설정 (Settings)",
    "설정": "설정 (Settings)",
    "Conversations": "최근대화 (Conversations)",
    "Conversation": "대화 (Conversation)",
    "Other Conversations": "다른 대화 (Other Conversations)",
    "최근대화": "최근대화 (Conversations)",
    "대화": "대화 (Conversation)",
    "다른 대화": "다른 대화 (Other Conversations)",
    "Conversation History": "대화 기록 (Conversation History)",
    "Open Conversation History": "대화 기록 (Conversation History)",
    "대화 기록": "대화 기록 (Conversation History)",
    "Open IDE": "IDE 열기 (Open IDE)",
    "Open in IDE": "IDE에서 열기 (Open in IDE)",
    "IDE 열기": "IDE 열기 (Open IDE)",
    "IDE에서 열기": "IDE에서 열기 (Open in IDE)",
    "Create Project": "프로젝트 생성 (Create Project)",
    "Create project": "프로젝트 생성 (Create Project)",
    "프로젝트 생성": "프로젝트 생성 (Create Project)",
    "Select Folder(s)": "폴더 선택 (Select Folder(s))",
    "Select folder(s)": "폴더 선택 (Select folder(s))",
    "Select Folder": "폴더 선택 (Select Folder)",
    "Select folder": "폴더 선택 (Select folder)",
    "Select Folders": "폴더 선택 (Select Folders)",
    "Select folders": "폴더 선택 (Select folders)",
    "폴더 선택": "폴더 선택 (Select Folder)",
    "Manage project folders, agent settings, and permissions.": "프로젝트 폴더, 에이전트 설정 및 권한을 관리합니다.",
    "Folders": "폴더 (Folders)",
    "folders": "폴더 (Folders)",
    "Folder": "폴더 (Folder)",
    "folder": "폴더 (Folder)",
    "폴더": "폴더 (Folders)",
    "Add Folder": "폴더 추가 (Add Folder)",
    "Add folder": "폴더 추가 (Add Folder)",
    "폴더 추가": "폴더 추가 (Add Folder)",
    "No folders added yet.": "아직 추가된 폴더가 없습니다.",
    "Inherit General": "일반 설정 상속 (Inherit General)",
    "Local Permissions": "로컬 권한 (Local Permissions)",
    "File Access Rules": "파일 접근 규칙 (File Access Rules)",
    "Configure allowed and denied paths for file reads and writes.": "파일 읽기 및 쓰기에 허용되거나 차단된 경로를 설정합니다.",
    "Terminal Commands": "터미널 명령어 (Terminal Commands)",
    "Configure allowed terminal commands.": "허용할 터미널 명령어를 설정합니다.",
    "MCP Tools": "MCP 도구 (MCP Tools)",
    "Configure external tools via Model Context Protocol.": "Model Context Protocol을 통해 외부 도구를 설정합니다.",
    "Also includes": "포함:",
    "global settings": "전역 설정 (Global Settings)",
    "when working in this project.": "(이 프로젝트에서 작업 시)",
    "Danger Zone": "위험 구역 (Danger Zone)",
    "위험 구역": "위험 구역 (Danger Zone)",
    "Delete Project": "프로젝트 삭제 (Delete Project)",
    "Delete project": "프로젝트 삭제 (Delete Project)",
    "프로젝트 삭제": "프로젝트 삭제 (Delete Project)",
    "삭제 (Delete) Project": "프로젝트 삭제 (Delete Project)",
    "General": "일반설정 (General)",
    "general": "일반설정 (General)",
    "Application": "앱설정 (Application)",
    "application": "앱설정 (Application)",
    "앱설정": "앱설정 (Application)",
    "Appearance": "화면 테마 (Appearance)",
    "화면 테마": "화면 테마 (Appearance)",
    "Theme": "테마 (Theme)",
    "theme": "테마 (Theme)",
    "테마": "테마 (Theme)",
    "Dark Theme": "어두운 테마 (Dark Theme)",
    "Dark theme": "어두운 테마 (Dark Theme)",
    "어두운 테마": "어두운 테마 (Dark Theme)",
    "Light Theme": "밝은 테마 (Light Theme)",
    "Light theme": "밝은 테마 (Light Theme)",
    "밝은 테마": "밝은 테마 (Light Theme)",
    "Chat Setting": "대화창 세팅 (Chat Settings)",
    "Chat Settings": "대화창 세팅 (Chat Settings)",
    "chat setting": "대화창 세팅 (Chat Settings)",
    "chat settings": "대화창 세팅 (Chat Settings)",
    "대화창 세팅": "대화창 세팅 (Chat Settings)",
    "Shortcuts": "단축키 (Shortcuts)",
    "Keyboard shortcuts": "단축키 (Keyboard Shortcuts)",
    "Open Keyboard Shortcuts": "단축키 (Shortcuts)",
    "단축키": "단축키 (Shortcuts)",
    "Feedback": "피드백 (Feedback)",
    "Provide Feedback": "피드백 (Provide Feedback)",
    "Provide feedback": "피드백 (Provide Feedback)",
    "피드백": "피드백 (Feedback)",
    "Account": "계정 (Account)",
    "account": "계정 (Account)",
    "계정": "계정 (Account)",
    "Manage your plan, credentials, and general preferences.": "플랜, 자격 증명 및 일반 환경설정을 관리합니다.",
    "Enable Telemetry": "원격 분석 허용 (Enable Telemetry)",
    "Marketing Emails": "마케팅 이메일 수신 (Marketing Emails)",
    "Upgrade": "업그레이드 (Upgrade)",
    "Email": "이메일 (Email)",
    "Sign Out": "로그아웃 (Sign Out)",
    "Terms of Service": "서비스 이용약관 (Terms of Service)",
    "By using this app, you agree to its": "이 앱을 사용하면 다음에 동의하는 것으로 간주됩니다:",
    "Marketplace": "마켓플레이스 (Marketplace)",
    "Selection Actions": "선택 액션 (Selection Actions)",
    "Setup": "설치 (Setup)",
    "Recommended": "추천 (Recommended)",
    "Navigation": "탐색 (Navigation)",
    "Layout Controls": "레이아웃 제어 (Layout Controls)",
    "Editor Settings": "에디터 설정 (Editor Settings)",
    "Configure editor-specific behaviors and shortcuts.": "에디터 관련 동작 및 단축키를 설정합니다.",
    "Show \"Edit\" and \"Chat\" buttons when selecting text in the editor.": "에디터에서 텍스트를 선택할 때 '편집' 및 '대화' 버튼을 표시합니다.",
    "To modify editor settings, open Settings within the editor window.": "에디터 설정을 수정하려면 에디터 창 내에서 설정을 여세요.",
    "Open Editor Settings": "에디터 설정 열기 (Open Editor Settings)",
    "Tab": "탭 (Tab)",
    "Configure tab completion, suggestions, and navigation behavior.": "탭 자동 완성, 제안 및 탐색 동작을 설정합니다.",
    "Go to General settings": "일반 설정으로 이동 (Go to General settings)",
    "Add MCP": "MCP 추가 (Add MCP)",
    "Open MCP Config": "MCP 설정 열기 (Open MCP Config)",
    "Customize": "사용자 지정 (Customize)",
    "Learn more": "자세히 알아보기 (Learn more)",
    "Marketplace Item URL": "마켓플레이스 항목 URL (Marketplace Item URL)",
    "Labs": "실험실 (Labs)",
    "Labs settings have moved": "실험실 설정 위치가 이동되었습니다",
    "Labs settings have moved to the Advanced section of General settings.": "실험실 설정이 일반 설정의 고급 섹션으로 이동되었습니다.",
    "Feedback Type": "피드백 유형 (Feedback Type)",
    "Bug Report": "버그 신고 (Bug Report)",
    "Feature Request": "기능 요청 (Feature Request)",
    "Auth and Billing": "인증 및 결제 (Auth & Billing)",
    "Remote Control Issue": "리모컨 문제 (Remote Control Issue)",
    "General Feedback": "일반 의견 (General Feedback)",
    "Description": "설명 (Description)",
    "Steps to reproduce the issue": "문제 재현 절차",
    "Expected behavior": "기대 동작",
    "Actual behavior": "실제 동작",
    "Any error messages": "오류 메시지",
    "Any relevant information": "관련 추가 정보",
    "Steps to Reproduce": "재현 절차 (Steps to Reproduce)",
    "Attach a screenshot (optional)": "스크린샷 첨부 (선택 사항)",
    "Attach Antigravity server logs": "Antigravity 서버 로그 첨부",
    "Submit": "제출 (Submit)",
    "Keyboard shortcuts for quick navigation and control.": "빠른 탐색과 제어를 위한 키보드 단축키입니다.",
    "Open Conversation Picker": "대화 선택기 열기 (Open Conversation Picker)",
    "Open File Search": "파일 검색 열기 (Open File Search)",
    "Focus Input": "입력창으로 포커스 이동 (Focus Input)",
    "Select Previous Conversation": "이전 대화 선택 (Select Previous Conversation)",
    "Select Next Conversation": "다음 대화 선택 (Select Next Conversation)",
    "Previous Pane Tab": "이전 창 탭 (Previous Pane Tab)",
    "Next Pane Tab": "다음 창 탭 (Next Pane Tab)",
    "Toggle Model Selector": "모델 선택창 전환 (Toggle Model Selector)",
    "Toggle Voice Recording": "음성 녹음 시작/중지 (Toggle Voice Recording)",
    "Find in Pane": "창 내 검색 (Find in Pane)",
    "Add to Chat/Quote": "대화에 추가/인용 (Add to Chat/Quote)",
    "Toggle Auxiliary Pane": "보조 창 전환 (Toggle Auxiliary Pane)",
    "Toggle Terminal": "터미널 전환 (Toggle Terminal)",
    "Execution": "실행 (Execution)",
    "실행": "실행 (Execution)",
    "Queued Messages": "대기열 메시지 (Queued Messages)",
    "대기열 메시지": "대기열 메시지 (Queued Messages)",
    "Configure when follow-up messages are sent.": "후속 메시지가 전송되는 시점을 설정합니다.",
    "Configure agent execution, queued message delivery, and permissions.": "에이전트 실행, 대기열 메시지 전송 및 권한을 설정합니다.",
    "Queue": "대기열 추가 (Queue)",
    "Send Immediately": "즉시 전송 (Send Immediately)",
    "Agent Settings": "에이전트 설정 (Agent Settings)",
    "에이전트 설정": "에이전트 설정 (Agent Settings)",
    "Security Preset": "보안 프리셋 (Security Preset)",
    "보안 프리셋": "보안 프리셋 (Security Preset)",
    "Controls the actions the agent can take.": "에이전트가 수행할 수 있는 작업을 제어합니다.",
    "Learn more about Default": "기본값(Default)에 대해 자세히 알아보기",
    "Default": "기본값 (Default)",
    "기본값": "기본값 (Default)",
    "Tool Permissions": "도구 권한 (Tool Permissions)",
    "도구 권한": "도구 권한 (Tool Permissions)",
    "Modify permissions for file, terminal, and MCP tools.": "파일, 터미널 및 MCP 도구의 권한을 수정합니다.",
    "Agent Behavior": "에이전트 동작 (Agent Behavior)",
    "에이전트 동작": "에이전트 동작 (Agent Behavior)",
    "Artifact Review Policy": "아티팩트 검토 정책 (Artifact Review Policy)",
    "아티팩트 검토 정책": "아티팩트 검토 정책 (Artifact Review Policy)",
    "Whether the agent asks you to review its documents.": "에이전트가 문서 검토를 요청할지 여부를 설정합니다.",
    "Always Ask": "항상 묻기 (Always Ask)",
    "항상 묻기": "항상 묻기 (Always Ask)",
    "Network Permissions": "네트워크 권한 (Network Permissions)",
    "네트워크 권한": "네트워크 권한 (Network Permissions)",
    "Network Access Rules": "네트워크 접근 규칙 (Network Access Rules)",
    "네트워크 접근 규칙": "네트워크 접근 규칙 (Network Access Rules)",
    "Configure allowed and denied URLs for reading.": "읽기를 허용하거나 차단할 URL을 설정합니다.",
    "Terminal & Tooling Permissions": "터미널 및 도구 권한 (Terminal & Tooling Permissions)",
    "터미널 및 도구 권한": "터미널 및 도구 권한 (Terminal & Tooling Permissions)",
    "Commands Outside Sandbox": "샌드박스 외부 명령어 (Commands Outside Sandbox)",
    "샌드박스 외부 명령어": "샌드박스 외부 명령어 (Commands Outside Sandbox)",
    "Configure allowed commands outside the sandbox.": "샌드박스 외부에서 허용할 명령어를 설정합니다.",
    "Browser": "브라우저 (Browser)",
    "브라우저": "브라우저 (Browser)",
    "Configure the browser subagent. It requires Google Chrome to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.": "브라우저 서브에이전트를 설정합니다. Google Chrome이 설치되어 있어야 합니다. 대화 입력창에 /browser를 입력하여 브라우저 서브에이전트를 실행할 수 있습니다.",
    "Browser Javascript Execution Policy": "브라우저 자바스크립트 실행 정책 (Browser JS Execution Policy)",
    "브라우저 자바스크립트 실행 정책": "브라우저 자바스크립트 실행 정책 (Browser JS Execution Policy)",
    "Controls whether the agent can run custom JavaScript to automate complex browser actions.": "복잡한 브라우저 작업을 자동화하기 위해 에이전트가 사용자 지정 자바스크립트를 실행할 수 있는지 제어합니다.",
    "Request Review": "검토 요청 (Request Review)",
    "검토 요청": "검토 요청 (Request Review)",
    "Browser Actuation Rules": "브라우저 제어 규칙 (Browser Actuation Rules)",
    "브라우저 제어 규칙": "브라우저 제어 규칙 (Browser Actuation Rules)",
    "Configure allowed and denied URLs for browser actuation.": "브라우저 제어를 허용하거나 차단할 URL을 설정합니다.",
    "Browser Settings": "브라우저 설정 (Browser Settings)",
    "브라우저 설정": "브라우저 설정 (Browser Settings)",
    "Browser settings have moved": "브라우저 설정 위치가 이동되었습니다",
    "Browser settings have moved to the Browser section of General settings.": "브라우저 설정이 일반 설정의 브라우저 섹션으로 이동되었습니다.",
    "Terminal Sandbox": "터미널 샌드박스 (Terminal Sandbox)",
    "Non-Workspace File Access": "외부 파일 접근 권한 (Non-Workspace File Access)",
    "Internet Access Policy": "인터넷 접근 정책 (Internet Access Policy)",
    "Permission Grants": "권한 부여 설정 (Permission Grants)",
    "Command Allowlist": "명령어 허용 목록 (Command Allowlist)",
    "Command Denylist": "명령어 차단 목록 (Command Denylist)",
    "Browser Allowlist": "브라우저 허용 목록 (Browser Allowlist)",
    "Artifact Review Mode": "아티팩트 검토 모드 (Artifact Review Mode)",
    "Allow": "허용 (Allow)",
    "Ask": "항상 묻기 (Ask)",
    "Deny": "차단 (Deny)",
    "Always-proceed": "항상 진행 (Always-proceed)",
    "Request-review": "검토 요청 (Request-review)",
    "Strict": "엄격 모드 (Strict)",
    "Manage Antigravity app settings.": "Antigravity 앱 설정을 관리합니다.",
    "Remote Control": "리모컨 (Remote Control)",
    "Remote control": "리모컨 (Remote Control)",
    "리모컨": "리모컨 (Remote Control)",
    "Enable Remote Control": "리모컨 활성화 (Enable Remote Control)",
    "리모컨 활성화": "리모컨 활성화 (Enable Remote Control)",
    "Work with local agents from another device.": "다른 기기에서 로컬 에이전트와 연결하여 작업합니다.",
    "Version": "버전 (Version)",
    "version": "버전 (Version)",
    "버전": "버전 (Version)",
    "버젼": "버전 (Version)",
    "App version": "앱 버전 (App Version)",
    "앱 버젼": "앱 버전 (App Version)",
    "앱 버전": "앱 버전 (App Version)",
    "Prevent Sleep": "절전 모드 방지 (Prevent Sleep)",
    "절전 모드 방지": "절전 모드 방지 (Prevent Sleep)",
    "Prevent the computer from sleeping while the app is running.": "앱이 실행 중일 때 컴퓨터가 절전 모드로 들어가지 않도록 방지합니다.",
    "Keep In Menu Bar": "메뉴 표시줄에 유지 (Keep in Menu Bar)",
    "Keep in Menu Bar": "메뉴 표시줄에 유지 (Keep in Menu Bar)",
    "메뉴 표시줄에 유지": "메뉴 표시줄에 유지 (Keep in Menu Bar)",
    "메뉴 표시줄(트레이)에 유지": "메뉴 표시줄에 유지 (Keep in Menu Bar)",
    "Keep the app accessible from the menu bar and running in the background when all windows are closed.": "모든 창이 닫혀도 메뉴 표시줄에서 앱에 접근할 수 있도록 백그라운드에서 계속 실행합니다.",
    "Notification Settings": "알림 설정 (Notification Settings)",
    "알림 설정": "알림 설정 (Notification Settings)",
    "Notifications": "알림 (Notifications)",
    "알림": "알림 (Notifications)",
    "To modify notification settings, open your operating system's system preferences.": "알림 설정을 변경하려면 운영체제의 시스템 환경설정을 여세요.",
    "Open System Preferences": "시스템 환경설정 열기 (System Preferences)",
    "Advanced Settings": "고급 설정 (Advanced Settings)",
    "고급 설정": "고급 설정 (Advanced Settings)",
    "Automatic Check for Updates": "업데이트 자동 확인 (Automatic Check for Updates)",
    "업데이트 자동 확인": "업데이트 자동 확인 (Automatic Check for Updates)",
    "Auto-check for updates": "업데이트 자동 확인 (Auto-check for updates)",
    "Check for updates": "업데이트 확인 (Check for Updates)",
    "Check for Updates": "업데이트 확인 (Check for Updates)",
    "업데이트 확인": "업데이트 확인 (Check for Updates)",
    "Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.": "새 업데이트가 있으면 앱을 재시작하라는 알림을 자동으로 표시합니다. 비활성화하면 앱 메뉴에서 수동으로 업데이트를 확인할 수 있습니다.",
    "Configure the agent's visual theme and display preferences.": "에이전트의 시각적 테마와 디스플레이 환경설정을 지정합니다.",
    "Verbose Agent Chat": "상세 에이전트 대화 (Verbose Agent Chat)",
    "상세 에이전트 대화 (Verbose)": "상세 에이전트 대화 (Verbose Agent Chat)",
    "Display and preserve intermediate thinking steps.": "중간 추론 및 생각 과정을 화면에 표시하고 유지합니다.",
    "Conversation Width": "대화창 너비 (Conversation Width)",
    "대화창 너비": "대화창 너비 (Conversation Width)",
    "Configure the maximum width of the conversation panel.": "대화창 패널의 최대 너비를 설정합니다.",
    "Narrow": "좁게 (Narrow)",
    "Wide": "넓게 (Wide)",
    "Preset": "프리셋 (Preset)",
    "프리셋": "프리셋 (Preset)",
    "Default Dark": "기본 어두운 테마 (Default Dark)",
    "기본 어두운 테마": "기본 어두운 테마 (Default Dark)",
    "Default Light": "기본 밝은 테마 (Default Light)",
    "기본 밝은 테마": "기본 밝은 테마 (Default Light)",
    "Background": "배경색 (Background)",
    "배경색": "배경색 (Background)",
    "Foreground": "전경색 (Foreground)",
    "전경색(글자색)": "전경색 (Foreground)",
    "Accent": "강조색 (Accent)",
    "강조색(액센트)": "강조색 (Accent)",
    "Dark": "다크 모드 (Dark)",
    "다크 모드": "다크 모드 (Dark)",
    "Light": "라이트 모드 (Light)",
    "라이트 모드": "라이트 모드 (Light)",
    "System": "시스템 (System)",
    "시스템": "시스템 (System)",
    "Model & Usage": "모델 및 한도 (Model & Usage)",
    "Models & Usage": "모델 및 한도 (Models & Usage)",
    "Model and Usage": "모델 및 한도 (Model & Usage)",
    "Models and Usage": "모델 및 한도 (Models & Usage)",
    "모델 및 한도": "모델 및 한도 (Models & Usage)",
    "Models": "모델 (Models)",
    "Model": "모델 (Model)",
    "모델": "모델 (Models)",
    "Manage your model quota and credits.": "모델 할당량과 크레딧을 관리합니다.",
    "Plan": "플랜 (Plan)",
    "plan": "플랜 (Plan)",
    "플랜": "플랜 (Plan)",
    "You can upgrade to a Google AI Ultra plan to receive higher rate limits.": "더 높은 사용 한도를 이용하려면 Google AI Ultra 플랜으로 업그레이드할 수 있습니다.",
    "Model Credits": "크레딧사용여부 (Model Credits)",
    "Model credits": "크레딧사용여부 (Model Credits)",
    "크레딧사용여부": "크레딧사용여부 (Model Credits)",
    "Enable AI Credit Overages": "AI 크레딧 초과 사용 허용 (Enable AI Credit Overages)",
    "AI 크레딧 초과 사용 허용": "AI 크레딧 초과 사용 허용 (Enable AI Credit Overages)",
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "활성화하면 모델 할당량이 소진되었을 때 AI 크레딧을 사용하여 모델 요청을 처리합니다. Antigravity는 항상 AI 크레딧을 사용하기 전에 모델 할당량을 먼저 사용합니다.",
    "Gemini Models": "Gemini 모델 (Gemini Models)",
    "Gemini 모델": "Gemini 모델 (Gemini Models)",
    "Claude and GPT models": "Claude 및 GPT 모델 (Claude & GPT Models)",
    "Claude 및 GPT 모델": "Claude 및 GPT 모델 (Claude & GPT Models)",
    "Weekly Limit Remaining": "주간 남은 한도 (Weekly Limit)",
    "주간 남은 한도": "주간 남은 한도 (Weekly Limit)",
    "Five Hour Limit Remaining": "5시간 남은 한도 (5-Hour Limit)",
    "5시간 남은 한도": "5시간 남은 한도 (5-Hour Limit)",
    "Quota": "할당량 (Quota)",
    "할당량": "할당량 (Quota)",
    "Customizations": "커스터마이징 (Customizations)",
    "Customization": "커스터마이징 (Customization)",
    "커스터마이징": "커스터마이징 (Customizations)",
    "Configure default behaviors, skills, and MCP servers. Learn more.": "기본 동작, 스킬 및 MCP 서버를 설정합니다. 자세히 알아보기.",
    "Configure default behaviors, skills, and MCP servers.": "기본 동작, 스킬 및 MCP 서버를 설정합니다.",
    "Token Usage": "토큰 사용량 (Token Usage)",
    "토큰 사용량": "토큰 사용량 (Token Usage)",
    "The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.": "아래 내역은 스킬, 규칙, MCP와 같은 커스터마이징의 토큰 사용량을 보여줍니다. 한도를 초과하면 용량이 큰 커스터마이징은 자동으로 잘립니다.",
    "Rules": "규칙 (Rules)",
    "규칙": "규칙 (Rules)",
    "Skills": "스킬 (Skills)",
    "스킬": "스킬 (Skills)",
    "Global": "전역 (Global)",
    "전역": "전역 (Global)",
    "Installed MCP Servers": "설치된 MCP 서버 (Installed MCP Servers)",
    "설치된 MCP 서버": "설치된 MCP 서버 (Installed MCP Servers)",
    "Authenticate": "인증하기 (Authenticate)",
    "Plugins": "플러그인 (Plugins)",
    "플러그인": "플러그인 (Plugins)",
    "Build With Google Plugins": "Build With Google 플러그인 (Build With Google Plugins)",
    "Browse and enable plugins from the Build With Google catalog.": "Build With Google 카탈로그에서 플러그인을 둘러보고 활성화하세요.",
    "Comprehensive guide and reference for the Antigravity Customization System. Use to explain how customizations work, their loading priority, discovery mechanisms, and to guide the creation of skills, rules, plugins, hooks, and MCP servers.": "Antigravity 커스터마이징 시스템에 대한 종합 안내 및 참조 문서입니다. 커스터마이징 동작 방식, 로딩 우선순위, 탐색 메커니즘을 설명하고 스킬, 규칙, 플러그인, 훅, MCP 서버 생성을 안내합니다.",
    "Provides a comprehensive guide, quick reference, and sitemap for Google Antigravity (AGY), including the Antigravity CLI (agy), Antigravity 2.0, Antigravity IDE, Python SDK, slash commands, keybindings, and customizations (skills, rules, MCP, sidecars). Activate this skill when the user asks questions about how to use, configure, or customize Antigravity, AGY, the agy CLI, the Antigravity IDE, or Antigravity 2.0.": "Google Antigravity(AGY)의 CLI(agy), 2.0, IDE, Python SDK, 슬래시 명령어, 단축키 및 커스터마이징에 대한 종합 가이드와 빠른 참조를 제공합니다.",
    "Create stunning, animation-rich HTML presentations from scratch or by converting PowerPoint files. Use when the user wants to build a presentation, convert a PPT/PPTX to web, or create slides for a talk/pitch. Helps non-designers discover their aesthetic through visual exploration rather than abstract choices.": "처음부터 만들거나 파워포인트 파일을 변환하여 멋진 애니메이션 효과가 들어간 HTML 프레젠테이션을 생성합니다.",
    "How to render rich interactive HTML widgets inline in the chat or as standalone artifacts. Use this skill when you want to show the user diagrams, data visualizations, interactive controls, educational walkthroughs, or any rich visual content beyond plain text and markdown.": "채팅창 내부 인라인 또는 독립형 아티팩트로 인터랙티브 HTML 위젯을 렌더링하는 방법을 안내합니다.",
    "Automatically migrate legacy workflows to modern skills across global and workspace configurations. Scans for existing workflows, creates target SKILL.md files, and safely archives old workflow files.": "기존 레거시 워크플로를 전역 및 워크스페이스 구성에 걸쳐 최신 스킬 형태로 자동 이전합니다.",
    "Guidelines for interacting with GitHub and request permissions from the user when commands fail due to restrictions in the agent environment.": "GitHub와의 상호작용 지침 및 에이전트 환경 제약으로 명령이 실패할 때 사용자에게 권한을 요청하는 가이드입니다.",
    "Active Agent": "활성 에이전트 (Active Agent)",
    "활성 에이전트": "활성 에이전트 (Active Agent)",
    "Idle": "대기 중 (Idle)",
    "대기 중": "대기 중 (Idle)",
    "Subagents": "서브에이전트 (Subagents)",
    "서브에이전트": "서브에이전트 (Subagents)",
    "Background Tasks": "백그라운드 작업 (Background Tasks)",
    "백그라운드 작업": "백그라운드 작업 (Background Tasks)",
    "Artifacts": "아티팩트 (Artifacts)",
    "아티팩트": "아티팩트 (Artifacts)",
    "Files Changed": "변경된 파일 (Files Changed)",
    "변경된 파일": "변경된 파일 (Files Changed)",
    "Terminal": "터미널 (Terminal)",
    "터미널": "터미널 (Terminal)",
    "Terminals": "터미널 (Terminals)",
    "No running tasks": "실행 중인 작업이 없습니다",
    "No active subagents": "활성 서브에이전트가 없습니다",
    "No artifacts yet": "아직 생성된 아티팩트가 없습니다",
    "No changed files": "변경된 파일이 없습니다",
    "No conversations yet": "대화 기록이 없습니다",
    "Planning Mode": "기획 모드 (Planning Mode)",
    "기획 모드": "기획 모드 (Planning Mode)",
    "Fast Mode": "빠른 모드 (Fast Mode)",
    "빠른 모드": "빠른 모드 (Fast Mode)",
    "Agent Mode": "에이전트 모드 (Agent Mode)",
    "에이전트 모드": "에이전트 모드 (Agent Mode)",
    "Review": "검토 (Review)",
    "검토": "검토 (Review)",
    "Changes": "변경 사항 (Changes)",
    "변경 사항": "변경 사항 (Changes)",
    "Diff": "차이점 (Diff)",
    "차이점": "차이점 (Diff)",
    "Send": "전송 (Send)",
    "전송": "전송 (Send)",
    "Proceed": "진행 (Proceed)",
    "진행": "진행 (Proceed)",
    "Approve": "승인 (Approve)",
    "승인": "승인 (Approve)",
    "Reject": "거절 (Reject)",
    "거절": "거절 (Reject)",
    "Always Proceed": "항상 진행 (Always Proceed)",
    "항상 진행": "항상 진행 (Always Proceed)",
    "Ask for Review": "검토 요청 (Ask for Review)",
    "Review Changes": "변경 사항 검토 (Review Changes)",
    "Cancel": "취소 (Cancel)",
    "취소": "취소 (Cancel)",
    "Close": "닫기 (Close)",
    "닫기": "닫기 (Close)",
    "Open": "열기 (Open)",
    "Save": "저장 (Save)",
    "저장": "저장 (Save)",
    "Delete": "삭제 (Delete)",
    "삭제": "삭제 (Delete)",
    "수정": "수정 (Edit)",
    "Retry": "재시도 (Retry)",
    "재시도": "재시도 (Retry)",
    "Clear": "초기화 (Clear)",
    "초기화": "초기화 (Clear)",
    "Copy": "복사 (Copy)",
    "복사": "복사 (Copy)",
    "Copied": "복사됨 (Copied)",
    "복사됨": "복사됨 (Copied)",
    "Copied!": "복사 완료! (Copied!)",
    "복사 완료!": "복사 완료! (Copied!)",
    "Thinking...": "생각하는 중... (Thinking...)",
    "Working...": "작업 수행 중... (Working...)",
    "Generating...": "생성 중... (Generating...)",
    "Searching...": "검색 중... (Searching...)",
    "Reading...": "읽는 중... (Reading...)",
    "Running...": "실행 중... (Running...)",
    "창크기 (Window)": "윈도우 (Window)",
    "윈도우": "윈도우 (Window)",
    "Give Feedback": "피드백 보내기 (Give Feedback)",
    "Enable telemetry": "사용 데이터 수집 허용 (Enable telemetry)",
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.\n\nTelemetry is turned off on this device because a Workspace, enterprise, or policy-restricted account has been used here. This means Antigravity does not collect any of your prompts, content, or model responses, but will still collect general usage patterns (e.g., feature adoption, active user counts).": "이 옵션을 켜면 Antigravity가 사용 데이터를 수집해 Google이 성능과 기능을 개선하는 데 씁니다.\n\n이 기기에서는 Workspace, 기업 또는 정책 제한 계정을 쓴 적이 있어 사용 데이터 수집이 꺼져 있습니다. 따라서 Antigravity는 프롬프트, 콘텐츠, 모델 응답을 수집하지 않지만, 일반적인 사용 패턴(예: 기능 사용률, 활성 사용자 수)은 계속 수집합니다.",
    "When toggled on, Antigravity collects usage data to help Google enhance performance and features.": "이 옵션을 켜면 Antigravity가 사용 데이터를 수집해 Google이 성능과 기능을 개선하는 데 씁니다.",
    "Telemetry is turned off on this device because a Workspace, enterprise, or policy-restricted account has been used here.": "이 기기에서는 Workspace, 기업 또는 정책 제한 계정을 쓴 적이 있어 사용 데이터 수집이 꺼져 있습니다.",
    "Marketing emails": "마케팅 이메일 (Marketing emails)",
    "Receive product updates, tips, and promotions from Google Antigravity via email.": "Google Antigravity의 제품 소식, 팁, 프로모션을 이메일로 받습니다.",
    "This setting is turned off for your account.": "이 계정에서는 이 설정이 꺼져 있습니다.",
    "Hide name and email": "이름과 이메일 숨기기 (Hide name and email)",
    "Hide your name, email, and profile photo from the greeting, settings, and feedback screens.": "인사말, 설정, 피드백 화면에서 이름, 이메일, 프로필 사진을 숨깁니다.",
    "Manage": "관리 (Manage)",
    "Interface Layout": "화면 구성 (Interface Layout)",
    "Knowledge Work": "지식 업무 (Knowledge Work)",
    "Simplified interface for research, writing, and everyday tasks.": "조사, 글쓰기, 일상 업무에 맞춘 간단한 화면입니다.",
    "Software Engineering": "소프트웨어 개발 (Software Engineering)",
    "Full interface for coding, developer tools, and managing agents.": "코딩, 개발 도구, 에이전트 관리를 위한 전체 화면입니다.",
    "Global Permissions": "전역 권한 (Global Permissions)",
    "Configure global allowed and denied resource permissions.": "모든 작업에 적용되는 리소스 허용·차단 권한을 설정합니다.",
    "Permission preset": "권한 프리셋 (Permission preset)",
    "Tool permissions": "도구 권한 (Tool permissions)",
    "Network access rules": "네트워크 접근 규칙 (Network access rules)",
    "Input Box": "입력창 (Input Box)",
    "Queued messages": "대기 메시지 (Queued messages)",
    "Send message": "메시지 전송 (Send message)",
    "Choose which key sends a message in the chat composer.": "채팅 입력창에서 메시지를 보낼 키를 고릅니다.",
    "Voice mode": "음성 모드 (Voice mode)",
    "Voice Mode": "음성 모드 (Voice Mode)",
    "Voice": "음성 (Voice)",
    "The voice used in Voice mode. Powered by Gemini Live.": "음성 모드에서 쓰는 목소리입니다. Gemini Live로 동작합니다.",
    "Not set": "설정 안 됨 (Not set)",
    "Change": "변경 (Change)",
    "Change…": "변경… (Change…)",
    "Microphone": "마이크 (Microphone)",
    "Input device for voice mode and dictation.": "음성 모드와 받아쓰기에 쓸 입력 장치입니다.",
    "System default": "시스템 기본값 (System default)",
    "Volume": "음량 (Volume)",
    "How loud Antigravity's voice is.": "Antigravity 목소리의 크기입니다.",
    "Chat": "채팅 (Chat)",
    "Conversation steps": "대화 진행 표시 (Conversation steps)",
    "Choose how much detail is shown during a conversation.": "대화 중 진행 과정을 얼마나 자세히 보여 줄지 고릅니다.",
    "Verbose": "자세히 (Verbose)",
    "Contrast": "대비 (Contrast)",
    "Strong": "강하게 (Strong)",
    "Font": "글꼴 (Font)",
    "Font size": "글꼴 크기 (Font size)",
    "Seasonal touches": "시즌 장식 (Seasonal touches)",
    "Small holiday details through Jan 1": "1월 1일까지 표시되는 작은 연말 장식 (Small holiday details through Jan 1)",
    "Code Preview": "코드 미리보기 (Code Preview)",
    "Manage your notification preferences.": "알림 환경설정을 관리합니다.",
    "Enable notifications for agent": "에이전트 알림 사용 (Enable notifications for agent)",
    "Show system notifications when your action is needed or the agent finishes.": "확인이 필요하거나 에이전트 작업이 끝나면 시스템 알림을 띄웁니다.",
    "Sound": "소리 (Sound)",
    "Enable sounds for agent": "에이전트 알림음 사용 (Enable sounds for agent)",
    "Play a sound when your action is needed or the agent finishes.": "확인이 필요하거나 에이전트 작업이 끝나면 알림음을 재생합니다.",
    "Set the volume of agent sounds.": "에이전트 알림음의 음량을 설정합니다.",
    "The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.": "아래는 규칙, 스킬, MCP 같은 커스터마이징이 쓰는 토큰 사용량입니다. 한도를 넘으면 큰 규칙은 파일 경로 안내로 바뀌고, 큰 커스터마이징은 자동으로 제외됩니다.",
    "Other Customizations": "기타 커스터마이징 (Other Customizations)",
    "Mcp Tools": "MCP 도구 (Mcp Tools)",
    "Configure built-in browser, link opening, and browser subagent preferences.": "내장 브라우저, 링크 열기, 브라우저 하위 에이전트를 설정합니다.",
    "Built-in Browser": "내장 브라우저 (Built-in Browser)",
    "Open links in": "링크 열 위치 (Open links in)",
    "Choose where links open by default when clicked.": "링크를 클릭했을 때 기본으로 열 곳을 고릅니다.",
    "External Browser": "외부 브라우저 (External Browser)",
    "Download location": "다운로드 위치 (Download location)",
    "Folder where files downloaded in the built-in browser are saved.": "내장 브라우저에서 내려받은 파일을 저장할 폴더입니다.",
    "Browsing history": "방문 기록 (Browsing history)",
    "Clear visited URLs and autocomplete suggestions from the built-in browser.": "내장 브라우저의 방문 주소와 자동 완성 제안을 지웁니다.",
    "Browser Subagent": "브라우저 하위 에이전트 (Browser Subagent)",
    "Browser actuation rules": "브라우저 조작 규칙 (Browser actuation rules)",
    "Configure allowed and denied URLs for the browser subagent. It runs in the built-in browser, so no separate browser install is needed.": "브라우저 하위 에이전트가 접근할 수 있는 URL과 막을 URL을 설정합니다. 내장 브라우저에서 실행되므로 브라우저를 따로 설치하지 않아도 됩니다.",
    "Prevent sleep": "절전 모드 방지 (Prevent sleep)",
    "Keep in menu bar": "메뉴 표시줄에 유지 (Keep in menu bar)",
    "Notification settings": "알림 설정 (Notification settings)",
    "Windows Subsystem for Linux": "Linux용 Windows 하위 시스템 (Windows Subsystem for Linux)",
    "Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.": "Linux 환경에서 앱을 실행합니다. 연결하면 선택한 WSL 배포판에서 앱이 다시 시작됩니다.",
    "Connect": "연결 (Connect)",
    "Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:": "문제를 자세히 설명해 주세요. 구체적으로 적어 주실수록 더 빨리 처리할 수 있습니다. 다음 정보를 적어 주시면 도움이 됩니다:",
    "Visit": "법적 사유로 콘텐츠 변경이 필요하면",
    "Legal Help": "법률 지원 (Legal Help)",
    "to ask for content changes for legal reasons.": "페이지를 방문하세요.",
    "Describe the bug you encountered...": "발생한 버그를 설명해 주세요...",
    "Please list the steps to reproduce the issue": "문제를 재현하는 단계를 적어 주세요",
    "Search settings": "설정 검색 (Search settings)",
    "Search shortcuts...": "단축키 검색...",
    "Close Tab": "탭 닫기 (Close Tab)",
    "Automations": "자동화 (Automations)",
    "New Tab": "새 탭 (New Tab)",
    "Reopen Closed Tab": "닫은 탭 다시 열기 (Reopen Closed Tab)",
    "Move Conversation Up": "대화 위로 이동 (Move Conversation Up)",
    "Move Conversation Down": "대화 아래로 이동 (Move Conversation Down)",
    "Previous Side Panel Tab": "이전 사이드 패널 탭 (Previous Side Panel Tab)",
    "Next Side Panel Tab": "다음 사이드 패널 탭 (Next Side Panel Tab)",
    "Search Settings": "설정 검색 (Search Settings)",
    "Submit Prompt (Alternate to Enter)": "프롬프트 전송 (Enter 대체 키)",
    "Enter always submits. This adds a second shortcut.": "Enter는 항상 전송합니다. 여기서는 두 번째 단축키를 추가합니다.",
    "Jump to Previous Prompt": "이전 프롬프트로 이동 (Jump to Previous Prompt)",
    "Jump to Next Prompt": "다음 프롬프트로 이동 (Jump to Next Prompt)",
    "Cancel Generation": "생성 취소 (Cancel Generation)",
    "Toggle Project Selector": "프로젝트 선택창 전환 (Toggle Project Selector)",
    "Toggle Environment Selector": "실행 환경 선택창 전환 (Toggle Environment Selector)",
    "Mute Voice Mic": "음성 마이크 끄기 (Mute Voice Mic)",
    "Mute Voice Speaker": "음성 스피커 끄기 (Mute Voice Speaker)",
    "Find in Conversation": "대화에서 찾기 (Find in Conversation)",
    "Comment on Selection": "선택 영역에 댓글 달기 (Comment on Selection)",
    "Side Question Selection": "선택 영역으로 따로 질문하기 (Side Question Selection)",
    "Split Conversation Horizontally": "대화 가로 분할 (Split Conversation Horizontally)",
    "Split Conversation Vertically": "대화 세로 분할 (Split Conversation Vertically)",
    "Pin / Unpin Conversation": "대화 고정/고정 해제 (Pin / Unpin Conversation)",
    "Archive This Conversation": "이 대화 보관 (Archive This Conversation)",
    "Toggle Side Panel": "사이드 패널 전환 (Toggle Side Panel)",
    "Toggle Maximize Side Panel": "사이드 패널 최대화 전환 (Toggle Maximize Side Panel)",
    "Toggle Overview Panel": "개요 패널 전환 (Toggle Overview Panel)",
    "Split Terminal": "터미널 분할 (Split Terminal)",
    "New Terminal Tab": "새 터미널 탭 (New Terminal Tab)",
    "Terminal: Add to Chat": "터미널: 대화에 추가 (Terminal: Add to Chat)",
    "Terminal: Select All": "터미널: 모두 선택 (Terminal: Select All)",
    "Upgrade to AI Ultra": "AI Ultra로 업그레이드 (Upgrade to AI Ultra)",
    "Enable AI credit overages": "한도 초과 시 AI 크레딧 사용 (Enable AI credit overages)",
    "Orchestrator Settings": "오케스트레이터 설정 (Orchestrator Settings)",
    "Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.": "오케스트레이터가 쓸 모델을 고릅니다. 크고 똑똑한 오케스트레이터 모델에 빠르고 저렴한 실행 모델을 함께 쓰면 적은 토큰으로 높은 품질을 얻을 수 있습니다.",
    "Orchestrator Model": "오케스트레이터 모델 (Orchestrator Model)",
    "Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.": "작업을 계획하고, 설계를 결정하고, 결과를 검토합니다. 최상위 모델을 고르세요. 모델 메뉴의 오케스트레이터 항목에서 대화마다 따로 고를 수도 있습니다.",
    "Executor Model": "실행 모델 (Executor Model)",
    "Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.": "검색, 수정, 빌드, 테스트로 계획을 실행합니다. 빠르고 저렴한 모델을 고르세요.",
    "Model Quota": "모델 할당량 (Model Quota)",
    "Developer": "개발자 (Developer)",
    "Developer-only tools. These settings do not affect other users.": "개발자 전용 도구입니다. 이 설정은 다른 사용자에게 영향을 주지 않습니다.",
    "Voice engine": "음성 엔진 (Voice engine)",
    "Whatever the voice-engine-addr flag serves you.": "voice-engine-addr 플래그가 지정한 엔진을 씁니다.",
    "Unread": "읽지 않음 (Unread)",
    "This Computer": "이 컴퓨터 (This Computer)",
    "No Project": "프로젝트 없음 (No Project)",
    "Ask anything, @ to mention, / for actions": "무엇이든 물어보세요 (@: 멘션, /: 명령어)",
    "Environment": "실행 환경 (Environment)",
    "Remote Agents Data": "원격 에이전트 데이터 (Remote Agents Data)",
    "Delete all Remote Agents data": "원격 에이전트 데이터를 모두 삭제합니다 (Delete all Remote Agents data)",
    "Delete All Data": "모든 데이터 삭제 (Delete All Data)",
    "Permissions": "권한 (Permissions)",
    "Configure what the agent can do in local and remote conversations.": "로컬 대화와 원격 대화에서 에이전트가 할 수 있는 작업을 설정합니다.",
    "This computer": "이 컴퓨터 (This computer)",
    "Remote": "원격 (Remote)",
    "Controls permissions for remote conversations.": "원격 대화의 권한을 설정합니다.",
    "Turbo": "터보 (Turbo)",
    "Advanced": "고급 (Advanced)",
    "Build With Google plugins": "Build With Google 플러그인 (Build With Google plugins)",
    "Browsing data": "인터넷 사용 기록 데이터 (Browsing data)",
    "Clear history, cookies and site data from the built-in browser, or manage cookies for each site.": "내장 브라우저의 방문 기록, 쿠키, 사이트 데이터를 지우거나 사이트별 쿠키를 관리합니다.",
    "Keyboard Shortcut": "단축키 (Keyboard Shortcut)",
    "Keyboard Shortcuts": "단축키 (Keyboard Shortcuts)",
    "Keyboard Shortcuts...": "단축키... (Keyboard Shortcuts...)",
    "Keyboard shortcut": "단축키 (Keyboard shortcut)",
    "Shortcut": "단축키 (Shortcut)",
    "Environments": "실행 환경 (Environments)",
    "Preferences": "환경설정 (Preferences)",
    "Preferences...": "환경설정... (Preferences...)",
    "Preference": "환경설정 (Preference)",
    "AGENT": "에이전트 (AGENT)",
    "Agent": "에이전트 (Agent)",
    "AGENTS": "에이전트 (AGENTS)",
    "Agents": "에이전트 (Agents)",
    "Configure your interface layout, chat input, application behavior, and workspace defaults.": "화면 구성, 채팅 입력, 앱 동작 및 워크스페이스 기본값을 설정합니다.",
    "Automatic check for updates": "업데이트 자동 확인 (Automatic check for updates)",
    "Main Agent": "메인 에이전트 (Main Agent)",
    "Main agent": "메인 에이전트 (Main agent)",
    "Dismiss": "닫기 (Dismiss)",
    "Dismiss all": "모두 닫기 (Dismiss all)",
    "Dismiss All": "모두 닫기 (Dismiss All)",
    "Introducing Gemini Helium": "Gemini Helium 소개 (Introducing Gemini Helium)",
    "The next evolution of Gemini models for efficient, fast tasks.": "효율적이고 빠른 작업을 위한 차세대 Gemini 모델입니다.",
    "What should we build today?": "오늘은 무엇을 만들어 볼까요?",
    "Hey, what should we build today?": "안녕하세요, 오늘은 무엇을 만들어 볼까요?",
    "Hey there, what should we build today?": "안녕하세요, 오늘은 무엇을 만들어 볼까요?",
    ", what should we build today?": "님, 오늘은 무엇을 만들어 볼까요?",
    "What can I help you with today?": "오늘은 어떤 작업을 도와드릴까요?",
    "What can I help with today?": "오늘은 어떤 작업을 도와드릴까요?",
    "What would you like to build today?": "오늘은 무엇을 만들어 볼까요?",
    "What are we building today?": "오늘은 무엇을 만들어 볼까요?",
    "Configure voice mode and speech dictation preferences.": "음성 모드와 음성 받아쓰기를 설정합니다.",
    "Configure model selection, orchestrator routing, and API keys.": "모델 선택, 오케스트레이터 라우팅 및 API 키를 설정합니다.",
    "API Keys": "API 키 (API Keys)",
    "API Key": "API 키 (API Key)",
    "Add your Google AI Studio key to use Gemini models at API pricing for chats on this computer.": "이 컴퓨터의 채팅에서 Gemini 모델을 API 요금으로 사용하려면 Google AI Studio 키를 추가하세요.",
    "Manage your plan, model quota, and credits.": "플랜, 모델 할당량 및 크레딧을 관리합니다.",
    "You are subscribed to the best Google AI plan.": "최상위 Google AI 플랜을 구독 중입니다.",
    "Control what the agent can access and run without asking for approval.": "에이전트가 승인 요청 없이 접근하고 실행할 수 있는 항목을 제어합니다.",
    "Cookies by Site": "사이트별 쿠키 (Cookies by Site)",
    "Cookies by site": "사이트별 쿠키 (Cookies by site)",
    "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by Browsing data → Clear.": "내장 브라우저가 사이트별로 저장하는 쿠키입니다. 사이트의 쿠키를 삭제하면 보통 해당 사이트에서 로그아웃됩니다. 기타 사이트 데이터(로컬 스토리지, IndexedDB, 캐시)는 인터넷 사용 기록 데이터 → 지우기에서만 삭제됩니다.",
    "Cookies the built-in browser stores for each site. Deleting a site's cookies usually signs you out of it. Other site data (local storage, IndexedDB, cache) is cleared only by": "내장 브라우저가 사이트별로 저장하는 쿠키입니다. 사이트의 쿠키를 삭제하면 보통 해당 사이트에서 로그아웃됩니다. 기타 사이트 데이터(로컬 스토리지, IndexedDB, 캐시)는 다음 경로에서만 삭제됩니다:",
    "Browsing data → Clear": "인터넷 사용 기록 데이터 → 지우기 (Browsing data → Clear)",
    "No sites have cookies in the built-in browser.": "내장 브라우저에 쿠키가 저장된 사이트가 없습니다.",
    "Clear Browsing Data?": "인터넷 사용 기록 데이터를 지우시겠습니까?",
    "Clear Browsing Data": "인터넷 사용 기록 데이터 지우기 (Clear Browsing Data)",
    "Choose what to clear from the built-in browser. It can't be undone.": "내장 브라우저에서 삭제할 항목을 선택하세요. 이 작업은 되돌릴 수 없습니다.",
    "Visited URLs and autocomplete suggestions.": "방문한 URL 및 자동 완성 추천 항목입니다.",
    "Cookies and other site data": "쿠키 및 기타 사이트 데이터 (Cookies and other site data)",
    "Cookies, site storage and cache. Signs you out of all sites in the built-in browser and reloads its open tabs.": "쿠키, 사이트 저장소 및 캐시입니다. 내장 브라우저의 모든 사이트에서 로그아웃되며 열려 있는 탭이 새로고침됩니다.",
    "Browser Actuation Permissions": "브라우저 조작 권한 (Browser Actuation Permissions)",
    "Execute URLs": "URL 실행 (Execute URLs)",
    "Allow/deny agent browser actuation access to specific URLs.": "특정 URL에 대한 에이전트의 브라우저 조작 접근을 허용하거나 차단합니다.",
    "Download files": "파일 다운로드 (Download files)",
    "Download Files": "파일 다운로드 (Download Files)",
    "Allow/deny agent browser file downloads from specific sites.": "특정 사이트에서 에이전트가 브라우저로 파일을 다운로드하도록 허용하거나 차단합니다.",
    "Add": "추가 (Add)",
    "Configure remote control, network secrets, environment variables, and runtime settings for your local and remote environments.": "로컬 및 원격 환경의 원격 제어, 네트워크 시크릿, 환경 변수 및 런타임 설정을 구성합니다.",
    "Network secrets": "네트워크 시크릿 (Network secrets)",
    "Network Secrets": "네트워크 시크릿 (Network Secrets)",
    "Never exposed inside your environment. Injected by the proxy only on requests to allowed hosts.": "실행 환경 내부에는 절대 노출되지 않으며, 허용된 호스트로의 요청에만 프록시가 주입합니다.",
    "No global network secrets saved yet.": "저장된 전역 네트워크 시크릿이 아직 없습니다.",
    "Environment variables": "환경 변수 (Environment variables)",
    "Environment Variables": "환경 변수 (Environment Variables)",
    "Available directly inside your environment. Code running in the environment can read these values.": "실행 환경 내부에서 바로 사용할 수 있습니다. 환경에서 실행되는 코드가 이 값을 읽을 수 있습니다.",
    "No global environment variables saved yet.": "저장된 전역 환경 변수가 아직 없습니다.",
    "Add Network Secret": "네트워크 시크릿 추가 (Add Network Secret)",
    "Never exposed inside your environment. The proxy injects this secret only on requests to allowed hosts.": "실행 환경 내부에는 절대 노출되지 않습니다. 프록시가 허용된 호스트로의 요청에만 이 시크릿을 주입합니다.",
    "Paste a single KEY=VALUE line or fill fields below": "KEY=VALUE 한 줄을 붙여넣거나 아래 항목을 입력하세요",
    "Name": "이름 (Name)",
    "Secret value": "시크릿 값 (Secret value)",
    "Allowed hosts": "허용된 호스트 (Allowed hosts)",
    "At least one host is required (comma-separated). Leaving this empty does not allow all hosts.": "최소 1개 이상의 호스트가 필요합니다(쉼표로 구분). 비워 두어도 모든 호스트가 허용되지는 않습니다.",
    "Auth format": "인증 형식 (Auth format)",
    "Placeholder env var": "플레이스홀더 환경 변수 (Placeholder env var)",
    "Your environment gets a fake placeholder value under this name. The proxy swaps in the real secret only on requests to allowed hosts.": "실행 환경에는 이 이름으로 가짜 플레이스홀더 값이 전달됩니다. 프록시가 허용된 호스트로의 요청에만 실제 시크릿으로 바꿔 넣습니다.",
    "Add Environment Variable": "환경 변수 추가 (Add Environment Variable)",
    "Code in the environment can read this value directly. Use Network Secrets for API keys instead.": "환경에서 실행되는 코드가 이 값을 직접 읽을 수 있습니다. API 키에는 대신 네트워크 시크릿을 사용하세요.",
    "Key": "키 (Key)",
    "Value": "값 (Value)",
    "Save Variable": "변수 저장 (Save Variable)",
    "Save Environment Variable": "환경 변수 저장 (Save Environment Variable)",
    "Save Secret": "시크릿 저장 (Save Secret)",
    "Save Network Secret": "네트워크 시크릿 저장 (Save Network Secret)",
    "Enter value (hidden after saving; multiline supported)": "값 입력 (저장 후 숨겨짐, 여러 줄 입력 가능)",
    "Local Windows environment": "로컬 Windows 환경 (Local Windows environment)",
    "The app is currently connected to a WSL distro. Reopening locally relaunches it directly on Windows.": "앱이 현재 WSL 배포판에 연결되어 있습니다. 로컬에서 다시 열면 Windows에서 직접 다시 시작됩니다.",
    "Local Windows Environment": "로컬 Windows 환경 (Local Windows Environment)",
    "Reopen Locally": "로컬에서 다시 열기 (Reopen Locally)",
    "Reopen locally": "로컬에서 다시 열기 (Reopen locally)",
    "Connect to WSL": "WSL에 연결 (Connect to WSL)",
    "connect": "연결 (connect)",
    "Disconnect": "연결 해제 (Disconnect)",
    "disconnect": "연결 해제 (disconnect)",
    "connected": "연결됨 (connected)",
    "Connected": "연결됨 (Connected)",
    "disconnected": "연결 해제됨 (disconnected)",
    "Disconnected": "연결 해제됨 (Disconnected)",
    "connecting": "연결 중 (connecting)",
    "Connecting": "연결 중 (Connecting)",
    "Connecting...": "연결 중... (Connecting...)",
    "Add Secret": "시크릿 추가 (Add Secret)",
    "Add secret": "시크릿 추가 (Add secret)",
    "Add variable": "변수 추가 (Add variable)",
    "Add Variable": "변수 추가 (Add Variable)",
    "Settings for conversations outside of projects.": "프로젝트 외부에서 진행되는 대화의 설정입니다.",
    "Customization token budget exceeded. Large customizations are excluded from context.": "커스터마이징 토큰 한도를 초과했습니다. 용량이 큰 커스터마이징 항목은 컨텍스트에서 제외됩니다.",
    "Needs review": "검토 필요 (Needs review)",
    "Guide and live docs workflow for Google Antigravity (AGY, `agy` CLI, App, IDE, extensions, Python SDK). Activate for questions on Antigravity features, models, sign-in, plans, Google Workspace, Gemini for business (Team Standard and Team Premium), pay-as-you-go (PAYG), pricing, billing, quotas, AI credits, upgrades, releases, or customizations—including short names (\"Neon\", \"Carbon\", \"Hydrogen\", \"Orchestrator\") when asking about models or plans, not unrelated products like Neon Postgres.": "Google Antigravity(AGY, `agy` CLI, 앱, IDE, 확장 프로그램, Python SDK) 가이드 및 실시간 문서 워크플로입니다. Antigravity 기능, 모델, 로그인, 플랜, Google Workspace, 비즈니스용 Gemini, 종량제(PAYG), 요금·결제, 할당량, AI 크레딧, 업그레이드, 릴리스, 커스터마이징 관련 질문에 사용합니다.",
    "Interactive guide to design, create, verify, and troubleshoot scheduled background automations. Use this skill when the user wants to create an automated or recurring scheduled task (e.g. \"summarize my emails every morning\", \"every Monday send me a to-do list\") or diagnose why an existing scheduled automation missed or failed to deliver. Also triggered by the /automation slash command.": "예약된 백그라운드 자동화를 설계·생성·검증하고 문제를 해결하는 대화형 가이드입니다. 정기 예약 작업을 만들거나 기존 자동화 실행 실패를 진단할 때 사용하며, /automation 명령어로도 실행됩니다.",
    "Manage local Antigravity conversations programmatically over HTTP+JSON: create a new conversation (with an optional initial prompt), list conversations, read conversation metadata and run state, rename, archive, pin, star, tag, or group conversations, and delete conversations. Use when the user asks to list, rename, pin, star, archive, delete, or start conversations, including the current one, or when a script, plugin, or automation needs to manage conversations outside of subagent tool calls.": "HTTP+JSON으로 로컬 Antigravity 대화를 프로그래밍 방식으로 관리합니다. 대화 생성, 목록 조회, 메타데이터·실행 상태 확인, 이름 변경, 보관, 고정, 즐겨찾기, 태그·그룹 지정 및 삭제를 지원합니다.",
    "Produces and verifies spreadsheets (.xlsx), documents (.docx), slide decks (.pptx), and PDFs (.pdf). Use when creating, editing, or filling .xlsx, .docx, .pptx, or .pdf files. Don't use for plain Markdown, source code, JSON/CSV/YAML data files, or interactive HTML widgets.": "스프레드시트(.xlsx), 문서(.docx), 프레젠테이션(.pptx), PDF(.pdf) 파일을 생성하고 검증합니다. 일반 마크다운, 소스 코드, 데이터 파일이나 HTML 위젯에는 사용하지 않습니다.",
    "Migrates the user's MCP servers, skills, slash commands, subagents, and instruction files from other coding agents (Claude Code, Codex, Cursor, Gemini CLI) into one new Antigravity plugin. Use when the user wants to bring over, import, or migrate their setup or config from another agent or tool. Don't use for installing Marketplace plugins or authoring a new plugin from scratch (use the plugin skill).": "다른 코딩 에이전트(Claude Code, Codex, Cursor, Gemini CLI)의 MCP 서버, 스킬, 슬래시 명령어, 서브에이전트, 지침 파일을 하나의 새 Antigravity 플러그인으로 이전합니다.",
    "How to manage and create plugins — namespaced bundles of skills, agents, rules, MCP servers and hooks that install, enable and disable as a single unit. Use this skill when the user wants to enable, disable, install or uninstall a plugin, when they want to create a new plugin, or when a new customization should be packaged into a plugin rather than left loose. Also triggered by the /plugin slash command. Don't use for the underlying customization system itself — discovery roots, loading priority, or authoring a standalone skill, agent, rule, hook or MCP server outside a plugin; see the customizations guide skill for those.": "스킬, 에이전트, 규칙, MCP 서버, 훅을 하나의 단위로 묶어 설치·관리하는 플러그인의 생성 및 관리 가이드입니다. 플러그인 설치·제거·활성화·비활성화 및 제작에 사용하며, /plugin 명령어로도 실행됩니다.",
    "(Preview & Quota Heavy) Run a swarm: several agents working in parallel on one task, each in its own conversation, collaborating through a shared message board. Use when the work splits into pieces that can be done at the same time, or when a second pair of eyes should check the first pair's work.": "(미리보기·할당량 집중 사용) 여러 에이전트가 각자의 대화에서 병렬로 작업하며 공유 메시지 보드로 협업하는 스웜(Swarm)을 실행합니다. 작업을 동시에 나누어 처리하거나 교차 검증이 필요할 때 사용합니다.",
    "ONLY for the native-swarm worker whose brief says it is the monitor. On a timer, it checks whether the whole swarm has stalled and calls on the one member who can unstick it. Coordinators and other workers: do not load this.": "네이티브 스웜에서 모니터 역할을 맡은 워커 전용 스킬입니다. 타이머를 통해 스웜 전체가 멈췄는지 점검하고 해결할 수 있는 담당 에이전트를 호출합니다.",
    "ONLY for the coordinator of an active /swarm session. What the coordinator writes so the Swarm UI's Overview can show the swarm's goal, its groups of work and a screenshot timeline; load it before you brief and add the first workers. Outside /swarm, do not load this.": "활성 /swarm 세션의 코디네이터 전용 스킬입니다. Swarm UI 개요 화면에 목표, 작업 그룹, 스크린샷 타임라인을 표시하기 위해 첫 워커를 추가하기 전에 불러옵니다.",
    "Unlock the power of agent swarms.": "에이전트 스웜(Swarm) 기능을 활성화합니다.",
    "Create, customize, and package UI theme plugins (color palettes, syntax highlighting, and optional Home and Chat wallpapers). Use when the user types /theme or asks to create, make, customize, change, tune, or fix a UI theme, restyle how the app looks, pick custom colors, or add a Home or Chat wallpaper. Don't use for general plugin lifecycle (use plugin) or styling standalone web apps.": "색상 팔레트, 구문 강조, 홈·채팅 배경화면을 포함한 UI 테마 플러그인을 만들고 커스터마이징·패키징합니다. /theme 명령어나 앱 테마 변경 요청 시 사용합니다.",
    "Discover UI plugin panels relevant to the current task and surface a one-click pill in chat to open (toggle) them in the side pane. Use when a running UI plugin's panel would help with what the user is doing, or right after the user enables a new UI plugin pane and a shortcut to open it is handy.": "현재 작업과 관련된 UI 플러그인 패널을 찾아 채팅창에 원클릭 바로가기 버튼을 표시하여 사이드 패널을 쉽게 열거나 닫을 수 있게 합니다.",
    "From settings": "설정 기본값 (From settings)",
    "Run commands in sandbox; ask before sensitive operations.": "샌드박스에서 명령을 실행하고, 민감한 작업 전에는 확인을 요청합니다.",
    "Auto": "자동 (Auto)",
    "Automatically decide if commands run.": "명령 실행 여부를 자동으로 판단합니다.",
    "Run all commands without restrictions.": "제한 없이 모든 명령을 실행합니다.",
    "Build me a web app": "웹 앱 만들어 보기",
    "Add a Gemini feature to my app": "내 앱에 Gemini 기능 추가하기",
    "Bring over my setup from other Agentic Developer Tools": "다른 에이전트 개발 도구에서 설정 가져오기",
    "Weekly limit": "주간 한도 (Weekly limit)",
    "Weekly Limit": "주간 한도 (Weekly Limit)",
    "5h limit": "5시간 한도 (5h limit)",
    "5-hour limit": "5시간 한도 (5-hour limit)",
    "5-Hour Limit": "5시간 한도 (5-Hour Limit)",
    "Thinking effort": "사고 수준 (Thinking effort)",
    "Low": "낮음 (Low)",
    "Medium": "보통 (Medium)",
    "High": "높음 (High)",
    "New": "신규 (New)",
    "Where should we pick up?": "어디서부터 이어서 할까요?",
    "Select Model": "모델 선택 (Select Model)",
    "Select model": "모델 선택 (Select model)",
    "Open Folder": "폴더 열기 (Open Folder)",
    "Clone Repository": "저장소 복제 (Clone Repository)",
    "Workspaces": "워크스페이스 (Workspaces)",
    "Show More...": "더 보기... (Show More...)",
    "Google Extensions": "Google 확장 프로그램 (Google Extensions)",
    "Download": "다운로드 (Download)",
    "Tab Settings": "탭 설정 (Tab Settings)",
    "Show All": "모두 보기 (Show All)",
    "Show all": "모두 보기 (Show all)",
    "What's next?": "다음에는 무엇을 해볼까요?",
    "No automations yet": "아직 자동화가 없습니다 (No automations yet)",
    "Run a prompt on a schedule, like a morning summary of yesterday's changes. Runs show up here.": "어제의 변경 사항을 아침마다 요약하는 것처럼 일정에 따라 프롬프트를 실행할 수 있습니다. 실행 기록이 여기에 표시됩니다.",
    "Remote Conversations": "원격 대화 (Remote Conversations)",
    "Remote Control Instances": "원격 제어 인스턴스 (Remote Control Instances)",
    "No instances yet.": "아직 인스턴스가 없습니다.",
    "No instances yet": "아직 인스턴스가 없습니다 (No instances yet)",
    "Get started": "시작하기 (Get started)",
    "Get Started": "시작하기 (Get Started)",
    "Download Desktop App": "데스크톱 앱 다운로드 (Download Desktop App)",
    "Added plugins are available in new conversations and sync with Antigravity app.": "추가된 플러그인은 새 대화에서 사용할 수 있으며 Antigravity 앱과 동기화됩니다.",
    "Search plugins": "플러그인 검색 (Search plugins)",
    "Search plugins...": "플러그인 검색... (Search plugins...)",
    "Featured": "추천 (Featured)",
    "Installed": "설치됨 (Installed)",
    "Connect to Google Workspace, including Docs, Sheets, Slides, Drive, Calendar, and Gmail.": "Docs, Sheets, Slides, Drive, Calendar, Gmail 등 Google Workspace에 연결합니다.",
    "Build with Google": "Google과 함께 개발하기 (Build with Google)",
    "Build on Google's developer platforms, including Android, Chrome, Gemini, and Google Cloud.": "Android, Chrome, Gemini, Google Cloud 등 Google 개발자 플랫폼을 기반으로 개발합니다.",
    "Design, Creative & Media": "디자인 · 크리에이티브 · 미디어 (Design, Creative & Media)",
    "Design, creative, and media tools.": "디자인, 크리에이티브 및 미디어 도구입니다.",
    "Science": "과학 연구 (Science)",
    "Agent skills, databases, and interactive viewers for scientific research.": "과학 연구를 위한 에이전트 스킬, 데이터베이스 및 인터랙티브 뷰어입니다.",
    "Productivity & Project Management": "생산성 및 프로젝트 관리 (Productivity & Project Management)",
    "Plan work, track issues, sign documents, and manage your notes and files.": "작업을 계획하고 이슈를 추적하며 문서 서명, 메모 및 파일을 관리합니다.",
    "Cloud Hosting & Deployment": "클라우드 호스팅 및 배포 (Cloud Hosting & Deployment)",
    "Deploy and host your apps, sites, and their backends.": "앱, 사이트 및 백엔드를 배포하고 호스팅합니다.",
    "Developer Tools": "개발자 도구 (Developer Tools)",
    "APIs, services, and tools to build, test, secure, and run your apps.": "앱을 개발, 테스트, 보안 강화 및 실행하기 위한 API, 서비스 및 도구입니다.",
    "Business": "비즈니스 (Business)",
    "Payments, CRM, accounting, data, identity, customer support, marketing, and workflow automation.": "결제, CRM, 회계, 데이터, 인증, 고객 지원, 마케팅 및 워크플로 자동화 도구입니다.",
    "More Plugins": "더 많은 플러그인 (More Plugins)",
    "Explore other marketplace plugins": "다른 마켓플레이스 플러그인 살펴보기",
    "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here: https://policies.google.com/privacy": "Google은 서드파티 개발자 도구의 가용성이나 기능을 제어하지 않습니다. Antigravity 인스턴스에 연결된 서드파티 개발자 도구의 데이터는 Google과 공유될 수 있으며, Google은 Google 개인정보처리방침(https://policies.google.com/privacy)에 따라 해당 데이터를 보호합니다.",
    "Google does not control the availability or functionality of third party developer tools. Your data from third party developer tools connected to your Antigravity instance may be shared with Google. Google will protect any such data in accordance with the Google Privacy Policy, found here:": "Google은 서드파티 개발자 도구의 가용성이나 기능을 제어하지 않습니다. Antigravity 인스턴스에 연결된 서드파티 개발자 도구의 데이터는 Google과 공유될 수 있으며, Google은 다음 Google 개인정보처리방침에 따라 해당 데이터를 보호합니다:",
    "Read, create, and edit Google Docs documents": "Google Docs 문서를 읽고 생성하며 편집합니다.",
    "Read, create, and edit Google Sheets spreadsheets": "Google Sheets 스프레드시트를 읽고 생성하며 편집합니다.",
    "Read, create, and edit Google Slides presentations": "Google Slides 프레젠테이션을 읽고 생성하며 편집합니다.",
    "Read, search, and manage files in Google Drive": "Google Drive의 파일을 읽고 검색하며 관리합니다.",
    "Read, create, and manage Google Calendar events": "Google Calendar 일정을 읽고 생성하며 관리합니다.",
    "Search, read, draft, and send emails in Gmail": "Gmail에서 이메일을 검색·읽기·임시저장 및 전송합니다.",
    "Build applications and shell workflows with the Gemini Interactions API, Decisions API, Live API, Embeddings and File Search RAG, Genie 4 interactive worlds, and Gemini API CLI, including text, image, video, speech, and music generation, managed agents, and real-time multimodal streaming.": "Gemini Interactions API, Decisions API, Live API, 임베딩·File Search RAG, Genie 4 인터랙티브 월드, Gemini API CLI로 텍스트·이미지·영상·음성·음악 생성과 실시간 멀티모달 스트리밍 앱 및 워크플로를 구축합니다.",
    "Reliable automation, in-depth debugging, and performance analysis in Chrome using Chrome DevTools and Puppeteer": "Chrome DevTools와 Puppeteer를 사용해 Chrome에서 안정적인 자동화, 심층 디버깅 및 성능 분석을 수행합니다.",
    "Core tools and knowledge required to develop for Android.": "Android 개발에 필요한 핵심 도구와 가이드를 제공합니다.",
    "Prototype, build & run modern apps that users love with Firebase's backend, AI, and operational infrastructure.": "Firebase의 백엔드, AI 및 운영 인프라로 최신 앱을 빠르게 프로토타이핑하고 구축·운영합니다.",
    "Using the Google Antigravity Python SDK to build AI agents": "Google Antigravity Python SDK를 사용해 AI 에이전트를 구축합니다.",
    "Keep your coding agent up to date with the latest web best practices.": "코딩 에이전트가 최신 웹 개발 모범 사례를 유지하도록 지원합니다.",
    "Build, deploy, and operate on Google Cloud from your coding agent: get a no-cost project (if eligible) and ship a full-stack web app using Cloud Run and Firebase, or work safely in an existing Google Cloud codebase with gcloud, authentication, and grounded Google Cloud documentation.": "코딩 에이전트에서 Google Cloud 앱을 구축·배포·운영합니다. 자격 충족 시 무료 프로젝트로 Cloud Run·Firebase 풀스택 웹앱을 배포하거나 기존 Google Cloud 코드베이스에서 gcloud·인증·공식 문서를 활용해 안전하게 작업합니다.",
    "Disable": "비활성화 (Disable)",
    "Enable": "활성화 (Enable)",
    "Remove": "제거 (Remove)",
    "Install": "설치 (Install)",
    "Uninstall": "제거 (Uninstall)",
    "Most popular first": "인기순 (Most popular first)",
    "Alphabetical": "이름순 (Alphabetical)",
    "Newest first": "최신순 (Newest first)",
    "Recently added": "최근 추가순 (Recently added)",
    "Category": "카테고리 (Category)",
    "Categories": "카테고리 (Categories)",
    "All categories": "전체 카테고리 (All categories)",
    "All Categories": "전체 카테고리 (All Categories)",
    "Project": "프로젝트 (Project)",
    "Title": "제목 (Title)",
    "Trigger": "트리거 (Trigger)",
    "Instructions": "지침 (Instructions)",
    "Runs even when your computer is off. Schedules only.": "컴퓨터가 꺼져 있어도 실행됩니다. 예약 일정만 지원합니다.",
    "Required to create: title, trigger, instructions": "생성에 필요한 항목: 제목, 트리거, 지침",
    "Scheduled": "예약 실행 (Scheduled)",
    "Manual": "수동 실행 (Manual)",
    "Create": "생성 (Create)",
    "Connect your first instance": "첫 번째 인스턴스 연결 (Connect your first instance)",
    "Run Antigravity on your machine and drive it from here.": "내 컴퓨터에서 Antigravity를 실행하고 이곳에서 원격으로 제어하세요.",
    "Open Antigravity and sign in with this Google Account.": "Antigravity를 열고 이 Google 계정으로 로그인하세요.",
    "and sign in with this Google Account.": "— 이 Google 계정으로 로그인하세요.",
    "In Settings › Environments, turn on Remote Control.": "설정 › 실행 환경에서 원격 제어를 켜세요.",
    "In Settings › Environments, turn on": "설정 › 실행 환경에서 다음을 켜세요:",
    "Settings › Environments": "설정 › 실행 환경 (Settings › Environments)",
    ", turn on": "에서 다음을 켜세요:",
    "Leave it running. The instance will appear here within a minute.": "앱을 켜 두세요. 1분 안에 인스턴스가 여기에 표시됩니다.",
    "View the docs": "문서 보기 (View the docs)",
    "Using the CLI?": "CLI를 사용 중이신가요?",
    "· Using the CLI?": "· CLI를 사용 중이신가요?",
    "CLI guide": "CLI 가이드 (CLI guide)",
    "Select Resource(s)": "리소스 선택 (Select Resource(s))",
    "Add Resource": "리소스 추가 (Add Resource)",
    "Uploaded files and connected resources are mounted in your cloud environment.": "업로드된 파일과 연결된 리소스는 클라우드 환경에 마운트됩니다.",
    "Skip": "건너뛰기 (Skip)",
    "Group By": "그룹 기준 (Group By)",
    "Sort Conversations": "대화 정렬 (Sort Conversations)",
    "Sort Projects": "프로젝트 정렬 (Sort Projects)",
    "Filter": "필터 (Filter)",
    "Auto Pin": "자동 고정 (Auto Pin)",
    "Archived Only": "보관된 항목만 (Archived Only)",
    "Mark All as Read": "모두 읽음으로 표시 (Mark All as Read)",
    "Status": "상태 (Status)",
    "None": "없음 (None)",
    "Last Updated": "최근 업데이트순 (Last Updated)",
    "Last Prompt": "최근 질문순 (Last Prompt)",
    "Custom Order": "사용자 지정 순서 (Custom Order)",
    "Last 7 days": "최근 7일 (Last 7 days)",
    "Rename": "이름 변경 (Rename)",
    "Pin": "고정 (Pin)",
    "Unpin": "고정 해제 (Unpin)",
    "Mark Unread": "읽지 않음으로 표시 (Mark Unread)",
    "Mark Read": "읽음으로 표시 (Mark Read)",
    "Move to Group": "그룹으로 이동 (Move to Group)",
    "Move to Project": "프로젝트로 이동 (Move to Project)",
    "Open in New Tab": "새 탭에서 열기 (Open in New Tab)",
    "Fork": "대화 분기 (Fork)",
    "Split": "화면 분할 (Split)",
    "Archive": "보관 (Archive)",
    "Unarchive": "보관 해제 (Unarchive)",
    "New Group": "새 그룹 (New Group)",
    "New Project...": "새 프로젝트... (New Project...)",
    "Conversation Name": "대화 이름 (Conversation Name)",
    "Conversation ID": "대화 ID (Conversation ID)",
    "Project Name": "프로젝트 이름 (Project Name)",
    "Fork in New Sandbox": "새 샌드박스에서 분기 (Fork in New Sandbox)",
    "Split Right": "오른쪽으로 분할 (Split Right)",
    "Split Down": "아래로 분할 (Split Down)",
    "Display Options": "표시 옵션 (Display Options)",
    "Display options": "표시 옵션 (Display options)",
    "Create New Project": "새 프로젝트 생성 (Create New Project)",
    "Create new project": "새 프로젝트 생성 (Create new project)",
    "Archive Conversations": "대화 보관 (Archive Conversations)",
    "Archive Conversation": "대화 보관 (Archive Conversation)",
    "Unarchive Conversations": "대화 보관 해제 (Unarchive Conversations)",
    "Unarchive Conversation": "대화 보관 해제 (Unarchive Conversation)",
    "Search Conversations": "대화 검색 (Search Conversations)",
    "Search conversations": "대화 검색 (Search conversations)",
    "Search Conversations...": "대화 검색... (Search Conversations...)",
    "Search conversations...": "대화 검색... (Search conversations...)",
    "No projects found": "프로젝트를 찾을 수 없습니다 (No projects found)",
    "No projects found.": "프로젝트를 찾을 수 없습니다.",
    "No conversations found": "대화를 찾을 수 없습니다 (No conversations found)",
    "No conversations found.": "대화를 찾을 수 없습니다.",
    "No results found": "검색 결과가 없습니다 (No results found)",
    "No results found.": "검색 결과가 없습니다.",
    "Add Context": "컨텍스트 추가 (Add Context)",
    "Add context": "컨텍스트 추가 (Add context)",
    "Extra High": "매우 높음 (Extra High)",
    "Extra high": "매우 높음 (Extra high)",
    "Remote Permissions": "원격 권한 (Remote Permissions)",
    "Remote permissions": "원격 권한 (Remote permissions)",
    "Record Audio": "음성 녹음 (Record Audio)",
    "Record audio": "음성 녹음 (Record audio)",
    "Stop Recording": "녹음 중지 (Stop Recording)",
    "Stop recording": "녹음 중지 (Stop recording)",
    "Start Voice Mode": "음성 모드 시작 (Start Voice Mode)",
    "Start voice mode": "음성 모드 시작 (Start voice mode)",
    "End Voice Mode": "음성 모드 종료 (End Voice Mode)",
    "Stop Voice Mode": "음성 모드 종료 (Stop Voice Mode)",
    "Google Account": "Google 계정 (Google Account)",
    "Manage your Google Account": "Google 계정 관리 (Manage your Google Account)",
    "Switch account": "계정 전환 (Switch account)",
    "Switch Account": "계정 전환 (Switch Account)",
    "Sign out": "로그아웃 (Sign out)",
    "Send feedback": "피드백 보내기 (Send feedback)",
    "Send Feedback": "피드백 보내기 (Send Feedback)",
    "Toggle Right Panel": "오른쪽 패널 전환 (Toggle Right Panel)",
    "Toggle right panel": "오른쪽 패널 전환 (Toggle right panel)",
    "Toggle Side Panel (Ctrl+Alt+B)": "사이드 패널 전환 (Toggle Side Panel (Ctrl+Alt+B))",
    "What's the issue?": "어떤 문제가 발생했나요?",
    "Tell us more": "자세히 알려주세요",
    "We may email you for more information or updates": "추가 정보 확인이나 업데이트 안내를 위해 이메일을 보낼 수 있습니다",
    "description": "설명 (description)",
    "A diagnostics file will be attached with page logs. To include agent details, open the conversation before sending feedback.": "페이지 로그가 포함된 진단 파일이 첨부됩니다. 에이전트 세부 정보를 포함하려면 피드백을 보내기 전에 해당 대화를 여세요.",
    "Choose Antigravity's Voice": "Antigravity 음성 선택 (Choose Antigravity's Voice)",
    "Powered by Gemini Live · You can change this in Settings later.": "Gemini Live 제공 · 나중에 설정에서 변경할 수 있습니다.",
    "Powered by Gemini Live · You can change this in": "Gemini Live 제공 · 나중에",
    "later.": "에서 변경할 수 있습니다.",
    "Clear and friendly": "맑고 친근한 목소리",
    "Confident and clear": "자신감 있고 또렷한 목소리",
    "Warm and engaging": "따뜻하고 생동감 있는 목소리",
    "Warm and approachable": "따뜻하고 편안한 목소리",
    "Deep and velvety": "깊고 부드러운 목소리",
    "Bright and expressive": "밝고 표현력이 풍부한 목소리",
    "Calm and steady": "차분하고 안정적인 목소리",
    "Smooth and natural": "부드럽고 자연스러운 목소리",
    "Voice dictation error": "음성 받아쓰기 오류 (Voice dictation error)",
    "Permission was denied. Allow microphone access in your browser or system settings and try again.": "권한이 거부되었습니다. 브라우저 또는 시스템 설정에서 마이크 접근을 허용한 뒤 다시 시도하세요.",
    "Chat Layout": "채팅 레이아웃 (Chat Layout)",
    "Conversation width": "대화창 너비 (Conversation width)",
    "Markdown artifact width": "마크다운 아티팩트 너비 (Markdown artifact width)",
    "Configure the default width of markdown artifacts.": "마크다운 아티팩트의 기본 너비를 설정합니다.",
    "Side Panel": "사이드 패널 (Side Panel)",
    "Floating chat input": "플로팅 채팅 입력창 (Floating chat input)",
    "Show a floating input bar at the bottom when the side panel is maximized.": "사이드 패널을 최대화했을 때 하단에 플로팅 입력창을 표시합니다.",
    "Accessibility": "접근성 (Accessibility)",
    "Custom context menus": "사용자 지정 컨텍스트 메뉴 (Custom context menus)",
    "Replace the default browser right-click menu with quick actions.": "기본 브라우저 우클릭 메뉴를 빠른 작업 메뉴로 대체합니다.",
    "Screen reader mode": "스크린 리더 모드 (Screen reader mode)",
    "Optimize the interface and terminal output for screen readers.": "인터페이스와 터미널 출력을 스크린 리더에 맞게 최적화합니다.",
    "Configure model selection and orchestrator routing.": "모델 선택 및 오케스트레이터 라우팅을 설정합니다.",
    "Download Antigravity": "Antigravity 다운로드 (Download Antigravity)",
    "Refresh": "새로고침 (Refresh)",
    "Refreshing...": "새로고침 중... (Refreshing...)",
    "Google Workspace": "Google 워크스페이스 (Google Workspace)",
    "See more": "더 보기 (See more)",
    "See less": "접기 (See less)",
    "Show less": "접기 (Show less)"
};
  const EXACT = isBilingual ? BILINGUAL_EXACT : KOREAN_EXACT;
  const PLACEHOLDERS = isBilingual ? {
    "Ask a question, describe a task, or use / for commands": "질문하거나 작업을 설명하세요 (명령어: /)",
    "Ask a question, describe a task, or use / for commands...": "질문하거나 작업을 설명하세요 (명령어: /)...",
    "Search...": "검색 (Search)...",
    "Search": "검색 (Search)",
    "Filter...": "필터 (Filter)...",
    "Type a message...": "메시지를 입력하세요...",
    "Add a custom rule...": "사용자 지정 규칙 추가...",
    "Ask anything, @ to mention, / for actions": "무엇이든 물어보세요 (@: 멘션, /: 명령어)",
    "Ask anything, @ to mention, / for commands": "무엇이든 물어보세요 (@: 멘션, /: 명령어)",
    "Ask anything, @ to mention, / for actions...": "무엇이든 물어보세요 (@: 멘션, /: 명령어)...",
    "Ask anything, @ to mention, / for commands...": "무엇이든 물어보세요 (@: 멘션, /: 명령어)..."
  } : {
    "Ask a question, describe a task, or use / for commands": "질문하거나 작업을 설명하세요 (명령어: /)",
    "Ask a question, describe a task, or use / for commands...": "질문하거나 작업을 설명하세요 (명령어: /)...",
    "Search...": "검색...",
    "Search": "검색",
    "Filter...": "필터...",
    "Type a message...": "메시지를 입력하세요...",
    "Add a custom rule...": "사용자 지정 규칙 추가...",
    "Ask anything, @ to mention, / for actions": "무엇이든 물어보세요 (@: 멘션, /: 명령어)",
    "Ask anything, @ to mention, / for commands": "무엇이든 물어보세요 (@: 멘션, /: 명령어)",
    "Ask anything, @ to mention, / for actions...": "무엇이든 물어보세요 (@: 멘션, /: 명령어)...",
    "Ask anything, @ to mention, / for commands...": "무엇이든 물어보세요 (@: 멘션, /: 명령어)..."
  };

  // 속성 번역 대상만 선택해 전체 DOM 순회 비용을 줄입니다.
  const ATTR_SELECTOR = '[placeholder],[title],[aria-label],[data-tooltip]';

  const translatedValues = new Set(Object.values(EXACT));
  translatedValues.add('일반설정 (General)');
  translatedValues.add('일반 (General)');
  translatedValues.add('일반설정');
  translatedValues.add('일반');

  // 노드마다 번역기가 마지막으로 써 넣은 값을 기억합니다.
  // 앱이 같은 노드에 영어를 다시 써 넣으면 값이 달라지므로 다시 번역합니다.
  const processedNodes = new WeakMap();

  function shouldIgnore(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = el.tagName;
    if (['CODE', 'PRE', 'SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'CANVAS', 'TEXTAREA'].includes(tag)) {
      return true;
    }
    if (el.closest && (
      el.closest('pre') ||
      el.closest('code') ||
      el.closest('.monaco-editor') ||
      el.closest('.code-block') ||
      el.closest('.xterm') ||
      el.closest('.terminal') ||
      el.closest('.markdown') ||
      el.closest('.prose') ||
      el.closest('.explorer-viewlet') ||
      el.closest('.tabs-container') ||
      el.closest('.monaco-breadcrumbs') ||
      el.closest('.suggest-widget')
    )) {
      return true;
    }
    return false;
  }

  function formatTime(str) {
    if (!str) return '';
    return str
      .replace(/(\d+)\s*days?/gi, '$1일')
      .replace(/(\d+)\s*hours?/gi, '$1시간')
      .replace(/(\d+)\s*minutes?/gi, '$1분')
      .replace(/(\d+)\s*seconds?/gi, '$1초')
      .replace(/(\d+)\s*d\b/gi, '$1일')
      .replace(/(\d+)\s*h\b/gi, '$1시간')
      .replace(/(\d+)\s*m\b/gi, '$1분')
      .replace(/(\d+)\s*s\b/gi, '$1초')
      .replace(/,\s*/g, ' ');
  }

  const DYNAMIC_PATTERNS = isBilingual ? [
    {
      regex: /^You have used some of your weekly limit, it will fully refresh in (.*?)\.?$/i,
      replacer: (_, time) => `주간 한도를 일부 사용했습니다. ${formatTime(time)} 후에 완전히 충전됩니다. (Weekly Limit)`
    },
    {
      regex: /^You have used some of your 5-hour limit, it will fully refresh in (.*?)\.?$/i,
      replacer: (_, time) => `5시간 한도를 일부 사용했습니다. ${formatTime(time)} 후에 완전히 충전됩니다. (5-Hour Limit)`
    },
    {
      regex: /^([\d\.]+)%\s*of the customization budget is available\.?$/i,
      replacer: (_, pct) => `커스터마이징 용량의 ${pct}%를 사용할 수 있습니다.`
    },
    {
      regex: /^Your Plan:\s*(.*)$/i,
      replacer: (_, plan) => `현재 플랜 (Your Plan): ${plan}`
    },
    {
      regex: /^Plugin:\s*(.*)$/i,
      replacer: (_, plugin) => `플러그인 (Plugin): ${plugin}`
    },
    {
      regex: /^Show (\d+) breakdowns?$/i,
      replacer: (_, num) => `세부 내역 ${num}개 보기 (Show breakdowns)`
    },
    {
      regex: /^Permanently delete (.*?)\.?$/i,
      replacer: (_, proj) => `프로젝트 ${proj}을(를) 영구적으로 삭제합니다.`
    },
    {
      regex: /^([\d,]+) \/ ([\d,]+) tokens \(([\d.]+%)\)$/i,
      replacer: (...m) => "$1 / $2 토큰 ($3)".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^\(([\d,]+) tokens\) ([\d.]+%)$/i,
      replacer: (...m) => "($1 토큰) $2".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Rules: ([\d,]+) tokens$/i,
      replacer: (...m) => "규칙 (Rules): $1 토큰".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Skills: ([\d,]+) tokens$/i,
      replacer: (...m) => "스킬 (Skills): $1 토큰".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Mcp Tools: ([\d,]+) tokens$/i,
      replacer: (...m) => "MCP 도구 (MCP Tools): $1 토큰".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Send feedback as (.+)$/i,
      replacer: (...m) => "$1 계정으로 피드백 보내기".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Introducing (Gemini .+)$/i,
      replacer: (...m) => "$1 소개 (Introducing $1)".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+should\s+we\s+build\s+today\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 무엇을 만들어 볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+can\s+I\s+help\s+(?:you\s+)?with\s+today\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 어떤 작업을 도와드릴까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+would\s+you\s+like\s+to\s+build(?:\s+today)?\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 무엇을 만들어 볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+are\s+we\s+building\s+today\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 무엇을 만들어 볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Resets in (.+)$/i,
      replacer: (_, time) => `${formatTime(time)} 후 초기화`
    },
    {
      regex: /^(\d+(?:\.\d+)?)%\s*left$/i,
      replacer: (_, pct) => `${pct}% 남음`
    },
    {
      regex: /^Required to create:\s*(.+)$/i,
      replacer: (_, fields) => '생성에 필요한 항목: ' + fields
        .replace(/\btitle\b/gi, '제목')
        .replace(/\btrigger\b/gi, '트리거')
        .replace(/\binstructions\b/gi, '지침')
        .replace(/\bschedule\b/gi, '일정')
        .replace(/\bproject\b/gi, '프로젝트')
    },
    {
      regex: /^Google Account([\s\S]+)$/i,
      replacer: (_, rest) => `Google 계정${rest}`
    },
    {
      regex: /^Welcome back,\s+([^.?!]+?)\.\s+Where\s+should\s+we\s+pick\s+up\??$/i,
      replacer: (...m) => "다시 오신 것을 환영합니다, $1님. 어디서부터 이어서 할까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Welcome back,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "다시 오신 것을 환영합니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good morning,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "좋은 아침입니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good afternoon,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "좋은 오후입니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good evening,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "좋은 저녁입니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good to see you,\s+([^.?!]+?)\.\s+What's\s+next\??$/i,
      replacer: (...m) => "반갑습니다, $1님. 다음에는 무엇을 해볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good to see you,\s+([^.?!]+?)[!.]?$/i,
      replacer: (...m) => "반갑습니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Use (Fola|Arlo|Cleo|Finn|Gero|Lora|Neno|Puck|Charon|Kore|Fenrir|Aoede|Leda|Orus|Zephyr|Sora|Milo|Tessa|Rhea|Kai|Aria|Leo|Maya|Zoe)$/i,
      replacer: (...m) => "$1 사용하기 (Use $1)".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^See (\d+) more$/i,
      replacer: (...m) => "$1개 더 보기 (See $1 more)".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Show (\d+) more$/i,
      replacer: (...m) => "$1개 더 보기 (Show $1 more)".replace(/\$(\d)/g, (_, i) => m[+i])
    }
  ] : [
    {
      regex: /^You have used some of your weekly limit, it will fully refresh in (.*?)\.?$/i,
      replacer: (_, time) => `주간 한도를 일부 사용했습니다. ${formatTime(time)} 후에 완전히 충전됩니다.`
    },
    {
      regex: /^You have used some of your 5-hour limit, it will fully refresh in (.*?)\.?$/i,
      replacer: (_, time) => `5시간 한도를 일부 사용했습니다. ${formatTime(time)} 후에 완전히 충전됩니다.`
    },
    {
      regex: /^([\d\.]+)%\s*of the customization budget is available\.?$/i,
      replacer: (_, pct) => `커스터마이징 용량의 ${pct}%를 사용할 수 있습니다.`
    },
    {
      regex: /^Your Plan:\s*(.*)$/i,
      replacer: (_, plan) => `현재 플랜: ${plan}`
    },
    {
      regex: /^Plugin:\s*(.*)$/i,
      replacer: (_, plugin) => `플러그인: ${plugin}`
    },
    {
      regex: /^Show (\d+) breakdowns?$/i,
      replacer: (_, num) => `세부 내역 ${num}개 보기`
    },
    {
      regex: /^Permanently delete (.*?)\.?$/i,
      replacer: (_, proj) => `프로젝트 ${proj}을(를) 영구적으로 삭제합니다.`
    },
    {
      regex: /^([\d,]+) \/ ([\d,]+) tokens \(([\d.]+%)\)$/i,
      replacer: (...m) => "$1 / $2 토큰 ($3)".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^\(([\d,]+) tokens\) ([\d.]+%)$/i,
      replacer: (...m) => "($1 토큰) $2".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Rules: ([\d,]+) tokens$/i,
      replacer: (...m) => "규칙: $1 토큰".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Skills: ([\d,]+) tokens$/i,
      replacer: (...m) => "스킬: $1 토큰".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Mcp Tools: ([\d,]+) tokens$/i,
      replacer: (...m) => "MCP 도구: $1 토큰".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Send feedback as (.+)$/i,
      replacer: (...m) => "$1 계정으로 피드백 보내기".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Introducing (Gemini .+)$/i,
      replacer: (...m) => "$1 소개".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+should\s+we\s+build\s+today\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 무엇을 만들어 볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+can\s+I\s+help\s+(?:you\s+)?with\s+today\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 어떤 작업을 도와드릴까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+would\s+you\s+like\s+to\s+build(?:\s+today)?\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 무엇을 만들어 볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Hey\s+(.+?),\s+what\s+are\s+we\s+building\s+today\??$/i,
      replacer: (...m) => "안녕하세요 $1님, 오늘은 무엇을 만들어 볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Resets in (.+)$/i,
      replacer: (_, time) => `${formatTime(time)} 후 초기화`
    },
    {
      regex: /^(\d+(?:\.\d+)?)%\s*left$/i,
      replacer: (_, pct) => `${pct}% 남음`
    },
    {
      regex: /^Required to create:\s*(.+)$/i,
      replacer: (_, fields) => '생성에 필요한 항목: ' + fields
        .replace(/\btitle\b/gi, '제목')
        .replace(/\btrigger\b/gi, '트리거')
        .replace(/\binstructions\b/gi, '지침')
        .replace(/\bschedule\b/gi, '일정')
        .replace(/\bproject\b/gi, '프로젝트')
    },
    {
      regex: /^Google Account([\s\S]+)$/i,
      replacer: (_, rest) => `Google 계정${rest}`
    },
    {
      regex: /^Welcome back,\s+([^.?!]+?)\.\s+Where\s+should\s+we\s+pick\s+up\??$/i,
      replacer: (...m) => "다시 오신 것을 환영합니다, $1님. 어디서부터 이어서 할까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Welcome back,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "다시 오신 것을 환영합니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good morning,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "좋은 아침입니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good afternoon,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "좋은 오후입니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good evening,\s+([^.?!]+?)!?$/i,
      replacer: (...m) => "좋은 저녁입니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good to see you,\s+([^.?!]+?)\.\s+What's\s+next\??$/i,
      replacer: (...m) => "반갑습니다, $1님. 다음에는 무엇을 해볼까요?".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Good to see you,\s+([^.?!]+?)[!.]?$/i,
      replacer: (...m) => "반갑습니다, $1님!".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Use (Fola|Arlo|Cleo|Finn|Gero|Lora|Neno|Puck|Charon|Kore|Fenrir|Aoede|Leda|Orus|Zephyr|Sora|Milo|Tessa|Rhea|Kai|Aria|Leo|Maya|Zoe)$/i,
      replacer: (...m) => "$1 사용하기".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^See (\d+) more$/i,
      replacer: (...m) => "$1개 더 보기".replace(/\$(\d)/g, (_, i) => m[+i])
    },
    {
      regex: /^Show (\d+) more$/i,
      replacer: (...m) => "$1개 더 보기".replace(/\$(\d)/g, (_, i) => m[+i])
    }
  ];

  function translateNode(node) {
    if (!node || node.nodeType !== 3) return;
    if (processedNodes.get(node) === node.nodeValue) return;

    const val = node.nodeValue;
    if (!val) return;
    const trimmed = val.trim();
    if (!trimmed) return;

    // General 특수 처리: 사이드바는 '일반설정', 본문 섹션은 '일반'
    if (
      trimmed === 'General' ||
      trimmed === 'general' ||
      trimmed === '일반설정' ||
      trimmed === '일반' ||
      trimmed === '일반설정 (General)' ||
      trimmed === '일반 (General)'
    ) {
      const isSidebarNav = node.parentElement && (
        node.parentElement.closest('[data-testid="settings-nav-item-General"]') ||
        node.parentElement.closest('nav') ||
        node.parentElement.closest('.settings-nav')
      );
      const targetText = isSidebarNav
        ? (isBilingual ? '일반설정 (General)' : '일반설정')
        : (isBilingual ? '일반 (General)' : '일반');
      if (trimmed !== targetText) {
        node.nodeValue = val.replace(trimmed, targetText);
        processedNodes.set(node, node.nodeValue);
      }
      return;
    }

    // delete-project-button 특수 처리 (React DOM 트리 보존을 위해 텍스트 노드만 치환)
    if (node.parentElement && node.parentElement.closest('[data-testid="delete-project-button"]')) {
      const btnText = isBilingual ? '프로젝트 삭제 (Delete Project)' : '프로젝트 삭제';
      if (trimmed !== btnText && /^(Delete(\s+Project)?|프로젝트 삭제(\s*\(Delete Project\))?)$/i.test(trimmed)) {
        node.nodeValue = val.replace(trimmed, btnText);
        processedNodes.set(node, node.nodeValue);
        return;
      }
    }

    // 이미 변환된 문자열이면 중복 변환 방지
    if (translatedValues.has(trimmed)) return;

    if (EXACT[trimmed]) {
      node.nodeValue = val.replace(trimmed, EXACT[trimmed]);
      processedNodes.set(node, node.nodeValue);
      return;
    }

    for (let p = 0; p < DYNAMIC_PATTERNS.length; p++) {
      const pat = DYNAMIC_PATTERNS[p];
      if (pat.regex.test(trimmed)) {
        node.nodeValue = val.replace(trimmed, trimmed.replace(pat.regex, pat.replacer));
        processedNodes.set(node, node.nodeValue);
        return;
      }
    }
  }

  function translateAttributes(el) {
    if (!el || el.nodeType !== 1) return;
    // TEXTAREA는 사용자가 입력한 글을 건드리지 않도록 본문 번역에서 빼지만,
    // 안내 문구(placeholder) 같은 속성은 번역합니다.
    if (el.tagName === 'TEXTAREA') {
      if (el.closest && el.closest('.monaco-editor, .xterm, .terminal')) return;
    } else if (shouldIgnore(el)) {
      return;
    }

    // Placeholder
    if (el.placeholder) {
      const p = el.placeholder.trim();
      if (PLACEHOLDERS[p]) {
        el.placeholder = PLACEHOLDERS[p];
      } else if (EXACT[p]) {
        el.placeholder = EXACT[p];
      }
    }

    // Title (숫자가 바뀌는 도움말은 DYNAMIC_PATTERNS로 번역)
    if (el.title) {
      const t = el.title.trim();
      if (EXACT[t]) {
        el.title = EXACT[t];
      } else {
        for (let p = 0; p < DYNAMIC_PATTERNS.length; p++) {
          if (DYNAMIC_PATTERNS[p].regex.test(t)) {
            el.title = t.replace(DYNAMIC_PATTERNS[p].regex, DYNAMIC_PATTERNS[p].replacer);
            break;
          }
        }
      }
    }

    // Aria-label
    const aria = el.getAttribute('aria-label');
    if (aria) {
      const trimmed = aria.trim();
      if (EXACT[trimmed]) {
        el.setAttribute('aria-label', EXACT[trimmed]);
      } else {
        for (let p = 0; p < DYNAMIC_PATTERNS.length; p++) {
          if (DYNAMIC_PATTERNS[p].regex.test(trimmed)) {
            el.setAttribute('aria-label', trimmed.replace(DYNAMIC_PATTERNS[p].regex, DYNAMIC_PATTERNS[p].replacer));
            break;
          }
        }
      }
    }

    // data-tooltip
    const tooltip = el.getAttribute('data-tooltip');
    if (tooltip) {
      const trimmed = tooltip.trim();
      if (EXACT[trimmed]) {
        el.setAttribute('data-tooltip', EXACT[trimmed]);
      }
    }
  }

  const OBSERVER_OPTS = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-label', 'title', 'placeholder', 'data-tooltip']
  };
  const trackedShadowRoots = new Set();
  const observedShadowRoots = new WeakSet();
  let activeObserver = null;

  // Antigravity IDE 사이드바 AI 패널(.shadow-root-host) 등 Open Shadow DOM을 추적·감시합니다.
  function registerShadowRoot(sr) {
    if (!sr || sr.nodeType !== 11) return;
    trackedShadowRoots.add(sr);
    if (activeObserver && !observedShadowRoots.has(sr)) {
      observedShadowRoots.add(sr);
      try { activeObserver.observe(sr, OBSERVER_OPTS); } catch (e) {}
    }
  }

  // 이후 동적으로 생성되는 Open Shadow DOM도 즉시 포착합니다.
  if (typeof Element !== 'undefined' && Element.prototype && typeof Element.prototype.attachShadow === 'function' && !window.__antigravity_shadow_hooked) {
    window.__antigravity_shadow_hooked = true;
    const origAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init) {
      const sr = origAttachShadow.call(this, init);
      if (sr && (!init || init.mode !== 'closed')) {
        registerShadowRoot(sr);
        if (currentMode !== MODES.OFF) {
          setTimeout(() => walk(sr), 50);
        }
      }
      return sr;
    };
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      if (!shouldIgnore(root.parentElement)) translateNode(root);
      return;
    }
    if (root.nodeType === 1 && shouldIgnore(root)) return;

    if (root.nodeType === 1 || root.nodeType === 11) {
      if (root.nodeType === 1) {
        translateAttributes(root);
        if (root.shadowRoot) {
          registerShadowRoot(root.shadowRoot);
          walk(root.shadowRoot);
        }
      }
      const elements = root.querySelectorAll(ATTR_SELECTOR);
      for (let i = 0; i < elements.length; i++) {
        translateAttributes(elements[i]);
      }

      // 기존에 마운트된 Shadow DOM 호스트(.shadow-root-host) 내부도 재귀 순회합니다.
      const shadowHosts = root.querySelectorAll('.shadow-root-host');
      for (let i = 0; i < shadowHosts.length; i++) {
        if (shadowHosts[i].shadowRoot) {
          registerShadowRoot(shadowHosts[i].shadowRoot);
          walk(shadowHosts[i].shadowRoot);
        }
      }

      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function (node) {
            if (shouldIgnore(node.parentElement)) return NodeFilter.FILTER_REJECT;
            const text = node.nodeValue ? node.nodeValue.trim() : '';
            if (!text) return NodeFilter.FILTER_REJECT;
            if (
              text === 'General' ||
              text === 'general' ||
              text === '일반설정' ||
              text === '일반'
            ) return NodeFilter.FILTER_ACCEPT;
            if (
              node.parentElement &&
              node.parentElement.closest &&
              node.parentElement.closest('[data-testid="delete-project-button"]')
            ) return NodeFilter.FILTER_ACCEPT;
            if (translatedValues.has(text)) return NodeFilter.FILTER_REJECT;
            if (EXACT[text]) return NodeFilter.FILTER_ACCEPT;
            for (let p = 0; p < DYNAMIC_PATTERNS.length; p++) {
              if (DYNAMIC_PATTERNS[p].regex.test(text)) return NodeFilter.FILTER_ACCEPT;
            }
            return NodeFilter.FILTER_SKIP;
          }
        }
      );

      let node;
      const nodes = [];
      while ((node = walker.nextNode())) {
        nodes.push(node);
      }
      for (let i = 0; i < nodes.length; i++) {
        translateNode(nodes[i]);
      }
    }
  }


  function getModeLabel(mode) {
    if (mode === MODES.KOREAN) return '순수 한글';
    if (mode === MODES.BILINGUAL) return '한영 병기';
    if (mode === MODES.OFF) return 'English';
    return mode;
  }

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.setAttribute('style', `
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(17, 24, 39, 0.95);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 8px 18px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
      z-index: 999999999;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(10px);
      transition: opacity 0.3s ease;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    `);
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 1800);
  }

  function renderLanguageWidget() {
    if (!document.body || document.getElementById('antigravity-lang-switcher')) return;

    const container = document.createElement('div');
    container.id = 'antigravity-lang-switcher';
    container.setAttribute('style', `
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 99999999;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 12px;
      user-select: none;
    `);

    const btn = document.createElement('button');
    btn.id = 'antigravity-lang-btn';
    btn.title = '언어 모드 전환 (단축키: Ctrl+Shift+L)';
    // Trusted Types(VS Code / Antigravity IDE CSP) 호환을 위해 innerHTML 대신 DOM API 사용
    const btnIcon = document.createElement('span');
    btnIcon.style.marginRight = '4px';
    btnIcon.textContent = '🌐';
    const btnLabel = document.createElement('span');
    btnLabel.textContent = getModeLabel(currentMode);
    const btnCaret = document.createElement('span');
    btnCaret.setAttribute('style', 'font-size: 9px; opacity: 0.7; margin-left: 3px;');
    btnCaret.textContent = '▾';
    btn.appendChild(btnIcon);
    btn.appendChild(btnLabel);
    btn.appendChild(btnCaret);
    btn.setAttribute('style', `
      background: rgba(26, 27, 30, 0.85);
      color: #d1d5db;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 16px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      display: flex;
      align-items: center;
      transition: all 0.2s ease;
      outline: none;
    `);

    btn.onmouseenter = () => {
      btn.style.background = 'rgba(38, 40, 44, 0.95)';
      btn.style.borderColor = 'rgba(255, 255, 255, 0.35)';
      btn.style.color = '#ffffff';
      btn.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.35)';
    };
    btn.onmouseleave = () => {
      btn.style.background = 'rgba(26, 27, 30, 0.85)';
      btn.style.borderColor = 'rgba(255, 255, 255, 0.18)';
      btn.style.color = '#d1d5db';
      btn.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.25)';
    };

    const menu = document.createElement('div');
    menu.id = 'antigravity-lang-menu';
    menu.setAttribute('style', `
      display: none;
      position: absolute;
      bottom: 30px;
      right: 0;
      width: 195px;
      background: #1e1f23;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 8px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      padding: 6px;
      flex-direction: column;
      gap: 2px;
    `);

    const options = [
      { id: MODES.BILINGUAL, label: '🌐 한영 병기 (Bilingual)', desc: '한국어 + 영문 동시 표기' },
      { id: MODES.KOREAN, label: '🇰🇷 순수 한글 (Pure Korean)', desc: '깔끔한 한국어 전용' },
      { id: MODES.OFF, label: '🇺🇸 영문 원본 (English)', desc: '오리지널 영문 모드' }
    ];

    options.forEach(opt => {
      const item = document.createElement('div');
      const isSelected = currentMode === opt.id;
      item.setAttribute('style', `
        padding: 6px 8px;
        border-radius: 6px;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        background: ${isSelected ? 'rgba(59, 130, 246, 0.2)' : 'transparent'};
        border: 1px solid ${isSelected ? 'rgba(59, 130, 246, 0.4)' : 'transparent'};
        transition: background 0.15s;
      `);
      const row = document.createElement('div');
      row.setAttribute('style', 'display: flex; justify-content: space-between; align-items: center;');
      const labelSpan = document.createElement('span');
      labelSpan.setAttribute('style', `font-weight: ${isSelected ? '600' : '400'}; color: ${isSelected ? '#60a5fa' : '#e5e7eb'}; font-size: 12px;`);
      labelSpan.textContent = opt.label;
      row.appendChild(labelSpan);
      if (isSelected) {
        const checkSpan = document.createElement('span');
        checkSpan.setAttribute('style', 'color: #60a5fa; font-size: 11px;');
        checkSpan.textContent = '✓';
        row.appendChild(checkSpan);
      }
      const descSpan = document.createElement('span');
      descSpan.setAttribute('style', 'font-size: 10px; color: #9ca3af; margin-top: 2px;');
      descSpan.textContent = opt.desc;
      item.appendChild(row);
      item.appendChild(descSpan);
      item.onmouseenter = () => {
        if (!isSelected) item.style.background = 'rgba(255, 255, 255, 0.08)';
      };
      item.onmouseleave = () => {
        if (!isSelected) item.style.background = 'transparent';
      };
      item.onclick = (e) => {
        e.stopPropagation();
        menu.style.display = 'none';
        window.__antigravity_set_lang_mode(opt.id);
      };
      menu.appendChild(item);
    });

    const divider = document.createElement('div');
    divider.setAttribute('style', 'height: 1px; background: rgba(255, 255, 255, 0.1); margin: 4px 2px;');
    menu.appendChild(divider);

    const hideItem = document.createElement('div');
    hideItem.setAttribute('style', `
      padding: 4px 8px;
      border-radius: 4px;
      cursor: pointer;
      color: #9ca3af;
      font-size: 10px;
      text-align: center;
      transition: background 0.15s;
    `);
    hideItem.innerText = '위젯 숨기기 (Alt→언어 메뉴에서 복구)';
    hideItem.onmouseenter = () => { hideItem.style.background = 'rgba(255, 255, 255, 0.08)'; };
    hideItem.onmouseleave = () => { hideItem.style.background = 'transparent'; };
    hideItem.onclick = (e) => {
      e.stopPropagation();
      window.__antigravity_toggle_lang_widget(false);
    };
    menu.appendChild(hideItem);

    btn.onclick = (e) => {
      e.stopPropagation();
      menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
    };

    if (!window.__antigravity_lang_doc_click_registered) {
      window.__antigravity_lang_doc_click_registered = true;
      document.addEventListener('click', () => {
        const m = document.getElementById('antigravity-lang-menu');
        if (m) m.style.display = 'none';
      });
    }

    container.appendChild(menu);
    container.appendChild(btn);
    document.body.appendChild(container);
  }

  // 상단 메뉴바(Alt → 언어) 등에서 숨긴 언어 위젯을 다시 표시하거나 숨길 수 있도록 전역 함수 제공
  window.__antigravity_toggle_lang_widget = function (forceShow) {
    const currentlyHidden = localStorage.getItem('antigravity_hide_lang_widget') === 'true';
    const shouldShow = (typeof forceShow === 'boolean') ? forceShow : currentlyHidden;
    if (shouldShow) {
      localStorage.removeItem('antigravity_hide_lang_widget');
      renderLanguageWidget();
      showToast('언어 위젯을 표시합니다.');
    } else {
      localStorage.setItem('antigravity_hide_lang_widget', 'true');
      const existing = document.getElementById('antigravity-lang-switcher');
      if (existing) existing.remove();
      showToast('언어 위젯을 숨겼습니다. Alt → 언어 메뉴에서 다시 표시할 수 있습니다.');
    }
  };

  function setupLanguageSwitcher() {
    if (!document.body) return;

    // 단축키 등록: Ctrl + Shift + L
    if (!window.__antigravity_shortcut_registered) {
      window.__antigravity_shortcut_registered = true;
      window.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && (e.key === 'L' || e.key === 'l' || e.code === 'KeyL')) {
          e.preventDefault();
          let nextMode = MODES.BILINGUAL;
          if (currentMode === MODES.BILINGUAL) nextMode = MODES.KOREAN;
          else if (currentMode === MODES.KOREAN) nextMode = MODES.OFF;
          else if (currentMode === MODES.OFF) nextMode = MODES.BILINGUAL;

          showToast('언어 모드 변경: ' + getModeLabel(nextMode));
          setTimeout(() => {
            window.__antigravity_set_lang_mode(nextMode);
          }, 350);
        }
      });
    }

    // 사용자가 위젯 숨김을 선택했거나 서브프레임(IDE webview 등)이면 위젯을 표시하지 않습니다.
    if (window.__antigravity_hide_widget_default || localStorage.getItem('antigravity_hide_lang_widget') === 'true') {
      return;
    }

    renderLanguageWidget();
  }

  function start() {
    if (!document.body) {
      setTimeout(start, 200);
      return;
    }

    walk(document.body);

    if (window.__antigravity_i18n_observer) {
      window.__antigravity_i18n_observer.disconnect();
    }
    if (window.__antigravity_i18n_interval) {
      clearInterval(window.__antigravity_i18n_interval);
    }

    // 변경된 노드만 큐에 모아 100ms 디바운스 후 부분 순회하여 CPU 부담을 줄입니다.
    const pendingRoots = new Set();
    const pendingAttrs = new Set();
    const pendingTexts = new Set();
    let timer = null;

    function flushMutations() {
      timer = null;
      if (!document.body) {
        pendingRoots.clear();
        pendingAttrs.clear();
        pendingTexts.clear();
        return;
      }

      if (pendingRoots.size > 50) {
        pendingRoots.clear();
        pendingAttrs.clear();
        pendingTexts.clear();
        walk(document.body);
        return;
      }

      const roots = Array.from(pendingRoots);
      pendingRoots.clear();
      const attrs = Array.from(pendingAttrs);
      pendingAttrs.clear();
      const texts = Array.from(pendingTexts);
      pendingTexts.clear();

      for (let i = 0; i < roots.length; i++) {
        const node = roots[i];
        if (!node || !node.isConnected) continue;
        // 상위 노드가 이미 처리 대상에 포함되어 있으면 중복 순회를 건너뜁니다.
        let covered = false;
        for (let j = 0; j < roots.length; j++) {
          if (i !== j && roots[j] && roots[j].isConnected && roots[j].contains && roots[j].contains(node)) {
            covered = true;
            break;
          }
        }
        if (!covered) walk(node);
      }

      for (let i = 0; i < attrs.length; i++) {
        const el = attrs[i];
        if (el && el.isConnected) translateAttributes(el);
      }

      for (let i = 0; i < texts.length; i++) {
        const tn = texts[i];
        if (tn && tn.isConnected && !shouldIgnore(tn.parentElement)) translateNode(tn);
      }
    }

    const observer = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'childList') {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const added = m.addedNodes[j];
            if (added.nodeType === 1) pendingRoots.add(added);
            else if (added.nodeType === 3) pendingTexts.add(added);
          }
        } else if (m.type === 'characterData') {
          pendingTexts.add(m.target);
        } else if (m.type === 'attributes') {
          pendingAttrs.add(m.target);
        }
      }

      if (!timer && (pendingRoots.size || pendingAttrs.size || pendingTexts.size)) {
        timer = setTimeout(flushMutations, 100);
      }
    });

    activeObserver = observer;
    observer.observe(document.body, OBSERVER_OPTS);
    trackedShadowRoots.forEach((sr) => {
      if (sr.host && sr.host.isConnected) {
        registerShadowRoot(sr);
        walk(sr);
      } else {
        trackedShadowRoots.delete(sr);
      }
    });

    window.__antigravity_i18n_observer = observer;
    // 비동기 재렌더링 누락 방지를 위한 경량 안전망 폴링 (탭 비활성 시 생략)
    window.__antigravity_i18n_interval = setInterval(() => {
      if (document.body && !document.hidden) {
        walk(document.body);
        trackedShadowRoots.forEach((sr) => {
          if (sr.host && sr.host.isConnected) {
            walk(sr);
          } else {
            trackedShadowRoots.delete(sr);
          }
        });
      }
    }, 3000);

    console.log('[Antigravity-i18n] Localization active and watching (Mode: ' + currentMode + ')');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setupLanguageSwitcher();
      if (currentMode !== MODES.OFF) setTimeout(start, 200);
    });
  } else {
    setupLanguageSwitcher();
    if (currentMode !== MODES.OFF) start();
  }
})();
