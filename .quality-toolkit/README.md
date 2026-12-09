# Quality Toolkit - Global Configuration

Professional-grade quality toolkit for Gentle Shell projects. Zero-tolerance code quality, security, testing, and visual consistency.

---

## 📁 Structure

```
~/.config/gentle-shell/quality-toolkit/
├── biome.json                    # Biome lint/format config (strict)
├── tsconfig.strict.json          # TypeScript strict config
├── .semgrep.yml                  # Semgrep security rules
├── .strix.yml                    # Strix SAST config (with Supabase rules)
├── .trufflehog.yml               # TruffleHog secret scanning
├── dependency-cruiser.json       # Architecture rules
├── loki.config.js                # Visual regression (Storybook)
├── lighthouserc.json             # Lighthouse CI budgets
├── supabase-integration.yml      # Supabase config (local/staging/prod)
├── project-config.template.sh    # Project-specific config template
├── .github/workflows/
│   └── ci.yml                    # Complete CI/CD pipeline
├── .husky/
│   ├── pre-commit                # Zero-tolerance pre-commit hooks
│   └── commit-msg                # Conventional commits validation
├── scripts/
│   ├── quality-check.sh          # Full quality pipeline
│   ├── security-scan.sh          # Security audit pipeline
│   └── visual-regression.sh      # Visual regression (Loki + Storybook)
├── .storybook/
│   ├── main.ts                   # Storybook config
│   ├── preview.tsx               # Global decorators
│   └── decorators/
│       ├── StyleDecorator.tsx
│       ├── ThemeDecorator.tsx
│       ├── LocaleDecorator.tsx
│       └── ProvidersDecorator.tsx
└── README.md
```

---

## 🚀 Quick Start

### 1. Apply to a Project

```bash
# In your project root
cp ~/.config/gentle-shell/quality-toolkit/project-config.template.sh .quality-toolkit.config.sh

# Edit the config for your project
# (at minimum: PROJECT_NAME, PROJECT_TYPE, PROJECT_STACK)

# Make scripts executable
chmod +x ~/.config/gentle-shell/quality-toolkit/scripts/*.sh
chmod +x ~/.config/gentle-shell/quality-toolkit/.husky/pre-commit
chmod +x ~/.config/gentle-shell/quality-toolkit/.husky/commit-msg

# Install Husky
pnpm husky install
pnpm husky add .husky/pre-commit "source ~/.config/gentle-shell/quality-toolkit/.husky/pre-commit"
pnpm husky add .husky/commit-msg "source ~/.config/gentle-shell/quality-toolkit/.husky/commit-msg"
```

### 2. Install Dependencies

```bash
# Core quality tools
pnpm add -D \
  @biomejs/biome \
  @typescript-eslint/eslint-plugin \
  @typescript-eslint/parser \
  typescript \
  vitest \
  @vitest/coverage-v8 \
  @playwright/test \
  @storybook/nextjs \
  @storybook/addon-essentials \
  @storybook/addon-interactions \
  @storybook/addon-a11y \
  storybook-dark-mode \
  loki \
  @lhci/cli \
  @biomejs/biome \
  knip \
  jscpd \
  dependency-cruiser \
  semgrep \
  trufflehog \
  @biomejs/biome \
  husky \
  lint-staged \
  @changesets/cli \
  @biomejs/biome \
  @axe-core/react \
  @testing-library/react \
  @testing-library/user-event \
  jsdom \
  @testing-library/jest-dom \
  @axe-core/react \
  @biomejs/biome \
  @changesets/cli \
  @cspell/dict-es-es \
  cspell \
  @biomejs/biome \
  @changesets/cli

# Security tools (optional but recommended)
# Strix: requires API key from strix.dev
# TruffleHog: go install github.com/trufflesecurity/trufflehog@latest
# Semgrep: pip install semgrep or brew install semgrep
```

### 3. Add to package.json

