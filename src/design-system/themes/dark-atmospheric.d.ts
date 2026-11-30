export declare const darkAtmosphericTheme: {
  readonly name: string;
  readonly colors: Record<string, string>;
  readonly typography: Record<string, unknown>;
  readonly spacing: Record<string, string>;
  readonly dimensions: Record<string, unknown>;
  readonly effects: Record<string, unknown>;
};

export declare function toCssVariables(
  theme?: typeof darkAtmosphericTheme
): Record<string, string>;

export declare function applyTheme(
  target?: HTMLElement | null,
  theme?: typeof darkAtmosphericTheme
): void;
