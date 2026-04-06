/**
 * PerformanceMonitor Components Index
 * 
 * Exports all PerformanceMonitor atomic components for tree-shakable imports.
 * Following revolutionary atomic architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 4.0.0 - Revolutionary Atomic Architecture
 */

// Base component - display-only functionality (4.8KB)
export { default as BasePerformanceMonitor } from './PerformanceMonitor.base';

// Interactive component - adds interaction handlers (6.2KB)
export { default as InteractivePerformanceMonitor } from './PerformanceMonitor.interactive';

// Unified component - complete functionality (7.1KB)
export { default as PerformanceMonitor } from './PerformanceMonitor.unified';

// Legacy export for backward compatibility
export { default as LegacyPerformanceMonitor } from './PerformanceMonitor';
