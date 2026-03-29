#!/bin/bash
# QuietSpace Frontend Context Mapper

echo "=== QUIETSPACE FRONTEND MAP ==="
echo "--- 1. Interfaces & Types (The Data Shape) ---"
sg run --pattern 'interface $I { $$$ }' --lang tsx

echo -e "\n--- 2. Component Props (The UI Shape) ---"
sg run --pattern 'type $P = { $$$ }' --lang tsx

echo -e "\n--- 3. Custom Hook Signatures (The Logic Shape) ---"
sg run --pattern 'export const use$HOOK = ($$$ARGS) => { $$$ }' --lang tsx | grep "export const"

echo -e "\n--- 4. Component Structure (Exports Only) ---"
grep -r "export const" src/components --include="*.tsx" | sed 's/.*export const //;s/[:=].*//'
