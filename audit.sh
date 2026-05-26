#!/bin/bash

# 1. قراءة وفحص معاملات تشغيل الـ CLI
SAFE_MODE=false
for arg in "$@"; do
  if [ "$arg" = "--safe-mode" ] || [ "$arg" = "--ci-mode" ]; then
    SAFE_MODE=true
  fi
done

# تعريف الألوان لتجميل واجهة عرض التقرير في Termux
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${BLUE}====================================================================${NC}"
echo -e "${CYAN}        ORION CV - ENTERPRISE PRODUCTION AUDIT SYSTEM V5${NC}"
echo -e "${BLUE}====================================================================${NC}"

# ============================================================================
# 2. الفحوصات المسبقة للنظام وحالة الملفات (Preflight Execution Check)
# ============================================================================
echo -e "\n${BLUE}[PREFLIGHT] Checking system and workspace health...${NC}"

if [ ! -f "package.json" ]; then
  echo -e "  ${RED}✗ [CRITICAL]${NC} package.json missing! Aborting execution."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo -e "  ${YELLOW}⚠ [WARNING]${NC} node_modules missing. Attempting automatic recovery..."
  npm install || { echo -e "  ${RED}✗ [FATAL]${NC} npm install failed. Aborting pipeline."; exit 1; }
else
  echo -e "  ${GREEN}✓ [VERIFIED]${NC} node_modules directory exists."
fi

# ============================================================================
# 3. مرحلة فك وتوجيه الملفات الثنائية عبر الـ Resolver (Binary Resolution)
# ============================================================================
echo -e "\n${BLUE}[RESOLVER] Resolving execution binary...${NC}"
RESOLVER_PATH="lib/core/runtime/execution-resolver.js"

if [ ! -f "$RESOLVER_PATH" ]; then
  echo -e "  ${YELLOW}⚠ [WARNING]${NC} Execution resolver missing. Falling back to default 'npx next'."
  EXEC="npx next"
else
  if [ "$SAFE_MODE" = true ]; then
    echo -e "  ${CYAN}[INFO]${NC} Safe mode / CI mode enabled. Forcing local resolution only."
    EXEC=$(node "$RESOLVER_PATH" --safe-mode)
  else
    EXEC=$(node "$RESOLVER_PATH")
  fi
fi

# التحقق من نجاح التوجيه قبل إطلاق عملية البناء
if [ -z "$EXEC" ]; then
  echo -e "  ${RED}✗ [FATAL]${NC} Failed to resolve Next.js executable binary."
  exit 1
fi

echo -e "  ${GREEN}✓ [RESOLVED]${NC} Binary mapped dynamically to: ${CYAN}$EXEC${NC}"

# ============================================================================
# 4. تشغيل عملية البناء والـ Compiler بذاكرة مستقرة ومعالج فردي
# ============================================================================
echo -e "\n${BLUE}[COMPILER] Starting Next.js optimized production build...${NC}"
NODE_OPTIONS="--max-old-space-size=2048" CPUS=1 $EXEC build --webpack

if [ $? -eq 0 ]; then
  echo -e "\n${GREEN}[SUCCESS]${NC} Production build completed successfully!"
else
  echo -e "\n${RED}[ERROR]${NC} Next.js build failed. Review structured logs above."
  exit 1
fi
