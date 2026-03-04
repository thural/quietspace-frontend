#!/usr/bin/env bun

/**
 * Targeted File Validation Script
 * 
 * Validates specific files without building the entire package.
 * Much faster than full build for focused testing.
 */

import { execSync } from 'child_process';
import * as path from 'path';

const UI_LIB_PATH = path.join(__dirname, '../src');

interface ValidationResult {
  file: string;
  success: boolean;
  errors: string[];
  errorCount: number;
}

/**
 * Validate a single TypeScript file
 */
function validateFile(filePath: string): ValidationResult {
  try {
    const output = execSync(
      `npx tsc --noEmit --jsx react-jsx --skipLibCheck ${filePath}`,
      { 
        encoding: 'utf8',
        cwd: path.join(__dirname, '..')
      }
    );
    
    return {
      file: filePath,
      success: true,
      errors: [],
      errorCount: 0
    };
  } catch (error: any) {
    const output = error.stdout || error.stderr || '';
    const errors = output.split('\n').filter(line => line.includes('error'));
    
    return {
      file: filePath,
      success: false,
      errors,
      errorCount: errors.length
    };
  }
}

/**
 * Validate multiple files
 */
function validateFiles(filePaths: string[]): ValidationResult[] {
  const results: ValidationResult[] = [];
  
  for (const filePath of filePaths) {
    console.log(`🔍 Validating: ${filePath}`);
    const result = validateFile(filePath);
    results.push(result);
    
    if (result.success) {
      console.log(`✅ ${filePath} - PASSED`);
    } else {
      console.log(`❌ ${filePath} - FAILED (${result.errorCount} errors)`);
      result.errors.slice(0, 3).forEach(error => {
        console.log(`   - ${error}`);
      });
      if (result.errorCount > 3) {
        console.log(`   ... and ${result.errorCount - 3} more errors`);
      }
    }
  }
  
  return results;
}

/**
 * Main validation function
 */
async function validateTargetFiles() {
  console.log('🎯 Targeted File Validation');
  console.log('========================\n');

  // Core working atoms
  const coreAtoms = [
    'src/atoms/Button/Button.tsx',
    'src/atoms/Input/Input.tsx', 
    'src/atoms/Badge/Badge.tsx',
    'src/atoms/Avatar/Avatar.tsx',
    'src/atoms/Text/Text.tsx'
  ];

  // Problematic files we're fixing
  const problemFiles = [
    'src/atoms/calendar/CalendarHeaderUnified.tsx',
    'src/organisms/ExtendedNavbars/BottomNavbar.tsx',
    'src/templates/ExtendedHeroes/VideoHero.tsx'
  ];

  // Working molecules
  const workingMolecules = [
    'src/molecules/PureLoginForm/PureLoginForm.tsx',
    'src/molecules/FormControls/FormControls.tsx',
    'src/molecules/FormField/FormField.tsx'
  ];

  // Working organisms  
  const workingOrganisms = [
    'src/organisms/Header/Header.tsx',
    'src/organisms/Card/Card.tsx'
  ];

  const allFiles = [...coreAtoms, ...problemFiles, ...workingMolecules, ...workingOrganisms];
  const results = validateFiles(allFiles);

  // Summary
  console.log('\n📊 Validation Summary');
  console.log('====================');
  
  const passed = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  const totalErrors = results.reduce((sum, r) => sum + r.errorCount, 0);
  
  console.log(`✅ Passed: ${passed}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  console.log(`🔢 Total Errors: ${totalErrors}`);
  
  if (failed > 0) {
    console.log('\n❌ Failed Files:');
    results.filter(r => !r.success).forEach(result => {
      console.log(`   ${result.file} (${result.errorCount} errors)`);
    });
    
    process.exit(1);
  } else {
    console.log('\n🎉 All files passed validation!');
  }
}

// Run if called directly
if (import.meta.main) {
  validateTargetFiles();
}

export { validateTargetFiles, validateFile, validateFiles };
