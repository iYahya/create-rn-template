# create-rn-template

[![npm](https://img.shields.io/npm/v/create-rn-template.svg)](https://www.npmjs.com/package/create-rn-template)
[![GitHub](https://img.shields.io/badge/source-GitHub-181717?logo=github)](https://github.com/iYahya/create-rn-template)

Scaffold an **Expo + React Native** app: feature-first layout, auth example, TanStack Query, Zustand, i18n, Jest + MSW, Detox, Maestro, Fastlane.

- **Install / run:** [create-rn-template on npm](https://www.npmjs.com/package/create-rn-template)
- **Source & issues:** [iYahya/create-rn-template on GitHub](https://github.com/iYahya/create-rn-template)

## Usage

```bash
npx create-rn-template my-app
cd my-app
npm start
```

Options:

- `--skip-install` — copy only; run `npm install` yourself
- `--skip-setup` — skip interactive rename (`npm run template:setup` later)

## For maintainers (this repo)

The `template/` folder is a snapshot of the app. If you develop in a **parent monorepo**, regenerate before commit or publish:

```bash
cd /path/to/monorepo
npm run sync:template
```

Then commit and push **this** repository, or publish a new npm version:

```bash
cd create-rn-template
npm install
npm publish
```

## License

MIT
