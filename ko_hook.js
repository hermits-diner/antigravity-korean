/*ANTIGRAVITY_KO_PATCH*/
// Antigravity 2.0 한글 패치 훅
// patch_asar.js가 앱 시작 파일(package.json의 main) 맨 앞에 붙입니다.
// 앱 내부 코드의 특정 줄에 기대지 않고 Electron 전역 이벤트만 쓰므로,
// 앱이 업데이트돼도 patch_asar.js를 다시 실행하면 그대로 동작합니다.
(function () {
  'use strict';
  let electron, fs, path;
  try {
    electron = require('electron');
    fs = require('fs');
    path = require('path');
  } catch (e) {
    return;
  }
  const { app, Menu, MenuItem } = electron;
  if (!app || !Menu) return;

  const TAG = '[Antigravity-i18n]';

  // 사전과 주입 스크립트는 asar 밖(resources 폴더)에서 읽습니다.
  // 사전만 고칠 때는 asar를 다시 묶지 않아도 됩니다.
  function resourceFile(name) {
    const p = path.join(process.resourcesPath || '', name);
    return fs.existsSync(p) ? p : null;
  }

  function readDictMode() {
    const p = resourceFile('korean_dict.json');
    if (!p) return 'korean';
    try {
      const d = JSON.parse(fs.readFileSync(p, 'utf-8').replace(/^\uFEFF/, ''));
      return d.mode === 'bilingual' ? 'bilingual' : 'korean';
    } catch (e) {
      return 'korean';
    }
  }

  // ---------- 1. 앱 화면에 번역 스크립트 주입 ----------
  // 앱 화면(허브)에만 넣고, 내장 브라우저 탭과 MCP 앱 화면 같은
  // 외부 웹페이지는 번역하지 않습니다.
  const appDir = __dirname;
  function hubWebContentsList() {
    // 1순위: 앱이 직접 쓰는 허브 창 목록 (2.41 기준 dist/utils.js)
    try {
      const u = require(path.join(appDir, 'utils'));
      if (typeof u.getHubWindows === 'function' && typeof u.getHubWebContents === 'function') {
        return u.getHubWindows().map((w) => u.getHubWebContents(w)).filter(Boolean);
      }
    } catch (e) {}
    return null;
  }
  function isAppScreen(wc) {
    try {
      if (wc.hostWebContents) return false; // <webview> 안의 페이지
      const hubs = hubWebContentsList();
      if (hubs) return hubs.includes(wc);
      // 예비: 위 함수가 업데이트로 사라지면, 앱이 띄우는 로컬 서버 주소로 판별
      return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(wc.getURL());
    } catch (e) {
      return false;
    }
  }

  function inject(wc) {
    try {
      const scriptPath = resourceFile('standalone_injector.js');
      if (!scriptPath) return;
      const mode = readDictMode();
      const code = 'window.__dict_mode = ' + JSON.stringify(mode) + ';\n' +
        'window.__default_lang_mode = ' + JSON.stringify(mode) + ';\n' +
        fs.readFileSync(scriptPath, 'utf-8');
      wc.executeJavaScript(code)
        .then(() => console.log(TAG, '번역 스크립트 주입 완료 (' + mode + ')'))
        .catch((err) => console.error(TAG, '주입 실패:', err));
    } catch (err) {
      console.error(TAG, '주입 오류:', err);
    }
  }

  app.on('web-contents-created', (_event, wc) => {
    wc.on('did-finish-load', () => {
      const ok = isAppScreen(wc);
      if (process.env.AGY_KO_DEBUG) {
        let prefs = null;
        try { prefs = wc.getLastWebPreferences && wc.getLastWebPreferences(); } catch (e) {}
        console.log(TAG, '[진단] 로드:', wc.getType && wc.getType(), wc.getURL().slice(0, 60),
          'preload=', prefs && prefs.preload, 'host=', !!wc.hostWebContents, '→ 주입', ok);
      }
      if (ok) inject(wc);
    });
  });

  // ---------- 2. 상단 메뉴 번역 + 언어 메뉴 ----------
  const PURE = {
    'File': '파일', 'Edit': '편집', 'View': '보기', 'Window': '윈도우', 'Help': '도움말',
    'New Window': '새 창', 'Zoom In': '확대', 'Zoom Out': '축소',
    'Reset Zoom': '원래 크기로', 'Actual Size': '실제 크기',
    'Toggle Full Screen': '전체 화면 전환', 'Reload': '새로고침', 'Force Reload': '강제 새로고침',
    'Minimize': '최소화', 'Maximize': '최대화', 'Zoom': '확대/축소', 'Close': '닫기', 'Close Window': '창 닫기',
    'Docs': '문서', 'Undo': '실행 취소', 'Redo': '다시 실행', 'Cut': '잘라내기',
    'Copy': '복사', 'Paste': '붙여넣기', 'Delete': '삭제', 'Select All': '모두 선택',
    'Quit': '종료', 'Exit': '종료', 'Settings': '설정', 'Settings...': '설정...',
    'Preferences': '환경설정', 'Preferences...': '환경설정...',
    'Keyboard Shortcut': '단축키', 'Keyboard Shortcuts': '단축키', 'Keyboard Shortcuts...': '단축키...',
    'Connect to WSL': 'WSL에 연결', 'Reopen Locally': '로컬에서 다시 열기'
  };

  function labelMap(mode) {
    if (mode !== 'bilingual') return PURE;
    const m = {};
    for (const k of Object.keys(PURE)) m[k] = PURE[k] + ' (' + k + ')';
    return m;
  }

  function broadcastScript(expr) {
    const all = (electron.webContents && electron.webContents.getAllWebContents) ? electron.webContents.getAllWebContents() : [];
    for (const wc of all) {
      if (!wc.isDestroyed() && isAppScreen(wc)) {
        wc.executeJavaScript(expr).catch(() => {});
      }
    }
  }

  function sendMode(mode) {
    broadcastScript('window.__antigravity_set_lang_mode && window.__antigravity_set_lang_mode(' + JSON.stringify(mode) + ')');
  }

  function toggleWidget() {
    broadcastScript('window.__antigravity_toggle_lang_widget && window.__antigravity_toggle_lang_widget()');
  }

  function languageMenu() {
    return {
      label: '언어 (Language)',
      submenu: [
        { label: '순수 한글 (Pure Korean)', click: () => sendMode('korean') },
        { label: '한영 병기 (Bilingual)', click: () => sendMode('bilingual') },
        { label: '영문 원본 (Original English)', click: () => sendMode('off') },
        { type: 'separator' },
        { label: '언어 위젯 표시/숨기기 (Toggle Widget)', click: () => toggleWidget() }
      ]
    };
  }

  // 앱 코드는 메뉴를 만든 뒤에도 'File' 같은 영문 이름으로 항목을 찾아
  // 다시 고칩니다. 그래서 원본 메뉴는 그대로 두고, 번역한 복사본만 화면에 겁니다.
  function toTemplate(item, map) {
    const t = {
      type: item.type,
      label: map[item.label] || item.label,
      sublabel: item.sublabel,
      toolTip: item.toolTip,
      accelerator: item.accelerator,
      enabled: item.enabled,
      visible: item.visible,
      checked: item.checked,
      registerAccelerator: item.registerAccelerator,
      id: item.id
    };
    if (item.role) t.role = item.role;
    if (item.icon) t.icon = item.icon;
    if (typeof item.click === 'function' && !item.role) {
      t.click = (_mi, win, ev) => item.click(ev, win, win && win.webContents);
    }
    if (item.submenu && item.type === 'submenu') {
      t.submenu = item.submenu.items.map((s) => toTemplate(s, map));
    }
    for (const k of Object.keys(t)) if (t[k] === undefined) delete t[k];
    return t;
  }

  const originalSet = Menu.setApplicationMenu.bind(Menu);
  Menu.setApplicationMenu = function (menu) {
    if (!menu || !menu.items) return originalSet(menu);
    try {
      const map = labelMap(readDictMode());
      const template = menu.items.map((i) => toTemplate(i, map));
      const helpIdx = menu.items.findIndex((i) => i.label === 'Help');
      if (helpIdx >= 0) template.splice(helpIdx, 0, languageMenu());
      else template.push(languageMenu());
      return originalSet(Menu.buildFromTemplate(template));
    } catch (err) {
      console.error(TAG, '메뉴 번역 오류:', err);
      return originalSet(menu);
    }
  };

  console.log(TAG, '훅 로드 완료');
})();
