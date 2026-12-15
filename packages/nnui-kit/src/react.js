/**
 * NNUI-KIT React 18 & React 19 Wrapper
 * 
 * Provides first-class React components wrapping NNUI Light-DOM Custom Elements.
 * Features:
 * - Direct ref forwarding with access to full component DOM APIs (e.g. ref.current.setColumns)
 * - Automatic custom event bridge (onSelectionChange, onChange, onSort, onOpen, onClose)
 * - Zero Shadow DOM, V-DOM safe, 100% accessible
 * - SSR safe: no-ops on server, registers seamlessly during client hydration
 */

import React, { forwardRef, useEffect, useRef, useImperativeHandle } from 'react';
import { register, toast } from './index.js';

// Auto-register elements in client environment during hydration
if (typeof window !== 'undefined' && typeof window.customElements !== 'undefined') {
  register(['nnui', 'ui']);
}

/**
 * Generic factory to create React wrapper components for any custom element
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

/**
 * Generic factory to create declarative subcomponent parts (e.g. Tabs.List, Dialog.Trigger)
 */
import { createPart } from "./tier0.js";
export { createPart };

// React Wrapped Components
export const Tabs = createReactComponent('ui-tabs', 'Tabs', { onChange: 'change' });
Tabs.Root = Tabs;
Tabs.List = createPart('tablist', 'div', 'Tabs.List');
Tabs.Tab = createPart('tab', 'button', 'Tabs.Tab');
Tabs.Trigger = Tabs.Tab;
Tabs.Panel = createPart('tabpanel', 'div', 'Tabs.Panel');
Tabs.Content = Tabs.Panel;

export const Combobox = createReactComponent('ui-combobox', 'Combobox', { onChange: 'change' });
Combobox.Root = Combobox;
Combobox.Input = createPart('input', 'input', 'Combobox.Input');
Combobox.List = createPart('listbox', 'ul', 'Combobox.List');
Combobox.Item = createPart('option', 'li', 'Combobox.Item');
Combobox.Option = Combobox.Item;

export const Dialog = createReactComponent('ui-dialog', 'Dialog', { onOpen: 'open', onClose: 'close' });
Dialog.Root = Dialog;
Dialog.Trigger = createPart('trigger', 'button', 'Dialog.Trigger');
Dialog.Content = forwardRef(function DialogContent({ as: Tag = 'dialog', className, children, ...props }, ref) {
  return React.createElement(Tag, { ref, 'data-ui': 'dialog', className, ...props }, children);
});
Dialog.Content.displayName = 'Dialog.Content';
Dialog.Close = createPart('dialog-close', 'button', 'Dialog.Close');
Dialog.Header = createPart('header', 'div', 'Dialog.Header');
Dialog.Footer = createPart('footer', 'div', 'Dialog.Footer');
Dialog.Title = createPart('title', 'h2', 'Dialog.Title');
Dialog.Description = createPart('description', 'p', 'Dialog.Description');

export const Select = createReactComponent('ui-select', 'Select', { onChange: 'change', onInput: 'input' });
Select.Root = Select;
Select.Trigger = createPart('trigger', 'button', 'Select.Trigger');
Select.Value = createPart('value', 'span', 'Select.Value');
Select.List = createPart('listbox', 'ul', 'Select.List');
Select.Content = Select.List;
Select.Item = createPart('option', 'li', 'Select.Item');
Select.Option = Select.Item;

export const Accordion = createReactComponent('ui-accordion', 'Accordion', { onChange: 'change' });
Accordion.Root = Accordion;
Accordion.Item = createPart('item', 'div', 'Accordion.Item');
Accordion.Trigger = createPart('trigger', 'button', 'Accordion.Trigger');
Accordion.Header = Accordion.Trigger;
Accordion.Content = createPart('content', 'div', 'Accordion.Content');
Accordion.Panel = Accordion.Content;

