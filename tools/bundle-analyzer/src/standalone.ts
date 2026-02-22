/**
 * Standalone Bundle Analyzer
 *
 * Simplified version that analyzes bundles without complex dependencies
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

interface BundleMetrics {
    name: string;
    esmSize: number;
    cjsSize: number;
    gzipSize: number;
    status: 'success' | 'error';
}

interface BundleAnalysis {
    totalESMSize: number;
    totalCJSSize: number;
    totalGZIPSize: number;
    modules: BundleMetrics[];
    recommendations: string[];
    timestamp: Date;
}

class StandaloneBundleAnalyzer {
    private readonly thresholds = {
        warning: 50 * 1024,    // 50KB
        error: 100 * 1024,     // 100KB
        critical: 200 * 1024    // 200KB
    };

    /**
     * Analyze all core modules
     */
    async analyzeCoreModules(): Promise<BundleAnalysis> {
        const coreModules = [
            'core-contracts',
            'core-logging', 
            'core-caching',
            'core-dependency-injection',
            'core-network',
            'core-theming',
            'core-websocket',
            'core-authentication',
            'core-data-service',
            'core-error',
            'core-state-management',
            'core-auth-basic',
            'core-auth-mfa',
            'core-auth-providers',
            'core-auth-security'
        ];

        const modules: BundleMetrics[] = [];
        let totalESMSize = 0;
        let totalCJSSize = 0;
        let totalGZIPSize = 0;

        for (const moduleName of coreModules) {
            try {
                const metrics = await this.analyzeModule(moduleName);
                modules.push(metrics);
                totalESMSize += metrics.esmSize;
                totalCJSSize += metrics.cjsSize;
                totalGZIPSize += metrics.gzipSize;
            } catch (error) {
                console.warn(`Failed to analyze module ${moduleName}:`, error);
                modules.push({
                    name: moduleName,
                    esmSize: 0,
                    cjsSize: 0,
                    gzipSize: 0,
                    status: 'error'
                });
            }
        }

        const recommendations = this.generateRecommendations(modules);

        return {
            totalESMSize,
            totalCJSSize,
            totalGZIPSize,
            modules,
            recommendations,
            timestamp: new Date()
        };
    }

    /**
     * Analyze individual module
     */
    private async analyzeModule(moduleName: string): Promise<BundleMetrics> {
        const modulePath = `packages/@quiet-space/${moduleName}/dist`;
        
        try {
            const esmPath = join(modulePath, 'index.es.js');
            const esmStats = statSync(esmPath);
            const esmSize = esmStats.size;

            const cjsPath = join(modulePath, 'index.cjs.js');
            const cjsStats = statSync(cjsPath);
            const cjsSize = cjsStats.size;

            // Estimate GZIP size (75% of ESM)
            const gzipSize = Math.floor(esmSize * 0.75);

            return {
                name: moduleName,
                esmSize,
                cjsSize,
                gzipSize,
                status: 'success'
            };
        } catch (error) {
            return {
                name: moduleName,
                esmSize: 0,
                cjsSize: 0,
                gzipSize: 0,
                status: 'error'
            };
        }
    }

    /**
     * Generate optimization recommendations
     */
    private generateRecommendations(modules: BundleMetrics[]): string[] {
        const recommendations: string[] = [];

        const largeModules = modules.filter(m => m.gzipSize > this.thresholds.error);
        if (largeModules.length > 0) {
            recommendations.push(
                `🚨 Large modules detected: ${largeModules.map(m => `${m.name} (${this.formatBytes(m.gzipSize)})`).join(', ')}`
            );
        }

        const splitCandidates = modules.filter(m => m.gzipSize > this.thresholds.warning);
        if (splitCandidates.length > 0) {
            recommendations.push(
                `💡 Consider code splitting for: ${splitCandidates.map(m => m.name).join(', ')}`
            );
        }

        const authModule = modules.find(m => m.name === 'core-authentication');
        if (authModule && authModule.gzipSize > this.thresholds.critical) {
            recommendations.push(
                `🔧 Authentication module is large (${this.formatBytes(authModule.gzipSize)}). Consider using split modules: core-auth-basic, core-auth-mfa, etc.`
            );
        }

        const totalSize = modules.reduce((sum, m) => sum + m.gzipSize, 0);
        if (totalSize > 500 * 1024) {
            recommendations.push(
                `📊 Total bundle size (${this.formatBytes(totalSize)}) exceeds recommended limit. Consider tree shaking and lazy loading.`
            );
        }

        if (recommendations.length === 0) {
            recommendations.push('✅ Bundle sizes are within acceptable limits');
        }

        return recommendations;
    }

    /**
     * Format bytes to human readable format
     */
    private formatBytes(bytes: number): string {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    /**
     * Generate console report
     */
    generateConsoleReport(analysis: BundleAnalysis): void {
        console.log('\n📊 BUNDLE SIZE ANALYSIS REPORT');
        console.log('=====================================');
        console.log(`Generated: ${analysis.timestamp.toISOString()}`);
        console.log(`Total ESM Size: ${this.formatBytes(analysis.totalESMSize)}`);
        console.log(`Total CJS Size: ${this.formatBytes(analysis.totalCJSSize)}`);
        console.log(`Total GZIP Size: ${this.formatBytes(analysis.totalGZIPSize)}`);
        console.log('\n📦 MODULE BREAKDOWN:');
        
        analysis.modules.forEach(module => {
            const status = module.status === 'error' ? '❌' : '✅';
            console.log(`  ${status} ${module.name}:`);
            console.log(`    ESM: ${this.formatBytes(module.esmSize)}`);
            console.log(`    CJS: ${this.formatBytes(module.cjsSize)}`);
            console.log(`    GZIP: ${this.formatBytes(module.gzipSize)}`);
        });

        console.log('\n💡 RECOMMENDATIONS:');
        analysis.recommendations.forEach(rec => {
            console.log(`  ${rec}`);
        });

        console.log('\n🎯 SUMMARY:');
        const totalSizeKB = Math.round(analysis.totalGZIPSize / 1024);
        if (totalSizeKB > 500) {
            console.log('  ⚠️  Bundle size EXCEEDS recommended limit (500KB)');
        } else if (totalSizeKB > 300) {
            console.log('  ✅ Bundle size within acceptable range');
        } else {
            console.log('  ✅ Excellent bundle size');
        }
    }
}

// CLI interface
async function main() {
    const analyzer = new StandaloneBundleAnalyzer();
    
    console.log('🔍 Analyzing bundle sizes...');
    
    try {
        const analysis = await analyzer.analyzeCoreModules();
        analyzer.generateConsoleReport(analysis);
        
    } catch (error) {
        console.error('❌ Bundle analysis failed:', error);
        process.exit(1);
    }
}

// Export for programmatic use
export { StandaloneBundleAnalyzer, BundleMetrics, BundleAnalysis };

// Run if called directly
if (require.main === module) {
    main();
}
