/**
 * Bundle Splitting Strategy - Optimal loading with code splitting
 *
 * Implements route-based and component-based bundle splitting
 * for optimal application loading performance and caching.
 *
 * @author QuietSpace UI Library
 * @version 5.0.0 - Performance Optimization
 */

import { lazy } from 'react';
import lazyLoadingManager, { ILazyComponentConfig } from './lazyLoading';
import type { ThemeTokens } from '@quiet-space/core-theming';

/**
 * Bundle split configuration
 */
export interface IBundleSplitConfig {
  /** Bundle name */
  name: string;

  /** Components to include in this bundle */
  components: ILazyComponentConfig[];

  /** Priority for loading (higher = load first) */
  priority: number;

  /** Whether to preload this bundle */
  preload?: boolean;

  /** Route patterns that should trigger this bundle */
  routePatterns?: string[];
}

/**
 * Bundle loading strategy
 */
export type BundleLoadingStrategy = 'eager' | 'lazy' | 'route-based' | 'interaction-based';

/**
 * Bundle registry entry
 */
export interface IBundleRegistryEntry {
  name: string;
  config: IBundleSplitConfig;
  components: Map<string, any>;
  loaded: boolean;
  loading: boolean;
  priority: number;
}

/**
 * Bundle Splitting Manager
 *
 * Manages code splitting and bundle loading strategies
 */
class BundleSplittingManager {
  private bundleRegistry = new Map<string, IBundleRegistryEntry>();
  private currentRoute = '';
  private theme: ThemeTokens | null = null;

  /**
   * Set theme for lazy components
   */
  setTheme(theme: ThemeTokens): void {
    this.theme = theme;
  }

  /**
   * Register a bundle split configuration
   */
  registerBundle(config: IBundleSplitConfig): void {
    if (this.bundleRegistry.has(config.name)) {
      console.warn(`Bundle ${config.name} is already registered`);
      return;
    }

    const entry: IBundleRegistryEntry = {
      name: config.name,
      config,
      components: new Map(),
      loaded: false,
      loading: false,
      priority: config.priority
    };

    this.bundleRegistry.set(config.name, entry);

    // Create lazy components for this bundle
    this.createLazyComponentsForBundle(entry);
  }

  /**
   * Create lazy components for a bundle
   */
  private createLazyComponentsForBundle(entry: IBundleRegistryEntry): void {
    const { config } = entry;

    config.components.forEach(componentConfig => {
      if (!this.theme) {
        console.warn('Theme not set for lazy component creation');
        return;
      }

      const lazyComponent = lazyLoadingManager.createLazyComponent(componentConfig, this.theme);
      entry.components.set(componentConfig.componentName, lazyComponent);
    });
  }

  /**
   * Get lazy component from bundle
   */
  getComponent(bundleName: string, componentName: string): any {
    const entry = this.bundleRegistry.get(bundleName);
    if (!entry) {
      console.warn(`Bundle ${bundleName} not found`);
      return null;
    }

    return entry.components.get(componentName) || null;
  }

  /**
   * Load bundle by name
   */
  async loadBundle(bundleName: string): Promise<boolean> {
    const entry = this.bundleRegistry.get(bundleName);
    if (!entry) {
      console.warn(`Bundle ${bundleName} not found`);
      return false;
    }

    if (entry.loaded || entry.loading) {
      return entry.loaded;
    }

    entry.loading = true;

    try {
      // Load all components in the bundle
      const loadPromises = entry.config.components.map(componentConfig =>
        lazyLoadingManager.preloadComponent(componentConfig)
      );

      await Promise.all(loadPromises);

      entry.loaded = true;
      entry.loading = false;

      console.log(`Bundle ${bundleName} loaded successfully`);
      return true;
    } catch (error) {
      console.error(`Failed to load bundle ${bundleName}:`, error);
      entry.loading = false;
      return false;
    }
  }