export const Popover = createReactComponent('ui-popover', 'Popover', { onToggle: 'toggle' });
Popover.Root = Popover;
Popover.Trigger = createPart('trigger', 'button', 'Popover.Trigger');
Popover.Content = createPart('popover', 'div', 'Popover.Content');
Popover.Close = createPart('close', 'button', 'Popover.Close');

export const Tooltip = createReactComponent('ui-tooltip', 'Tooltip');
Tooltip.Root = Tooltip;
Tooltip.Trigger = createPart('trigger', 'span', 'Tooltip.Trigger');
Tooltip.Content = createPart('content', 'div', 'Tooltip.Content');

export const Command = createReactComponent('ui-command', 'Command', { onChange: 'change', onSelect: 'select', onOpen: 'open', onClose: 'close' });
Command.Root = Command;
Command.Input = createPart('input', 'input', 'Command.Input');
Command.List = createPart('list', 'ul', 'Command.List');
Command.Group = createPart('group', 'div', 'Command.Group');
Command.Item = createPart('item', 'li', 'Command.Item');

export const Sheet = createReactComponent('ui-sheet', 'Sheet', { onOpen: 'open', onClose: 'close' });
Sheet.Root = Sheet;
Sheet.Trigger = createPart('trigger', 'button', 'Sheet.Trigger');
Sheet.Content = createPart('dialog', 'dialog', 'Sheet.Content');
Sheet.Header = createPart('header', 'div', 'Sheet.Header');
Sheet.Title = createPart('title', 'h3', 'Sheet.Title');
Sheet.Footer = createPart('footer', 'div', 'Sheet.Footer');
Sheet.Close = createPart('close', 'button', 'Sheet.Close');

export const Slider = createReactComponent('ui-slider', 'Slider', { onChange: 'change', onInput: 'input' });
Slider.Root = Slider;
Slider.Track = createPart('track', 'div', 'Slider.Track');
Slider.Range = createPart('range', 'div', 'Slider.Range');
Slider.Thumb = createPart('thumb', 'div', 'Slider.Thumb');
Slider.Value = createPart('value', 'span', 'Slider.Value');

export const Dropdown = createReactComponent('ui-dropdown', 'Dropdown', { onSelect: 'select', onOpen: 'open', onClose: 'close' });
Dropdown.Root = Dropdown;
Dropdown.Trigger = createPart('trigger', 'button', 'Dropdown.Trigger');
Dropdown.Menu = createPart('menu', 'ul', 'Dropdown.Menu');
Dropdown.Content = Dropdown.Menu;
Dropdown.Item = createPart('item', 'li', 'Dropdown.Item');

export const Toaster = createReactComponent('ui-toaster', 'Toaster');
export const DataTable = createReactComponent('ui-data-table', 'DataTable');
export const Calendar = createReactComponent('ui-calendar', 'Calendar', { onChange: 'change' });
export const DatePicker = createReactComponent('ui-date-picker', 'DatePicker', { onChange: 'change' });
DatePicker.Root = DatePicker;
DatePicker.Trigger = createPart('trigger', 'button', 'DatePicker.Trigger');

export const DataGrid = createReactComponent('ui-data-grid', 'DataGrid', {
  onSelectionChange: 'selection-change',
  onSort: 'sort',
  onStreamUpdate: 'stream-update',
});
DataGrid.Root = DataGrid;
DataGrid.Viewport = createPart('viewport', 'div', 'DataGrid.Viewport');
DataGrid.Runway = createPart('runway', 'div', 'DataGrid.Runway');
DataGrid.Table = createPart('grid-table', 'table', 'DataGrid.Table');
DataGrid.VirtualBody = createPart('virtual-tbody', 'tbody', 'DataGrid.VirtualBody');

export const DateRangePicker = createReactComponent('ui-date-range-picker', 'DateRangePicker', { onChange: 'change' });
DateRangePicker.Root = DateRangePicker;
DateRangePicker.Trigger = createPart('trigger', 'button', 'DateRangePicker.Trigger');

