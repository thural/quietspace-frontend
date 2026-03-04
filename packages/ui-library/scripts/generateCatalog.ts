#!/usr/bin/env bun

/**
 * Component Catalog Generator Script
 * 
 * Generates comprehensive component catalog documentation
 * for the QuietSpace UI Library.
 */

import * as fs from 'fs';
import * as path from 'path';
import { ComponentDiscovery } from '../src/utils/componentDiscovery';

const UI_LIB_PATH = path.join(__dirname, '../src');
const OUTPUT_PATH = path.join(__dirname, '../COMPONENT_CATALOG.md');

async function generateCatalog() {
  console.log('🔍 Discovering UI Library components...');
  
  const discovery = new ComponentDiscovery(UI_LIB_PATH);
  
  try {
    // Generate catalog markdown
    const catalog = discovery.generateCatalogMarkdown();
    
    // Write to file
    fs.writeFileSync(OUTPUT_PATH, catalog);
    
    // Generate validation report
    const validation = discovery.validateStructure();
    
    console.log('✅ Component catalog generated successfully!');
    console.log(`📄 Output: ${OUTPUT_PATH}`);
    
    // Print summary
    const result = discovery.discoverAll();
    console.log('\n📊 Summary:');
    console.log(`   Total Components: ${result.totalComponents}`);
    console.log(`   Atoms: ${result.summary.atoms}`);
    console.log(`   Molecules: ${result.summary.molecules}`);
    console.log(`   Organisms: ${result.summary.organisms}`);
    console.log(`   Templates: ${result.summary.templates}`);
    
    // Print validation issues if any
    if (!validation.valid) {
      console.log('\n⚠️ Structure Issues:');
      validation.issues.forEach(issue => console.log(`   - ${issue}`));
    } else {
      console.log('\n✅ Component structure validation passed!');
    }
    
    // Export JSON data
    const jsonPath = path.join(__dirname, '../component-data.json');
    discovery.exportAsJSON(jsonPath);
    console.log(`📊 JSON data exported: ${jsonPath}`);
    
  } catch (error) {
    console.error('❌ Error generating catalog:', error);
    process.exit(1);
  }
}

// Run if called directly
if (import.meta.main) {
  generateCatalog();
}

export { generateCatalog };
