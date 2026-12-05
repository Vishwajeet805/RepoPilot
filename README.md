# RepoPilot

**An Autonomous AI Developer Agent** that investigates GitHub issues, understands repository context, implements code changes, runs tests, self-corrects within bounded limits, and prepares pull requests.

## Current status

The repository foundation and continuous-integration workflow are being established. The agent, GitHub OAuth integration, isolated Docker execution, and Gemini orchestration will be added in subsequent milestones.

## Tech stack

- Next.js App Router + React + TypeScript
- Tailwind CSS
- Google Gemini SDK (`@google/genai`)
- Zod for runtime validation
- Vitest for unit tests
- GitHub Actions for continuous integration

## Local development

Requirements: Node.js 22 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Security principles

- Repository code is untrusted and must execute only in an isolated sandbox.
- Never expose API keys or OAuth secrets to browser code.
- Use least-privilege GitHub permissions.
- Bound agent iterations, command execution time, and resource usage.
- Do not merge pull requests or deploy production changes autonomously.

## Project roadmap

1. Foundation and CI
2. GitHub OAuth and repository/issue discovery
3. Repository context analysis and implementation planning
4. Isolated execution and code modification
5. Test-driven correction loop and pull-request creation
6. Deployment, documentation, and demo
