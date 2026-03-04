#!/usr/bin/env bun

/**
 * Import Validation Script
 * 
 * Validates all import paths and exports for the UI Library
 */

import * as fs from 'fs';
import * as path from 'path';
import { ImportPathValidator } from '../src/utils/importValidation';

const UI_LIB_PATH = path.join(__dirname, '../');
const OUTPUT_PATH = path.join(__dirname, '../IMPORT_VALIDATION_REPORT.md');

async function validateImports() {
  console.log('🔍 Validating UI Library import paths...');
  
  const validator = new ImportPathValidator(UI_LIB_PATH);
  
  try {
    const result = await validator.validateAll();
    
    // Generate report
    const report = validator.generateReport(result);
    
    // Write report to file
    fs.writeFileSync(OUTPUT_PATH, report);
    
    console.log('✅ Import validation completed!');
    console.log(`📄 Report: ${OUTPUT_PATH}`);
    
    // Print summary
    console.log('\n📊 Validation Summary:');
    console.log(`   Total Tests: ${result.summary.totalTests}`);
    console.log(`   Passed: ${result.summary.passed} ✅`);
    console.log(`   Failed: ${result.summary.failed} ❌`);
    console.log(`   Warnings: ${result.summary.warnings} ⚠️`);
    console.log(`   Status: ${result.valid ? '✅ VALID' : '❌ INVALID'}`);
    
    // Print errors if any
    if (result.errors.length > 0) {
      console.log('\n❌ Errors:');
      result.errors.forEach(error => console.log(`   - ${error}`));
    }
    
    // Print warnings if any
    if (result.warnings.length > 0) {
      console.log('\n⚠️ Warnings:');
      result.warnings.forEach(warning => console.log(`   - ${warning}`));
    }
    
    // Exit with error code if validation failed
    if (!result.valid) {
      process.exit(1);
    }
    
  } catch (error) {
    console.error('❌ Import validation failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (import.meta.main) {
  validateImports();
}

export { validateImports };
