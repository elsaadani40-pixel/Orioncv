#!/bin/bash

set -e

echo "🧠 ORION CV - OFFICIAL MIGRATION TOOL"
echo "-------------------------------------"

FILES=$(find . -type f \( -name "*.ts" -o -name "*.tsx" \) \
  ! -path "*/node_modules/*" \
  ! -path "*/.next/*")

for file in $FILES; do

  echo "processing: $file"

  # CORE CONSOLIDATION ONLY
  sed -i 's|@/lib/ai|@/lib/core/ai|g' "$file"
  sed -i 's|@/lib/runtime|@/lib/core/runtime|g' "$file"
  sed -i 's|@/lib/orchestrator|@/lib/core/orchestrator|g' "$file"

done

echo "-------------------------------------"
echo "✅ MIGRATION COMPLETE (SINGLE SOURCE OF TRUTH)"
