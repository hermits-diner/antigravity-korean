// 사용설명서 Markdown(docs/GUIDE_*.md) -> 고품질 A4 PDF 자동 변환 도구
// 사용법: node scripts/build_pdfs.js
//
// 특징:
//   - 외부 npm 패키지 없이 Node.js 기본 모듈과 시스템 Chrome/Edge(--headless=new --print-to-pdf)만 사용
//   - 상대 경로 PNG 이미지를 Base64 데이터 URI로 인라인 임베드하여 이미지 누락 방지
//   - 깔끔한 A4 타이포그래피, 표 스타일, 콜아웃, 이미지 잘림 방지(break-inside: avoid) 적용
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT_DIR = path.dirname(__dirname);
const DOCS_DIR = path.join(ROOT_DIR, 'docs');

const TARGETS = [
  {
    src: 'GUIDE_DESKTOP.md',
    out: 'Antigravity_2.0_데스크톱_사용설명서.pdf',
    badge: 'DESKTOP APP GUIDE',
    accent: '#2563eb'
  },
  {
    src: 'GUIDE_IDE.md',
    out: 'Antigravity_IDE_사용설명서.pdf',
    badge: 'IDE GUIDE (v2.10+)',
    accent: '#0f766e'
  },
  {
    src: 'GUIDE_WEBAPP.md',
    out: 'Antigravity_웹앱_확장프로그램_사용설명서.pdf',
    badge: 'CHROME / EDGE EXTENSION GUIDE',
    accent: '#7c3aed'
  }
];

