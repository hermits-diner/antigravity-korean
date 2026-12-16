// Antigravity 2.0 app.asar 패처
//
// 사용법 (Node.js 설치 불필요. 앱 실행 파일을 Node로 씁니다):
//   set ELECTRON_RUN_AS_NODE=1
//   "%LOCALAPPDATA%\Programs\Antigravity\Antigravity.exe" patch_asar.js "<resources 폴더>"
//
// 하는 일:
//   1. 설치된 app.asar가 패치 전 상태면 app.asar.original.bak으로 백업합니다.
//      앱이 업데이트돼 새 asar가 깔렸으면 백업도 새 버전으로 바뀝니다.
//   2. 백업(원본)을 읽어 앱 시작 파일 맨 앞에 ko_hook.js를 붙이고 app.asar로 저장합니다.
//   3. 이미 패치된 asar면 백업에서 다시 만들어 최신 ko_hook.js를 반영합니다.
'use strict';
process.noAsar = true; // asar 파일을 폴더가 아닌 일반 파일로 읽기
let fs;
try { fs = require('original-fs'); } catch (e) { fs = require('fs'); }
const path = require('path');
const crypto = require('crypto');

const MARKER = '/*ANTIGRAVITY_KO_PATCH*/';
const BLOCK_SIZE = 4 * 1024 * 1024;

function fail(msg) {
  console.error('[오류] ' + msg);
  process.exit(1);
}

function readAsar(buf) {
  const headerSize = buf.readUInt32LE(4);
  const jsonLen = buf.readUInt32LE(12);
  const header = JSON.parse(buf.slice(16, 16 + jsonLen).toString('utf-8'));
  const dataStart = 8 + headerSize;
  return { header, data: buf.slice(dataStart) };
}

function writeAsar(header, data) {
  const json = Buffer.from(JSON.stringify(header), 'utf-8');
  const padded = Math.ceil(json.length / 4) * 4;
  const payloadSize = 4 + padded;
  const headerSize = 4 + payloadSize;
  const head = Buffer.alloc(8 + headerSize);
  head.writeUInt32LE(4, 0);
  head.writeUInt32LE(headerSize, 4);
  head.writeUInt32LE(payloadSize, 8);
  head.writeUInt32LE(json.length, 12);
  json.copy(head, 16);
  return Buffer.concat([head, data]);
}

function findEntry(header, filePath) {
  let node = header;
  for (const part of filePath.split(/[\\/]/).filter(Boolean)) {
    if (!node.files || !node.files[part]) return null;
    node = node.files[part];
  }
  return node;
}

function readEntry(asar, entry) {
  if (entry.unpacked) fail('시작 파일이 asar 밖(unpacked)에 있어 패치할 수 없습니다.');
  const off = Number(entry.offset);
  return asar.data.slice(off, off + entry.size);
}

function integrity(content) {
  const blocks = [];
  for (let i = 0; i < content.length; i += BLOCK_SIZE) {
    blocks.push(crypto.createHash('sha256').update(content.slice(i, i + BLOCK_SIZE)).digest('hex'));
  }
  return {
    algorithm: 'SHA256',
    hash: crypto.createHash('sha256').update(content).digest('hex'),
    blockSize: BLOCK_SIZE,
    blocks
  };
}

function mainEntryPath(asar) {
  const pkg = findEntry(asar.header, 'package.json');
  if (!pkg) fail('asar 안에 package.json이 없습니다.');
  const main = JSON.parse(readEntry(asar, pkg).toString('utf-8')).main || 'index.js';
  return main.replace(/^\.\//, '');
}

function isPatched(buf) {
  const asar = readAsar(buf);
  const entry = findEntry(asar.header, mainEntryPath(asar));
  return !!entry && readEntry(asar, entry).toString('utf-8').startsWith(MARKER);
}

function main() {
  const resDir = process.argv[2];
  if (!resDir) fail('resources 폴더 경로를 인자로 주세요.');
  const asarPath = path.join(resDir, 'app.asar');
  const bakPath = path.join(resDir, 'app.asar.original.bak');
  const hookPath = path.join(__dirname, 'ko_hook.js');
  if (!fs.existsSync(asarPath)) fail('app.asar를 찾을 수 없습니다: ' + asarPath);

  const current = fs.readFileSync(asarPath);

  // --check: 패치 여부만 확인합니다. 패치됨 0, 패치 안 됨 3, 오류 1
  if (process.argv.includes('--check')) {
    const patched = isPatched(current);
    console.log(patched ? '패치됨' : '패치 안 됨');
    process.exit(patched ? 0 : 3);
  }

  if (!fs.existsSync(hookPath)) fail('ko_hook.js를 찾을 수 없습니다: ' + hookPath);
  let source;
  if (isPatched(current)) {
    if (!fs.existsSync(bakPath)) fail('패치된 asar인데 원본 백업이 없습니다. 앱을 다시 설치해 주세요.');
    source = fs.readFileSync(bakPath);
    if (isPatched(source)) fail('원본 백업도 패치된 상태입니다. 앱을 다시 설치해 주세요.');
    console.log('- 이미 패치된 상태입니다. 원본 백업에서 다시 만듭니다.');
  } else {
    fs.writeFileSync(bakPath, current);
    source = current;
    console.log('- 원본 백업 저장: app.asar.original.bak');
  }

  const asar = readAsar(source);
  const mainPath = mainEntryPath(asar);
  const entry = findEntry(asar.header, mainPath);
  if (!entry) fail('시작 파일을 찾을 수 없습니다: ' + mainPath);

  let original = readEntry(asar, entry).toString('utf-8');
  // "use strict"는 파일 맨 앞에 있어야 효과가 있으므로 훅보다 앞에 둡니다.
  let prefix = '';
  const m = original.match(/^\s*(['"])use strict\1;?/);
  if (m) {
    prefix = m[0] + '\n';
    original = original.slice(m[0].length);
  }
  const hook = fs.readFileSync(hookPath, 'utf-8');
  const patched = Buffer.from(MARKER + '\n' + prefix + hook + '\n' + original, 'utf-8');

  entry.offset = String(asar.data.length);
  entry.size = patched.length;
  if (entry.integrity) entry.integrity = integrity(patched);

  const out = writeAsar(asar.header, Buffer.concat([asar.data, patched]));
  if (!isPatched(out)) fail('패치 결과 검증에 실패했습니다.');
  const tmp = asarPath + '.tmp';
  fs.writeFileSync(tmp, out);
  try {
    fs.renameSync(tmp, asarPath);
  } catch (err) {
    try { fs.unlinkSync(tmp); } catch (e) {}
    if (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES') {
      fail('app.asar를 바꿀 수 없습니다. Antigravity가 켜져 있으면 끄고 다시 실행해 주세요.');
    }
    throw err;
  }
  console.log('- 패치 완료: ' + mainPath + ' 앞에 한글 훅을 넣었습니다.');
}

main();
