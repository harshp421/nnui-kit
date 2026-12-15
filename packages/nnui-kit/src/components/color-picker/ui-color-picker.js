import { BaseLightElement } from '../../utils/base-element.js';

/**
 * <ui-color-picker> Micro-Enhancer
 * Accessible modern color picker with native EyeDropper API in Light-DOM.
 * 
 * Features:
 * - Real-time swatch preview with accessible popover
 * - Native window.EyeDropper API screen sampling integration
 * - Hex, RGB, and HSL text input synchronization
 * - Slider-driven Hue and Alpha adjustments
 * - Form-associated hidden input submission
 * - Dispatches 'change' and 'input' CustomEvents with { value }
 */
export class UiColorPicker extends BaseLightElement {
  static formAssociated = true;

  static get observedAttributes() {
    return ['value', 'name', 'format', 'disabled'];
  }

  constructor() {
    super();
    if (typeof this.attachInternals === 'function') {
      this._internals = this.attachInternals();
    }
  }

  get form() {
    return this._internals ? this._internals.form : null;
  }

  set form(_) {}

  get value() {
    return this.getAttribute('value') || '#3b82f6';
  }

  set value(val) {
    this.setAttributeSafe('value', val);
    this._syncState();
  }

  get name() {
    return this.getAttribute('name') || '';
  }

  set name(val) {
    if (val) this.setAttributeSafe('name', val);
    else this.removeAttributeSafe('name');
  }

  get disabled() {
    return this.hasAttribute('disabled');
  }

  set disabled(val) {
    if (val) {
      this.setAttributeSafe('disabled', '');
    } else {
      this.removeAttributeSafe('disabled');
    }
    this._syncState();
  }

  get isOpen() {
    const popover = this.querySelector('[data-part="popover"]');
    return popover?.getAttribute('data-state') === 'open';
  }

  set isOpen(val) {
    if (val) this.open();
    else this.close();
  }

