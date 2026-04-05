#!/bin/bash

# ========================================
# 📊 Stats Update Script
# ========================================

echo "📈 Updating stats..."

# Count files
DECISION_COUNT=$(find content/01-decision-log/ -name "*.md" | wc -l)
EXERCISE_COUNT=$(find content/02-exercises/ -name "*.md" | wc -l)

echo "Decisions: $DECISION_COUNT"
echo "Exercises: $EXERCISE_COUNT"

echo "✅ Stats updated!"