export const TagsInput = createReactComponent('ui-tags-input', 'TagsInput', { onChange: 'change' });
TagsInput.Root = TagsInput;
TagsInput.Input = createPart('input', 'input', 'TagsInput.Input');
TagsInput.Tag = createPart('tag', 'span', 'TagsInput.Tag');

export const SegmentedControl = createReactComponent('ui-segmented-control', 'SegmentedControl', { onChange: 'change' });
SegmentedControl.Root = SegmentedControl;
SegmentedControl.Segment = createPart('segment', 'button', 'SegmentedControl.Segment');
SegmentedControl.Item = SegmentedControl.Segment;
SegmentedControl.Indicator = createPart('indicator', 'div', 'SegmentedControl.Indicator');

export const OtpInput = createReactComponent('ui-otp-input', 'OtpInput', { onChange: 'change', onInput: 'input' });
OtpInput.Root = OtpInput;
OtpInput.Slot = createPart('slot', 'input', 'OtpInput.Slot');

export const Stepper = createReactComponent('ui-stepper', 'Stepper', { onChange: 'change' });
Stepper.Root = Stepper;
Stepper.Step = createPart('step', 'button', 'Stepper.Step');
Stepper.Content = createPart('step-content', 'div', 'Stepper.Content');
Stepper.Panel = Stepper.Content;

export const Resizable = createReactComponent('ui-resizable', 'Resizable', { onResize: 'resize' });
Resizable.Root = Resizable;
Resizable.Panel = createPart('panel', 'div', 'Resizable.Panel');
Resizable.Handle = createPart('handle', 'div', 'Resizable.Handle');

export const FileUpload = createReactComponent('ui-file-upload', 'FileUpload', { onChange: 'change' });
FileUpload.Root = FileUpload;
FileUpload.Dropzone = createPart('dropzone', 'div', 'FileUpload.Dropzone');

export const ContextMenu = createReactComponent('ui-context-menu', 'ContextMenu', { onSelect: 'select', onOpen: 'open', onClose: 'close' });
ContextMenu.Root = ContextMenu;
ContextMenu.Trigger = createPart('trigger', 'div', 'ContextMenu.Trigger');
ContextMenu.Menu = createPart('menu', 'ul', 'ContextMenu.Menu');
ContextMenu.Item = createPart('item', 'li', 'ContextMenu.Item');

export const NavigationMenu = createReactComponent('ui-navigation-menu', 'NavigationMenu', { onOpen: 'open', onClose: 'close' });
NavigationMenu.Root = NavigationMenu;
NavigationMenu.Item = createPart('item', 'div', 'NavigationMenu.Item');
NavigationMenu.Trigger = createPart('trigger', 'button', 'NavigationMenu.Trigger');
NavigationMenu.Content = createPart('content', 'div', 'NavigationMenu.Content');

export const TreeView = createReactComponent('ui-tree-view', 'TreeView', { onSelect: 'select', onToggle: 'toggle' });
TreeView.Root = TreeView;
TreeView.Item = createPart('item', 'li', 'TreeView.Item');

export const AiPromptBox = createReactComponent('ui-ai-prompt-box', 'AiPromptBox', {
  onSubmit: 'submit',
  onStop: 'stop',
  onInput: 'input',
  onFilePaste: 'filepaste',
  onFileDrop: 'filedrop',
  onFileAttach: 'fileattach',
});
export const ColorPicker = createReactComponent('ui-color-picker', 'ColorPicker', { onChange: 'change', onInput: 'input', onOpen: 'open', onClose: 'close' });
ColorPicker.Root = ColorPicker;
ColorPicker.Swatch = createPart('swatch', 'button', 'ColorPicker.Swatch');
ColorPicker.Input = createPart('input', 'input', 'ColorPicker.Input');

export const Sparkline = createReactComponent('ui-sparkline', 'Sparkline', { onHoverPoint: 'hoverpoint' });

