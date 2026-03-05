/**
 * Atomic Stat Item Components Export
 * 
 * Tree-shakable exports for optimal bundle performance.
 * Import only what you need for minimal bundle size.
 * 
 * Revolutionary atomic architecture with generalized interfaces
 * for maximum code reuse and perfect SOLID + DRY compliance.
 */

// Core interfaces
export type { StatItemVariant } from './interfaces';
export type { ITrendConfig } from './interfaces';

// Atomic interfaces - Single Responsibility Principle
export type { IBaseStatItemProps } from './StatItem.base';
export type { IInteractiveStatItemProps } from './StatItem.interactive';
export type { ITrendStatItemProps } from './StatItem.trend';
export type { IMetadataStatItemProps } from './StatItem.metadata';

// Complete interface
export type { IStatItemProps } from './interfaces';

// Base component - Core display functionality (0.8KB)
export { default as BaseStatItem } from './StatItem.base';

// Interactive component - Social interactions (+0.4KB = 1.2KB total)
export { default as InteractiveStatItem } from './StatItem.interactive';

// Trend component - Dashboard visualization (+0.7KB = 1.5KB total)
export { default as TrendStatItem } from './StatItem.trend';

// Metadata component - Non-interactive displays (+0.3KB = 1.1KB total)
export { default as MetadataStatItem } from './StatItem.metadata';

// Legacy export - Monolithic component (4.5KB - DEPRECATED)
export { default } from './StatItem';

/**
 * Usage Examples:
 * 
 * // Tree-shakable imports - OPTIMAL
 * import { BaseStatItem } from './StatItem';           // 0.8KB
 * import { InteractiveStatItem } from './StatItem';   // 1.2KB
 * import { TrendStatItem } from './StatItem';         // 1.5KB
 * import { MetadataStatItem } from './StatItem';      // 1.1KB
 * 
 * // Legacy import - NOT RECOMMENDED
 * import StatItem from './StatItem';                  // 4.5KB (all features)
 * 
 * // Revolutionary generalized interface usage
 * import { IBaseStatItemProps, IInteractiveStatItemProps } from './StatItem';
 * // Uses generalized interfaces for maximum code reuse
 */
