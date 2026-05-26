#!/bin/bash

echo "Fixing AI imports..."

# تحويل lib/ai إلى lib/core/ai
find . -type f -name "*.ts" -o -name "*.tsx" | while read file; do
  sed -i 's|@/lib/ai|@/lib/core/ai|g' "$file"
done

echo "Done fixing AI imports"
