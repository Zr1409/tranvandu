import { readFileSync, statSync } from 'node:fs';
import tools from '../src/data/projects/tools.js';
import { comingSoon } from '../src/data/toolGroups.js';

// Vite copies public/ as-is, so a missing tool dependency would otherwise pass the build.
const read = file => readFileSync('public/' + file, 'utf8');
const paths = JSON.parse(read('assets/system/paths.js').trim().replace(/^window\.__WV=|;$/g, '')).paths;
const native = new Set(['auto-privacy-blur', 'sale-frame-batch', 'random-wheel', 'tiktok-studio']);
const files = new Set();

function checkPage(file) {
  for (const [, asset] of read(file).matchAll(/(?:src|href)=["']\/(assets\/[^"'?#]+)["'?#]/g)) {
    files.add(asset);
  }
}

checkPage('pages/tool.html');
for (const { slug } of tools) {
  if (comingSoon.has(slug) || native.has(slug)) continue;
  const page = paths['/tools/' + slug + '/index.html'];
  if (!page) throw new Error('Missing embedded workspace for ' + slug);
  checkPage(page);
}

// Follow imports and worker URLs in the archived bundles, including lazy imports.
for (const file of files) {
  if (!file.startsWith('assets/js/')) continue;
  for (const [, path] of read(file).matchAll(/["']((?:\.\/|\/assets\/js\/)[\w.-]+\.js)["']/g)) {
    files.add(path.startsWith('/') ? path.slice(1) : 'assets/js/' + path.slice(2));
  }
}

const frames = read('assets/js/photobooth-frames.js').match(/\/(?:assets\/images|tools\/photobooth-frames\/frames)\/[\w.-]+\.webp/g);
if (!frames?.length) throw new Error('Empty Photobooth collection');
for (const frame of frames) files.add(frame.slice(1));
for (const model of [
  'face-detector.tflite', 'plate-detector.onnx',
  'vision/vision_wasm_internal.js', 'vision/vision_wasm_internal.wasm',
  'onnx/ort-wasm-simd-threaded.mjs', 'onnx/ort-wasm-simd-threaded.wasm',
  'ocr/worker.min.js', 'ocr/eng.traineddata.gz', 'ocr/tesseract-core-lstm.wasm.js',
  'ocr/tesseract-core-simd-lstm.wasm.js', 'ocr/tesseract-core-relaxedsimd-lstm.wasm.js',
]) files.add('tools/privacy-models/' + model);

for (const file of files) {
  const stat = statSync('public/' + file);
  if (!stat.isFile() || !stat.size) throw new Error('Invalid tool asset ' + file);
}
console.log('Checked', tools.length, 'tool entries and', files.size, 'local assets including', frames.length, 'frames.');
