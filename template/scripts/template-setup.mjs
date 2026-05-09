#!/usr/bin/env node
/**
 * Interactive rename for this template. Run once after cloning:
 *   npm install && npm run template:setup
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import prompts from 'prompts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT, 'template-setup.config.json');

const IGNORE_DIR_NAMES = new Set([
  'node_modules',
  '.git',
  'Pods',
  'build',
  '.gradle',
  'DerivedData',
  'coverage',
  'dist',
]);

const TEXT_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.mjs',
  '.cjs',
  '.json',
  '.md',
  '.yml',
  '.yaml',
  '.gradle',
  '.properties',
  '.sh',
  '.rb',
  '.plist',
  '.xml',
  '.pbxproj',
  '.xcscheme',
  '.podfile',
  '.java',
  '.kt',
  '.swift',
  '.entitlements',
  '.h',
  '.txt',
  '.svg',
  '.csv',
  '.toml',
  '.mod',
  '.sum',
]);

function readConfig() {
  const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
  return JSON.parse(raw);
}

function slugToCompact(slug) {
  return slug.replace(/-/g, '').replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'app';
}

function replaceInFile(filePath, replacements) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;
  for (const [from, to] of replacements) {
    if (from === to || !from) continue;
    if (content.includes(from)) {
      content = content.split(from).join(to);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

function walkForReplace(dir, replacements, depth = 0) {
  if (depth > 30) return;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (IGNORE_DIR_NAMES.has(ent.name)) continue;
      walkForReplace(full, replacements, depth + 1);
      continue;
    }
    const ext = path.extname(ent.name).toLowerCase();
    const base = ent.name.toLowerCase();
    if (base === 'package-lock.json') continue;
    if (!TEXT_EXTENSIONS.has(ext) && base !== 'podfile' && base !== 'gemfile') continue;
    replaceInFile(full, replacements);
  }
}

function moveAndroidKotlinPackage(oldPkg, newPkg) {
  if (oldPkg === newPkg) return;
  const oldRel = oldPkg.split('.').join(path.sep);
  const newRel = newPkg.split('.').join(path.sep);
  const baseMain = path.join(ROOT, 'android', 'app', 'src', 'main', 'java');
  const baseTest = path.join(ROOT, 'android', 'app', 'src', 'androidTest', 'java');
  const oldMainDir = path.join(baseMain, oldRel);
  const newMainDir = path.join(baseMain, newRel);
  const oldTestDir = path.join(baseTest, oldRel);
  const newTestDir = path.join(baseTest, newRel);

  if (!fs.existsSync(oldMainDir)) {
    console.warn(`Android main package path not found: ${oldMainDir}`);
    return;
  }
  fs.mkdirSync(path.dirname(newMainDir), { recursive: true });
  if (fs.existsSync(newMainDir)) {
    console.warn(`Target Android package already exists: ${newMainDir}`);
    return;
  }
  fs.renameSync(oldMainDir, newMainDir);
  for (const file of ['MainActivity.kt', 'MainApplication.kt']) {
    const p = path.join(newMainDir, file);
    if (fs.existsSync(p)) {
      let s = fs.readFileSync(p, 'utf8');
      s = s.replace(`package ${oldPkg}`, `package ${newPkg}`);
      fs.writeFileSync(p, s, 'utf8');
    }
  }

  if (fs.existsSync(oldTestDir)) {
    fs.mkdirSync(path.dirname(newTestDir), { recursive: true });
    fs.renameSync(oldTestDir, newTestDir);
    const testFile = path.join(newTestDir, 'DetoxTest.java');
    if (fs.existsSync(testFile)) {
      let s = fs.readFileSync(testFile, 'utf8');
      s = s.replace(`package ${oldPkg}`, `package ${newPkg}`);
      fs.writeFileSync(testFile, s, 'utf8');
    }
  }

  // Remove empty parent dirs of old path
  let cur = path.dirname(oldMainDir);
  while (cur.startsWith(baseMain) && cur !== baseMain) {
    try {
      const left = fs.readdirSync(cur);
      if (left.length === 0) {
        fs.rmdirSync(cur);
        cur = path.dirname(cur);
      } else break;
    } catch {
      break;
    }
  }
}

function renameIosTree(oldProduct, newProduct) {
  if (oldProduct === newProduct) return;
  const iosDir = path.join(ROOT, 'ios');
  const oldAppDir = path.join(iosDir, oldProduct);
  const newAppDir = path.join(iosDir, newProduct);
  const oldProj = path.join(iosDir, `${oldProduct}.xcodeproj`);
  const newProj = path.join(iosDir, `${newProduct}.xcodeproj`);

  if (fs.existsSync(oldAppDir) && !fs.existsSync(newAppDir)) {
    fs.renameSync(oldAppDir, newAppDir);
  }
  if (fs.existsSync(oldProj) && !fs.existsSync(newProj)) {
    fs.renameSync(oldProj, newProj);
  }
  const oldScheme = path.join(newProj, 'xcshareddata', 'xcschemes', `${oldProduct}.xcscheme`);
  const newSchemeDir = path.join(newProj, 'xcshareddata', 'xcschemes');
  const newScheme = path.join(newSchemeDir, `${newProduct}.xcscheme`);
  if (fs.existsSync(oldScheme) && !fs.existsSync(newScheme)) {
    fs.renameSync(oldScheme, newScheme);
  }

  const bridgingOld = path.join(newAppDir, `${oldProduct}-Bridging-Header.h`);
  const bridgingNew = path.join(newAppDir, `${newProduct}-Bridging-Header.h`);
  if (fs.existsSync(bridgingOld) && !fs.existsSync(bridgingNew)) {
    fs.renameSync(bridgingOld, bridgingNew);
  }
  const entOld = path.join(newAppDir, `${oldProduct}.entitlements`);
  const entNew = path.join(newAppDir, `${newProduct}.entitlements`);
  if (fs.existsSync(entOld) && !fs.existsSync(entNew)) {
    fs.renameSync(entOld, entNew);
  }
}

async function main() {
  if (!process.stdin.isTTY) {
    console.error('Run template:setup in an interactive terminal.');
    process.exit(1);
  }

  const cfg = readConfig();
  const d = cfg.defaults;

  const answers = await prompts(
    [
      {
        type: 'text',
        name: 'displayName',
        message: 'App display name',
        initial: d.displayName,
      },
      {
        type: 'text',
        name: 'slug',
        message: 'Slug (npm name, Expo slug; use lowercase and hyphens)',
        initial: d.slug,
      },
      {
        type: 'text',
        name: 'iosBundle',
        message: 'iOS bundle identifier',
        initial: d.iosBundle,
      },
      {
        type: 'text',
        name: 'androidPackage',
        message: 'Android application ID',
        initial: d.androidPackage,
      },
      {
        type: 'text',
        name: 'iosProduct',
        message: 'iOS Xcode product / scheme (PascalCase, no spaces)',
        initial: d.iosProduct,
      },
      {
        type: 'confirm',
        name: 'runNpmInstall',
        message: 'Run npm install after replacements?',
        initial: true,
      },
      {
        type: 'confirm',
        name: 'removeTemplate',
        message: 'Remove template-setup files (scripts/template-setup.mjs, template-setup.config.json)?',
        initial: true,
      },
    ],
    { onCancel: () => process.exit(1) },
  );

  const compact = slugToCompact(answers.slug);
  const storagePrefix = compact;
  const releaseSlug = `${storagePrefix}-release`;
  const releaseAlias = `${storagePrefix}Release`;

  const replacements = [
    [d.displayName, answers.displayName],
    [d.slug, answers.slug],
    [d.slugCompact, compact],
    [d.iosBundle, answers.iosBundle],
    [d.androidPackage, answers.androidPackage],
    [d.iosProduct, answers.iosProduct],
    [`${d.iosProduct}.app`, `${answers.iosProduct}.app`],
    [`${d.slugCompact}.token`, `${storagePrefix}.token`],
    [`${d.slugCompact}.user`, `${storagePrefix}.user`],
    [`${d.slugCompact}-release`, releaseSlug],
    [`${d.slugCompact}Release`, releaseAlias],
  ];

  // Order matters: longer strings first where needed
  replacements.sort((a, b) => b[0].length - a[0].length);

  console.log('Renaming iOS app folder / Xcode project (if changed)…');
  renameIosTree(d.iosProduct, answers.iosProduct);

  console.log('Moving Android Kotlin package (if changed)…');
  moveAndroidKotlinPackage(d.androidPackage, answers.androidPackage);

  console.log('Applying text replacements…');
  walkForReplace(ROOT, replacements);
  replaceInFile(path.join(ROOT, 'package.json'), replacements);

  const templateReadme = path.join(ROOT, 'TEMPLATE_README.md');
  const readme = path.join(ROOT, 'README.md');
  if (fs.existsSync(templateReadme)) {
    fs.copyFileSync(templateReadme, readme);
  }

  if (answers.runNpmInstall) {
    console.log('Running npm install…');
    execSync('npm install', { cwd: ROOT, stdio: 'inherit' });
  }

  if (answers.removeTemplate) {
    fs.unlinkSync(path.join(ROOT, 'scripts', 'template-setup.mjs'));
    fs.unlinkSync(CONFIG_PATH);
    try {
      fs.unlinkSync(path.join(ROOT, 'template.json'));
    } catch {
      /* optional */
    }
    const pkgPath = path.join(ROOT, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    delete pkg.scripts['template:setup'];
    pkg.devDependencies = pkg.devDependencies || {};
    delete pkg.devDependencies.prompts;
    fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
  }

  console.log('\nDone. Next: update assets, run npm run type-check && npm test, then pod install in ios/ if needed.');
  if (cfg.notes?.length) {
    console.log('\nNotes:');
    cfg.notes.forEach((n) => console.log(`  - ${n}`));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
