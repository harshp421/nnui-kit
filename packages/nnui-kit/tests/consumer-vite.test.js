import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'));

console.log('Testing NNUI-KIT Consumer Exports & Modular Entrypoints...');

// 1. Verify package.json exports
for (const key of ['.', './client', './react', './tier0', './core', './css', './css/base', './css/tokens', './css/all', './css/standalone']) {
  assert.ok(pkg.exports[key], `Missing package.json export "${key}"`);
}
assert.ok(pkg.exports['./css'].types, 'nnuikit/css must declare types for noUncheckedSideEffectImports');
assert.ok(Array.isArray(pkg.sideEffects) && pkg.sideEffects.includes('./dist/client.js'), 'sideEffects must include ./dist/client.js so bundlers do not tree-shake nnuikit/client');
assert.ok(pkg.sideEffects.includes('./dist/components/**/*.js'), 'sideEffects must include ./dist/components/**/*.js');

// 2. Verify built dist artifacts
for (const file of ['dist/index.js', 'dist/react.js', 'dist/react.d.ts', 'dist/tier0.js', 'dist/tier0.d.ts', 'dist/core.js', 'dist/css.d.ts', 'dist/index.css']) {
  assert.ok(fs.existsSync(path.join(pkgRoot, file)), `Missing built artifact: ${file}`);
}

// 3. Verify core exports
const coreMod = await import(path.join(pkgRoot, 'dist/core.js'));
for (const sym of ['BaseLightElement', 'Keys', 'getNextIndex', 'applyRovingTabindex', 'generateUniqueId']) {
  assert.ok(coreMod[sym], `nnuikit/core missing export: ${sym}`);
}

console.log('🎉 ALL CONSUMER EXPORTS & MODULAR ENTRYPOINT CHECKS PASSED!');
