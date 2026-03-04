/**
 * Import Path Validation Utility
 * 
 * Comprehensive validation for UI Library import paths
 * ensuring all exports are properly configured and accessible.
 */

import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  summary: {
    totalTests: number;
    passed: number;
    failed: number;
    warnings: number;
  };
}

interface ExportTest {
  name: string;
  importPath: string;
  expectedExports: string[];
  actualExports?: string[];
  missingExports?: string[];
  valid?: boolean;
}

/**
 * Import Path Validator
 */
export class ImportPathValidator {
  private readonly packagePath: string;
  private readonly tempTestDir: string;

  constructor(packagePath: string = path.join(__dirname, '../../')) {
    this.packagePath = packagePath;
    this.tempTestDir = path.join(packagePath, '.temp-import-tests');
  }

  /**
   * Validate all import paths and exports
   */
  public async validateAll(): Promise<ValidationResult> {
    const result: ValidationResult = {
      valid: true,
      errors: [],
      warnings: [],
      summary: { totalTests: 0, passed: 0, failed: 0, warnings: 0 }
    };

    try {
      // Create temporary test directory
      this.createTempTestDir();

      // Test main export
      await this.testMainExport(result);

      // Test atomic level exports
      await this.testAtomicLevelExports(result);

      // Test specific component imports
      await this.testComponentImports(result);

      // Test package.json exports configuration
      this.validatePackageJsonExports(result);

      // Test build exports
      await this.testBuildExports(result);

    } catch (error) {
      result.errors.push(`Validation failed: ${error}`);
      result.valid = false;
    } finally {
      // Cleanup temporary test directory
      this.cleanupTempTestDir();
    }

    result.summary.totalTests = result.summary.passed + result.summary.failed;
    result.valid = result.errors.length === 0;

    return result;
  }

  /**
   * Test main library export
   */
  private async testMainExport(result: ValidationResult): Promise<void> {
    const testCode = `
import * as UILibrary from '@quiet-space/ui-library';

console.log('Main export test:', Object.keys(UILibrary).length > 0);
`;
    
    try {
      const output = this.runTestCode('main-export', testCode);
      if (output.includes('Main export test: true')) {
        result.summary.passed++;
      } else {
        result.errors.push('Main export failed - no exports found');
        result.summary.failed++;
      }
    } catch (error) {
      result.errors.push(`Main export test failed: ${error}`);
      result.summary.failed++;
    }
  }

  /**
   * Test atomic level exports
   */
  private async testAtomicLevelExports(result: ValidationResult): Promise<void> {
    const atomicLevels = ['atoms', 'molecules', 'organisms', 'templates'];

    for (const level of atomicLevels) {
      const testCode = `
import * as ${level} from '@quiet-space/ui-library/${level}';

console.log('${level} export test:', Object.keys(${level}).length > 0);
`;

      try {
        const output = this.runTestCode(`${level}-export`, testCode);
        if (output.includes(`${level} export test: true`)) {
          result.summary.passed++;
        } else {
          result.warnings.push(`${level} export test failed - no exports found`);
          result.summary.warnings++;
        }
      } catch (error) {
        result.errors.push(`${level} export test failed: ${error}`);
        result.summary.failed++;
      }
    }
  }

  /**
   * Test specific component imports
   */
  private async testComponentImports(result: ValidationResult): Promise<void> {
    const testComponents = [
      { level: 'atoms', components: ['Button', 'Input', 'Badge'] },
      { level: 'molecules', components: ['Form', 'Card'] },
      { level: 'organisms', components: ['Header'] },
      { level: 'templates', components: ['PageLayout'] }
    ];

    for (const { level, components } of testComponents) {
      for (const component of components) {
        const testCode = `
import { ${component} } from '@quiet-space/ui-library/${level}';
console.log('${component} import test: success');
`;

        try {
          const output = this.runTestCode(`${level}-${component}-import`, testCode);
          if (output.includes(`${component} import test: success`)) {
            result.summary.passed++;
          } else {
            result.warnings.push(`${component} import from ${level} failed`);
            result.summary.warnings++;
          }
        } catch (error) {
          result.errors.push(`${component} import test failed: ${error}`);
          result.summary.failed++;
        }
      }
    }
  }

  /**
   * Validate package.json exports configuration
   */
  private validatePackageJsonExports(result: ValidationResult): Promise<void> {
    return new Promise((resolve) => {
      const packageJsonPath = path.join(this.packagePath, 'package.json');
      
      try {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        const exports = packageJson.exports;

        if (!exports) {
          result.errors.push('No exports configuration found in package.json');
          result.summary.failed++;
          resolve();
          return;
        }

        const expectedExports = ['.', './atoms', './molecules', './organisms', './templates'];
        let passed = 0;

        for (const exportPath of expectedExports) {
          if (exports[exportPath]) {
            const exportConfig = exports[exportPath];
            if (exportConfig.types && exportConfig.import && exportConfig.require) {
              passed++;
            } else {
              result.warnings.push(`Export ${exportPath} missing required fields (types, import, require)`);
              result.summary.warnings++;
            }
          } else {
            result.errors.push(`Missing export configuration for ${exportPath}`);
            result.summary.failed++;
          }
        }

        if (passed === expectedExports.length) {
          result.summary.passed++;
        }

      } catch (error) {
        result.errors.push(`Package.json validation failed: ${error}`);
        result.summary.failed++;
      }

      resolve();
    });
  }

