/**
 * Custom ESLint Plugin: Lifecycle Contract Enforcement (LSP Subtyping)
 */
import contractsRule from './lifecycle-contracts.js';

export default {
  rules: {
    contracts: contractsRule,
  },
};
