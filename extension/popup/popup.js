// Antigravity 한글 패치 확장 프로그램 팝업 컨트롤러
'use strict';

const MODE_LABELS = {
  korean: '순수 한글 모드로 전환했습니다.',
  bilingual: '한영 병기 모드로 전환했습니다.',
  off: '영문 원본 모드로 전환했습니다.'
};

function updateModeUI(mode) {
  const buttons = document.querySelectorAll('.mode-btn');
  for (const btn of buttons) {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  }
}

function showStatus(text) {
  const el = document.getElementById('status-msg');
  if (!el) return;
  el.textContent = text;
}

document.addEventListener('DOMContentLoaded', async () => {
  const versionEl = document.getElementById('version-tag');
  if (versionEl && chrome.runtime && chrome.runtime.getManifest) {
    versionEl.textContent = 'v' + chrome.runtime.getManifest().version;
  }

  const toggle = document.getElementById('widget-toggle');

  try {
    const { langMode = 'korean', hideWidget = false } = await chrome.storage.local.get([
      'langMode',
      'hideWidget'
    ]);
    updateModeUI(langMode);
    if (toggle) toggle.checked = !hideWidget;
  } catch (err) {
    console.error('[Antigravity-i18n] 팝업 초기화 실패:', err);
    updateModeUI('korean');
  }

  for (const btn of document.querySelectorAll('.mode-btn')) {
    btn.addEventListener('click', async () => {
      const mode = btn.dataset.mode;
      if (!mode) return;
      try {
        await chrome.storage.local.set({ langMode: mode });
        updateModeUI(mode);
        showStatus(MODE_LABELS[mode] || '설정을 저장했습니다.');
      } catch (err) {
        console.error('[Antigravity-i18n] 모드 저장 실패:', err);
        showStatus('설정을 저장하지 못했습니다.');
      }
    });
  }

  if (toggle) {
    toggle.addEventListener('change', async () => {
      const hideWidget = !toggle.checked;
      try {
        await chrome.storage.local.set({ hideWidget });
        showStatus(hideWidget ? '화면 언어 위젯을 숨겼습니다.' : '화면 언어 위젯을 표시합니다.');
      } catch (err) {
        console.error('[Antigravity-i18n] 위젯 설정 저장 실패:', err);
        showStatus('위젯 설정을 저장하지 못했습니다.');
      }
    });
  }
});
