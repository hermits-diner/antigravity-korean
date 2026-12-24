// Chrome / Edge 확장 프로그램 동기화 및 ZIP 빌드 도구
//
// 사용법: node extension/build_extension.js
//
// 하는 일:
//   1. 루트의 standalone_injector.js를 extension/standalone_injector.js로 동기화합니다.
//   2. manifest.json 및 아이콘 파일 존재·크기를 검증합니다.
//   3. dist/Antigravity-Korean-Extension-<버전>.zip 배포 패키지를 생성합니다.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const EXT_DIR = __dirname;
const ROOT_DIR = path.dirname(EXT_DIR);
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function readPngSize(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') {
    throw new Error('올바른 PNG 파일이 아닙니다: ' + filePath);
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function main() {
  // 1. 단일 번역 소스(standalone_injector.js) 동기화
  const srcInjector = path.join(ROOT_DIR, 'standalone_injector.js');
  const dstInjector = path.join(EXT_DIR, 'standalone_injector.js');
  if (!fs.existsSync(srcInjector)) {
    throw new Error('루트 standalone_injector.js를 찾을 수 없습니다.');
  }
  fs.copyFileSync(srcInjector, dstInjector);
  console.log('- standalone_injector.js 동기화 완료');

  // 2. manifest.json 및 아이콘·스크립트 존재 여부 검증
  const manifestPath = path.join(EXT_DIR, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  if (manifest.manifest_version !== 3) {
    throw new Error('manifest_version은 반드시 3이어야 합니다.');
  }

  for (const [sizeStr, relPath] of Object.entries(manifest.icons || {})) {
    const iconPath = path.join(EXT_DIR, relPath);
    if (!fs.existsSync(iconPath)) throw new Error('아이콘 파일 누락: ' + relPath);
    const { width, height } = readPngSize(iconPath);
    const expected = Number(sizeStr);
    if (width !== expected || height !== expected) {
      throw new Error(`아이콘 크기 불일치 (${relPath}): ${width}x${height} !== ${expected}x${expected}`);
    }
  }

  for (const cs of manifest.content_scripts || []) {
    for (const jsFile of cs.js || []) {
      if (!fs.existsSync(path.join(EXT_DIR, jsFile))) {
        throw new Error('콘텐츠 스크립트 파일 누락: ' + jsFile);
      }
    }
  }
  console.log('- manifest.json 및 아이콘 크기 검증 완료 (v' + manifest.version + ')');

  // 3. 배포용 ZIP 패키징 (build_extension.js 제외, 웹앱 사용설명서 및 웹앱 캡처 포함)
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const zipName = `Antigravity-Korean-Extension-${manifest.version}.zip`;
  const zipPath = path.join(DIST_DIR, zipName);
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

  // 임시 스테이징 폴더에 확장 파일 + 웹앱 사용설명서(docs/GUIDE_WEBAPP.md 및 webapp-*.png)를 구성해 패키징
  const stageDir = path.join(DIST_DIR, '_ext_stage');
  if (fs.existsSync(stageDir)) fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(stageDir, { recursive: true });

  const copyRecursive = (src, dst) => {
    const st = fs.statSync(src);
    if (st.isDirectory()) {
      fs.mkdirSync(dst, { recursive: true });
      for (const entry of fs.readdirSync(src)) {
        copyRecursive(path.join(src, entry), path.join(dst, entry));
      }
    } else {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }
  };

  for (const name of ['manifest.json', 'standalone_injector.js', 'content_bridge.js', 'icons', 'popup']) {
    copyRecursive(path.join(EXT_DIR, name), path.join(stageDir, name));
  }

  // 웹앱 PDF 사용설명서 동봉 (압축 해제 후 바로 더블클릭하여 열람 가능)
  const webPdfName = 'Antigravity_웹앱_확장프로그램_사용설명서.pdf';
  const webPdfSrc = path.join(ROOT_DIR, 'docs', webPdfName);
  if (fs.existsSync(webPdfSrc)) {
    copyRecursive(webPdfSrc, path.join(stageDir, 'docs', webPdfName));
  }
  const webGuideSrc = path.join(ROOT_DIR, 'docs', 'GUIDE_WEBAPP.md');
  if (fs.existsSync(webGuideSrc)) {
    copyRecursive(webGuideSrc, path.join(stageDir, 'docs', 'GUIDE_WEBAPP.md'));
    const imgDir = path.join(ROOT_DIR, 'docs', 'images');
    if (fs.existsSync(imgDir)) {
      for (const f of fs.readdirSync(imgDir)) {
        if (f.startsWith('webapp-') && f.endsWith('.png')) {
          copyRecursive(path.join(imgDir, f), path.join(stageDir, 'docs', 'images', f));
        }
      }
    }
  }

  const psCmd =
    "Compress-Archive -Path '" + path.join(stageDir, '*').replace(/'/g, "''") +
    "' -DestinationPath '" + zipPath.replace(/'/g, "''") + "' -CompressionLevel Optimal";

  execFileSync('powershell.exe', ['-NoProfile', '-Command', psCmd], { stdio: 'inherit' });
  fs.rmSync(stageDir, { recursive: true, force: true });
  const stat = fs.statSync(zipPath);
  console.log('- 배포 ZIP 생성 완료: dist\\' + zipName + ' (' + stat.size + ' bytes)');
}

main();
