import React, { forwardRef, useEffect, useRef, useImperativeHandle } from 'react';
export { createPart } from './tier0.js';

/**
 * Lightweight React custom-element bridge with zero dependency on the full Tier 2 barrel.
 */
export function createReactComponent(tagName, displayName, eventMap = {}) {
  const Component = forwardRef(function (props, forwardedRef) {
    const internalRef = useRef(null);
    useImperativeHandle(forwardedRef, () => internalRef.current);

    const { children, className, style, ...restProps } = props;

    const domProps = {};
    const eventHandlers = {};

    Object.entries(restProps).forEach(([key, val]) => {
      if (key.startsWith('on') && typeof val === 'function') {
        const standardEvent = eventMap[key] || key.slice(2).toLowerCase();
        eventHandlers[standardEvent] = { handler: val, scoped: Boolean(eventMap[key]) };
      } else {
        domProps[key] = val;
      }
    });

    const handlersRef = useRef(eventHandlers);
    handlersRef.current = eventHandlers;
    const eventKeys = Object.keys(eventHandlers).sort().join(',');

    useEffect(() => {
      const node = internalRef.current;
      if (!node || !eventKeys) return;

      const names = eventKeys.split(',');
      const cleanups = names.map((eventName) => {
        const listener = (event) => {
          const entry = handlersRef.current[eventName];
          if (!entry) return;
          if (entry.scoped && event.target !== node) return;
          entry.handler(event);
        };
        node.addEventListener(eventName, listener);
        return () => node.removeEventListener(eventName, listener);
      });

      return () => {
        cleanups.forEach((fn) => fn());
      };
    }, [eventKeys]);

    return React.createElement(
      tagName,
      {
        ref: internalRef,
        ...(className ? { class: className, className } : {}),
        style,
        ...domProps,
      },
      children
    );
  });

  Component.displayName = displayName;
  return Component;
}
