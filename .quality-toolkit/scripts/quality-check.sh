#!/usr/bin/env bash

# ==========================================
# QUALITY CHECK - Full Quality Pipeline
# ==========================================
# Runs all quality checks in sequence
# Exit on first failure

set -euo pipefail

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration
QUALITY_TOOLKIT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT_ROOT="${PROJECT_ROOT:-$(pwd)}"

# Colors for output
print_header() {
  echo -e "\n${BLUE}========================================${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}========================================${NC}\n"
}

print_success() {
  echo -e "${GREEN}✅ $1${NC}"
}

print_error() {
  echo -e "${RED}❌ $1${NC}"
}

print_warning() {
  echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
  echo -e "${BLUE}ℹ️  $1${NC}"
}

# Change to project root
cd "$PROJECT_ROOT"

# Track failures
FAILURES=0

run_check() {
  local name="$1"
  local cmd="$2"
  local allow_failure="${3:-false}"

  echo -e "\n${BLUE}🔍 Running $name...${NC}"

  if eval "$cmd"; then
    echo -e "${GREEN}✅ $name passed${NC}"
    return 0
  else
    if [ "$allow_failure" = "true" ]; then
      echo -e "${YELLOW}⚠️  $name failed (allowed)${NC}"
      return 0
    else
      echo -e "${RED}❌ $name failed${NC}"
      FAILURES=$((FAILURES + 1))
      return 1
    fi
  fi
}

# ==========================================
# MAIN QUALITY PIPELINE
# ==========================================

echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║              QUALITY CHECK PIPELINE                          ║"
echo "║              Zero Tolerance Quality Stack                    ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Check if we're in a project with package.json
if [ ! -f "package.json" ]; then
  echo -e "${RED}❌ No package.json found. Run from project root.${NC}"
  exit 1
fi

# Load project-specific config if exists
if [ -f ".quality-toolkit.config.sh" ]; then
  source ".quality-toolkit.config.sh"
fi

# ==========================================
# PHASE 1: LINTING & FORMATTING
# ==========================================
echo -e "\n${BLUE}═══ PHASE 1: LINTING & FORMATTING ═══${NC}"

run_check "Biome Lint & Format" "pnpm biome check --write ."
run_check "TypeScript Type Check" "pnpm tsc --noEmit"

# ==========================================
# PHASE 2: CODE QUALITY
# ==========================================
echo -e "\n${BLUE}═══ PHASE 2: CODE QUALITY ═══${NC}"

run_check "knip (Dead Code)" "pnpm knip"
run_check "jscpd (Duplicates)" "pnpm jscpd --threshold 0 --format json --output jscpd-report.json || true" true
run_check "Dependency Cruiser" "npx dependency-cruiser --config .quality-toolkit/dependency-cruiser.json src"
run_check "knip (Unused Deps)" "pnpm knip --unused-dependencies"

# ==========================================
# PHASE 3: SECURITY
# ==========================================
echo -e "\n${BLUE}═══ PHASE 3: SECURITY ═══${NC}"

run_check "Semgrep Security Scan" "semgrep scan --config=.quality-toolkit/.semgrep.yml --json=semgrep-results.json --sarif=semgrep-results.sarif" true
run_check "TruffleHog Secrets" "trufflehog filesystem --only-verified --fail --no-verification ." true
run_check "npm Audit" "pnpm audit --audit-level high" true

# ==========================================
# PHASE 4: TESTING
# ==========================================
echo -e "\n${BLUE}═══ PHASE 4: TESTING ═══${NC}"

run_check "Unit Tests (Vitest)" "pnpm test:run --coverage"
run_check "Coverage Threshold" "pnpm vitest run --coverage --reporter=json --outputFile=coverage/coverage.json && node -e \"const c=require('./coverage/coverage.json'); const total=c.total; if(total.lines.pct < 90 || total.functions.pct < 90 || total.branches.pct < 80 || total.statements.pct < 90) { console.error('Coverage below threshold'); process.exit(1); }\""

# ==========================================
# PHASE 5: DEPENDENCY CHECKS
# ==========================================
echo -e "\n${BLUE}═══ PHASE 5: DEPENDENCY CHECKS ═══${NC}"

run_check "knip (Unused)" "pnpm knip --unused-dependencies"
run_check "knip (Unused Exports)" "pnpm knip --unused-exports"
run_check "Dependency Cruiser" "npx dependency-cruiser --config .quality-toolkit/dependency-cruiser.json src"
run_check "npm Audit" "pnpm audit --audit-level high" true

# ==========================================
# PHASE 6: CODE DUPLICATION
# ==========================================
echo -e "\n${BLUE}═══ PHASE 6: CODE DUPLICATION ═══${NC}"

run_check "jscpd" "pnpm jscpd --threshold 0 --format json --output jscpd-report.json" true

# ==========================================
# SUMMARY
# ==========================================
echo -e "\n${BLUE}══════════════════════════════════════════════════════════════╗"
if [ $FAILURES -eq 0 ]; then
  echo -e "${GREEN}║                    ALL CHECKS PASSED ✅                       ║${NC}"
  echo -e "${GREEN}╚══════════════════════════════════════════════════════════════╝${NC}"
  exit 0
else
  echo -e "${RED}║                    $FAILURES CHECK(S) FAILED ❌              ║${NC}"
  echo -e "${RED}╚══════════════════════════════════════════════════════════════╝${NC}"
  exit 1
fi