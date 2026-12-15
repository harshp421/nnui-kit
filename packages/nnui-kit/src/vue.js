import { defineComponent, h } from 'vue';

function makePrimitive(name, tag, dataUi, propMap = {}) {
  return defineComponent({
    name,
    props: Object.keys(propMap),
    setup(props, { slots, attrs }) {
      return () => {
        const mapped = { 'data-ui': dataUi, ...attrs };
        for (const [propKey, attrName] of Object.entries(propMap)) {
          if (props[propKey] !== undefined && props[propKey] !== false) {
            mapped[attrName] = props[propKey] === true ? '' : props[propKey];
          }
        }
        return h(tag, mapped, slots.default ? slots.default() : undefined);
      };
    },
  });
}

function makePart(name, tag, part) {
  return defineComponent({
    name,
    setup(_, { slots, attrs }) {
      return () => h(tag, { 'data-part': part, ...attrs }, slots.default ? slots.default() : undefined);
    },
  });
}

export const Button = makePrimitive('NnuiButton', 'button', 'button', {
  variant: 'data-variant',
  size: 'data-size',
  fullWidth: 'data-full-width',
});

export const Badge = makePrimitive('NnuiBadge', 'span', 'badge', {
  variant: 'data-variant',
  size: 'data-size',
});

export const Input = defineComponent({
  name: 'NnuiInput',
  props: ['modelValue', 'size', 'error'],
  emits: ['update:modelValue'],
  setup(props, { emit, attrs }) {
    return () =>
      h('input', {
        'data-ui': 'input',
        'data-size': props.size && props.size !== 'md' ? props.size : undefined,
        'aria-invalid': props.error ? 'true' : undefined,
        value: props.modelValue,
        onInput: (e) => emit('update:modelValue', e.target.value),
        ...attrs,
      });
  },
});

export const Card = makePrimitive('NnuiCard', 'div', 'card');
export const CardHeader = makePart('NnuiCardHeader', 'div', 'card-header');
export const CardTitle = makePart('NnuiCardTitle', 'h3', 'card-title');
export const CardDescription = makePart('NnuiCardDescription', 'p', 'card-description');
export const CardContent = makePart('NnuiCardContent', 'div', 'card-content');
export const CardFooter = makePart('NnuiCardFooter', 'div', 'card-footer');

export const Alert = makePrimitive('NnuiAlert', 'div', 'alert', { variant: 'data-variant' });
export const AlertTitle = makePart('NnuiAlertTitle', 'h4', 'alert-title');
export const AlertDescription = makePart('NnuiAlertDescription', 'div', 'alert-description');

export const Progress = defineComponent({
  name: 'NnuiProgress',
  props: { value: { type: Number, default: 0 }, max: { type: Number, default: 100 } },
  setup(props, { attrs }) {
    return () => {
      const pct = Math.min(100, Math.max(0, (props.value / props.max) * 100));
      return h(
        'div',
        { role: 'progressbar', 'aria-valuenow': props.value, 'aria-valuemin': 0, 'aria-valuemax': props.max, 'data-ui': 'progress', ...attrs },
        [h('div', { 'data-part': 'progress-bar', style: { width: `${pct}%` } })]
      );
    };
  },
});

export const Stack = makePrimitive('NnuiStack', 'div', 'stack', {
  direction: 'data-direction',
  gap: 'data-gap',
  align: 'data-align',
  justify: 'data-justify',
});

export const Grid = makePrimitive('NnuiGrid', 'div', 'grid', {
  cols: 'data-cols',
  gap: 'data-gap',
});

export const Container = makePrimitive('NnuiContainer', 'div', 'container', {
  size: 'data-size',
});

export const Spinner = makePrimitive('NnuiSpinner', 'div', 'spinner', { size: 'data-size' });
export const Separator = makePrimitive('NnuiSeparator', 'div', 'separator', { orientation: 'data-orientation' });
export const Skeleton = makePrimitive('NnuiSkeleton', 'div', 'skeleton');
