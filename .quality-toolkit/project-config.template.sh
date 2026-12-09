#!/usr/bin/env bash

# ==========================================
# PROJECT QUALITY TOOLKIT CONFIG
# ==========================================
# Copy this file to .quality-toolkit.config.sh in your project root
# and customize for your project

# ==========================================
# PROJECT METADATA
# ==========================================
export PROJECT_NAME="my-project"
export PROJECT_TYPE="nextjs"  # nextjs, react, node, python, etc.
export PROJECT_STACK="react,typescript,tailwind,supabase,nextjs"

# ==========================================
# QUALITY THRESHOLDS
# ==========================================
# Coverage thresholds (percentage)
export COVERAGE_LINES_THRESHOLD=90
export COVERAGE_FUNCTIONS_THRESHOLD=90
export COVERAGE_BRANCHES_THRESHOLD=80
export COVERAGE_STATEMENTS_THRESHOLD=90

# Performance budgets (Lighthouse)
export PERF_FCP_MAX=1800      # First Contentful Paint (ms)
export PERF_LCP_MAX=2500      # Largest Contentful Paint (ms)
export PERF_CLS_MAX=0.1       # Cumulative Layout Shift
export PERF_TBT_MAX=200       # Total Blocking Time (ms)
export PERF_SI_MAX=3000       # Speed Index (ms)
export PERF_TTI_MAX=3500      # Time to Interactive (ms)

# Security thresholds
export SECURITY_AUDIT_LEVEL="high"
export DEPENDENCY_VULN_THRESHOLD="high"

# Code duplication threshold (%)
export DUPLICATION_THRESHOLD=0

# Max cognitive complexity
export MAX_COGNITIVE_COMPLEXITY=15

# Max dependencies per file
export MAX_DEPS_PER_FILE=20

# ==========================================
# TESTING CONFIG
# ==========================================
# Test commands
export TEST_UNIT_CMD="pnpm vitest run --coverage"
export TEST_E2E_CMD="pnpm test:e2e"
export TEST_WATCH_CMD="pnpm vitest watch"

# Coverage thresholds per file type
export COVERAGE_UNIT_THRESHOLD=90
export COVERAGE_INTEGRATION_THRESHOLD=80
export COVERAGE_E2E_THRESHOLD=70

# Test timeouts
export TEST_UNIT_TIMEOUT=30000
export TEST_E2E_TIMEOUT=120000

# ==========================================
# SECURITY CONFIG
# ==========================================
# Security audit level: low, moderate, high, critical
export SECURITY_AUDIT_LEVEL="high"

# Allowed vulnerability severity in deps (for CI to pass)
export MAX_VULN_SEVERITY="high"

# Required security tools
export REQUIRE_SEMGREP=true
export REQUIRE_TRUFFLEHOG=true
export REQUIRE_STRIX=false  # Set to true if STRIX_API_KEY available
export REQUIRE_CODEQL=true

# Secret scanning
export SCAN_GIT_HISTORY=true
export SCAN_STAGED_FILES=true

# ==========================================
# TESTING CONFIG
# ==========================================
# Test runner
export TEST_RUNNER="vitest"  # vitest, jest, playwright

# Coverage reporter
export COVERAGE_REPORTER="v8"  # v8, istanbul, c8

# Coverage thresholds (overridable)
export COVERAGE_THRESHOLD_LINES=90
export COVERAGE_THRESHOLD_FUNCTIONS=90
export COVERAGE_THRESHOLD_BRANCHES=80
export COVERAGE_THRESHOLD_STATEMENTS=90

# E2E testing
export E2E_TEST_RUNNER="playwright"  # playwright, cypress
export E2E_BASE_URL="http://localhost:3000"
export E2E_BROWSERS="chromium,firefox,webkit"

# ==========================================
# LINTING & FORMATTING
# ==========================================
# Linter
export LINTER="biome"  # biome, eslint
export LINTER_CONFIG=".quality-toolkit/biome.json"

# Formatter
export FORMATTER="biome"  # biome, prettier
export FORMAT_ON_SAVE=true

# TypeScript
export TYPESCRIPT_STRICT=true
export TSCONFIG_PATH=".quality-toolkit/tsconfig.strict.json"

# ==========================================
# DEPENDENCY MANAGEMENT
# ==========================================
# Package manager
export PACKAGE_MANAGER="pnpm"  # pnpm, npm, yarn

# Dependency checks
export CHECK_UNUSED_DEPS=true
export CHECK_UNUSED_EXPORTS=true
export CHECK_DUPLICATES=true
export CHECK_CIRCULAR_DEPS=true
export CHECK_OUTDATED_DEPS=true

# Dependency thresholds
export MAX_DEPS_PER_FILE=20
export MAX_CIRCULAR_DEPS=0
export DUPLICATION_THRESHOLD=0

# ==========================================
# SECURITY
# ==========================================
# Security audit level
export SECURITY_AUDIT_LEVEL="high"

