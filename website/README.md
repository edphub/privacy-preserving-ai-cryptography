# Cipherpath Learning Dashboard

## Use Cipherpath locally or offline

On macOS, double-click `START-CIPHERPATH.command` in the project’s main folder. It builds the current local version, opens `http://127.0.0.1:3001`, and keeps the website available while its Terminal window remains open.

The dashboard, exercises, visual scenarios, notes, and progress work without internet access. Links to external courses, videos, GitHub, and other learning resources still require an internet connection.

To stop the local website, return to the launcher’s Terminal window and press **Control-C**.

Interactive companion to the Privacy-Preserving AI and Applied Cryptography learning workspace.

## Features

- Five-phase, 12-month learning roadmap
- Searchable and filterable course tracks
- Completion tracking stored locally in the browser
- Dedicated capstone-project view
- Responsive desktop and mobile navigation

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

The curriculum source material and project work live in the parent workspace folders.
