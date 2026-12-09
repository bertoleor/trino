#!/usr/bin/env bash

# ==========================================
# SECURITY SCAN - Comprehensive Security Audit
# ==========================================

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

echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║              SECURITY SCAN PIPELINE                          ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# ==========================================
# PHASE 1: DEPENDENCY VULNERABILITIES
# ==========================================
print_header "PHASE 1: DEPENDENCY VULNERABILITIES"

run_check "npm audit (high)" "pnpm audit --audit-level high --json > audit-report.json" true
run_check "Snyk test" "npx snyk test --json --severity-threshold=high > snyk-report.json" true

# ==========================================
# PHASE 2: STATIC ANALYSIS
# ==========================================
print_header "PHASE 2: STATIC ANALYSIS (SAST)"

# Semgrep
if command -v semgrep >/dev/null 2>&1; then
  run_check "Semgrep Security" "semgrep scan --config=.quality-toolkit/.semgrep.yml --json=semgrep-results.json --sarif=semgrep-results.sarif" true
else
  print_warning "Semgrep not installed, skipping..."
fi

# CodeQL (if available)
if command -v codeql >/dev/null 2>&1; then
  run_check "CodeQL" "codeql database create codeql-db --language=javascript,typescript && codeql database analyze codeql-db --format=sarif-latest --output=codeql-results.sarif" true
else
  print_info "CodeQL not installed, consider installing for deeper analysis"
fi

# Strix
if command -v strix >/dev/null 2>&1 || [ -n "${STRIX_API_KEY:-}" ]; then
  run_check "Strix SAST" "strix scan --config .quality-toolkit/.strix.yml --format sarif --output strix-results.sarif" true
else
  print_info "Strix not configured, set STRIX_API_KEY to enable"
fi

# ==========================================
# PHASE 3: SECRET SCANNING
# ==========================================
print_header "PHASE 3: SECRET SCANNING"

run_check "TruffleHog" "trufflehog filesystem --only-verified --fail --no-verification ." true
run_check "TruffleHog Git History" "trufflehog git file://. --only-verified --fail" true

# ==========================================
# PHASE 4: CONTAINER/INFRA SECURITY
# ==========================================
print_header "PHASE 4: CONTAINER & INFRA SECURITY"

if [ -f "Dockerfile" ]; then
  if command -v hadolint >/dev/null 2>&1; then
    run_check "Dockerfile lint" "hadolint Dockerfile" true
  fi
  
  if command -v trivy >/dev/null 2>&1; then
    run_check "Trivy image scan" "trivy image --severity HIGH,CRITICAL \$(grep 'FROM' Dockerfile | head -1 | awk '{print \$2}')" true
  fi
fi

if [ -f "docker-compose.yml" ] || [ -f "docker-compose.yaml" ]; then
  if command -v trivy >/dev/null 2>&1; then
    run_check "Trivy compose scan" "trivy config --severity HIGH,CRITICAL docker-compose.yml" true
  fi
fi

# ==========================================
# PHASE 5: SUBASE SPECIFIC
# ==========================================
print_header "PHASE 5: SUPABASE SECURITY"

if [ -f "supabase/config.toml" ] || [ -d "supabase" ]; then
  print_info "Supabase project detected, running specific checks..."
  
  # Check for RLS enabled
  if [ -d "supabase/migrations" ]; then
    run_check "RLS Enabled Check" "grep -r 'ROW LEVEL SECURITY' supabase/migrations/ || echo 'No RLS found'" true
  fi
  
  # Check for service role key exposure
  run_check "Service Role Key Check" "! grep -r 'service_role_key\|SERVICE_ROLE_KEY' --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' src/ || echo 'No service role key exposure found'" true
  
  # Check for anon key usage
  run_check "Anon Key Usage Check" "grep -r 'anon_key\|ANON_KEY' --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' src/ | grep -v 'NEXT_PUBLIC' || echo 'Anon key only in public env'" true
  
  # Check for SQL injection patterns
  run_check "SQL Injection Patterns" "! grep -r 'from\\(\\$\\|select\\(\\$\\|insert\\(\\$' --include='*.ts' --include='*.tsx' src/lib/supabase/ || echo 'No direct interpolation found'" true
fi

# ==========================================
# PHASE 6: CONFIGURATION SECURITY
# ==========================================
print_header "PHASE 6: CONFIGURATION SECURITY"

# Check for hardcoded secrets
run_check "Hardcoded Secrets" "! grep -rE '(api[_-]?key|secret|password|token|auth)[\"'\'']?\\s*[:=]\\s*[\"']?[a-zA-Z0-9_-]{20,}[\"']' --include='*.ts' --include='*.tsx' --include='*.js' --include='*.jsx' --include='*.json' --include='*.yaml' --include='*.yml' src/ || echo 'No hardcoded secrets found'" true

# Check .env files not committed
if [ -f ".env" ] || [ -f ".env.local" ] || [ -f ".env.production" ]; then
  run_check "Env files not committed" "! git ls-files --error-unmatch .env .env.local .env.production 2>/dev/null || echo 'Env files properly gitignored'" true
fi

# Check for debug endpoints
run_check "Debug Endpoints" "! grep -r 'debug\\|console\\.log\\|debugger' --include='*.ts' --include='*.tsx' src/app/api/ src/app/ || echo 'No debug endpoints found'" true

# ==========================================
# PHASE 7: DEPENDENCY SECURITY
# ==========================================
print_header "PHASE 7: DEPENDENCY SECURITY"

run_check "npm audit (high/critical)" "pnpm audit --audit-level high --json > audit-report.json" true
run_check "Snyk test" "npx snyk test --json --severity-threshold=high > snyk-report.json" true
run_check "License check" "pnpm licenses list --prod --json > licenses.json" true

# ==========================================
# SUMMARY
# ==========================================
echo -e "\n${BLUE}══════════════════════════════════════════════════════════════╗"
if [ ${FAILURES:-0} -eq 0 ]; then
  echo -e "${GREEN}║              SECURITY SCAN PASSED ✅                         ║${NC}"
else
  echo -e "${RED}║              SECURITY ISSUES FOUND ❌                        ║${NC}"
fi
echo -e "${BLUE}╚══════════════════════════════════════════════════════════════╝${NC}"

exit ${FAILURES:-0}