```json
{
  "scripts": {
    "quality": "source ~/.config/gentle-shell/quality-toolkit/scripts/quality-check.sh",
    "security": "source ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh",
    "visual": "source ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh",
    "lint": "biome check --write .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run --coverage",
    "test:e2e": "playwright test",
    "test:visual": "source ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh",
    "security": "source ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh",
    "quality": "source ~/.config/gentle-shell/quality-toolkit/scripts/quality-check.sh",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "lighthouse": "lhci autorun --config ~/.config/gentle-shell/quality-toolkit/lighthouserc.json",
    "security:scan": "source ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh",
    "visual": "source ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh",
    "knip": "knip",
    "depcruise": "dependency-cruiser --config ~/.config/gentle-shell/quality-toolkit/dependency-cruiser.json src",
    "jscpd": "jscpd --threshold 0"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx,json,css,md}": [
      "biome check --write --files-ignore-unknown=true"
    ]
  }
}
```

### 4. Configure Husky

```bash
# Install husky
pnpm husky install

# Add hooks
pnpm husky add .husky/pre-commit "source ~/.config/gentle-shell/quality-toolkit/.husky/pre-commit"
pnpm husky add .husky/commit-msg "source ~/.config/gentle-shell/quality-toolkit/.husky/commit-msg"

# Make executable
chmod +x .husky/pre-commit .husky/commit-msg
```

### 5. GitHub Secrets (for CI/CD)

Add these secrets to your GitHub repository:

| Secret | Description |
|--------|-------------|
| `GITHUB_TOKEN` | Auto-provided by GitHub |
| `VERCEL_TOKEN` | Vercel CLI token |
| `VERCEL_ORG_ID` | Vercel organization ID |
| `VERCEL_PROJECT_ID` | Vercel project ID |
| `CODECOV_TOKEN` | Codecov token (optional) |
| `STRIX_API_KEY` | Strix API key (optional) |
| `CHROMATIC_PROJECT_TOKEN` | Chromatic token (optional) |
| `CODECOV_TOKEN` | Codecov token |
| `SLACK_WEBHOOK_URL` | Slack webhook for notifications |
| `SUPABASE_PROJECT_REF` | Supabase project reference |
| `SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `SUPABASE_DB_PASSWORD` | Supabase database password |
| `SUPABASE_ACCESS_TOKEN` | Supabase access token |
| `SUPABASE_STAGING_PROJECT_REF` | Staging project ref |
| `SUPABASE_STAGING_ANON_KEY` | Staging anon key |
| `SUPABASE_STAGING_SERVICE_ROLE_KEY` | Staging service role key |
| `SUPABASE_PROD_PROJECT_REF` | Production project ref |
| `SUPABASE_PROD_ANON_KEY` | Production anon key |
| `SUPABASE_PROD_SERVICE_ROLE_KEY` | Production service role key |
| `SUPABASE_PROD_DB_PASSWORD` | Production DB password |

---

## 🛠 Available Commands

| Command | Description |
|---------|-------------|
| `pnpm quality` | Full quality pipeline (lint, type, test, security, deps) |
| `pnpm security` | Security audit (semgrep, trufflehog, strix, npm audit) |
| `pnpm visual` | Visual regression (Loki + Storybook) |
| `pnpm lint` | Biome lint + format |
| `pnpm typecheck` | TypeScript strict check |
| `pnpm test` | Unit tests + coverage |
| `pnpm test:e2e` | E2E tests (Playwright) |
| `pnpm test:visual` | Visual regression |
| `pnpm security` | Security scan |
| `pnpm quality` | Full quality pipeline |
| `pnpm storybook` | Start Storybook dev server |
| `pnpm build-storybook` | Build static Storybook |
| `pnpm lighthouse` | Lighthouse CI audit |
| `pnpm security:scan` | Security audit pipeline |
| `pnpm visual` | Visual regression testing |
| `pnpm knip` | Dead code detection |
| `pnpm depcruise` | Architecture dependency check |
| `pnpm jscpd` | Code duplication detection |

---

## 🔧 Customization

### Per-Project Config

```bash
# Copy template
cp ~/.config/gentle-shell/quality-toolkit/project-config.template.sh .quality-toolkit.config.sh