  /**
   * Load bundles by route pattern
   */
  async loadBundlesForRoute(route: string): Promise<void> {
    this.currentRoute = route;

    const bundlesToLoad: IBundleRegistryEntry[] = [];

    // Find bundles that match the current route
    for (const entry of this.bundleRegistry.values()) {
      const { routePatterns } = entry.config;

      if (routePatterns && routePatterns.some(pattern =>
        new RegExp(pattern).test(route)
      )) {
        bundlesToLoad.push(entry);
      }
    }

    // Sort by priority (highest first)
    bundlesToLoad.sort((a, b) => b.priority - a.priority);

    // Load bundles in priority order
    for (const entry of bundlesToLoad) {
      await this.loadBundle(entry.name);
    }
  }

  /**
   * Preload high-priority bundles
   */
  async preloadCriticalBundles(): Promise<void> {
    const criticalBundles = Array.from(this.bundleRegistry.values())
      .filter(entry => entry.config.preload)
      .sort((a, b) => b.priority - a.priority);

    for (const entry of criticalBundles) {
      await this.loadBundle(entry.name);
    }
  }

  /**
   * Load bundle on user interaction
   */
  loadBundleOnInteraction(bundleName: string, element: HTMLElement): void {
    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting) {
          await this.loadBundle(bundleName);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
  }

  /**
   * Get bundle loading status
   */
  getBundleStatus(bundleName: string): {
    loaded: boolean;
    loading: boolean;
    componentCount: number;
  } | null {
    const entry = this.bundleRegistry.get(bundleName);
    if (!entry) return null;

    return {
      loaded: entry.loaded,
      loading: entry.loading,
      componentCount: entry.components.size
    };
  }

  /**
   * Get all bundle statuses
   */
  getAllBundleStatuses(): Record<string, {
    loaded: boolean;
    loading: boolean;
    componentCount: number;
    priority: number;
  }> {
    const statuses: Record<string, any> = {};

    for (const [name, entry] of this.bundleRegistry.entries()) {
      statuses[name] = {
        loaded: entry.loaded,
        loading: entry.loading,
        componentCount: entry.components.size,
        priority: entry.priority
      };
    }

    return statuses;
  }

  /**
   * Unload bundle (for memory management)
   */
  unloadBundle(bundleName: string): boolean {
    const entry = this.bundleRegistry.get(bundleName);
    if (!entry) return false;

    // Clear components map
    entry.components.clear();
    entry.loaded = false;
    entry.loading = false;

    console.log(`Bundle ${bundleName} unloaded`);
    return true;
  }

