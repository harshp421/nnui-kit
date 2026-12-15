import type React from 'react';
import type { PartComponent } from './react';

export declare function createReactComponent<E extends HTMLElement = HTMLElement, P = Record<string, any>>(
  tagName: string,
  displayName: string,
  eventMap?: Record<string, string>
): React.ForwardRefExoticComponent<
  Omit<React.HTMLAttributes<E>, keyof P> &
    P & {
      ref?: React.Ref<E>;
      children?: React.ReactNode;
      [key: `data-${string}`]: unknown;
    }
>;

export declare function createPart<E extends HTMLElement = HTMLElement>(
  part: string,
  defaultTag?: string,
  displayName?: string
): PartComponent<E>;