  /**
   * Test build exports
   */
  private async testBuildExports(result: ValidationResult): Promise<void> {
    const distPath = path.join(this.packagePath, 'dist');
    
    if (!fs.existsSync(distPath)) {
      result.warnings.push('No dist directory found - run build first');
      result.summary.warnings++;
      return;
    }

    const expectedFiles = [
      'index.d.ts', 'index.esm.js', 'index.cjs.js',
      'atoms.d.ts', 'atoms.esm.js', 'atoms.cjs.js',
      'molecules.d.ts', 'molecules.esm.js', 'molecules.cjs.js',
      'organisms.d.ts', 'organisms.esm.js', 'organisms.cjs.js',
      'templates.d.ts', 'templates.esm.js', 'templates.cjs.js'
    ];

    let passed = 0;
    for (const file of expectedFiles) {
      if (fs.existsSync(path.join(distPath, file))) {
        passed++;
      } else {
        result.warnings.push(`Missing build file: ${file}`);
        result.summary.warnings++;
      }
    }

    if (passed === expectedFiles.length) {
      result.summary.passed++;
    } else {
      result.warnings.push(`Only ${passed}/${expectedFiles.length} build files found`);
    }
  }

  /**
   * Run test code in temporary environment
   */
  private runTestCode(testName: string, code: string): string {
    const testFile = path.join(this.tempTestDir, `${testName}.ts`);
    fs.writeFileSync(testFile, code);

    try {
      // Use TypeScript compiler to test imports
      const output = execSync(`cd ${this.packagePath} && npx tsc --noEmit --moduleResolution node ${testFile}`, {
        encoding: 'utf8',
        stdio: 'pipe'
      });

      // If compilation succeeds, try to run with Node
      if (!output) {
        const jsFile = testFile.replace('.ts', '.js');
        try {
          return execSync(`cd ${this.packagePath} && node ${jsFile}`, { encoding: 'utf8' });
        } catch {
          // Fallback: just check that compilation succeeded
          return `${testName}: compilation success`;
        }
      }

      return output;
    } catch (error) {
      throw new Error(`Test execution failed: ${error}`);
    }
  }

  /**
   * Create temporary test directory
   */
  private createTempTestDir(): void {
    if (!fs.existsSync(this.tempTestDir)) {
      fs.mkdirSync(this.tempTestDir, { recursive: true });
    }
  }

  /**
   * Cleanup temporary test directory
   */
  private cleanupTempTestDir(): void {
    if (fs.existsSync(this.tempTestDir)) {
      fs.rmSync(this.tempTestDir, { recursive: true, force: true });
    }
  }

  /**
   * Generate validation report
   */
  public generateReport(result: ValidationResult): string {
    let report = '# Import Path Validation Report\n\n';
    report += `Generated: ${new Date().toISOString()}\n\n`;

    // Summary
    report += '## 📊 Summary\n\n';
    report += `- **Total Tests**: ${result.summary.totalTests}\n`;
    report += `- **Passed**: ${result.summary.passed} ✅\n`;
    report += `- **Failed**: ${result.summary.failed} ❌\n`;
    report += `- **Warnings**: ${result.summary.warnings} ⚠️\n`;
    report += `- **Overall Status**: ${result.valid ? '✅ VALID' : '❌ INVALID'}\n\n`;

    // Errors
    if (result.errors.length > 0) {
      report += '## ❌ Errors\n\n';
      result.errors.forEach(error => {
        report += `- ${error}\n`;
      });
      report += '\n';
    }

    // Warnings
    if (result.warnings.length > 0) {
      report += '## ⚠️ Warnings\n\n';
      result.warnings.forEach(warning => {
        report += `- ${warning}\n`;
      });
      report += '\n';
    }

    // Recommendations
    report += '## 🔧 Recommendations\n\n';
    if (result.errors.length > 0) {
      report += '1. Fix all errors before proceeding\n';
      report += '2. Ensure all export paths are correctly configured\n';
      report += '3. Run `bun run build` to generate dist files\n';
    }
    if (result.warnings.length > 0) {
      report += '4. Address warnings for better developer experience\n';
      report += '5. Consider adding missing components to export lists\n';
    }
    if (result.valid) {
      report += '✅ All imports are properly configured!\n';
    }

    return report;
  }
}

/**
 * Convenience function to validate imports
 */
export async function validateImports(packagePath?: string): Promise<ValidationResult> {
  const validator = new ImportPathValidator(packagePath);
  return await validator.validateAll();
}
