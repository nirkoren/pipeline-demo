# pipeline-demo - DevOpsCon

A simple Hello World Node.js project with a Jenkins CI pipeline.

## Requirements

- Node.js 26
- npm

## Setup

```bash
npm install
```

## Scripts

| Command | Description |
|---|---|
| `npm start` | Run the app |
| `npm run build` | Copy src to dist/ |
| `npm test` | Run unit tests |

## Jenkins

The `Jenkinsfile` defines a 3-stage pipeline: **Install → Build → Test**.

### Required Jenkins plugins

- **Pipeline** — declarative pipeline support
- **NodeJS** — Node.js version management

### NodeJS tool configuration

In **Jenkins → Manage Jenkins → Tools → NodeJS installations**, add:

- **Name:** `node26`
- **Version:** `26.x`

The pipeline uses this tool name to run all stages with Node.js 26.
