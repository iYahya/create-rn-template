#!/usr/bin/env node
/**
 * Copies the app repo into create-rn-template/template/ for npm publish.
 * Run from repo root: node scripts/sync-npm-template.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DEST_ROOT = path.join(ROOT, 'create-rn-template', 'template');

/** @param {string} absPath */
function shouldSkip(absPath) {
  const rel = path.relative(ROOT, absPath);
  if (rel === '' || rel.startsWith('..')) return false;
  const base = path.basename(absPath);
  if (base.endsWith('.keystore') || base.endsWith('.jks')) return true;
  const parts = rel.split(path.sep);
  const top = parts[0];
  if (top === 'node_modules' || top === '.git') return true;
  if (top === 'create-rn-template') return true;
  if (top === '.expo' || top === '.expo-shared') return true;
  if (top === 'coverage' || top === 'dist' || top === '.cursor' || top === '.vscode') return true;
  if (top === 'android') {
    if (parts.includes('build') || parts.includes('.gradle')) return true;
    if (parts.includes('keystores')) return true;
  }
  if (top === 'ios') {
    if (parts.includes('build') || parts.includes('Pods')) return true;
  }
  if (base === 'report.xml' && parts[0] === 'fastlane') return true;
  return false;
}

/**
 * @param {string} src
 * @param {string} dest
 */
function copyTree(src, dest) {
  const stat = fs.statSync(src);
  if (shouldSkip(src)) return;
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
      copyTree(path.join(src, ent.name), path.join(dest, ent.name));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function main() {
  console.log('Syncing template → create-rn-template/template/ …');
  if (fs.existsSync(DEST_ROOT)) {
    fs.rmSync(DEST_ROOT, { recursive: true, force: true });
  }
  fs.mkdirSync(DEST_ROOT, { recursive: true });

  for (const ent of fs.readdirSync(ROOT, { withFileTypes: true })) {
    const src = path.join(ROOT, ent.name);
    if (shouldSkip(src)) continue;
    if (ent.isDirectory()) {
      copyTree(src, path.join(DEST_ROOT, ent.name));
    } else {
      fs.copyFileSync(src, path.join(DEST_ROOT, ent.name));
    }
  }

  const marker = path.join(DEST_ROOT, '.npm-template-sync.txt');
  fs.writeFileSync(marker, `Synced at ${new Date().toISOString()}\n`, 'utf8');

  console.log('Done. Next: cd create-rn-template && npm publish');
}

main();
