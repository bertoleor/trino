#!/usr/bin/env bash

# ==========================================
# VISUAL REGRESSION TESTING
# ==========================================
# Uses Loki for visual regression testing with Storybook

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

FAILURES=0

run_check() {
  local name="$1"
  local cmd="$2"
  local allow_failure="${3:-false}"

  echo -e "\n${BLUE}🔍 $name...${NC}"

  if eval "$cmd"; then
    print_success "$name passed"
    return 0
  else
    if [ "$allow_failure" = "true" ]; then
      echo -e "${YELLOW}⚠️  $name failed (allowed)${NC}"
      return 0
    else
      print_error "$name failed"
      return 1
    fi
  fi
}

print_header() {
  echo -e "\n${BLUE}========================================${NC}"
  echo -e "${BLUE}$1${NC}"
  echo -e "${BLUE}========================================${NC}\n"
}

print_header "VISUAL REGRESSION TESTING"

# ==========================================
# CHECK PREREQUISITES
# ==========================================

if ! command -v npx >/dev/null 2>&1; then
  echo -e "${RED}❌ npx not found${NC}"
  exit 1
fi

if [ ! -f "package.json" ]; then
  echo -e "${RED}❌ Run from project root${NC}"
  exit 1
fi

# ==========================================
# STEP 1: BUILD STORYBOOK
# ==========================================

print_header "STEP 1: BUILD STORYBOOK"

run_check "Build Storybook" "pnpm build-storybook --quiet"

# ==========================================
# STEP 2: START STORYBOOK SERVER
# ==========================================

print_header "STEP 2: START STORYBOOK SERVER"

# Start Storybook in background
print_info "Starting Storybook server on port 6006..."
npx http-server storybook-static -p 6006 -s &
STORYBOOK_PID=$!

# Wait for server to be ready
print_info "Waiting for Storybook to be ready..."
for i in {1..30}; do
  if curl -s http://localhost:6006 >/dev/null 2>&1; then
    print_success "Storybook server ready"
    break
  fi
  sleep 1
  if [ $i -eq 30 ]; then
    print_error "Storybook server failed to start"
    kill $STORYBOOK_PID 2>/dev/null || true
    exit 1
  fi
done

# ==========================================
# STEP 3: RUN LOKI
# ==========================================

print_header "STEP 3: RUN LOKI VISUAL REGRESSION"

# Check if reference images exist
if [ ! -d ".loki/reference" ] || [ -z "$(ls -A .loki/reference 2>/dev/null)" ]; then
  print_warning "No reference images found. Creating initial reference..."
  run_check "Loki Update Reference" "npx loki update --config .quality-toolkit/loki.config.js"
  print_warning "Reference images created. Run again to test against them."
else
  run_check "Loki Test" "npx loki test --config .quality-toolkit/loki.config.js"
fi

# ==========================================
# CLEANUP
# ==========================================

print_header "CLEANUP"

# Kill Storybook server
if [ -n "${STORYBOOK_PID:-}" ]; then
  kill $STORYBOOK_PID 2>/dev/null || true
  print_info "Storybook server stopped"
fi

# ==========================================
# SUMMARY
# ==========================================

echo -e "\n${BLUE}══════════════════════════════════════════════════════════════╗"
if [ ${FAILURES:-0} -eq 0 ]; then
  echo -e "${GREEN}║           VISUAL REGRESSION TESTS PASSED ✅                 ║${NC}"
else
  echo -e "${RED}║           VISUAL REGRESSION FAILED ❌                      ║${NC}"
fi
echo -e "${BLUE}╚══════════════════════════════════════════════════════════════╝${NC}"

# Generate report
if [ -d ".loki/report" ]; then
  print_info "Report available at: .loki/report/index.html"
fi

exit ${FAILURES:-0}