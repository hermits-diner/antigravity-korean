// Antigravity IDE (v2.10+ / VS Code 기반) 메인 프로세스 한글 패치 훅 (ESM)
// patch_ide.js가 out/main.js 맨 앞에 `import './ko_ide_hook.js';`로 연결합니다.
// Electron 메인 프로세스의 did-frame-finish-load를 사용하여
// 메인 워크벤치, Jetski 에이전트 창, 그리고 vscode-webview:// 사이드바 AI 패널 내부까지
// CSP/CORS 제약 없이 standalone_injector.js를 주입합니다.
import * as electron from 'electron';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

(function () {
  'use strict';
  const { app, webFrameMain } = electron;
  if (!app || !webFrameMain) return;

  const TAG = '[Antigravity-IDE-i18n]';
  const HERE = path.dirname(fileURLToPath(import.meta.url));

  function readDictMode() {
    const p = path.join(HERE, 'korean_dict.json');
    if (!fs.existsSync(p)) return 'korean';
    try {
      const d = JSON.parse(fs.readFileSync(p, 'utf-8').replace(/^\uFEFF/, ''));
      return d.mode === 'bilingual' ? 'bilingual' : 'korean';
    } catch (e) {
      return 'korean';
    }
  }

  function isTargetFrame(url, isMainFrame) {
    if (!url || url === 'about:blank') return false;
    if (url.includes('/fake.html')) return false;
    if (isMainFrame) {
      return /^vscode-file:\/\//i.test(url) && /workbench(?:-jetski-agent)?\.html/i.test(url);
    }
    // VS Code 사이드바 AI 패널(vscode-webview://) 및 로컬 에이전트 서버 프레임
    return /^vscode-webview:\/\//i.test(url) || /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(url);
  }

  function injectFrame(frame, isMainFrame) {
    try {
      const scriptPath = path.join(HERE, 'standalone_injector.js');
      if (!fs.existsSync(scriptPath)) return;
      const mode = readDictMode();
      const hideWidget = isMainFrame ? 'false' : 'true';
      const code =
        'window.__dict_mode = ' + JSON.stringify(mode) + ';\n' +
        'window.__default_lang_mode = ' + JSON.stringify(mode) + ';\n' +
        'window.__antigravity_hide_widget_default = ' + hideWidget + ';\n' +
        fs.readFileSync(scriptPath, 'utf-8');
      frame.executeJavaScript(code)
        .then(() => {
          if (process.env.AGY_KO_DEBUG) {
            console.log(TAG, '주입 완료:', isMainFrame ? 'main' : 'sub', frame.url.slice(0, 70));
          }
        })
        .catch(() => {});
    } catch (err) {
      if (process.env.AGY_KO_DEBUG) console.error(TAG, '주입 오류:', err);
    }
  }

  app.on('web-contents-created', (_event, wc) => {
    wc.on('did-frame-finish-load', (_ev, isMainFrame, frameProcessId, frameRoutingId) => {
      try {
        const frame = webFrameMain.fromId(frameProcessId, frameRoutingId);
        if (!frame || frame.isDestroyed()) return;
        const url = frame.url || '';
        if (isTargetFrame(url, isMainFrame)) {
          injectFrame(frame, isMainFrame);
        }
      } catch (e) {}
    });
  });

  console.log(TAG, 'IDE 메인 프로세스 훅 로드 완료');
})();
