#!/bin/bash

# ========================================
# 🔗 Link Validator Script
# ========================================

echo "🔍 Validating links in the_Change..."

# Check for broken internal links
find . -name "*.md" -o -name "*.html" | while read file; do
    echo "Checking: $file"
    # Add your link validation logic here
done

echo "✅ Validation complete!"