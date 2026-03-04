/**
 * Component Discovery Utility
 * 
 * Automated component listing and analysis for the UI Library.
 * Provides utilities for discovering components across atomic levels.
 */

import * as fs from 'fs';
import * as path from 'path';

interface ComponentInfo {
  name: string;
  path: string;
  atomicLevel: 'atoms' | 'molecules' | 'organisms' | 'templates';
  hasInterfaces: boolean;
  hasStyles: boolean;
  hasIndex: boolean;
  componentFiles: string[];
}

interface DiscoveryResult {
  totalComponents: number;
  componentsByLevel: Record<string, ComponentInfo[]>;
  summary: {
    atoms: number;
    molecules: number;
    organisms: number;
    templates: number;
  };
}

/**
 * Discover all components in the UI Library
 */
export class ComponentDiscovery {
  private readonly srcPath: string;
  private readonly atomicLevels = ['atoms', 'molecules', 'organisms', 'templates'] as const;

  constructor(srcPath: string = path.join(__dirname, '../')) {
    this.srcPath = srcPath;
  }

  /**
   * Discover all components across atomic levels
   */
  public discoverAll(): DiscoveryResult {
    const result: DiscoveryResult = {
      totalComponents: 0,
      componentsByLevel: {},
      summary: { atoms: 0, molecules: 0, organisms: 0, templates: 0 }
    };

    for (const level of this.atomicLevels) {
      const levelPath = path.join(this.srcPath, level);
      if (fs.existsSync(levelPath)) {
        const components = this.discoverComponentsAtLevel(level, levelPath);
        result.componentsByLevel[level] = components;
        result.summary[level] = components.length;
        result.totalComponents += components.length;
      }
    }

    return result;
  }

  /**
   * Discover components at a specific atomic level
   */
  private discoverComponentsAtLevel(level: string, levelPath: string): ComponentInfo[] {
    const components: ComponentInfo[] = [];
    const items = fs.readdirSync(levelPath, { withFileTypes: true });

    for (const item of items) {
      if (item.isDirectory()) {
        const componentPath = path.join(levelPath, item.name);
        const componentInfo = this.analyzeComponent(level as any, item.name, componentPath);
        
        if (componentInfo.componentFiles.length > 0) {
          components.push(componentInfo);
        }
      }
    }

    return components.sort((a, b) => a.name.localeCompare(b.name));
  }

  /**
   * Analyze a component directory
   */
  private analyzeComponent(
    atomicLevel: 'atoms' | 'molecules' | 'organisms' | 'templates',
    name: string,
    componentPath: string
  ): ComponentInfo {
    const info: ComponentInfo = {
      name,
      path: componentPath,
      atomicLevel,
      hasInterfaces: false,
      hasStyles: false,
      hasIndex: false,
      componentFiles: []
    };

    const items = fs.readdirSync(componentPath, { withFileTypes: true });

    for (const item of items) {
      const itemPath = path.join(componentPath, item.name);
      
      if (item.isFile()) {
        // Check for component files (.tsx, .ts)
        if (item.name.endsWith('.tsx') || (item.name.endsWith('.ts') && !item.name.endsWith('.d.ts'))) {
          info.componentFiles.push(item.name);
        }
        // Check for index file
        else if (item.name === 'index.ts') {
          info.hasIndex = true;
        }
      } else if (item.isDirectory()) {
        // Check for subdirectories
        if (item.name === 'interfaces') {
          info.hasInterfaces = true;
        } else if (item.name === 'styles') {
          info.hasStyles = true;
        }
      }
    }

    return info;
  }

  /**
   * Generate component catalog markdown
   */
  public generateCatalogMarkdown(): string {
    const discovery = this.discoverAll();
    
    let markdown = '# UI Library Component Catalog\n\n';
    markdown += `Generated on: ${new Date().toISOString()}\n\n`;
    markdown += `**Total Components**: ${discovery.totalComponents}\n\n`;

    // Summary table
    markdown += '## 📊 Summary\n\n';
    markdown += '| Atomic Level | Component Count | Status |\n';
    markdown += '|--------------|----------------|--------|\n';
    
    for (const level of this.atomicLevels) {
      const count = discovery.summary[level];
      const status = count > 0 ? '✅ Active' : '⚠️ Empty';
      markdown += `| ${level.charAt(0).toUpperCase() + level.slice(1)} | ${count} | ${status} |\n`;
    }
    markdown += '\n';

    // Detailed breakdown
    for (const level of this.atomicLevels) {
      const components = discovery.componentsByLevel[level];
      if (components.length === 0) continue;

      markdown += `## ${level.charAt(0).toUpperCase() + level.slice(1)} (${components.length})\n\n`;
      
      for (const component of components) {
        markdown += `### ${component.name}\n\n`;
        markdown += `- **Path**: \`${component.path.replace(this.srcPath, 'src/')}\`\n`;
        markdown += `- **Files**: ${component.componentFiles.join(', ')}\n`;
        markdown += `- **Interfaces**: ${component.hasInterfaces ? '✅' : '❌'}\n`;
        markdown += `- **Styles**: ${component.hasStyles ? '✅' : '❌'}\n`;
        markdown += `- **Index**: ${component.hasIndex ? '✅' : '❌'}\n\n`;
      }
    }

    return markdown;
  }

  /**
   * Export component list as JSON
   */
  public exportAsJSON(filePath: string): void {
    const discovery = this.discoverAll();
    fs.writeFileSync(filePath, JSON.stringify(discovery, null, 2));
  }

  /**
   * Validate component structure
   */
  public validateStructure(): { valid: boolean; issues: string[] } {
    const discovery = this.discoverAll();
    const issues: string[] = [];

    for (const level of this.atomicLevels) {
      const components = discovery.componentsByLevel[level];
      
      for (const component of components) {
        // Check for missing index files
        if (!component.hasIndex) {
          issues.push(`${component.name} (${level}): Missing index.ts file`);
        }

        // Check for missing component files
        if (component.componentFiles.length === 0) {
          issues.push(`${component.name} (${level}): No component files found`);
        }

        // Check for missing interfaces (recommended for atoms and molecules)
        if ((level === 'atoms' || level === 'molecules') && !component.hasInterfaces) {
          issues.push(`${component.name} (${level}): Missing interfaces directory (recommended)`);
        }
      }
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }
}

/**
 * Convenience function to discover components
 */
export function discoverComponents(srcPath?: string): DiscoveryResult {
  const discovery = new ComponentDiscovery(srcPath);
  return discovery.discoverAll();
}

/**
 * Convenience function to generate catalog
 */
export function generateComponentCatalog(srcPath?: string): string {
  const discovery = new ComponentDiscovery(srcPath);
  return discovery.generateCatalogMarkdown();
}
