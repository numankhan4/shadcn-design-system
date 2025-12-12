/**
 * @file index.ts
 * @description Color picker component exports
 */

// ============================================================================
// Pro implementation (Original)
// ============================================================================
export {
  ColorPicker as ProColorPicker,
  type ColorPickerProps as ProColorPickerProps,
  ColorPickerSelection as ProColorPickerSelection,
  type ColorPickerSelectionProps as ProColorPickerSelectionProps,
  ColorPickerHue as ProColorPickerHue,
  type ColorPickerHueProps as ProColorPickerHueProps,
  ColorPickerAlpha as ProColorPickerAlpha,
  type ColorPickerAlphaProps as ProColorPickerAlphaProps,
  ColorPickerEyeDropper as ProColorPickerEyeDropper,
  type ColorPickerEyeDropperProps as ProColorPickerEyeDropperProps,
  ColorPickerOutput as ProColorPickerOutput,
  type ColorPickerOutputProps as ProColorPickerOutputProps,
  ColorPickerFormat as ProColorPickerFormat,
  type ColorPickerFormatProps as ProColorPickerFormatProps,
  useColorPicker as useProColorPicker,
} from "./colorPicker-pro";

// ============================================================================
// New modular implementation (Recommended)
// ============================================================================
export {
  ColorPickerBeta,
  ColorPickerRoot,
  ColorPickerForSmall,
  ColorPickerPopover,
  ColorArea,
  ColorSlider,
  type ColorPickerProps,
  type ColorPickerRootProps,
  type ColorAreaProps,
  type ColorSliderProps,
  type ColorPickerPopoverProps,
  ColorPickerBeta as ColorPicker, // Backward compatibility alias
} from "./color-picker-pro";

// ============================================================================
// Utilities
// ============================================================================
export * from "./color-picker-field-pro";
export * from "./color-utils-pro";