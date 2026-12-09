#!/usr/bin/env bash

# ==========================================
# QUALITY TOOLKIT SETUP SCRIPT
# ==========================================
# Run this in any project to apply the global quality toolkit

set -euo pipefail

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_header() {
  echo -e "\n${BLUE}========================================${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}========================================${NC}\n"
}

print_success() { echo -e "${GREEN}✅ $1${NC}"; }
print_error() { echo -e "${RED}❌ $1${NC}"; }
print_warning() { echo -e "${YELLOW}⚠️  $1${NC}"; }
print_info() { echo -e "${BLUE}ℹ️  $1${NC}"; }

TOOLKIT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="${1:-$(pwd)}"

print_header "QUALITY TOOLKIT SETUP"

print_info "Toolkit: $TOOLKIT_DIR"
print_info "Project: $PROJECT_ROOT"

cd "$PROJECT_ROOT"

# ==========================================
# CHECK PREREQUISITES
# ==========================================

print_header "CHECKING PREREQUISITES"

if [ ! -f "package.json" ]; then
  print_error "No package.json found. Run from project root."
  exit 1
fi

print_success "package.json found"

# Check package manager
if command -v pnpm >/dev/null 2>&1; then
  PKG_MGR="pnpm"
  print_success "pnpm found"
elif command -v npm >/dev/null 2>&1; then
  PKG_MGR="npm"
  print_warning "npm found (pnpm recommended)"
elif command -v yarn >/dev/null 2>&1; then
  PKG_MGR="yarn"
  print_warning "yarn found (pnpm recommended)"
else
  print_error "No package manager found"
  exit 1
fi

# ==========================================
# INSTALL DEPENDENCIES
# ==========================================

print_header "INSTALLING QUALITY DEPENDENCIES"

# Core quality tools
CORE_DEPS=(
  "@biomejs/biome"
  "typescript"
  "vitest"
  "@vitest/coverage-v8"
  "@playwright/test"
  "@storybook/nextjs"
  "@storybook/addon-essentials"
  "@storybook/addon-interactions"
  "@storybook/addon-a11y"
  "storybook-dark-mode"
  "loki"
  "@lhci/cli"
  "knip"
  "jscpd"
  "dependency-cruiser"
  "semgrep"
  "husky"
  "lint-staged"
  "@changesets/cli"
  "cspell"
  "@biomejs/biome"
  "@changesets/cli"
)

print_info "Installing core quality dependencies..."
$PKG_MGR add -D "${CORE_DEPS[@]}"

# Security tools (optional)
SECURITY_DEPS=(
  "trufflehog"
  "strix"
)

print_info "Installing security tools (optional)..."
for dep in "${SECURITY_DEPS[@]}"; do
  if $PKG_MGR add -D "$dep" 2>/dev/null; then
    print_success "Installed $dep"
  else
    print_warning "Could not install $dep (may need manual install)"
  fi
done

# ==========================================
# COPY TOOLKIT CONFIGS
# ==========================================

print_header "COPYING TOOLKIT CONFIGS"

# Create .quality-toolkit symlink or copy
if [ -L ".quality-toolkit" ] || [ -d ".quality-toolkit" ]; then
  print_warning ".quality-toolkit already exists, backing up..."
  mv .quality-toolkit .quality-toolkit.backup.$(date +%s)
fi

# Create symlink to global toolkit (preferred) or copy
if [ "$TOOLKIT_DIR" != "$PROJECT_ROOT/.quality-toolkit" ]; then
  ln -sf "$TOOLKIT_DIR" .quality-toolkit
  print_success "Created .quality-toolkit symlink to global toolkit"
else
  print_info "Toolkit already in project root"
fi

# Copy project config template
if [ ! -f ".quality-toolkit.config.sh" ]; then
  cp "$TOOLKIT_DIR/project-config.template.sh" .quality-toolkit.config.sh
  print_success "Created .quality-toolkit.config.sh template"
else
  print_warning ".quality-toolkit.config.sh already exists"
fi

# Copy Husky hooks
mkdir -p .husky
cp "$TOOLKIT_DIR/.husky/pre-commit" .husky/pre-commit
cp "$TOOLKIT_DIR/.husky/commit-msg" .husky/commit-msg
chmod +x .husky/pre-commit .husky/commit-msg
print_success "Husky hooks copied"

# ==========================================
# HUSKY SETUP
# ==========================================

print_header "CONFIGURING HUSKY"

$PKG_MGR add -D husky lint-staged
$PKG_MGR exec husky install

# Update husky hooks to use toolkit
cat > .husky/pre-commit << 'EOF'
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"
source ~/.config/gentle-shell/quality-toolkit/.husky/pre-commit
EOF

cat > .husky/commit-msg << 'EOF'
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"
source ~/.config/gentle-shell/quality-toolkit/.husky/commit-msg
EOF

chmod +x .husky/pre-commit .husky/commit-msg
print_success "Husky hooks configured"

# ==========================================
# PACKAGE.JSON SCRIPTS
# ==========================================

print_header "UPDATING PACKAGE.JSON SCRIPTS"

# Use node to update package.json
node -e "
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

pkg.scripts = pkg.scripts || {};

