// Chrome / Edge 확장 프로그램 콘텐츠 브리지
// standalone_injector.js(Isolated World)와 chrome.storage.local 간의
// 언어 모드(korean/bilingual/off) 및 위젯 표시 상태를 양방향 동기화합니다.
(function () {
  'use strict';

  const VALID_MODES = ['korean', 'bilingual', 'off'];
  let syncingFromStorage = false;

  // 페이지 내 위젯 또는 Ctrl+Shift+L로 모드를 바꿀 때 chrome.storage.local에도 저장합니다.
  if (typeof window.__antigravity_set_lang_mode === 'function') {
    const origSetMode = window.__antigravity_set_lang_mode;
    window.__antigravity_set_lang_mode = function (mode) {
      if (!VALID_MODES.includes(mode)) return;
      if (!syncingFromStorage && typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        try {
          chrome.storage.local.set({ langMode: mode });
        } catch (e) {}
      }
      origSetMode(mode);
    };
  }

  // 페이지 내 위젯 숨기기/표시 토글 시 chrome.storage.local에도 반영합니다.
  if (typeof window.__antigravity_toggle_lang_widget === 'function') {
    const origToggleWidget = window.__antigravity_toggle_lang_widget;
    window.__antigravity_toggle_lang_widget = function (forceShow) {
      origToggleWidget(forceShow);
      if (!syncingFromStorage && typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        const hidden = localStorage.getItem('antigravity_hide_lang_widget') === 'true';
        try {
          chrome.storage.local.set({ hideWidget: hidden });
        } catch (e) {}
      }
    };
  }

  async function initSync() {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
    try {
      const stored = await chrome.storage.local.get(['langMode', 'hideWidget']);
      const currentMode = typeof window.__antigravity_get_lang_mode === 'function'
        ? window.__antigravity_get_lang_mode()
        : 'korean';

      if (stored.langMode && VALID_MODES.includes(stored.langMode) && stored.langMode !== currentMode) {
        syncingFromStorage = true;
        try {
          window.__antigravity_set_lang_mode(stored.langMode);
        } finally {
          syncingFromStorage = false;
        }
        return;
      }

      if (!stored.langMode) {
        await chrome.storage.local.set({ langMode: currentMode });
      }

      if (typeof stored.hideWidget === 'boolean') {
        const currentlyHidden = localStorage.getItem('antigravity_hide_lang_widget') === 'true';
        if (stored.hideWidget !== currentlyHidden && typeof window.__antigravity_toggle_lang_widget === 'function') {
          syncingFromStorage = true;
          try {
            window.__antigravity_toggle_lang_widget(!stored.hideWidget);
          } finally {
            syncingFromStorage = false;
          }
        }
      }
    } catch (err) {
      console.error('[Antigravity-i18n] 확장 스토리지 동기화 오류:', err);
    }
  }

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'local') return;
      if (changes.langMode && VALID_MODES.includes(changes.langMode.newValue)) {
        const currentMode = typeof window.__antigravity_get_lang_mode === 'function'
          ? window.__antigravity_get_lang_mode()
          : 'korean';
        if (changes.langMode.newValue !== currentMode && typeof window.__antigravity_set_lang_mode === 'function') {
          syncingFromStorage = true;
          try {
            window.__antigravity_set_lang_mode(changes.langMode.newValue);
          } finally {
            syncingFromStorage = false;
          }
        }
      }
      if (changes.hideWidget && typeof changes.hideWidget.newValue === 'boolean') {
        const currentlyHidden = localStorage.getItem('antigravity_hide_lang_widget') === 'true';
        if (changes.hideWidget.newValue !== currentlyHidden && typeof window.__antigravity_toggle_lang_widget === 'function') {
          syncingFromStorage = true;
          try {
            window.__antigravity_toggle_lang_widget(!changes.hideWidget.newValue);
          } finally {
            syncingFromStorage = false;
          }
        }
      }
    });
  }

  initSync();
})();
