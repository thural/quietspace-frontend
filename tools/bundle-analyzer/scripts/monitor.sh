#!/bin/bash

# Bundle Size Monitor Script
# Monitors bundle sizes and generates alerts for size changes

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" >/dev/null 2>&1 && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
REPORTS_DIR="$SCRIPT_DIR/../reports"

# Create reports directory if it doesn't exist
mkdir -p "$REPORTS_DIR"

echo "🔍 Starting bundle analysis..."
cd "$ROOT_DIR"

# Build all core modules to ensure fresh bundles
echo "📦 Building core modules..."
yarn build:core

# Run bundle analyzer
echo "📊 Running bundle analysis..."
cd tools/bundle-analyzer
yarn analyze

# Check if analysis was successful
if [ $? -eq 0 ]; then
    echo "✅ Bundle analysis completed successfully"
    
    # Display summary
    if [ -f "$REPORTS_DIR/bundle-analysis.json" ]; then
        echo "📈 Bundle Size Summary:"
        
        # Extract key metrics using jq if available, otherwise use grep
        if command -v jq &> /dev/null; then
            TOTAL_SIZE=$(jq -r '.totalGZIPSize' "$REPORTS_DIR/bundle-analysis.json")
            LARGE_MODULES=$(jq -r '.modules | map(select(.gzipSize > 51200)) | map(.name) | join(", ")')
            RECOMMENDATIONS=$(jq -r '.recommendations | length' "$REPORTS_DIR/bundle-analysis.json")
        else
            TOTAL_SIZE=$(grep -o '"totalGZIPSize": [0-9]*' "$REPORTS_DIR/bundle-analysis.json" | head -1 | grep -o '[0-9]*')
            LARGE_MODULES=$(grep -A 5 -B 5 '"gzipSize": [0-9]*' "$REPORTS_DIR/bundle-analysis.json" | grep -B 5 '"name"' | grep -v '"totalGZIPSize"' | grep -o '"[^"]*"' | tr -d '"' | grep -v 'total' | head -3 | tr '\n' ', ')
            RECOMMENDATIONS=$(grep -c '"recommendations"' "$REPORTS_DIR/bundle-analysis.json")
        fi
        
        # Convert to KB for display
        TOTAL_SIZE_KB=$((TOTAL_SIZE / 1024))
        
        echo "   Total Bundle Size: ${TOTAL_SIZE_KB} KB"
        
        if [ -n "$LARGE_MODULES" ]; then
            echo "   🚨 Large Modules: $LARGE_MODULES"
        fi
        
        echo "   💡 Recommendations Count: $RECOMMENDATIONS"
        
        # Check against thresholds
        if [ $TOTAL_SIZE -gt 512000 ]; then  # 500KB
            echo "   ⚠️  Bundle size exceeds recommended limit (500KB)"
        elif [ $TOTAL_SIZE -gt 307200 ]; then  # 300KB
            echo "   ✅ Bundle size within acceptable range"
        else
            echo "   ✅ Excellent bundle size"
        fi
    fi
    
    # Open HTML report if available
    if [ -f "$REPORTS_DIR/bundle-analysis.html" ]; then
        echo "🌐 Opening HTML report..."
        if command -v open &> /dev/null; then
            open "$REPORTS_DIR/bundle-analysis.html"
        elif command -v xdg-open &> /dev/null; then
            xdg-open "$REPORTS_DIR/bundle-analysis.html"
        else
            echo "📄 HTML report available at: $REPORTS_DIR/bundle-analysis.html"
        fi
    fi
else
    echo "❌ Bundle analysis failed"
    exit 1
fi

echo "🎉 Bundle monitoring complete!"