const scripts = {
  'quality': 'source ~/.config/gentle-shell/quality-toolkit/scripts/quality-check.sh',
  'security': 'source ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh',
  'visual': 'source ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh',
  'lint': 'biome check --write .',
  'typecheck': 'tsc --noEmit',
  'test': 'vitest run --coverage',
  'test:e2e': 'playwright test',
  'test:visual': 'source ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh',
  'security': 'source ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh',
  'quality': 'source ~/.config/gentle-shell/quality-toolkit/scripts/quality-check.sh',
  'storybook': 'storybook dev -p 6006',
  'build-storybook': 'storybook build',
  'lighthouse': 'lhci autorun --config ~/.config/gentle-shell/quality-toolkit/lighthouserc.json',
  'security:scan': 'source ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh',
  'visual': 'source ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh',
  'knip': 'knip',
  'depcruise': 'dependency-cruiser --config ~/.config/gentle-shell/quality-toolkit/dependency-cruiser.json src',
  'jscpd': 'jscpd --threshold 0'
};

Object.assign(pkg.scripts, scripts);

fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
console.log('package.json updated with quality scripts');
"

# ==========================================
# LINT-STAGED CONFIG
# ==========================================

print_header "CONFIGURING LINT-STAGED"

node -e "
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

pkg['lint-staged'] = {
  '*.{js,jsx,ts,tsx,json,css,md}': [
    'biome check --write --files-ignore-unknown=true'
  ]
};

fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
console.log('lint-staged configured');
"

# ==========================================
# GITHUB WORKFLOWS
# ==========================================

print_header "SETTING UP GITHUB WORKFLOWS"

mkdir -p .github/workflows

# Copy CI workflow
cp "$TOOLKIT_DIR/.github/workflows/ci.yml" .github/workflows/ci.yml
print_success "CI workflow copied"

# Create dependabot config
cat > .github/dependabot.yml << 'EOF'
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
      day: "monday"
      time: "02:00"
    open-pull-requests-limit: 10
    labels:
      - "dependencies"
      - "automated"
    commit-message:
      prefix: "chore(deps)"
    groups:
      development-dependencies:
        patterns:
          - "@types/*"
          - "eslint*"
          - "prettier*"
          - "@biomejs/*"
          - "vitest*"
          - "@playwright/*"
          - "@storybook/*"
          - "loki"
          - "@lhci/*"
          - "knip"
          - "jscpd"
          - "dependency-cruiser"
          - "semgrep"
          - "trufflehog"
          - "husky"
          - "lint-staged"
          - "@changesets/*"
      production-dependencies:
        patterns:
          - "next"
          - "react"
          - "react-dom"
          - "supabase"
          - "@supabase/*"
          - "zod"
          - "react-hook-form"
          - "@hookform/resolvers"
          - "clsx"
          - "tailwind-merge"
          - "class-variance-authority"
          - "lucide-react"
          - "motion"
          "date-fns"
    commit-message:
      prefix: "chore(deps)"
EOF

print_success "Dependabot config created"

# Create CodeQL config
mkdir -p .github/codeql
cat > .github/codeql/config.yml << 'EOF'
name: "CodeQL Config"

queries:
  - uses: security-extended
  - uses: security-and-quality

paths-ignore:
  - node_modules
  - .next
  - dist
  - build
  - coverage
  - .next
  - .vercel
  - "*.config.*"
  - "*.d.ts"
  - "*.test.ts"
  - "*.test.tsx"
  - "*.spec.ts"
  - "*.spec.tsx"
  - "*.stories.tsx"

paths:
  - src
  - scripts
  - .github
EOF

print_success "CodeQL config created"

# ==========================================
# DEPENDABOT AUTO-MERGE
# ==========================================

cat > .github/auto-merge.yml << 'EOF'
name: Auto-merge Dependabot PRs

on:
  pull_request:
    types: [opened, synchronize, reopened]

permissions:
  pull-requests: write
  contents: write

jobs:
  auto-merge:
    runs-on: ubuntu-latest
    if: github.actor == 'dependabot[bot]'
    steps:
      - name: Enable auto-merge
        run: gh pr merge --auto --merge "$PR_URL"
        env:
          PR_URL: ${{ github.event.pull_request.html_url }}
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
EOF

print_success "Dependabot auto-merge config created"

# ==========================================
# FINAL SUMMARY
# ==========================================

print_header "SETUP COMPLETE"

print_success "Quality toolkit applied to $PROJECT_ROOT"
echo ""
print_info "Next steps:"
echo "  1. Edit .quality-toolkit.config.sh for your project"
echo "  2. Add GitHub secrets (see README.md)"
echo "  3. Run: pnpm quality"
echo "  4. Commit and push to trigger CI"
echo ""
print_info "Available commands:"
echo "  pnpm quality      - Full quality pipeline"
echo "  pnpm security     - Security audit"
echo "  pnpm visual       - Visual regression"
echo "  pnpm lint         - Biome lint/format"
echo "  pnpm typecheck    - TypeScript strict"
echo "  pnpm test         - Unit tests + coverage"
echo "  pnpm test:e2e     - E2E tests"
echo "  pnpm security     - Security audit"
echo "  pnpm visual       - Visual regression"
echo ""
print_success "Setup complete! 🎉"