# Required security tools
REQUIRE_SEMGREP=true
REQUIRE_TRUFFLEHOG=true
REQUIRE_STRIX=false
REQUIRE_CODEQL=true
REQUIRE_TRIVY=false
REQUIRE_HADOLINT=false
REQUIRE_SYNTH=false

# Secret scanning
SCAN_GIT_HISTORY=true
SCAN_STAGED_FILES=true
SCAN_DOCKER=false

# Secret scanning tools
REQUIRE_TRUFFLEHOG=true
REQUIRE_GITLEAKS=false

# ==========================================
# TESTING
# ==========================================
# Unit tests
RUN_UNIT_TESTS=true
UNIT_TEST_COVERAGE_THRESHOLD=90

# Integration tests
RUN_INTEGRATION_TESTS=false
INTEGRATION_COVERAGE_THRESHOLD=80

# E2E tests
RUN_E2E_TESTS=true
E2E_COVERAGE_THRESHOLD=70

# Visual regression
RUN_VISUAL_REGRESSION=true
VISUAL_REGRESSION_THRESHOLD=0.05

# Load testing
RUN_LOAD_TESTS=false
LOAD_TEST_TOOL="k6"

# Performance budgets
LIGHTHOUSE_PERFORMANCE_THRESHOLD=90
LIGHTHOUSE_ACCESSIBILITY_THRESHOLD=100
LIGHTHOUSE_BEST_PRACTICES_THRESHOLD=90
LIGHTHOUSE_SEO_THRESHOLD=90

# ==========================================
# SECURITY
# ==========================================
# SAST tools
REQUIRE_SEMGREP=true
REQUIRE_CODEQL=true
REQUIRE_STRIX=false
REQUIRE_TRUFFLEHOG=true
REQUIRE_TRIVY=false
REQUIRE_HADOLINT=false
REQUIRE_SYNTH=false

# Secret scanning
SCAN_GIT_HISTORY=true
SCAN_STAGED_FILES=true

# Dependency scanning
REQUIRE_NPM_AUDIT=true
REQUIRE_SNYK=false
REQUIRE_LICENSE_CHECK=true

# ==========================================
# CI/CD
# ==========================================
# CI provider
CI_PROVIDER="github"  # github, gitlab, bitbucket

# Branch protection
REQUIRE_PR_REVIEWS=true
REQUIRE_STATUS_CHECKS=true
REQUIRE_LINEAR_HISTORY=true
REQUIRE_SIGNED_COMMITS=false

# Deploy
AUTO_DEPLOY_PREVIEW=true
AUTO_DEPLOY_PRODUCTION=false  # Manual approval required
DEPLOY_TARGET="vercel"

# ==========================================
# DEPLOYMENT
# ==========================================
# Deployment targets
DEPLOY_PREVIEW=true
DEPLOY_PRODUCTION=false  # Requires manual approval

# Vercel
VERCEL_ORG_ID=""
VERCEL_PROJECT_ID=""

# Supabase
SUPABASE_PROJECT_REF=""
SUPABASE_ANON_KEY=""
SUPABASE_SERVICE_ROLE_KEY=""

# Docker
DOCKER_REGISTRY=""
DOCKER_IMAGE_NAME=""

# ==========================================
# NOTIFICATIONS
# ==========================================
# Slack
SLACK_WEBHOOK_URL=""
SLACK_CHANNEL="#deployments"

# Email
EMAIL_RECIPIENTS=""

# ==========================================
# MONITORING
# ==========================================
# Error tracking
SENTRY_DSN=""

# Analytics
POSTHOG_API_KEY=""
POSTHOG_HOST=""

# Performance monitoring
LIGHTHOUSE_CI=true
LIGHTHOUSE_BUDGETS=true

# ==========================================
# DOCUMENTATION
# ==========================================
# Documentation
GENERATE_DOCS=true
DOCS_OUTPUT_DIR="docs/api"

# API documentation
OPENAPI_SPEC_PATH="docs/api/openapi.json"

# Storybook
STORYBOOK_DEPLOY=true
CHROMATIC_PROJECT_TOKEN=""

# ==========================================
# CUSTOM HOOKS
# ==========================================
# Pre-commit custom checks
PRE_COMMIT_CUSTOM_CHECKS=()

# Post-commit custom actions
POST_COMMIT_ACTIONS=()

# Pre-push custom checks
PRE_PUSH_CUSTOM_CHECKS=()

# ==========================================
# EXAMPLE USAGE
# ==========================================
# 
# # In your project root:
# cp ~/.config/gentle-shell/quality-toolkit/project-config.template.sh .quality-toolkit.config.sh
# 
# # Edit the values above for your project
# 
# # Then run quality checks:
# source .quality-toolkit.config.sh
# ~/.config/gentle-shell/quality-toolkit/scripts/quality-check.sh
#
# # Or run security scan:
# source .quality-toolkit.config.sh
# ~/.config/gentle-shell/quality-toolkit/scripts/security-scan.sh
#
# # Or visual regression:
# source .quality-toolkit.config.sh
# ~/.config/gentle-shell/quality-toolkit/scripts/visual-regression.sh