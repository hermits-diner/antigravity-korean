// 번역 추가 도구
//
// 사용법: node add_translations.js <번역 목록.json>
//
// 번역 목록 형식:
// {
//   "exact": {
//     "Font size": "글꼴 크기",                       // 짧은 이름: 한영 병기 모드에서 "글꼴 크기 (Font size)"
//     "Choose a font.": { "ko": "글꼴을 고릅니다.", "bilingual": false }  // 병기하지 않음
//   },
//   "patterns": [
//     { "regex": "^Rules: ([\\d,]+) tokens$", "ko": "규칙: $1 토큰", "bilingual": "규칙 (Rules): $1 토큰" }
//   ]
// }
//
// 하는 일: standalone_injector.js의 KOREAN_EXACT·BILINGUAL_EXACT·DYNAMIC_PATTERNS에 넣고,
// korean_dict_pure.json·korean_dict_bilingual.json·korean_dict.json을 스크립트 사전과 똑같이 맞춥니다.
// 이미 있는 영문 키는 새 번역으로 바꿉니다.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const INJECTOR = path.join(ROOT, 'standalone_injector.js');

// 파일의 원래 줄바꿈(CRLF/LF)을 지켜서 읽고 씁니다.
const eolOf = new Map();
function readText(p) {
  const raw = fs.readFileSync(p, 'utf-8');
  eolOf.set(p, raw.includes('\r\n') ? '\r\n' : '\n');
  return raw.replace(/\r\n/g, '\n');
}
function writeText(p, text) {
  fs.writeFileSync(p, text.replace(/\n/g, eolOf.get(p) || '\n'));
}

// 마침표로 끝나거나 길면 설명문으로 보고 병기하지 않습니다.
function bilingualOf(en, ko) {
  if (/[.!?…:]$/.test(en) || en.length > 40 || en.includes('\n')) return ko;
  return ko + ' (' + en + ')';
}

function mapRange(src, name) {
  const start = src.indexOf('const ' + name + ' = {');
  if (start < 0) throw new Error(name + '을(를) 찾을 수 없습니다.');
  const open = src.indexOf('{', start);
  const close = src.indexOf('\n};', open);
  return { open, close };
}

function readMap(src, name) {
  const { open, close } = mapRange(src, name);
  return JSON.parse(src.slice(open, close + 2));
}

function writeMap(src, name, obj) {
  const { open, close } = mapRange(src, name);
  const body = JSON.stringify(obj, null, 4).replace(/\n}$/, '');
  return src.slice(0, open) + body + src.slice(close);
}

function addPatterns(src, patterns) {
  if (!patterns || !patterns.length) return src;
  const toJs = (p, text) =>
    '    {\n      regex: /' + p.regex + '/i,\n      replacer: (...m) => ' +
    JSON.stringify(text) + '.replace(/\\$(\\d)/g, (_, i) => m[+i])\n    }';
  const start = src.indexOf('const DYNAMIC_PATTERNS = isBilingual ? [');
  const mid = src.indexOf('\n  ] : [', start);
  const end = src.indexOf('\n  ];', mid);
  const bi = patterns.filter((p) => !src.slice(start, mid).includes('/' + p.regex + '/'))
    .map((p) => toJs(p, p.bilingual || p.ko));
  const ko = patterns.filter((p) => !src.slice(mid, end).includes('/' + p.regex + '/'))
    .map((p) => toJs(p, p.ko));
  let out = src;
  if (ko.length) out = out.slice(0, end) + ',\n' + ko.join(',\n') + out.slice(end);
  if (bi.length) out = out.slice(0, mid) + ',\n' + bi.join(',\n') + out.slice(mid);
  return out;
}

function main() {
  const listPath = process.argv[2];
  if (!listPath) {
    console.error('사용법: node add_translations.js <번역 목록.json>');
    process.exit(1);
  }
  const list = JSON.parse(fs.readFileSync(listPath, 'utf-8'));
  let src = readText(INJECTOR);
  const K = readMap(src, 'KOREAN_EXACT');
  const B = readMap(src, 'BILINGUAL_EXACT');

  let added = 0, changed = 0;
  for (const [en, v] of Object.entries(list.exact || {})) {
    const ko = typeof v === 'string' ? v : v.ko;
    const bi = typeof v === 'object' && v.bilingual === false ? ko
      : typeof v === 'object' && typeof v.bilingual === 'string' ? v.bilingual
      : bilingualOf(en, ko);
    if (en in K) { if (K[en] !== ko || B[en] !== bi) changed++; } else added++;
    K[en] = ko;
    B[en] = bi;
  }
  src = writeMap(src, 'KOREAN_EXACT', K);
  src = writeMap(src, 'BILINGUAL_EXACT', B);
  src = addPatterns(src, list.patterns);
  writeText(INJECTOR, src);

  // JSON 사전을 스크립트 사전과 똑같이 맞춥니다.
  const sync = (file, exact) => {
    const p = path.join(ROOT, file);
    const d = JSON.parse(readText(p));
    d.exact = exact;
    writeText(p, JSON.stringify(d, null, 2) + '\n');
    return d.mode;
  };
  sync('korean_dict_pure.json', K);
  sync('korean_dict_bilingual.json', B);
  const mode = JSON.parse(fs.readFileSync(path.join(ROOT, 'korean_dict.json'), 'utf-8')).mode;
  sync('korean_dict.json', mode === 'bilingual' ? B : K);

  console.log('추가 ' + added + '개, 변경 ' + changed + '개, 패턴 ' + ((list.patterns || []).length) + '개 처리');
}

main();