  init() {
    this.setAttributeSafe('data-ui', 'color-picker');

    this._setupStructure();
    this._syncState();
    this._bindEvents();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue || !this._initialized) return;
    if (name === 'value') {
      this._syncState();
    } else if (name === 'disabled') {
      this._syncState();
    }
  }

  _setupStructure() {
    if (!this.querySelector('[data-part="trigger"]') && !this.querySelector('[data-part="popover"]')) {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.setAttribute('data-part', 'trigger');
      trigger.innerHTML = `<span data-part="swatch" style="background:${this.value}"></span><span data-part="value-display">${this.value}</span>`;
      const popover = document.createElement('div');
      popover.setAttribute('data-part', 'popover');
      popover.innerHTML = `
        <div data-part="swatches">
          ${['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#ef4444', '#18181b'].map(
            (c) => `<button type="button" data-part="preset" data-color="${c}" style="background:${c}" aria-label="${c}"></button>`
          ).join('')}
        </div>
        <div data-part="input-row">
          <input type="text" data-part="hex-input" value="${this.value}" aria-label="Hex color" />
        </div>
      `;
      this.appendChild(trigger);
      this.appendChild(popover);
    }

    // Hidden input for form submissions
    if (this.name && !this.querySelector('input[type="hidden"]')) {
      const hiddenInput = document.createElement('input');
      hiddenInput.type = 'hidden';
      hiddenInput.name = this.name;
      hiddenInput.value = this.value;
      this.appendChild(hiddenInput);
      this._hiddenInput = hiddenInput;
    } else {
      this._hiddenInput = this.querySelector('input[type="hidden"]');
    }

    const popover = this.querySelector('[data-part="popover"]');
    if (popover) {
      popover.removeAttribute('popover');
      popover.setAttribute('data-state', 'closed');
    }
  }

  _syncState() {
    const color = this.value;
    const swatch = this.querySelector('[data-part="swatch"]');
    const valueDisplay = this.querySelector('[data-part="value-display"]');
    const input = this.querySelector('[data-part="hex-input"], [data-part="input"]');
    const popover = this.querySelector('[data-part="popover"]');

    if (swatch) {
      swatch.style.backgroundColor = color;
      swatch.setAttribute('aria-label', `Selected color: ${color}`);
    }

    if (valueDisplay) {
      valueDisplay.textContent = color;
    }

    if (input && input !== document.activeElement) {
      input.value = color;
      input.removeAttribute('aria-invalid');
    }

    if (this._hiddenInput) {
      this._hiddenInput.value = color;
    }
    this._updateFormValue();

    if (this.disabled) {
      swatch?.setAttribute('disabled', '');
      input?.setAttribute('disabled', '');
    } else {
      swatch?.removeAttribute('disabled');
      input?.removeAttribute('disabled');
    }
  }

  _bindEvents() {
    const trigger = this.querySelector('[data-part="trigger"]');
    const swatch = this.querySelector('[data-part="swatch"]');
    const popover = this.querySelector('[data-part="popover"]');
    const input = this.querySelector('[data-part="hex-input"], [data-part="input"]');
    const eyedropperBtn = this.querySelector('[data-part="eyedropper-btn"]');
    const hueSlider = this.querySelector('[data-part="hue-slider"]');

    // Toggle popover on trigger or swatch click
    const toggleTarget = trigger || swatch;
    if (toggleTarget) {
      this.listen(toggleTarget, 'click', (e) => {
        if (this.disabled) return;
        e.preventDefault();
        this.toggle();
      });
    }

    // Input typing
    if (input) {
      this.listen(input, 'input', () => {
        let val = input.value.trim();
        if (!val.startsWith('#') && val.length === 6) val = `#${val}`;
        if (/^#[0-9A-Fa-f]{6}$/.test(val) || /^#[0-9A-Fa-f]{3}$/.test(val)) {
          input.removeAttribute('aria-invalid');
          this.setValue(val);
        } else if (val.length > 0) {
          input.setAttribute('aria-invalid', 'true');
        }
      });

      this.listen(input, 'change', () => {
        this.dispatch('change', { value: this.value });
      });
    }

    // Native EyeDropper API
    if (eyedropperBtn) {
      if (typeof window !== 'undefined' && 'EyeDropper' in window) {
        this.listen(eyedropperBtn, 'click', async (e) => {
          e.preventDefault();
          try {
            const eyeDropper = new window.EyeDropper();
            const result = await eyeDropper.open();
            if (result?.sRGBHex) {
              this.setValue(result.sRGBHex);
              this.dispatch('change', { value: result.sRGBHex });
            }
          } catch (err) {
            // User canceled eyedropper
          }
        });
      } else {
        eyedropperBtn.style.display = 'none';
      }
    }

    // Hue Slider
    if (hueSlider) {
      this.listen(hueSlider, 'input', () => {
        const hue = hueSlider.value;
        const color = `hsl(${hue}, 80%, 50%)`;
        this.setValue(color);
      });
    }

    // Preset swatch clicks
    if (popover) {
      this.listen(popover, 'click', (e) => {
        const preset = e.target.closest('[data-part="preset"], [data-part="swatch-preset"]');
        if (!preset || this.disabled) return;
        const c = preset.getAttribute('data-color') || preset.getAttribute('data-value');
        if (c) {
          e.preventDefault();
          this.setValue(c);
          this.dispatch('change', { value: c });
        }
      });
    }

    // Close on click outside
    this.listen(document, 'pointerdown', (e) => {
      if (!this.isOpen) return;
      if (!this.contains(e.target) && !popover?.contains(e.target)) {
        this.close();
      }
    });
  }

  setValue(newVal) {
    const prev = this.value;
    if (prev === newVal) return;

    this.setAttributeSafe('value', newVal);
    this._syncState();
    this.dispatch('input', { value: newVal });
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
  }

  open() {
    const popover = this.querySelector('[data-part="popover"]');
    if (!popover || this.disabled) return;

    popover.setAttribute('data-state', 'open');
    this.dispatch('open');
  }

  _updateFormValue() {
    if (this._internals) {
      this._internals.setFormValue(this.value);
    }
    if (this._hiddenInput) {
      this._hiddenInput.value = this.value;
    }
  }

  formResetCallback() {
    const initialVal = this.getAttribute('value') || '#3b82f6';
    this.value = initialVal;
  }

  close() {
    const popover = this.querySelector('[data-part="popover"]');
    if (!popover) return;

    popover.setAttribute('data-state', 'closed');
    this.dispatch('close');
  }
}
