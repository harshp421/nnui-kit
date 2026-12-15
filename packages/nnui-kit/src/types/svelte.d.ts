/// <reference types="svelte" />

declare module 'svelte/elements' {
  interface HTMLAttributes<T extends EventTarget> {
    'data-ui'?: string;
    'data-part'?: string;
    'data-variant'?: string;
    'data-size'?: string;
    'data-gap'?: string;
    'data-cols'?: string | number;
    'data-direction'?: string;
    'data-align'?: string;
    'data-justify'?: string;
    'data-value'?: string;
    'data-active'?: string | boolean;
    'data-open'?: string | boolean;
    'data-sort'?: string;
    'data-label'?: string;
    'data-time'?: string;
    'data-theme'?: 'light' | 'dark';
  }

  interface SvelteHTMLElements {
    'ui-accordion': HTMLAttributes<HTMLElement>;
    'ui-ai-approval': HTMLAttributes<HTMLElement> & { title?: string; description?: string };
    'ui-ai-prompt-box': HTMLAttributes<HTMLElement> & { placeholder?: string };
    'ui-ai-reasoning': HTMLAttributes<HTMLElement> & { title?: string; duration?: string };
    'ui-ai-tool-call': HTMLAttributes<HTMLElement> & { name?: string; status?: string };
    'ui-calendar': HTMLAttributes<HTMLElement>;
    'ui-color-picker': HTMLAttributes<HTMLElement> & { value?: string };
    'ui-combobox': HTMLAttributes<HTMLElement> & { placeholder?: string };
    'ui-command': HTMLAttributes<HTMLElement>;
    'ui-context-menu': HTMLAttributes<HTMLElement>;
    'ui-data-grid': HTMLAttributes<HTMLElement>;
    'ui-data-table': HTMLAttributes<HTMLElement> & { 'page-size'?: string | number };
    'ui-date-picker': HTMLAttributes<HTMLElement> & { placeholder?: string };
    'ui-date-range-picker': HTMLAttributes<HTMLElement> & { placeholder?: string };
    'ui-dialog': HTMLAttributes<HTMLElement>;
    'ui-dock': HTMLAttributes<HTMLElement> & { position?: 'fixed' | 'inline' };
    'ui-dropdown': HTMLAttributes<HTMLElement>;
    'ui-file-upload': HTMLAttributes<HTMLElement> & { accept?: string };
    'ui-navigation-menu': HTMLAttributes<HTMLElement>;
    'ui-otp-input': HTMLAttributes<HTMLElement> & { length?: string | number };
    'ui-popover': HTMLAttributes<HTMLElement>;
    'ui-resizable': HTMLAttributes<HTMLElement> & { direction?: 'horizontal' | 'vertical' };
    'ui-segmented-control': HTMLAttributes<HTMLElement> & { value?: string };
    'ui-select': HTMLAttributes<HTMLElement> & { value?: string };
    'ui-sheet': HTMLAttributes<HTMLElement>;
    'ui-slider': HTMLAttributes<HTMLElement> & { min?: string | number; max?: string | number; value?: string | number };
    'ui-sparkline': HTMLAttributes<HTMLElement> & { values?: string };
    'ui-stepper': HTMLAttributes<HTMLElement> & { step?: string | number };
    'ui-tabs': HTMLAttributes<HTMLElement> & { value?: string };
    'ui-tags-input': HTMLAttributes<HTMLElement> & { placeholder?: string; value?: string };
    'ui-timeline': HTMLAttributes<HTMLElement>;
    'ui-toaster': HTMLAttributes<HTMLElement>;
    'ui-tooltip': HTMLAttributes<HTMLElement>;
    'ui-tree-view': HTMLAttributes<HTMLElement>;
  }
}

export {};
