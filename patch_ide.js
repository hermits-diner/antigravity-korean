// Antigravity IDE (v2.10+ / VS Code 기반) 메인 프로세스 한글 패처
//
// 사용법 (Node.js 설치 불필요. IDE 실행 파일을 Node로 씁니다):
//   set ELECTRON_RUN_AS_NODE=1
//   "%LOCALAPPDATA%\Programs\Antigravity IDE\Antigravity IDE.exe" patch_ide.js "<resources\app 폴더>" [korean|bilingual]
//   "%LOCALAPPDATA%\Programs\Antigravity IDE\Antigravity IDE.exe" patch_ide.js "<resources\app 폴더>" --check
//   "%LOCALAPPDATA%\Programs\Antigravity IDE\Antigravity IDE.exe" patch_ide.js "<resources\app 폴더>" --restore
//
// 하는 일:
//   1. out/main.js 맨 앞에 ko_ide_hook.js(ESM) import 2줄을 추가합니다.
//      (out/main.js는 product.json 체크섬 대상이 아니므로 손상 경고가 발생하지 않습니다.)
//   2. out/ 폴더에 ko_ide_hook.js, standalone_injector.js, korean_dict.json을 배치합니다.
//      메인 프로세스 훅이 워크벤치, Jetski 창, vscode-webview:// 사이드바 AI 패널까지 모두 번역합니다.
//   3. 패치 전 상태면 out/main.js.original.bak으로 원본을 백업합니다.
//      IDE가 업데이트돼 새 main.js가 깔렸으면 백업도 새 버전으로 자동 갱신됩니다.
//   4. --check: 패치 여부 확인 (패치됨 0, 패치 안 됨 3, 오류 1)
//   5. --restore: 현재 패치 상태일 때만 백업에서 안전 복원 (업데이트 후 구버전 롤백 방지)
'use strict';
const fs = require('fs');
const path = require('path');

const MARKER = '/*ANTIGRAVITY_KO_IDE_PATCH*/';
const IMPORT_LINE = "import './ko_ide_hook.js';";

function fail(msg) {
  console.error('[오류] ' + msg);
  process.exit(1);
}

function isMainPatched(buf) {
  // 파일 앞부분만 읽어 빠르게 마커를 확인합니다 (main.js는 약 13MB).
  return buf.slice(0, 64).toString('utf-8').startsWith(MARKER);
}

function readHead(filePath, bytes) {
  const fd = fs.openSync(filePath, 'r');
  try {
    const buf = Buffer.alloc(bytes);
    const n = fs.readSync(fd, buf, 0, bytes, 0);
    return buf.slice(0, n);
  } finally {
    fs.closeSync(fd);
  }
}

function main() {
  const appDir = process.argv[2];
  if (!appDir) fail('Antigravity IDE resources\\app 폴더 경로를 인자로 주세요.');

  const outDir = path.join(appDir, 'out');
  const mainPath = path.join(outDir, 'main.js');
  const bakPath = mainPath + '.original.bak';
  const hookDest = path.join(outDir, 'ko_ide_hook.js');
  const injectorDest = path.join(outDir, 'standalone_injector.js');
  const modeDest = path.join(outDir, 'korean_dict.json');

  if (!fs.existsSync(mainPath)) fail('IDE out\\main.js를 찾을 수 없습니다: ' + mainPath);

  // --check: main.js 패치 마커와 보조 파일 존재 여부 확인 (패치됨 0, 패치 안 됨 3)
  if (process.argv.includes('--check')) {
    const patched = isMainPatched(readHead(mainPath, 64)) &&
      fs.existsSync(hookDest) &&
      fs.existsSync(injectorDest);
    console.log(patched ? '패치됨' : '패치 안 됨');
    process.exit(patched ? 0 : 3);
  }

  // --restore: 현재 main.js가 패치 상태일 때만 백업에서 안전 복원
  if (process.argv.includes('--restore')) {
    if (isMainPatched(readHead(mainPath, 64))) {
      if (fs.existsSync(bakPath)) {
        fs.copyFileSync(bakPath, mainPath);
        console.log('- Antigravity IDE out\\main.js 원본 복원 완료.');
      } else {
        // 백업이 없으면 마커와 import 2줄만 제거해 복구
        const cur = fs.readFileSync(mainPath, 'utf-8');
        const cleaned = cur.replace(/^\/\*ANTIGRAVITY_KO_IDE_PATCH\*\/\r?\nimport '\.\/ko_ide_hook\.js';\r?\n/, '');
        fs.writeFileSync(mainPath, cleaned, 'utf-8');
        console.log('- Antigravity IDE out\\main.js 패치 헤더 제거 완료.');
      }
    } else {
      console.log('- Antigravity IDE가 이미 원본 상태이므로 main.js는 건드리지 않습니다.');
    }

    for (const f of [bakPath, hookDest, injectorDest, modeDest]) {
      if (fs.existsSync(f)) {
        try { fs.unlinkSync(f); } catch (e) {}
      }
    }
    process.exit(0);
  }

  // 패치 적용
  const modeArg = process.argv[3];
  const mode = modeArg === 'bilingual' ? 'bilingual' : 'korean';
  const hookSrc = path.join(__dirname, 'ko_ide_hook.js');
  const injectorSrc = path.join(__dirname, 'standalone_injector.js');
  if (!fs.existsSync(hookSrc)) fail('ko_ide_hook.js를 찾을 수 없습니다: ' + hookSrc);
  if (!fs.existsSync(injectorSrc)) fail('standalone_injector.js를 찾을 수 없습니다: ' + injectorSrc);

  let sourceBuf;
  if (isMainPatched(readHead(mainPath, 64))) {
    if (!fs.existsSync(bakPath)) fail('패치된 main.js인데 원본 백업이 없습니다. IDE를 다시 설치해 주세요.');
    sourceBuf = fs.readFileSync(bakPath);
    if (isMainPatched(sourceBuf)) fail('원본 백업도 패치된 상태입니다. IDE를 다시 설치해 주세요.');
    console.log('- 이미 패치된 상태입니다. 원본 백업에서 다시 만듭니다.');
  } else {
    fs.copyFileSync(mainPath, bakPath);
    sourceBuf = fs.readFileSync(mainPath);
    console.log('- 원본 백업 저장: out\\main.js.original.bak');
  }

  const headerBuf = Buffer.from(MARKER + '\n' + IMPORT_LINE + '\n', 'utf-8');
  const patchedBuf = Buffer.concat([headerBuf, sourceBuf]);
  const tmpPath = mainPath + '.tmp';
  fs.writeFileSync(tmpPath, patchedBuf);
  try {
    fs.renameSync(tmpPath, mainPath);
  } catch (err) {
    try { fs.unlinkSync(tmpPath); } catch (e) {}
    if (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES') {
      fail('out\\main.js를 바꿀 수 없습니다. Antigravity IDE가 켜져 있으면 끄고 다시 실행해 주세요.');
    }
    throw err;
  }

  fs.copyFileSync(hookSrc, hookDest);
  fs.copyFileSync(injectorSrc, injectorDest);
  fs.writeFileSync(modeDest, JSON.stringify({ mode }), 'utf-8');

  console.log('- Antigravity IDE 패치 완료 (' + mode + ', out\\main.js 훅 주입됨).');
}

main();