export const Dock = createReactComponent('ui-dock', 'Dock', { onSelect: 'select' });
Dock.Root = Dock;
Dock.Item = createPart('item', 'button', 'Dock.Item');

export const Timeline = createReactComponent('ui-timeline', 'Timeline', { onStepClick: 'stepclick' });
Timeline.Root = Timeline;
Timeline.Item = createPart('item', 'div', 'Timeline.Item');
Timeline.Marker = createPart('marker', 'span', 'Timeline.Marker');
Timeline.Connector = createPart('connector', 'span', 'Timeline.Connector');
Timeline.Content = createPart('content', 'div', 'Timeline.Content');
Timeline.Title = createPart('title', 'h5', 'Timeline.Title');
Timeline.Description = createPart('description', 'p', 'Timeline.Description');
Timeline.Time = createPart('time', 'span', 'Timeline.Time');

export const AiReasoning = createReactComponent('ui-ai-reasoning', 'AiReasoning', {
  onToggle: 'toggle',
  onCopy: 'copy',
  onStatusChange: 'statuschange',
});
AiReasoning.Root = AiReasoning;
AiReasoning.Header = createPart('header', 'div', 'AiReasoning.Header');
AiReasoning.Beacon = createPart('beacon', 'span', 'AiReasoning.Beacon');
AiReasoning.Summary = createPart('summary', 'span', 'AiReasoning.Summary');
AiReasoning.Actions = createPart('actions', 'div', 'AiReasoning.Actions');
AiReasoning.Copy = createPart('copy', 'button', 'AiReasoning.Copy');
AiReasoning.Toggle = createPart('toggle', 'button', 'AiReasoning.Toggle');
AiReasoning.Stream = createPart('stream', 'div', 'AiReasoning.Stream');

export const AiToolCall = createReactComponent('ui-ai-tool-call', 'AiToolCall', {
  onToggle: 'toggle',
  onRetry: 'retry',
  onCopy: 'copy',
});
AiToolCall.Root = AiToolCall;
AiToolCall.Header = createPart('header', 'div', 'AiToolCall.Header');
AiToolCall.Info = createPart('info', 'div', 'AiToolCall.Info');
AiToolCall.Name = createPart('name', 'span', 'AiToolCall.Name');
AiToolCall.StatusBadge = createPart('status-badge', 'span', 'AiToolCall.StatusBadge');
AiToolCall.Latency = createPart('latency', 'span', 'AiToolCall.Latency');
AiToolCall.Actions = createPart('actions', 'div', 'AiToolCall.Actions');
AiToolCall.Retry = createPart('retry', 'button', 'AiToolCall.Retry');
AiToolCall.Copy = createPart('copy', 'button', 'AiToolCall.Copy');
AiToolCall.Inspector = createPart('inspector', 'div', 'AiToolCall.Inspector');
AiToolCall.Args = createPart('args', 'div', 'AiToolCall.Args');
AiToolCall.Output = createPart('output', 'div', 'AiToolCall.Output');

export const AiApproval = createReactComponent('ui-ai-approval', 'AiApproval', {
  onApprove: 'approve',
  onReject: 'reject',
});
AiApproval.Root = AiApproval;
AiApproval.Header = createPart('header', 'div', 'AiApproval.Header');
AiApproval.Title = createPart('title', 'h5', 'AiApproval.Title');
AiApproval.SeverityBadge = createPart('severity-badge', 'span', 'AiApproval.SeverityBadge');
AiApproval.Payload = createPart('payload', 'div', 'AiApproval.Payload');
AiApproval.Actions = createPart('actions', 'div', 'AiApproval.Actions');
AiApproval.Approve = createPart('approve', 'button', 'AiApproval.Approve');
AiApproval.Reject = createPart('reject', 'button', 'AiApproval.Reject');
AiApproval.AuditBadge = createPart('audit-badge', 'div', 'AiApproval.AuditBadge');

export * from "./tier0.js";
export { toast, register };
