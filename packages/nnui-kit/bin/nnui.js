#!/usr/bin/env node

/**
 * NNUI-KIT Command Line Interface (CLI)
 * Component registry installer inspired by shadcn/ui.
 * Usage:
 *   npx nnuikit init
 *   npx nnuikit add <component...>
 *   npx nnuikit add --all
 *   npx nnuikit list
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const packageRoot = path.resolve(__dirname, '..');

// Load registry with local and remote fallback
async function getRegistry() {
  const localRegistryPath = path.join(packageRoot, 'registry.json');
  if (fs.existsSync(localRegistryPath)) {
    return JSON.parse(fs.readFileSync(localRegistryPath, 'utf-8'));
  }

  // Remote CDN Fallback when executed via npx without local repo
  try {
    const res = await fetch('https://cdn.jsdelivr.net/npm/nnuikit/registry.json');
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    // try github raw fallback
    try {
      const ghRes = await fetch('https://raw.githubusercontent.com/harshp421/nnui-kit/main/packages/nnui-kit/registry.json');
      if (ghRes.ok) {
        return await ghRes.json();
      }
    } catch (err) {
      // ignore
    }
  }

  console.error('\x1b[31mError:\x1b[0m Could not locate registry.json locally or via CDN.');
  process.exit(1);
}

// Detect framework & TypeScript in project
function detectProjectInfo(cwd) {
  const hasSrc = fs.existsSync(path.join(cwd, 'src'));
  const hasTs = fs.existsSync(path.join(cwd, 'tsconfig.json')) || fs.existsSync(path.join(cwd, 'tsconfig.app.json'));
  let framework = 'vanilla';

  const pkgPath = path.join(cwd, 'package.json');
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
      const deps = {
        ...pkg.dependencies,
        ...pkg.devDependencies,
        ...pkg.peerDependencies,
      };
      if (deps['react'] || deps['react-dom'] || deps['next'] || deps['@types/react']) {
        framework = 'react';
      } else if (deps['vue'] || deps['nuxt']) {
        framework = 'vue';
      } else if (deps['svelte'] || deps['@sveltejs/kit']) {
        framework = 'svelte';
      } else if (deps['htmx.org']) {
        framework = 'htmx';
      }
    } catch (e) {
      // ignore
    }
  }

  return { hasSrc, hasTs, framework, isReact: framework === 'react' };
}

// Read or create nnui.json configuration
function getConfig(cwd, options = {}) {
  const configPath = path.join(cwd, 'nnui.json');
  if (fs.existsSync(configPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      if (options.path) {
        cfg.componentsDir = options.path;
        cfg.utilsDir = path.join(options.path, 'utils');
      }
      return cfg;
    } catch (e) {
      // fallback
    }
  }

  const { hasSrc, framework } = detectProjectInfo(cwd);
  const resolvedFramework = options.react
    ? 'react'
    : options.vue
      ? 'vue'
      : options.svelte
        ? 'svelte'
        : options.html
          ? 'vanilla'
          : framework;
  const useSrc = hasSrc || resolvedFramework !== 'vanilla';

  let componentsDir = 'components/ui';
  if (options.path) {
    componentsDir = options.path;
  } else if (useSrc) {
    componentsDir = 'src/components/ui';
  }

  const utilsDir = path.join(componentsDir, 'utils');

  return {
    $schema: 'https://nnui.dev/schema.json',
    style: 'default',
    framework: resolvedFramework,
    componentsDir,
    utilsDir,
  };
}

// Print banner
function printBanner() {
  console.log('\n  \x1b[1m\x1b[36m▲ NNUI-KIT CLI\x1b[0m — \x1b[90mUniversal Light-DOM UI Registry\x1b[0m\n');
}

// Command: list
async function handleList() {
  printBanner();
  const reg = await getRegistry();
  const components = Object.values(reg.components);

  console.log('\x1b[1m\x1b[33mTier 0: Pure Semantic Primitives (Zero-JS)\x1b[0m');
  components
    .filter((c) => c.tier === 0)
    .forEach((c) => {
      console.log(`  \x1b[32m${c.name.padEnd(16)}\x1b[0m \x1b[90m${c.description}\x1b[0m`);
    });

  console.log('\n\x1b[1m\x1b[34mTier 2: Micro-Enhancers (Light-DOM Custom Elements)\x1b[0m');
  components
    .filter((c) => c.tier === 2)
    .forEach((c) => {
      console.log(`  \x1b[36m${c.name.padEnd(16)}\x1b[0m \x1b[90m${c.description}\x1b[0m`);
    });

  console.log(`\nTotal: ${components.length} components available in registry.`);
  console.log('Run \x1b[1mnpx nnuikit add <component>\x1b[0m to install.\n');
}

// Command: init
async function handleInit(cwd, options = {}) {
  printBanner();
  const config = getConfig(cwd, options);
  const reg = await getRegistry();

  const { hasSrc, isReact } = detectProjectInfo(cwd);
  if (isReact || options.react || hasSrc) {
    console.log(`\x1b[90mDetected ${isReact || options.react ? 'React' : 'src/'} project structure. Setting up in \x1b[1m${config.componentsDir}/\x1b[0m\x1b[90m\x1b[0m\n`);
  }

  const componentsDir = path.join(cwd, config.componentsDir);
  const utilsDir = path.join(cwd, config.utilsDir);

  fs.mkdirSync(componentsDir, { recursive: true });
  fs.mkdirSync(utilsDir, { recursive: true });

  // Write utils
  for (const utilFile of ['base-element.js', 'a11y.js', 'anchor-fallback.js', 'persistence.js']) {
    if (reg.common[utilFile]) {
      const utilPath = path.join(utilsDir, utilFile);
      fs.writeFileSync(utilPath, reg.common[utilFile], 'utf-8');
      console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, utilPath)}`);
    }
  }

  // Write tokens.css, theme.css, base.css, and components.css
  const tokensPath = path.join(componentsDir, 'tokens.css');
  fs.writeFileSync(tokensPath, reg.common['tokens.css'], 'utf-8');
  console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, tokensPath)}`);

  if (reg.common['theme.css']) {
    const themePath = path.join(componentsDir, 'theme.css');
    fs.writeFileSync(themePath, reg.common['theme.css'], 'utf-8');
    console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, themePath)} (Copy-paste theme tokens file)`);
  }

  if (reg.common['base.css']) {
    const baseCssPath = path.join(componentsDir, 'base.css');
    fs.writeFileSync(baseCssPath, reg.common['base.css'], 'utf-8');
    console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, baseCssPath)}`);
  }

  const componentsCssPath = path.join(componentsDir, 'components.css');
  fs.writeFileSync(componentsCssPath, reg.common['components.css'], 'utf-8');
  console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, componentsCssPath)}`);

  // Write tokens.json (W3C DTCG Specification)
  if (reg.common['tokens.json']) {
    const tokensJsonPath = path.join(cwd, 'tokens.json');
    fs.writeFileSync(tokensJsonPath, reg.common['tokens.json'], 'utf-8');
    console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, tokensJsonPath)} (W3C DTCG Token Specification)`);
  }

  // Write nnui.json
  const configPath = path.join(cwd, 'nnui.json');
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');
  console.log(`  \x1b[32m✓\x1b[0m Created ${path.relative(cwd, configPath)}`);

  // Clean conflicting Vite starter CSS (#root { text-align: center })
  for (const cssRel of ['src/index.css', 'src/App.css']) {
    const cssFull = path.join(cwd, cssRel);
    if (fs.existsSync(cssFull)) {
      const raw = fs.readFileSync(cssFull, 'utf-8');
      if (raw.includes('#root') && raw.includes('text-align: center')) {
        fs.writeFileSync(cssFull, '/* Cleared conflicting Vite starter styles by nnuikit init */\n', 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Cleaned conflicting Vite starter styles in ${cssRel}`);
      }
    }
  }

  // Inject nnuikit/css/base into Vite entrypoint if present
  for (const entryRel of ['src/main.tsx', 'src/main.jsx', 'src/main.ts', 'src/main.js']) {
    const entryFull = path.join(cwd, entryRel);
    if (fs.existsSync(entryFull)) {
      const entryRaw = fs.readFileSync(entryFull, 'utf-8');
      if (!entryRaw.includes('nnuikit/css')) {
        fs.writeFileSync(entryFull, `import 'nnuikit/css/base';\n${entryRaw}`, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Added "import 'nnuikit/css/base'" to ${entryRel}`);
      }
      break;
    }
  }

  console.log('\n\x1b[32mSuccess!\x1b[0m NNUI-KIT initialized. You can now add components:');
  console.log('  \x1b[36mnpx nnuikit add dropdown toast dialog tabs stack grid\x1b[0m\n');
}

// Helper: Convert string to PascalCase
function toPascalCase(str) {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
}

// Helper: Convert string to snake_case
function toSnakeCase(str) {
  return str.replace(/-/g, '_');
}

// Compound subcomponents lookup for React
function getCompoundParts(name) {
  const map = {
    tabs: ['List', 'Tab', 'Trigger', 'Panel', 'Content'],
    combobox: ['Input', 'List', 'Item', 'Option'],
    dialog: ['Trigger', 'Content', 'Close', 'Title', 'Description'],
    select: ['Trigger', 'Value', 'List', 'Content', 'Item', 'Option'],
    accordion: ['Item', 'Trigger', 'Header', 'Content', 'Panel'],
    popover: ['Trigger', 'Content', 'Close'],
    tooltip: ['Trigger', 'Content'],
    command: ['Input', 'List', 'Group', 'Item'],
    sheet: ['Trigger', 'Content', 'Close'],
    stepper: ['StepList', 'Step', 'Panel'],
    slider: ['Track', 'Range', 'Thumb'],
    dropdown: ['Trigger', 'Menu', 'Item'],
    'data-table': ['Header', 'Body', 'Row', 'Cell'],
    'data-grid': ['Header', 'Body', 'Row', 'Cell'],
  };
  return map[name] || [];
}

// Generate React 18/19 Compound Component (Shadcn style)
const REACT_EVENT_MAPS = {
  tabs: { onChange: 'change' },
  combobox: { onChange: 'change' },
  dialog: { onOpen: 'open', onClose: 'close' },
  select: { onChange: 'change', onInput: 'input' },
  accordion: { onChange: 'change' },
  popover: { onToggle: 'toggle' },
  command: { onChange: 'change', onSelect: 'select', onOpen: 'open', onClose: 'close' },
  sheet: { onOpen: 'open', onClose: 'close' },
  slider: { onChange: 'change', onInput: 'input' },
  dropdown: { onSelect: 'select' },
  'data-table': { onSort: 'sort', onSearch: 'search', onPageChange: 'page-change' },
  calendar: { onChange: 'change' },
  'date-picker': { onChange: 'change' },
  'date-range-picker': { onChange: 'change' },
  'tags-input': { onChange: 'change' },
  'segmented-control': { onChange: 'change' },
  'otp-input': { onChange: 'change', onComplete: 'complete' },
  stepper: { onChange: 'change' },
  'file-upload': { onChange: 'change' },
  'context-menu': { onSelect: 'select' },
  'tree-view': { onSelect: 'select' },
  'ai-prompt-box': { onSubmit: 'submit', onStop: 'stop' },
  'color-picker': { onChange: 'change', onInput: 'input' },
  dock: { onSelect: 'select' },
  'ai-reasoning': { onToggle: 'toggle' },
  'ai-tool-call': { onRetry: 'retry' },
  'ai-approval': { onApprove: 'approve', onReject: 'reject' },
};

const REACT_COMPOUND_SPECS = {
  tabs: [
    ['List', 'tablist', 'div'],
    ['Tab', 'tab', 'button'],
    ['Trigger', 'tab', 'button'],
    ['Panel', 'tabpanel', 'div'],
    ['Content', 'tabpanel', 'div'],
  ],
  combobox: [
    ['Input', 'input', 'input'],
    ['List', 'listbox', 'ul'],
    ['Item', 'option', 'li'],
    ['Option', 'option', 'li'],
  ],
  dialog: [
    ['Trigger', 'trigger', 'button'],
    ['Header', 'header', 'div'],
    ['Footer', 'footer', 'div'],
    ['Close', 'dialog-close', 'button'],
    ['Title', 'title', 'h2'],
    ['Description', 'description', 'p'],
  ],
  select: [
    ['Trigger', 'trigger', 'button'],
    ['Value', 'value', 'span'],
    ['List', 'listbox', 'ul'],
    ['Content', 'listbox', 'ul'],
    ['Item', 'option', 'li'],
    ['Option', 'option', 'li'],
  ],
  accordion: [
    ['Item', 'item', 'div'],
    ['Trigger', 'trigger', 'button'],
    ['Header', 'trigger', 'button'],
    ['Content', 'content', 'div'],
    ['Panel', 'content', 'div'],
  ],
  popover: [
    ['Trigger', 'trigger', 'button'],
    ['Content', 'popover', 'div'],
    ['Close', 'close', 'button'],
  ],
  tooltip: [
    ['Trigger', 'trigger', 'span'],
    ['Content', 'content', 'div'],
  ],
  command: [
    ['Input', 'input', 'input'],
    ['List', 'list', 'ul'],
    ['Group', 'group', 'div'],
    ['Item', 'item', 'li'],
  ],
  sheet: [
    ['Trigger', 'trigger', 'button'],
    ['Content', 'dialog', 'dialog'],
    ['Header', 'header', 'div'],
    ['Title', 'title', 'h3'],
    ['Footer', 'footer', 'div'],
    ['Close', 'close', 'button'],
  ],
  slider: [
    ['Track', 'track', 'div'],
    ['Range', 'range', 'div'],
    ['Thumb', 'thumb', 'div'],
    ['Value', 'value', 'span'],
  ],
  dropdown: [
    ['Trigger', 'trigger', 'button'],
    ['Menu', 'menu', 'ul'],
    ['Content', 'menu', 'ul'],
    ['Item', 'item', 'li'],
  ],
};

function generateReactComponent(name, comp, isTs) {
  const pascal = toPascalCase(name);
  const cssImport = comp.cssContent ? `import './${name}.css';\n` : '';

  if (comp.tier === 0) {
    const extraExport = name === 'input' ? ', InputGroup' : '';
    return `${cssImport}import { ${pascal}${extraExport} } from 'nnuikit/tier0';

export { ${pascal}${extraExport} };
export default ${pascal};
`;
  }

  if (name === 'toast') {
    return `${cssImport}import { toast } from './ui-toast.js';
import { createReactComponent } from 'nnuikit/react-factory';

export const Toaster = createReactComponent('ui-toaster', 'Toaster');
export { toast };
export default Toaster;
`;
  }

  const eventMap = REACT_EVENT_MAPS[name] || {};
  const eventMapArg = Object.keys(eventMap).length > 0 ? `, ${JSON.stringify(eventMap)}` : '';
  const specs = REACT_COMPOUND_SPECS[name] || [];
  const needPart = specs.length > 0;
  const needReactImport = name === 'dialog';

  const lines = [
    cssImport.trimEnd(),
    `import './ui-${name}.js';`,
    needReactImport ? `import React, { forwardRef } from 'react';` : '',
    `import { createReactComponent${needPart ? ', createPart' : ''} } from 'nnuikit/react-factory';`,
    '',
    `const Base${pascal} = createReactComponent('ui-${name}', '${pascal}'${eventMapArg});`,
  ].filter((l) => l !== '');

  if (specs.length > 0 || name === 'dialog') {
    const partEntries = specs.map(([prop, part, tag]) => `  ${prop}: createPart('${part}', '${tag}', '${pascal}.${prop}'),`);
    if (name === 'dialog') {
      const refType = isTs ? '<HTMLDialogElement, React.DialogHTMLAttributes<HTMLDialogElement>>' : '';
      const propsType = isTs ? '({ as: Tag = \'dialog\', className, children, ...props }: any, ref: any)' : '({ as: Tag = \'dialog\', className, children, ...props }, ref)';
      lines.push(
        `const DialogContent = forwardRef${refType}(function DialogContent${propsType} {`,
        `  return React.createElement(Tag, { ref, 'data-ui': 'dialog', className, ...props }, children);`,
        `});`,
        `export const ${pascal} = Object.assign(Base${pascal}, {`,
        `  Root: Base${pascal},`,
        `  Content: DialogContent,`,
        ...partEntries,
        `});`
      );
    } else {
      lines.push(
        `export const ${pascal} = Object.assign(Base${pascal}, {`,
        `  Root: Base${pascal},`,
        ...partEntries,
        `});`
      );
    }
    for (const [prop] of specs) {
      lines.push(`export const ${pascal}${prop} = ${pascal}.${prop};`);
    }
  } else {
    lines.push(`export const ${pascal} = Object.assign(Base${pascal}, { Root: Base${pascal} });`);
  }

  lines.push(`export default ${pascal};`, '');
  return lines.join('\n');
}

function generateVueComponent(name, comp, isTs) {
  const pascal = toPascalCase(name);
  const langAttr = isTs ? ' lang="ts"' : '';
  const cssImport = comp.cssContent ? `import './${name}.css';\n` : '';

  if (comp.tier === 0) {
    if (name === 'button') {
      return `<script setup${langAttr}>
${cssImport}defineProps<{ variant?: string; size?: string }>();
</script>

<template>
  <button data-ui="button" :data-variant="variant" :data-size="size" v-bind="$attrs">
    <slot />
  </button>
</template>
`;
    }
    if (name === 'input') {
      return `<script setup${langAttr}>
${cssImport}defineProps<{ modelValue?: string; size?: string; error?: boolean | string }>();
defineEmits<{ 'update:modelValue': [value: string] }>();
</script>

<template>
  <input
    data-ui="input"
    :data-size="size"
    :aria-invalid="error ? 'true' : undefined"
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    v-bind="$attrs"
  />
</template>
`;
    }
    if (name === 'separator') {
      return `<script setup${langAttr}>
${cssImport}</script>

<template>
  <hr data-ui="separator" v-bind="$attrs" />
</template>
`;
    }
    return `<script setup${langAttr}>
${cssImport}defineProps<{ variant?: string; size?: string }>();
</script>

<template>
  <div data-ui="${name}" :data-variant="variant" :data-size="size" v-bind="$attrs">
    <slot />
  </div>
</template>
`;
  }

  const tag = name === 'toast' ? 'ui-toaster' : `ui-${name}`;
  return `<script setup${langAttr}>
${cssImport}import './ui-${name}.js';
</script>

<template>
  <${tag} v-bind="$attrs">
    <slot />
  </${tag}>
</template>
`;
}

function generateSvelteComponent(name, comp, isTs) {
  const langAttr = isTs ? ' lang="ts"' : '';
  const cssImport = comp.cssContent ? `  import './${name}.css';\n` : '';

  if (comp.tier === 0) {
    if (name === 'button') {
      return `<script${langAttr}>
${cssImport}  let { variant = undefined, size = undefined, children, ...rest } = $props();
</script>

<button data-ui="button" data-variant={variant} data-size={size} {...rest}>
  {@render children?.()}
</button>
`;
    }
    if (name === 'input') {
      return `<script${langAttr}>
${cssImport}  let { value = $bindable(''), size = undefined, ...rest } = $props();
</script>

<input data-ui="input" data-size={size} bind:value {...rest} />
`;
    }
    if (name === 'separator') {
      return `<script${langAttr}>
${cssImport}  let { ...rest } = $props();
</script>

<hr data-ui="separator" {...rest} />
`;
    }
    return `<script${langAttr}>
${cssImport}  let { variant = undefined, size = undefined, children, ...rest } = $props();
</script>

<div data-ui="${name}" data-variant={variant} data-size={size} {...rest}>
  {@render children?.()}
</div>
`;
  }

  const tag = name === 'toast' ? 'ui-toaster' : `ui-${name}`;
  return `<script${langAttr}>
${cssImport}  import './ui-${name}.js';
  let { children, ...rest } = $props();
</script>

<${tag} {...rest}>
  {@render children?.()}
</${tag}>
`;
}

// Generate Vanilla HTML Component Snippet
function generateHtmlSnippet(name, comp) {
  const tag = `ui-${name}`;

  let markup = '';
  if (name === 'dialog') {
    markup = `  <button data-part="trigger" type="button">Open Modal</button>
  <dialog data-part="dialog">
    <div data-part="panel">
      <h3>Modal Title</h3>
      <p>This is a native Light-DOM dialog running on platform top-layer.</p>
      <button data-part="close" type="button">Close</button>
    </div>
  </dialog>`;
  } else if (name === 'tabs') {
    markup = `  <div data-part="tablist">
    <button data-part="tab" data-value="overview">Overview</button>
    <button data-part="tab" data-value="analytics">Analytics</button>
  </div>
  <div data-part="tabpanel" data-value="overview">Overview content...</div>
  <div data-part="tabpanel" data-value="analytics">Analytics content...</div>`;
  } else {
    markup = `  <button data-part="trigger" type="button">Toggle ${comp.title || name}</button>
  <div data-part="content">
    <h3>${comp.title || name}</h3>
    <p>${comp.desc || 'Light-DOM Platform-Native component.'}</p>
    <button data-part="close" type="button">Close</button>
  </div>`;
  }

  return `<!-- =========================================================================
     NNUI-KIT ${comp.title || name} (Vanilla HTML & Light-DOM Custom Element)
     Zero Shadow DOM • Native Browser Accessible
     ========================================================================= -->

<${tag} id="${name}-demo">
${markup}
</${tag}>

<!-- Load NNUI micro-enhancer module -->
<script type="module" src="./ui-${name}.js"></script>
`;
}

// Generate Ruby on Rails ERB Partial
function generateRailsPartial(name, comp) {
  const snake = toSnakeCase(name);
  const tag = `ui-${name}`;

  let innerContent = '';
  if (name === 'dialog') {
    innerContent = `  <% if local_assigns[:trigger] %>
    <button data-part="trigger" type="button" class="<%= local_assigns[:trigger_class] || 'btn btn-primary' %>">
      <%= local_assigns[:trigger] %>
    </button>
  <% end %>

  <dialog data-part="dialog" class="<%= local_assigns[:dialog_class] %>">
    <div data-part="panel" class="<%= local_assigns[:panel_class] %>">
      <% if local_assigns[:title] %>
        <h3 data-part="title"><%= local_assigns[:title] %></h3>
      <% end %>
      <% if local_assigns[:description] %>
        <p data-part="description"><%= local_assigns[:description] %></p>
      <% end %>

      <div data-part="body">
        <%= yield if block_given? %>
      </div>

      <button data-part="close" type="button" class="<%= local_assigns[:close_class] || 'btn btn-close' %>">✕</button>
    </div>
  </dialog>`;
  } else if (name === 'tabs') {
    innerContent = `  <div data-part="tablist" class="<%= local_assigns[:tablist_class] %>">
    <% Array(local_assigns[:tabs]).each do |tab| %>
      <button data-part="tab" data-value="<%= tab[:id] || tab[:value] %>" class="<%= local_assigns[:tab_class] %>">
        <%= tab[:label] || tab[:title] %>
      </button>
    <% end %>
  </div>

  <%= yield if block_given? %>`;
  } else {
    innerContent = `  <% if local_assigns[:trigger] %>
    <button data-part="trigger" type="button" class="<%= local_assigns[:trigger_class] || 'btn' %>">
      <%= local_assigns[:trigger] %>
    </button>
  <% end %>

  <% if block_given? %>
    <%= yield %>
  <% else %>
    <div data-part="content" class="<%= local_assigns[:content_class] %>">
      <% if local_assigns[:title] %>
        <h3 data-part="title"><%= local_assigns[:title] %></h3>
      <% end %>
      <%= local_assigns[:body] %>
    </div>
  <% end %>`;
  }

  return `<%# app/views/components/_${snake}.html.erb %>
<%# NNUI-KIT Platform-Native Light-DOM ${comp.title || name} %>
<%# Usage: %>
<%#   <%= render "components/${snake}", id: "my-${name}" do %>
<%#     Content here... %>
<%#   <% end %>

<${tag} id="<%= local_assigns[:id] %>" <%= "open" if local_assigns[:open] %> class="<%= local_assigns[:class] %>">
${innerContent}
</${tag}>
`;
}

// Command: add
async function handleAdd(componentNames, options, cwd) {
  printBanner();
  const reg = await getRegistry();
  const config = getConfig(cwd, options);

  // If --all, --tier0, or --tier2, grab matching components in registry
  let namesToInstall = componentNames;
  if (options.all) {
    namesToInstall = Object.keys(reg.components);
  } else if (options.tier0) {
    namesToInstall = Object.values(reg.components).filter((c) => c.tier === 0).map((c) => c.name);
  } else if (options.tier2) {
    namesToInstall = Object.values(reg.components).filter((c) => c.tier === 2).map((c) => c.name);
  }

  if (namesToInstall.length === 0) {
    console.error('\x1b[31mError:\x1b[0m Please specify one or more component names to install.');
    console.log('Examples:');
    console.log('  \x1b[36mnpx nnuikit add dialog --react\x1b[0m   (Drops React compound component into src/components/ui/)');
    console.log('  \x1b[36mnpx nnuikit add dialog --html\x1b[0m    (Drops vanilla HTML snippet & micro-enhancer)');
    console.log('  \x1b[36mnpx nnuikit add dialog --rails\x1b[0m   (Drops ERB partial & configures importmap)');
    console.log('\nRun \x1b[36mnpx nnuikit list\x1b[0m to view all available components.');
    process.exit(1);
  }

  let installedCount = 0;

  // -------------------------------------------------------------
  // TARGET 1: REACT (--react or framework: 'react')
  // -------------------------------------------------------------
  const isReactTarget = (options.react || config.framework === 'react') && !options.vue && !options.svelte && !options.html && !options.rails;
  if (isReactTarget) {
    const defaultReactDir = config.componentsDir || (fs.existsSync(path.join(cwd, 'src'))
      ? 'src/components/ui'
      : 'components/ui');
    const targetDir = options.path ? path.resolve(cwd, options.path) : path.join(cwd, defaultReactDir);
    const utilsDir = path.join(targetDir, 'utils');
    const ext = options.ts ? 'tsx' : 'jsx';

    fs.mkdirSync(targetDir, { recursive: true });
    fs.mkdirSync(utilsDir, { recursive: true });
    for (const utilFile of ['base-element.js', 'a11y.js', 'anchor-fallback.js', 'persistence.js']) {
      const utilPath = path.join(utilsDir, utilFile);
      if (!fs.existsSync(utilPath) && reg.common[utilFile]) {
        fs.writeFileSync(utilPath, reg.common[utilFile], 'utf-8');
      }
    }

    for (const name of namesToInstall) {
      const comp = reg.components[name.toLowerCase()];
      if (!comp) {
        console.warn(`  \x1b[33m⚠\x1b[0m Component "\x1b[1m${name}\x1b[0m" not found in registry. Skipping.`);
        continue;
      }

      const compFolder = path.join(targetDir, comp.name);
      fs.mkdirSync(compFolder, { recursive: true });

      if (comp.cssContent) {
        const cssPath = path.join(compFolder, `${comp.name}.css`);
        if (!fs.existsSync(cssPath) || options.overwrite) {
          fs.writeFileSync(cssPath, comp.cssContent, 'utf-8');
        }
      }

      if (comp.tier === 2) {
        for (const file of comp.files) {
          const jsDest = path.join(compFolder, file.name);
          if (!fs.existsSync(jsDest) || options.overwrite) {
            let code = file.content.replace(/['"]\.\.\/\.\.\/utils\/(.*?)['"]/g, `'../utils/$1'`);
            fs.writeFileSync(jsDest, code, 'utf-8');
            if (options.ts && file.name.endsWith('.js')) {
              const dtsDest = jsDest.replace(/\.js$/, '.d.ts');
              const dtsContent = comp.name === 'toast'
                ? 'export declare const toast: any;\nexport {};\n'
                : 'export {};\n';
              fs.writeFileSync(dtsDest, dtsContent, 'utf-8');
            }
          }
        }
      }

      const destPath = path.join(compFolder, `${comp.name}.${ext}`);
      if (fs.existsSync(destPath) && !options.overwrite) {
        console.log(`  \x1b[90m• ${path.relative(cwd, destPath)} already exists (use --overwrite to replace)\x1b[0m`);
      } else {
        const reactCode = generateReactComponent(comp.name, comp, options.ts);
        fs.writeFileSync(destPath, reactCode, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Created React component ${comp.title} \x1b[90m(${path.relative(cwd, destPath)})\x1b[0m`);
        installedCount++;
      }
    }

    console.log(`\n\x1b[32mDone!\x1b[0m Added ${installedCount} React component(s) to ${path.relative(cwd, targetDir)}/`);
    console.log('Import your components into your React 18/19 app:\n');
    console.log(`  \x1b[36mimport { ${toPascalCase(namesToInstall[0])} } from './${path.relative(cwd, path.join(targetDir, namesToInstall[0], namesToInstall[0]))}';\x1b[0m\n`);
    return;
  }

  // -------------------------------------------------------------
  // TARGET 1B: VUE 3 & SVELTE 5 (--vue / --svelte or auto-detected)
  // -------------------------------------------------------------
  const isVueTarget = (options.vue || config.framework === 'vue') && !options.html && !options.rails;
  const isSvelteTarget = (options.svelte || config.framework === 'svelte') && !options.html && !options.rails;
  if (isVueTarget || isSvelteTarget) {
    const fwLabel = isVueTarget ? 'Vue 3' : 'Svelte 5';
    const fwExt = isVueTarget ? 'vue' : 'svelte';
    const targetDir = options.path ? path.resolve(cwd, options.path) : path.join(cwd, config.componentsDir);
    const utilsDir = path.join(cwd, config.utilsDir);

    fs.mkdirSync(targetDir, { recursive: true });
    fs.mkdirSync(utilsDir, { recursive: true });
    for (const utilFile of ['base-element.js', 'a11y.js', 'anchor-fallback.js', 'persistence.js']) {
      const utilPath = path.join(utilsDir, utilFile);
      if (!fs.existsSync(utilPath) && reg.common[utilFile]) {
        fs.writeFileSync(utilPath, reg.common[utilFile], 'utf-8');
      }
    }

    for (const name of namesToInstall) {
      const comp = reg.components[name.toLowerCase()];
      if (!comp) {
        console.warn(`  \x1b[33m⚠\x1b[0m Component "\x1b[1m${name}\x1b[0m" not found in registry. Skipping.`);
        continue;
      }

      const compFolder = path.join(targetDir, comp.name);
      fs.mkdirSync(compFolder, { recursive: true });

      if (comp.cssContent) {
        const cssPath = path.join(compFolder, `${comp.name}.css`);
        if (!fs.existsSync(cssPath) || options.overwrite) {
          fs.writeFileSync(cssPath, comp.cssContent, 'utf-8');
        }
      }

      if (comp.tier === 2) {
        for (const file of comp.files) {
          const jsDest = path.join(compFolder, file.name);
          if (!fs.existsSync(jsDest) || options.overwrite) {
            let code = file.content.replace(/['"]\.\.\/\.\.\/utils\/(.*?)['"]/g, `'../utils/$1'`);
            fs.writeFileSync(jsDest, code, 'utf-8');
            if (options.ts && file.name.endsWith('.js')) {
              const dtsDest = jsDest.replace(/\.js$/, '.d.ts');
              const dtsContent = comp.name === 'toast'
                ? 'export declare const toast: any;\nexport {};\n'
                : 'export {};\n';
              fs.writeFileSync(dtsDest, dtsContent, 'utf-8');
            }
          }
        }
      }

      const pascal = toPascalCase(comp.name);
      const compDest = path.join(compFolder, `${pascal}.${fwExt}`);
      if (fs.existsSync(compDest) && !options.overwrite) {
        console.log(`  \x1b[90m• ${path.relative(cwd, compDest)} already exists (use --overwrite to replace)\x1b[0m`);
      } else {
        const code = isVueTarget
          ? generateVueComponent(comp.name, comp, options.ts)
          : generateSvelteComponent(comp.name, comp, options.ts);
        fs.writeFileSync(compDest, code, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Created ${fwLabel} component ${comp.title} \x1b[90m(${path.relative(cwd, compDest)})\x1b[0m`);
        installedCount++;
      }
    }

    console.log(`\n\x1b[32mDone!\x1b[0m Added ${installedCount} ${fwLabel} component(s) to ${path.relative(cwd, targetDir)}/`);
    console.log(`  \x1b[36mimport ${toPascalCase(namesToInstall[0])} from './${path.relative(cwd, path.join(targetDir, namesToInstall[0], toPascalCase(namesToInstall[0]) + '.' + fwExt))}';\x1b[0m\n`);
    return;
  }

  // -------------------------------------------------------------
  // TARGET 2: HTML / VANILLA (--html / --vanilla)
  // -------------------------------------------------------------
  if (options.html) {
    const targetDir = options.path ? path.resolve(cwd, options.path) : path.join(cwd, config.componentsDir);
    const utilsDir = path.join(cwd, config.utilsDir);

    fs.mkdirSync(utilsDir, { recursive: true });
    for (const utilFile of ['base-element.js', 'a11y.js', 'anchor-fallback.js', 'persistence.js']) {
      const utilPath = path.join(utilsDir, utilFile);
      if (!fs.existsSync(utilPath) && reg.common[utilFile]) {
        fs.writeFileSync(utilPath, reg.common[utilFile], 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Installed ${path.relative(cwd, utilPath)}`);
      }
    }

    for (const name of namesToInstall) {
      const comp = reg.components[name.toLowerCase()];
      if (!comp) {
        console.warn(`  \x1b[33m⚠\x1b[0m Component "\x1b[1m${name}\x1b[0m" not found in registry. Skipping.`);
        continue;
      }

      const compFolder = path.join(targetDir, comp.name);
      fs.mkdirSync(compFolder, { recursive: true });

      // 1. Write micro-enhancer JS
      for (const file of comp.files) {
        const jsDest = path.join(compFolder, file.name);
        let code = file.content.replace(/['"]\.\.\/\.\.\/utils\/(.*?)['"]/g, `'../utils/$1'`);
        fs.writeFileSync(jsDest, code, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Installed JS micro-enhancer \x1b[90m(${path.relative(cwd, jsDest)})\x1b[0m`);
      }

      // 2. Write HTML demonstration snippet
      const htmlDest = path.join(compFolder, `${comp.name}.html`);
      if (!fs.existsSync(htmlDest) || options.overwrite) {
        const htmlSnippet = generateHtmlSnippet(comp.name, comp);
        fs.writeFileSync(htmlDest, htmlSnippet, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Created HTML snippet \x1b[90m(${path.relative(cwd, htmlDest)})\x1b[0m`);
      }

      installedCount++;
    }

    console.log(`\n\x1b[32mDone!\x1b[0m Added ${installedCount} vanilla HTML component(s) to ${path.relative(cwd, targetDir)}/`);
    console.log('Open the .html file in any browser or embed directly into your static templates:\n');
    console.log(`  \x1b[36mopen ./${path.relative(cwd, path.join(targetDir, namesToInstall[0], namesToInstall[0] + '.html'))}\x1b[0m\n`);
    return;
  }

  // -------------------------------------------------------------
  // TARGET 3: RUBY ON RAILS (--rails)
  // -------------------------------------------------------------
  if (options.rails) {
    const viewsDir = options.path ? path.resolve(cwd, options.path) : path.join(cwd, 'app/views/components');
    const jsDir = path.join(cwd, 'app/javascript/components');
    const utilsDir = path.join(jsDir, 'utils');

    fs.mkdirSync(viewsDir, { recursive: true });
    fs.mkdirSync(jsDir, { recursive: true });
    fs.mkdirSync(utilsDir, { recursive: true });

    // Write utils for Rails asset pipeline
    for (const utilFile of ['base-element.js', 'a11y.js', 'anchor-fallback.js', 'persistence.js']) {
      const utilPath = path.join(utilsDir, utilFile);
      if (!fs.existsSync(utilPath) && reg.common[utilFile]) {
        fs.writeFileSync(utilPath, reg.common[utilFile], 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Installed Rails JS util ${path.relative(cwd, utilPath)}`);
      }
    }

    for (const name of namesToInstall) {
      const comp = reg.components[name.toLowerCase()];
      if (!comp) {
        console.warn(`  \x1b[33m⚠\x1b[0m Component "\x1b[1m${name}\x1b[0m" not found in registry. Skipping.`);
        continue;
      }

      const snake = toSnakeCase(comp.name);

      // 1. Write Rails ERB Partial
      const erbPath = path.join(viewsDir, `_${snake}.html.erb`);
      if (!fs.existsSync(erbPath) || options.overwrite) {
        const erbContent = generateRailsPartial(comp.name, comp);
        fs.writeFileSync(erbPath, erbContent, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Created Rails ERB partial \x1b[90m(${path.relative(cwd, erbPath)})\x1b[0m`);
      }

      // 2. Write Rails JS Micro-Enhancer
      for (const file of comp.files) {
        const jsDest = path.join(jsDir, `ui-${comp.name}.js`);
        let code = file.content.replace(/['"]\.\.\/\.\.\/utils\/(.*?)['"]/g, `'./utils/$1'`);
        fs.writeFileSync(jsDest, code, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Created Rails JS enhancer \x1b[90m(${path.relative(cwd, jsDest)})\x1b[0m`);
      }

      installedCount++;
    }

    // 3. Configure importmap.rb if present
    const importmapPath = path.join(cwd, 'config/importmap.rb');
    if (fs.existsSync(importmapPath)) {
      let importmapContent = fs.readFileSync(importmapPath, 'utf-8');
      if (!importmapContent.includes('pin "nnuikit"')) {
        importmapContent += `\n# NNUI-KIT Platform-Native Light-DOM UI Library\npin "nnuikit", to: "https://cdn.jsdelivr.net/npm/nnuikit@1.0.5/dist/index.js"\n`;
        fs.writeFileSync(importmapPath, importmapContent, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Added nnuikit pin to config/importmap.rb`);
      }
    }

    console.log(`\n\x1b[32mDone!\x1b[0m Added ${installedCount} Rails component(s) to ${path.relative(cwd, viewsDir)}/`);
    console.log('Render directly in your Rails ERB views:\n');
    console.log(`  \x1b[36m<%= render "components/${toSnakeCase(namesToInstall[0])}", id: "my-${namesToInstall[0]}", title: "Hello Rails" do %>\x1b[0m`);
    console.log(`  \x1b[36m  <p>Rendered with platform-native Light-DOM!</p>\x1b[0m`);
    console.log(`  \x1b[36m<% end %>\x1b[0m\n`);
    return;
  }

  // -------------------------------------------------------------
  // DEFAULT / STANDARD INSTALLATION (Backwards compatible)
  // -------------------------------------------------------------
  const targetDir = options.path ? path.resolve(cwd, options.path) : path.join(cwd, config.componentsDir);
  const utilsDir = path.join(cwd, config.utilsDir);

  fs.mkdirSync(utilsDir, { recursive: true });
  for (const utilFile of ['base-element.js', 'a11y.js', 'anchor-fallback.js', 'persistence.js']) {
    const utilPath = path.join(utilsDir, utilFile);
    if (!fs.existsSync(utilPath) && reg.common[utilFile]) {
      fs.writeFileSync(utilPath, reg.common[utilFile], 'utf-8');
      console.log(`  \x1b[32m✓\x1b[0m Installed ${path.relative(cwd, utilPath)}`);
    }
  }

  for (const name of namesToInstall) {
    const comp = reg.components[name.toLowerCase()];
    if (!comp) {
      console.warn(`  \x1b[33m⚠\x1b[0m Component "\x1b[1m${name}\x1b[0m" not found in registry. Skipping.`);
      continue;
    }

    const compFolder = path.join(targetDir, comp.name);
    fs.mkdirSync(compFolder, { recursive: true });

    if (comp.cssContent) {
      const cssPath = path.join(compFolder, `${comp.name}.css`);
      if (!fs.existsSync(cssPath) || options.overwrite) {
        fs.writeFileSync(cssPath, comp.cssContent, 'utf-8');
      }
      if (comp.tier === 0) {
        const jsEntry = path.join(compFolder, `${comp.name}.js`);
        if (!fs.existsSync(jsEntry) || options.overwrite) {
          fs.writeFileSync(jsEntry, `import './${comp.name}.css';\n`, 'utf-8');
        }
      }
    }

    for (const file of comp.files) {
      const destPath = path.join(compFolder, file.name);
      if (fs.existsSync(destPath) && !options.overwrite) {
        console.log(`  \x1b[90m• ${path.relative(cwd, destPath)} already exists (use --overwrite to replace)\x1b[0m`);
      } else {
        let code = file.content;
        code = code.replace(/['"]\.\.\/\.\.\/utils\/(.*?)['"]/g, `'../utils/$1'`);
        if (comp.tier === 2 && comp.cssContent && file.name.endsWith('.js')) {
          code = `import './${comp.name}.css';\n` + code;
        }
        fs.writeFileSync(destPath, code, 'utf-8');
        console.log(`  \x1b[32m✓\x1b[0m Installed ${comp.title} \x1b[90m(${path.relative(cwd, destPath)})\x1b[0m`);
        installedCount++;
      }
    }
  }

  console.log(`\n\x1b[32mDone!\x1b[0m Added ${installedCount} component(s) to ${path.relative(cwd, targetDir)}/`);
  console.log('Import your components directly in your application:\n');
  console.log(`  \x1b[36mimport './${path.relative(cwd, targetDir)}/${namesToInstall[0]}/ui-${namesToInstall[0]}.js';\x1b[0m\n`);
}

// Help documentation
function printHelp() {
  printBanner();
  console.log(`Usage:
  npx nnuikit <command> [options]  (or npx nnui)

Commands:
  init                       Initialize NNUI in your project directory
  add <component...>         Add one or more components from registry
  add --all                  Add all components into your project
  list                       List all available components in registry
  help                       Show this help menu

Framework Targets:
  --react                    Generate React 18/19 compound components in src/components/ui/
  --html, --vanilla          Generate vanilla HTML snippets & micro-enhancers in components/ui/
  --rails                    Generate Ruby on Rails ERB partials & importmap pinning
  --target <framework>       Specify framework target (react, html, rails)

Options:
  --overwrite                Overwrite existing component files
  --path <directory>         Custom destination folder for components
  --ts / --js                Force TypeScript or JavaScript output (auto-detected)
  --all                      Install all components
`);
}

// CLI Argument Parser
async function run() {
  const args = process.argv.slice(2);
  const cwd = process.cwd();

  if (args.length === 0 || args.includes('-h') || args.includes('--help') || args[0] === 'help') {
    printHelp();
    return;
  }

  const command = args[0];
  const remaining = args.slice(1);

  const isReact = remaining.includes('--react') || remaining.some((a) => a.startsWith('--target=react'));
  const isVue = remaining.includes('--vue') || remaining.some((a) => a.startsWith('--target=vue'));
  const isSvelte = remaining.includes('--svelte') || remaining.some((a) => a.startsWith('--target=svelte'));
  const isHtml = remaining.includes('--html') || remaining.includes('--vanilla') || remaining.some((a) => a.startsWith('--target=html') || a.startsWith('--target=vanilla'));
  const isRails = remaining.includes('--rails') || remaining.some((a) => a.startsWith('--target=rails'));

  let targetOption = null;
  const targetFlagIdx = remaining.indexOf('--target');
  if (targetFlagIdx !== -1 && remaining[targetFlagIdx + 1]) {
    targetOption = remaining[targetFlagIdx + 1].toLowerCase();
  }

  const hasTsConfig = fs.existsSync(path.join(cwd, 'tsconfig.json')) || fs.existsSync(path.join(cwd, 'tsconfig.app.json'));
  const options = {
    overwrite: remaining.includes('--overwrite'),
    all: remaining.includes('--all'),
    tier0: remaining.includes('--tier0'),
    tier2: remaining.includes('--tier2'),
    react: isReact || targetOption === 'react',
    vue: isVue || targetOption === 'vue',
    svelte: isSvelte || targetOption === 'svelte',
    html: isHtml || targetOption === 'html' || targetOption === 'vanilla',
    rails: isRails || targetOption === 'rails',
    ts: remaining.includes('--ts') ? true : remaining.includes('--js') ? false : hasTsConfig,
    path: null
  };

  const pathIdx = remaining.indexOf('--path');
  if (pathIdx !== -1 && remaining[pathIdx + 1]) {
    options.path = remaining[pathIdx + 1];
  }

  const componentNames = remaining.filter((arg, idx) => {
    if (arg.startsWith('--')) return false;
    if (remaining[idx - 1] === '--path' || remaining[idx - 1] === '--target') return false;
    return true;
  });

  switch (command) {
    case 'list':
    case 'ls':
      await handleList();
      break;
    case 'init':
      await handleInit(cwd, options);
      break;
    case 'add':
      await handleAdd(componentNames, options, cwd);
      break;
    default:
      console.error(`\x1b[31mUnknown command:\x1b[0m "${command}"`);
      printHelp();
      process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

