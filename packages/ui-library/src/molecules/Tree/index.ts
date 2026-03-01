/**
 * Tree Component Export - Enterprise Architecture
 * 
 * Clean barrel export for Tree component following
 * enterprise-grade class-based architecture patterns.
 * 
 * @author QuietSpace UI Library
 * @version 1.0.0
 */

// Component export
export { default } from './Tree';

// Interface exports
export type {
  ITreeProps,
  ITreeStyleConfig,
  ITreeState,
  ITreeNode,
  TreeVariant,
  TreeNodeExpansionState,
  TreeNodeSelectionState
} from './interfaces';

// Style exports
export {
  createTreeStyles,
  createResponsiveStyles,
  createTreeAnimations
} from './styles';
