/**
 * NNUI-KIT Core Utilities (`nnuikit/core`)
 * Shared Light-DOM base class, accessibility helpers, anchor fallback, and persistence.
 * Used by modular and CLI-installed Tier 2 components without duplicating runtime code.
 */
export { BaseLightElement } from './utils/base-element.js';
export { Keys, getNextIndex, applyRovingTabindex, generateUniqueId } from './utils/a11y.js';
export { applyPositionFallback } from './utils/anchor-fallback.js';
export * from './utils/persistence.js';