  /**
   * Create optimized bundle configurations
   */
  createOptimizedBundles(): IBundleSplitConfig[] {
    return [
      // Core UI bundle - always loaded
      {
        name: 'core-ui',
        components: [
          {
            importPath: '../../atoms/form/FormField',
            componentType: 'atom',
            componentName: 'FormField'
          },
          {
            importPath: '../../atoms/form/FormLabel',
            componentType: 'atom',
            componentName: 'FormLabel'
          },
          {
            importPath: '../../atoms/form/FormError',
            componentType: 'atom',
            componentName: 'FormError'
          }
        ],
        priority: 100,
        preload: true
      },

      // Form bundle - loaded on form pages
      {
        name: 'forms',
        components: [
          {
            importPath: '../../molecules/form/InputWithValidation',
            componentType: 'molecule',
            componentName: 'InputWithValidation'
          },
          {
            importPath: '../../molecules/form/SelectWithSearch',
            componentType: 'molecule',
            componentName: 'SelectWithSearch'
          },
          {
            importPath: '../../molecules/form/CheckboxGroup',
            componentType: 'molecule',
            componentName: 'CheckboxGroup'
          },
          {
            importPath: '../../molecules/form/RadioGroup',
            componentType: 'molecule',
            componentName: 'RadioGroup'
          },
          {
            importPath: '../../organisms/Form',
            componentType: 'organism',
            componentName: 'Form'
          }
        ],
        priority: 80,
        routePatterns: ['/form', '/create', '/edit', '/profile']
      },

      // Calendar bundle - loaded on calendar/date pages
      {
        name: 'calendar',
        components: [
          {
            importPath: '../../atoms/calendar/CalendarDay',
            componentType: 'atom',
            componentName: 'CalendarDay'
          },
          {
            importPath: '../../atoms/calendar/CalendarHeader',
            componentType: 'atom',
            componentName: 'CalendarHeader'
          },
          {
            importPath: '../../atoms/calendar/CalendarGrid',
            componentType: 'atom',
            componentName: 'CalendarGrid'
          },
          {
            importPath: '../../atoms/calendar/CalendarWeek',
            componentType: 'atom',
            componentName: 'CalendarWeek'
          },
          {
            importPath: '../../atoms/calendar/DateInput',
            componentType: 'atom',
            componentName: 'DateInput'
          },
          {
            importPath: '../../atoms/calendar/DateRangeDisplay',
            componentType: 'atom',
            componentName: 'DateRangeDisplay'
          },
          {
            importPath: '../../molecules/calendar/DateRangeInput',
            componentType: 'molecule',
            componentName: 'DateRangeInput'
          },
          {
            importPath: '../../molecules/calendar/CalendarWithPresets',
            componentType: 'molecule',
            componentName: 'CalendarWithPresets'
          },
          {
            importPath: '../../molecules/calendar/DateTimePicker',
            componentType: 'molecule',
            componentName: 'DateTimePicker'
          },
          {
            importPath: '../../molecules/calendar/PresetSelector',
            componentType: 'molecule',
            componentName: 'PresetSelector'
          },
          {
            importPath: '../../organisms/DateRangePicker',
            componentType: 'organism',
            componentName: 'DateRangePicker'
          }
        ],
        priority: 70,
        routePatterns: ['/calendar', '/schedule', '/events', '/bookings']
      },

      // Modal bundle - loaded on interaction
      {
        name: 'modals',
        components: [
          {
            importPath: '../../atoms/modal/ModalHeader',
            componentType: 'atom',
            componentName: 'ModalHeader'
          },
          {
            importPath: '../../atoms/modal/ModalContent',
            componentType: 'atom',
            componentName: 'ModalContent'
          },
          {
            importPath: '../../atoms/modal/ModalFooter',
            componentType: 'atom',
            componentName: 'ModalFooter'
          },
          {
            importPath: '../../molecules/modal/ModalDialog',
            componentType: 'molecule',
            componentName: 'ModalDialog'
          },
          {
            importPath: '../../organisms/Modal',
            componentType: 'organism',
            componentName: 'Modal'
          }
        ],
        priority: 60
      },

      // Data display bundle - loaded on data-heavy pages
      {
        name: 'data-display',
        components: [
          // Add data display components here when implemented
        ],
        priority: 50,
        routePatterns: ['/dashboard', '/analytics', '/reports']
      },

      // Navigation bundle - loaded on navigation changes
      {
        name: 'navigation',
        components: [
          // Add navigation components here when implemented
        ],
        priority: 40,
        preload: true // Navigation is critical
      }
    ];
  }

  /**
   * Initialize optimized bundle splitting
   */
  initializeOptimizedBundles(theme: ThemeTokens): void {
    this.setTheme(theme);

    const bundles = this.createOptimizedBundles();
    bundles.forEach(bundle => this.registerBundle(bundle));
  }

  /**
   * Get bundle loading recommendations
   */
  getLoadingRecommendations(): {
    immediate: string[];
    onRouteChange: string[];
    onInteraction: string[];
  } {
    const immediate: string[] = [];
    const onRouteChange: string[] = [];
    const onInteraction: string[] = [];

    for (const entry of this.bundleRegistry.values()) {
      if (entry.config.preload) {
        immediate.push(entry.name);
      } else if (entry.config.routePatterns) {
        onRouteChange.push(entry.name);
      } else {
        onInteraction.push(entry.name);
      }
    }

    return { immediate, onRouteChange, onInteraction };
  }
}

// Export singleton instance
const bundleSplittingManager = new BundleSplittingManager();

export default bundleSplittingManager;
export { BundleSplittingManager };
