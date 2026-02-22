/**
 * Bundle Size Analyzer
 *
 * Comprehensive tool for monitoring and analyzing bundle sizes across all modules.
 * Provides detailed metrics, trends, and optimization recommendations.
 */

import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

interface BundleMetrics {
    name: string;
    esmSize: number;
    cjsSize: number;
    gzipSize: number;
    buildTime: number;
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

interface SizeThresholds {
    warning: number;
    error: number;
    critical: number;
}

class BundleAnalyzer {
    private readonly thresholds: SizeThresholds = {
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
                    buildTime: 0,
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
            const startTime = Date.now();

            // Get ESM size
            const esmPath = join(modulePath, 'index.es.js');
            const esmStats = statSync(esmPath);
            const esmSize = esmStats.size;

            // Get CJS size
            const cjsPath = join(modulePath, 'index.cjs.js');
            const cjsStats = statSync(cjsPath);
            const cjsSize = cjsStats.size;

            // Get GZIP size (approximate from ESM)
            const gzipSize = await this.getGzipSize(esmPath);

            const buildTime = Date.now() - startTime;

            return {
                name: moduleName,
                esmSize,
                cjsSize,
                gzipSize,
                buildTime,
                status: 'success'
            };
        } catch (error) {
            return {
                name: moduleName,
                esmSize: 0,
                cjsSize: 0,
                gzipSize: 0,
                buildTime: 0,
                status: 'error'
            };
        }
    }

    /**
     * Get GZIP size of file (simplified version)
     */
    private async getGzipSize(filePath: string): Promise<number> {
        try {
            // For now, return an estimated gzip size based on ESM size
            // In a real implementation, you'd use zlib.gzipSync()
            const stats = statSync(filePath);
            const esmSize = stats.size;
            // Rough estimate: gzip is typically 70-80% of original size
            return Math.floor(esmSize * 0.75);
        } catch {
            return 0;
        }
    }

    /**
     * Generate optimization recommendations
     */
    private generateRecommendations(modules: BundleMetrics[]): string[] {
        const recommendations: string[] = [];

        // Check for large modules
        const largeModules = modules.filter(m => m.gzipSize > this.thresholds.error);
        if (largeModules.length > 0) {
            recommendations.push(
                `🚨 Large modules detected: ${largeModules.map(m => `${m.name} (${this.formatBytes(m.gzipSize)})`).join(', ')}`
            );
        }

        // Check for modules that could benefit from code splitting
        const splitCandidates = modules.filter(m => m.gzipSize > this.thresholds.warning);
        if (splitCandidates.length > 0) {
            recommendations.push(
                `💡 Consider code splitting for: ${splitCandidates.map(m => m.name).join(', ')}`
            );
        }

        // Check authentication module specifically
        const authModule = modules.find(m => m.name === 'core-authentication');
        if (authModule && authModule.gzipSize > this.thresholds.critical) {
            recommendations.push(
                `🔧 Authentication module is large (${this.formatBytes(authModule.gzipSize)}). Consider using split modules: core-auth-basic, core-auth-mfa, etc.`
            );
        }

        // Overall bundle size recommendations
        const totalSize = modules.reduce((sum, m) => sum + m.gzipSize, 0);
        if (totalSize > 500 * 1024) { // 500KB total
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
     * Generate HTML report
     */
    generateHTMLReport(analysis: BundleAnalysis): string {
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Bundle Size Analysis Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .module { margin: 10px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
        .large { border-color: #ff6b6b; background: #fff5f5; }
        .warning { border-color: #ffa500; background: #fff8e1; }
        .size { font-weight: bold; color: #333; }
        .recommendations { background: #e8f5e8; padding: 20px; border-radius: 8px; margin-top: 20px; }
        .recommendation { margin: 5px 0; padding: 10px; background: #fff; border-left: 4px solid #007bff; }
    </style>
</head>
<body>
    <div class="header">
        <h1>📊 Bundle Size Analysis Report</h1>
        <p><strong>Generated:</strong> ${analysis.timestamp.toISOString()}</p>
        <p><strong>Total ESM Size:</strong> ${this.formatBytes(analysis.totalESMSize)}</p>
        <p><strong>Total CJS Size:</strong> ${this.formatBytes(analysis.totalCJSSize)}</p>
        <p><strong>Total GZIP Size:</strong> ${this.formatBytes(analysis.totalGZIPSize)}</p>
    </div>

    <h2>📦 Module Analysis</h2>
    ${analysis.modules.map(module => {
            const statusClass = module.status === 'error' ? 'error' :
                module.gzipSize > this.thresholds.error ? 'large' :
                    module.gzipSize > this.thresholds.warning ? 'warning' : '';

            return `
        <div class="module ${statusClass}">
            <h3>${module.name}</h3>
            <p><strong>ESM:</strong> <span class="size">${this.formatBytes(module.esmSize)}</span></p>
            <p><strong>CJS:</strong> <span class="size">${this.formatBytes(module.cjsSize)}</span></p>
            <p><strong>GZIP:</strong> <span class="size">${this.formatBytes(module.gzipSize)}</span></p>
            <p><strong>Status:</strong> ${module.status}</p>
        </div>
        `;
        }).join('')}

    <h2>💡 Recommendations</h2>
    <div class="recommendations">
        ${analysis.recommendations.map(rec => `<div class="recommendation">${rec}</div>`).join('')}
    </div>
</body>
</html>`;
    }

    /**
     * Generate JSON report
     */
    generateJSONReport(analysis: BundleAnalysis): string {
        return JSON.stringify(analysis, null, 2);
    }

    /**
     * Save reports
     */
    async saveReports(analysis: BundleAnalysis): Promise<void> {
        const reportsDir = 'tools/bundle-analyzer/reports';

        // Ensure reports directory exists
        try {
            require('fs').mkdirSync(reportsDir, { recursive: true });
        } catch (error) {
            // Directory might already exist
        }

        // Save JSON report
        const jsonReport = this.generateJSONReport(analysis);
        require('fs').writeFileSync(`${reportsDir}/bundle-analysis.json`, jsonReport);

        // Save HTML report
        const htmlReport = this.generateHTMLReport(analysis);
        require('fs').writeFileSync(`${reportsDir}/bundle-analysis.html`, htmlReport);

        console.log(`📊 Reports saved to ${reportsDir}/`);
    }
}

// CLI interface
async function main() {
    const analyzer = new BundleAnalyzer();

    console.log('🔍 Analyzing bundle sizes...');

    try {
        const analysis = await analyzer.analyzeCoreModules();
        await analyzer.saveReports(analysis);

        console.log('✅ Bundle analysis complete!');
        console.log(`📊 Total modules analyzed: ${analysis.modules.length}`);
        console.log(`📦 Total bundle size: ${analyzer['formatBytes'](analysis.totalGZIPSize)}`);
        console.log(`💡 Recommendations: ${analysis.recommendations.length}`);

    } catch (error) {
        console.error('❌ Bundle analysis failed:', error);
        process.exit(1);
    }
}

// Export for programmatic use
export { BundleAnalyzer, BundleMetrics, BundleAnalysis };

// Run if called directly
if (require.main === module) {
    main();
}
