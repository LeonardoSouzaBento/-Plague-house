import { colors } from '../tokens/colors.js';
import { dimensions } from '../tokens/dimensions.js';
import { effects } from '../tokens/effects.js';
import { spacing } from '../tokens/spacing.js';
import { typography } from '../tokens/typography.js';

export const darkAtmosphericTheme = Object.freeze({
  name: 'dark-atmospheric',
  colors,
  typography,
  spacing,
  dimensions,
  effects,
});

export function toCssVariables(theme = darkAtmosphericTheme) {
  return {
    '--ds-color-deep-black': theme.colors.deepBlack,
    '--ds-color-charcoal': theme.colors.charcoal,
    '--ds-color-surface': theme.colors.surface,
    '--ds-color-secondary-gray': theme.colors.secondaryGray,
    '--ds-color-text-primary': theme.colors.textPrimary,
    '--ds-color-text-secondary': theme.colors.textSecondary,
    '--ds-color-amber': theme.colors.amber,
    '--ds-color-amber-soft': theme.colors.amberSoft,
    '--ds-color-amber-muted': theme.colors.amberMuted,
    '--ds-color-green': theme.colors.green,
    '--ds-color-green-soft': theme.colors.greenSoft,
    '--ds-color-danger': theme.colors.danger,
    '--ds-color-danger-hover': theme.colors.dangerHover,
    '--ds-color-danger-soft': theme.colors.dangerSoft,
    '--ds-color-scrim': theme.colors.scrim,
    '--ds-color-panel-translucent': theme.colors.panelTranslucent,
    '--ds-color-hud-translucent': theme.colors.hudTranslucent,
    '--ds-color-subtle-highlight': theme.colors.subtleHighlight,
    '--ds-color-subtle-divider': theme.colors.subtleDivider,

    '--ds-font-sans': theme.typography.fontFamilies.sans,
    '--ds-font-serif': theme.typography.fontFamilies.serif,
    '--ds-font-mono': theme.typography.fontFamilies.mono,
    '--ds-text-xs': theme.typography.fontSizes.xs,
    '--ds-text-sm': theme.typography.fontSizes.sm,
    '--ds-text-md': theme.typography.fontSizes.md,
    '--ds-text-lg': theme.typography.fontSizes.lg,
    '--ds-text-xl': theme.typography.fontSizes.xl,
    '--ds-text-xxl': theme.typography.fontSizes.xxl,
    '--ds-text-display': theme.typography.fontSizes.display,
    '--ds-weight-regular': theme.typography.fontWeights.regular,
    '--ds-weight-medium': theme.typography.fontWeights.medium,
    '--ds-weight-semibold': theme.typography.fontWeights.semibold,
    '--ds-weight-bold': theme.typography.fontWeights.bold,
    '--ds-leading-tight': theme.typography.lineHeights.tight,
    '--ds-leading-normal': theme.typography.lineHeights.normal,
    '--ds-leading-relaxed': theme.typography.lineHeights.relaxed,
    '--ds-tracking-tight': theme.typography.letterSpacing.tight,
    '--ds-tracking-normal': theme.typography.letterSpacing.normal,
    '--ds-tracking-wide': theme.typography.letterSpacing.wide,
    '--ds-tracking-wider': theme.typography.letterSpacing.wider,

    '--ds-space-xxs': theme.spacing.xxs,
    '--ds-space-xs': theme.spacing.xs,
    '--ds-space-sm': theme.spacing.sm,
    '--ds-space-md': theme.spacing.md,
    '--ds-space-lg': theme.spacing.lg,
    '--ds-space-xl': theme.spacing.xl,
    '--ds-space-xxl': theme.spacing.xxl,

    '--ds-height-sm': theme.dimensions.controlHeights.sm,
    '--ds-height-md': theme.dimensions.controlHeights.md,
    '--ds-height-lg': theme.dimensions.controlHeights.lg,
    '--ds-mobile-action-size': theme.dimensions.mobileActionSize,
    '--ds-touch-hit-expand': theme.dimensions.touchHitExpand,
    '--ds-radius-none': theme.dimensions.radii.none,
    '--ds-radius-xs': theme.dimensions.radii.xs,
    '--ds-radius-sm': theme.dimensions.radii.sm,
    '--ds-radius-md': theme.dimensions.radii.md,
    '--ds-radius-lg': theme.dimensions.radii.lg,
    '--ds-radius-round': theme.dimensions.radii.round,

    '--ds-z-canvas': String(theme.dimensions.zIndex.canvas),
    '--ds-z-hud': String(theme.dimensions.zIndex.hud),
    '--ds-z-controls': String(theme.dimensions.zIndex.controls),
    '--ds-z-panel': String(theme.dimensions.zIndex.panel),
    '--ds-z-dropdown': String(theme.dimensions.zIndex.dropdown),
    '--ds-z-modal': String(theme.dimensions.zIndex.modal),
    '--ds-z-toast': String(theme.dimensions.zIndex.toast),
    '--ds-z-tooltip': String(theme.dimensions.zIndex.tooltip),
    '--ds-z-loading': String(theme.dimensions.zIndex.loading),

    '--ds-opacity-disabled': theme.effects.opacity.disabled,
    '--ds-opacity-muted': theme.effects.opacity.muted,
    '--ds-opacity-hover': theme.effects.opacity.hover,
    '--ds-transition-fast': theme.effects.transitions.fast,
    '--ds-transition-normal': theme.effects.transitions.normal,
    '--ds-transition-slow': theme.effects.transitions.slow,
  };
}

export function applyTheme(
  target = typeof document !== 'undefined' ? document.documentElement : null,
  theme = darkAtmosphericTheme
) {
  if (!target) return;
  const vars = toCssVariables(theme);
  for (const [key, value] of Object.entries(vars)) {
    target.style.setProperty(key, value);
  }
  target.dataset.dsTheme = theme.name;
}