function findBrowserExe() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  throw new Error('PDF 변환에 필요한 Chrome 또는 Edge 브라우저를 찾을 수 없습니다.');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inlineFormat(text) {
  let s = escapeHtml(text);
  // 인라인 코드 먼저 치환(내부 서식 보호)
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codes.length;
    codes.push(`<code>${code}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });
  // 링크 [label](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    if (/^https?:\/\//i.test(url)) {
      return `<a href="${url}">${label}</a>`;
    }
    return `<strong>${label}</strong>`;
  });
  // 굵게 **text**
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // 기울임 *text*
  s = s.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
  // 코드 복원
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codes[Number(idx)]);
  return s;
}

function imageToDataUri(relPath, baseDir) {
  const fullPath = path.resolve(baseDir, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error('이미지 파일을 찾을 수 없습니다: ' + fullPath);
  }
  const ext = path.extname(fullPath).toLowerCase().slice(1) || 'png';
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`;
  const b64 = fs.readFileSync(fullPath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

function markdownToHtml(md, baseDir) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  let docTitle = '';
  let skipToc = false;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // 빈 줄
    if (trimmed === '') {
      i++;
      continue;
    }

    // 최상위 제목은 표지 헤더로 추출
    if (!docTitle && /^# (.+)$/.test(trimmed)) {
      docTitle = trimmed.replace(/^# /, '').trim();
      i++;
      continue;
    }

    // 상단 웹 내비게이션 인용구(> [← 프로젝트 메인...) 생략
    if (/^>\s*\[← 프로젝트 메인/.test(trimmed)) {
      i++;
      continue;
    }

    // PDF에서는 목차 섹션(해시 앵커 목록) 대신 본문 흐름이 깔끔하도록 스킵
    if (/^##\s+목차$/.test(trimmed)) {
      skipToc = true;
      i++;
      continue;
    }
    if (skipToc) {
      if (/^---+$/.test(trimmed) || /^##\s+/.test(trimmed)) {
        skipToc = false;
        if (/^---+$/.test(trimmed)) {
          i++;
          continue;
        }
      } else {
        i++;
        continue;
      }
    }

    // 수평선
    if (/^---+$/.test(trimmed)) {
      out.push('<hr />');
      i++;
      continue;
    }

    // 코드 블록
    if (/^```/.test(trimmed)) {
      const lang = trimmed.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // 닫는 ```
      out.push(`<pre class="code-block" data-lang="${escapeHtml(lang)}"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // 제목 h2 / h3
    if (/^###\s+(.+)$/.test(trimmed)) {
      const t = trimmed.replace(/^###\s+/, '');
      out.push(`<h3>${inlineFormat(t)}</h3>`);
      i++;
      continue;
    }
    if (/^##\s+(.+)$/.test(trimmed)) {
      const t = trimmed.replace(/^##\s+/, '');
      out.push(`<h2>${inlineFormat(t)}</h2>`);
      i++;
      continue;
    }

    // 단독 이미지 ![alt](path) (들여쓰기 포함)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1];
      const src = imageToDataUri(imgMatch[2], baseDir);
      const isNarrow = imgMatch[2].includes('webapp-popup') || imgMatch[2].includes('installer-options') || imgMatch[2].includes('ide-widget');
      const cls = isNarrow ? 'figure figure-compact' : 'figure';
      out.push(`<figure class="${cls}"><img src="${src}" alt="${escapeHtml(alt)}" /><figcaption>${escapeHtml(alt)}</figcaption></figure>`);
      i++;
      continue;
    }

    // 인용구 (콜아웃)
    if (/^>\s?/.test(trimmed)) {
      const qLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      out.push(`<div class="callout">${qLines.map((l) => inlineFormat(l)).join('<br />')}</div>`);
      continue;
    }

    // 마크다운 표
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:-]+\|/.test(lines[i + 1].trim())) {
      const parseRow = (row) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = parseRow(lines[i]);
      i += 2; // 헤더 + 구분선
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      let html = '<table><thead><tr>';
      for (const h of headers) html += `<th>${inlineFormat(h)}</th>`;
      html += '</tr></thead><tbody>';
      for (const r of rows) {
        html += '<tr>';
        for (const c of r) html += `<td>${inlineFormat(c)}</td>`;
        html += '</tr>';
      }
      html += '</tbody></table>';
      out.push(html);
      continue;
    }

    // 목록 (순서 있는 목록 / 비순서 목록 + 하위 목록 및 목록 내 이미지 처리)
    if (/^(\d+\.\s+|-\s+)/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const startNum = isOrdered ? Number(/^(\d+)\./.exec(trimmed)[1]) : 1;
      const tag = isOrdered ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length) {
        const raw = lines[i];
        const cur = raw.trim();
        if (cur === '') {
          // 빈 줄 뒤에 들여쓴 이미지·하위 항목 또는 같은 종류의 다음 목록 항목이 이어지는지 확인
          if (i + 1 < lines.length) {
            const nextRaw = lines[i + 1];
            const nextTrim = nextRaw.trim();
            if (
              /^\s+(!\[|-\s+)/.test(nextRaw) ||
              (isOrdered && /^\d+\.\s+/.test(nextTrim)) ||
              (!isOrdered && /^-\s+/.test(nextTrim))
            ) {
              i++;
              continue;
            }
          }
          break;
        }
        // 들여쓴 하위 불릿 (기존 항목이 있을 때만 하위로 귀속)
        const subBullet = /^\s{2,}-\s+(.*)$/.exec(raw);
        if (subBullet && items.length > 0) {
          items[items.length - 1].subs.push(inlineFormat(subBullet[1]));
          i++;
          continue;
        }
        // 들여쓴 이미지
        const subImg = /^\s+!\[([^\]]*)\]\(([^)]+)\)$/.exec(raw);
        if (subImg && items.length > 0) {
          const alt = subImg[1];
          const src = imageToDataUri(subImg[2], baseDir);
          const isNarrow = subImg[2].includes('webapp-popup') || subImg[2].includes('installer-options') || subImg[2].includes('ide-widget');
          const cls = isNarrow ? 'figure figure-compact' : 'figure';
          items[items.length - 1].figures.push(
            `<figure class="${cls}"><img src="${src}" alt="${escapeHtml(alt)}" /><figcaption>${escapeHtml(alt)}</figcaption></figure>`
          );
          i++;
          continue;
        }
        const matchSame = isOrdered ? /^\s*\d+\.\s+(.*)$/.exec(raw) : /^\s*-\s+(.*)$/.exec(raw);
        if (matchSame) {
          items.push({ text: inlineFormat(matchSame[1]), subs: [], figures: [] });
          i++;
          continue;
        }
        break;
      }
      const openTag = isOrdered && startNum > 1 ? `<ol start="${startNum}">` : `<${tag}>`;
      let html = openTag;
      for (const it of items) {
        html += `<li><div>${it.text}</div>`;
        if (it.subs.length > 0) {
          html += '<ul>' + it.subs.map((s) => `<li>${s}</li>`).join('') + '</ul>';
        }
        if (it.figures.length > 0) {
          html += it.figures.join('');
        }
        html += '</li>';
      }
      html += `</${tag}>`;
      out.push(html);
      continue;
    }

    // 일반 문단 (앞선 블록 규칙에 안 걸린 줄은 최소 1줄 소비하여 무한 루프 방지)
    const pLines = [lines[i].trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|---|```|>|\||\d+\.\s+|-\s+|!\[)/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${inlineFormat(pLines.join(' '))}</p>`);
  }

  return { docTitle, bodyHtml: out.join('\n') };
}

function readVersion() {
  try {
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'extension', 'manifest.json'), 'utf-8'));
    return manifest.version || '2.2.2';
  } catch {
    return '2.2.2';
  }
}

function wrapHtml({ docTitle, bodyHtml, badge, accent, version }) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(docTitle)}</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 15mm 18mm 15mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: "Malgun Gothic", "맑은 고딕", "Apple SD Gothic Neo", "Segoe UI", sans-serif;
      font-size: 9.8pt;
      line-height: 1.6;
      color: #1f2937;
      background: #ffffff;
      word-break: keep-all;
      overflow-wrap: break-word;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .doc-header {
      border-bottom: 2.5px solid ${accent};
      padding-bottom: 12px;
      margin-bottom: 18px;
    }
    .doc-badge-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }
    .doc-badge {
      display: inline-block;
      font-size: 8pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #ffffff;
      background: ${accent};
      padding: 2px 9px;
      border-radius: 999px;
    }
    .doc-meta {
      font-size: 8.5pt;
      color: #6b7280;
    }
    .doc-title {
      margin: 4px 0 0;
      font-size: 17.5pt;
      font-weight: 800;
      color: #111827;
      letter-spacing: -0.02em;
      word-break: keep-all;
    }
    h2 {
      font-size: 13pt;
      font-weight: 700;
      color: #111827;
      margin: 20px 0 8px;
      padding: 5px 10px;
      border-left: 4px solid ${accent};
      background: #f8fafc;
      break-after: avoid;
      page-break-after: avoid;
    }
    h3 {
      font-size: 10.8pt;
      font-weight: 700;
      color: #1e293b;
      margin: 14px 0 6px;
      break-after: avoid;
      page-break-after: avoid;
    }
    p {
      margin: 0 0 8px;
    }
    hr {
      border: none;
      border-top: 1px solid #e5e7eb;
      margin: 14px 0;
    }
    ul, ol {
      margin: 4px 0 10px;
      padding-left: 20px;
    }
    li {
      margin-bottom: 4px;
    }
    li > ul {
      margin-top: 4px;
      margin-bottom: 4px;
    }
    a {
      color: ${accent};
      text-decoration: none;
    }
    code {
      font-family: Consolas, "Cascadia Mono", "D2Coding", monospace;
      font-size: 8.8pt;
      background: #f1f5f9;
      color: #0f172a;
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid #e2e8f0;
    }
    pre.code-block {
      background: #0f172a;
      color: #e2e8f0;
      padding: 10px 12px;
      border-radius: 8px;
      font-size: 8.5pt;
      line-height: 1.5;
      overflow-x: auto;
      white-space: pre-wrap;
      word-break: break-all;
      break-inside: avoid;
      page-break-inside: avoid;
      margin: 8px 0 12px;
    }
    pre.code-block code {
      background: transparent;
      color: inherit;
      border: none;
      padding: 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 14px;
      font-size: 9.2pt;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 9px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #f1f5f9;
      font-weight: 700;
      color: #0f172a;
    }
    .callout {
      background: #eff6ff;
      border-left: 3.5px solid ${accent};
      padding: 9px 12px;
      border-radius: 0 6px 6px 0;
      margin: 10px 0 12px;
      font-size: 9.3pt;
      color: #1e3a8a;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .figure {
      margin: 10px 0 14px;
      padding: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      text-align: center;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .figure img {
      display: block;
      margin: 0 auto;
      max-width: 100%;
      max-height: 98mm;
      width: auto;
      height: auto;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.14);
    }
    .figure-compact img {
      max-height: 82mm;
      max-width: 76%;
    }
    .figure figcaption {
      margin-top: 6px;
      font-size: 8.6pt;
      color: #475569;
      font-weight: 600;
    }
    .doc-footer {
      margin-top: 18px;
      padding-top: 8px;
      border-top: 1px solid #e5e7eb;
      font-size: 8.2pt;
      color: #6b7280;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <header class="doc-header">
    <div class="doc-badge-row">
      <span class="doc-badge">${escapeHtml(badge)}</span>
      <span class="doc-meta">Google Antigravity 한글 패치 v${escapeHtml(version)}</span>
    </div>
    <h1 class="doc-title">${escapeHtml(docTitle)}</h1>
  </header>
  <main>
    ${bodyHtml}
  </main>
  <footer class="doc-footer">
    <span>Google Antigravity 한글 패치 프로젝트 (비공식 오픈소스)</span>
    <span>https://github.com/hermits-diner/antigravity-korean</span>
  </footer>
</body>
</html>`;
}

function main() {
  const browserExe = findBrowserExe();
  const version = readVersion();
  // 한글 경로 문제 방지를 위해 영문 임시 폴더 사용
  const tmpDir = path.join(ROOT_DIR, 'temp_pdf_build');
  fs.mkdirSync(tmpDir, { recursive: true });
  const profDir = path.join(tmpDir, 'profile');

  try {
    for (let idx = 0; idx < TARGETS.length; idx++) {
      const t = TARGETS[idx];
      const srcPath = path.join(DOCS_DIR, t.src);
      const md = fs.readFileSync(srcPath, 'utf-8');
      const { docTitle, bodyHtml } = markdownToHtml(md, DOCS_DIR);
      const html = wrapHtml({ docTitle, bodyHtml, badge: t.badge, accent: t.accent, version });

      const htmlPath = path.join(tmpDir, `doc_${idx}.html`);
      const rawPdfPath = path.join(tmpDir, `doc_${idx}.pdf`);
      const finalPdfPath = path.join(DOCS_DIR, t.out);

      fs.writeFileSync(htmlPath, html, 'utf-8');
      if (fs.existsSync(rawPdfPath)) fs.unlinkSync(rawPdfPath);

      const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
      execFileSync(
        browserExe,
        [
          '--headless=new',
          '--disable-gpu',
          '--no-first-run',
          '--no-pdf-header-footer',
          `--user-data-dir=${profDir}`,
          `--print-to-pdf=${rawPdfPath}`,
          fileUrl
        ],
        { stdio: 'ignore', timeout: 30000 }
      );

      if (!fs.existsSync(rawPdfPath)) {
        throw new Error('PDF 생성 실패: ' + t.out);
      }
      fs.copyFileSync(rawPdfPath, finalPdfPath);
      const size = fs.statSync(finalPdfPath).size;
      console.log(`- PDF 생성 완료: docs\\${t.out} (${(size / 1024).toFixed(1)} KB)`);
    }
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 6, retryDelay: 250 });
    } catch {
      // Chrome 종료 직후 파일 핸들 해제가 지연될 수 있어 무시
    }
  }
}

main();