# Edit for your project
vim .quality-toolkit.config.sh

# Source in your shell or CI
source .quality-toolkit.config.sh
```

### Override Configs

Create project-specific overrides:

```bash
# biome.json (extends global)
{
  "extends": ["~/.config/gentle-shell/quality-toolkit/biome.json"],
  "linter": {
    "rules": {
      "style": {
        "useConst": "off"  // Override specific rule
      }
    }
  }
}

# tsconfig.json (extends global)
{
  "extends": "~/.config/gentle-shell/quality-toolkit/tsconfig.strict.json",
  "compilerOptions": {
    "strictNullChecks": false  // Relax if needed
  }
}
```

---

## 🔄 CI/CD Pipeline

The included `.github/workflows/ci.yml` runs:

1. **Lint & TypeCheck** - Biome + TypeScript strict
2. **Security** - Semgrep, TruffleHog, Strix, CodeQL, npm audit
3. **Dependency Checks** - knip, dependency-cruiser, npm audit
3. **Tests** - Vitest (unit) + Playwright (E2E) + coverage
4. **Visual Regression** - Loki + Storybook
4. **Performance** - Lighthouse CI budgets
5. **Load Testing** - k6 (scheduled/on-demand)
5. **Storybook** - Build + deploy to Chromatic/GitHub Pages
6. **Build** - Next.js build verification
6. **Deploy** - Vercel preview (PR) / production (main)

---

## 🔐 Required Secrets

| Secret | Required | Description |
|--------|----------|-------------|
| `GITHUB_TOKEN` | Auto | GitHub provides automatically |
| `VERCEL_TOKEN` | Yes | Vercel CLI token |
| `VERCEL_ORG_ID` | Yes | Vercel org ID |
| `VERCEL_PROJECT_ID` | Yes | Vercel project ID |
| `CODECOV_TOKEN` | Optional | Codecov upload |
| `STRIX_API_KEY` | Optional | Strix SAST |
| `CHROMATIC_PROJECT_TOKEN` | Optional | Chromatic visual review |
| `CODECOV_TOKEN` | Optional | Codecov upload |
| `SLACK_WEBHOOK_URL` | Optional | Slack notifications |
| `SUPABASE_*` | If using Supabase | See supabase-integration.yml |

---

## 📚 Included Tools

| Tool | Purpose | Config |
|------|---------|--------|
| **Biome** | Lint + Format | `biome.json` |
| **TypeScript** | Type safety | `tsconfig.strict.json` |
| **Vitest** | Unit tests | `vitest.config.ts` |
| **Playwright** | E2E tests | `playwright.config.ts` |
| **Storybook** | Component library | `.storybook/` |
| **Loki** | Visual regression | `loki.config.js` |
| **Lighthouse CI** | Performance budgets | `lighthouserc.json` |
| **Semgrep** | SAST | `.semgrep.yml` |
| **TruffleHog** | Secret scanning | `.trufflehog.yml` |
| **Strix** | Deep SAST | `.strix.yml` |
| **knip** | Dead code | `knip` |
| **jscpd** | Code duplication | `jscpd` |
| **dependency-cruiser** | Architecture | `dependency-cruiser.json` |
| **Storybook** | Component library | `.storybook/` |
| **Loki** | Visual regression | `loki.config.js` |
| **Lighthouse CI** | Performance | `lighthouserc.json` |
| **k6** | Load testing | `scripts/k6/` |
| **Husky** | Git hooks | `.husky/` |
| **Biome** | Lint + format | `biome.json` |
| **TypeScript** | Types | `tsconfig.strict.json` |

---

## 📖 Philosophy

> **Zero Tolerance**: No warnings, no errors, no skipped tests, no dead code, no secrets, no security issues.

Every commit must pass all checks. Every PR must pass all checks. Every deploy must pass all checks.

---

## 🤝 Contributing

1. Fork the toolkit
2. Make improvements
3. Test across multiple projects
4. Submit PR

---

## 📄 License

MIT - Use freely in any project.