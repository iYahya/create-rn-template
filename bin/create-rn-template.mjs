#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync, spawnSync } from 'child_process';
import prompts from 'prompts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, '..');
const TEMPLATE_DIR = path.join(PKG_ROOT, 'template');

function printHelp() {
  console.log(`
Usage:
  npx create-rn-template <project-directory> [options]

Options:
  --skip-install   Do not run npm install after copy
  --skip-setup     Do not run interactive template-setup (identifiers stay at defaults)
  -h, --help       Show help

Example:
  npx create-rn-template my-mobile-app

Source: https://github.com/iYahya/create-rn-template
`);
}

function parseArgs(argv) {
  const out = {
    project: null,
    skipInstall: false,
    skipSetup: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') return { help: true };
    if (a === '--skip-install') out.skipInstall = true;
    else if (a === '--skip-setup') out.skipSetup = true;
    else if (!a.startsWith('-') && !out.project) out.project = a;
    else {
      console.error(`Unknown argument: ${a}`);
      process.exit(1);
    }
  }
  return out;
}

function assertTemplateExists() {
  if (!fs.existsSync(path.join(TEMPLATE_DIR, 'package.json'))) {
    console.error(
      'Template files are missing. Maintainers: from the monorepo root run:\n' +
        '  npm run sync:template\n' +
        'See https://github.com/iYahya/create-rn-template',
    );
    process.exit(1);
  }
}

function isEmptyDir(dir) {
  try {
    const n = fs.readdirSync(dir);
    return n.length === 0;
  } catch {
    return true;
  }
}

async function main() {
  const raw = parseArgs(process.argv.slice(2));
  if (raw.help) {
    printHelp();
    process.exit(0);
  }

  assertTemplateExists();

  let projectName = raw.project;
  if (!projectName) {
    if (!process.stdin.isTTY) {
      console.error('Project directory is required when stdin is not a TTY.');
      printHelp();
      process.exit(1);
    }
    const { name } = await prompts(
      {
        type: 'text',
        name: 'name',
        message: 'Project folder name',
        validate: (v) => (v && /^[a-zA-Z0-9._-]+$/.test(v) ? true : 'Use letters, numbers, dot, underscore, hyphen'),
      },
      { onCancel: () => process.exit(1) },
    );
    projectName = name;
  }

  const target = path.resolve(process.cwd(), projectName);
  if (fs.existsSync(target) && !isEmptyDir(target)) {
    console.error(`Target exists and is not empty: ${target}`);
    process.exit(1);
  }

  fs.mkdirSync(target, { recursive: true });
  console.log(`Copying template → ${target} …`);

  const entries = fs.readdirSync(TEMPLATE_DIR);
  for (const ent of entries) {
    if (ent === '.npm-template-sync.txt') continue;
    fs.cpSync(path.join(TEMPLATE_DIR, ent), path.join(target, ent), { recursive: true });
  }

  if (!raw.skipInstall) {
    console.log('Running npm install…');
    execSync('npm install', { cwd: target, stdio: 'inherit' });
  }

  if (!raw.skipSetup) {
    const setupScript = path.join(target, 'scripts', 'template-setup.mjs');
    if (fs.existsSync(setupScript)) {
      console.log('Running template setup (rename app identifiers)…');
      const r = spawnSync(process.execPath, [setupScript], {
        cwd: target,
        stdio: 'inherit',
        env: { ...process.env },
      });
      if (r.status !== 0) process.exit(r.status ?? 1);
    }
  } else {
    console.log('Skipped template-setup. Run later: npm run template:setup');
  }

  console.log(`\nCreated ${target}\n  cd ${path.basename(target)}\n  npm start`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
