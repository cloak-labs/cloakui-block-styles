import type { Breakpoint, ResponsiveValue, StandardBreakpoint, StyleDiagnostic, StyleInput, StyleModule, StyleOutput, StyleProperty, StyleScalar, StyleValue } from "./types.js";
export * from "./types.js";
export { defaultPropertyTokens, spacingPropertyGroups } from "./tokens.js";
export { defaultStyleProperties, isSafeStyleValue } from "./properties.js";
/** Mirrors @cloakui/responsive's mobile-first breakpoint names and Tailwind modifiers. */
export declare const defaultBreakpoints: Breakpoint<StandardBreakpoint>[];
/** Adapts the same scalar-or-breakpoint-object shape as @cloakui/responsive. */
export declare function fromResponsive<T extends StyleScalar, K extends string = StandardBreakpoint>(value: ResponsiveValue<T, K>): StyleValue<K>;
/** Merge per property and state. null removes the property; undefined leaves it alone. */
export declare function mergeStyleInputs<K extends string>(...inputs: (StyleInput<K> | undefined)[]): StyleInput<K>;
export declare function createBlockStyleEngine<K extends string = StandardBreakpoint>(options?: {
    breakpoints?: readonly Breakpoint<K>[];
    properties?: Record<string, StyleProperty>;
    modules?: readonly StyleModule<K>[];
    defaults?: StyleInput<K>;
    /** Prefix used for generated classes and custom properties (default: cms). */
    prefix?: string;
    resolve?: (styles: StyleInput<K>, context: unknown) => StyleInput<K>;
    /** Values guaranteed by the consumer's CSS for this context, without an engine rule. */
    cssDefaults?: Record<string, StyleScalar> | ((context: unknown) => Record<string, StyleScalar>);
    /** Use class specificity when integrating with existing unlayered utilities. */
    specificity?: "low" | "class" | "strong";
    /** Wrap emitted rules in a CSS @layer (recommended with Tailwind CSS v4). */
    layer?: string;
    /** Disallow external http(s) url() references in style values when set to false. */
    allowExternalUrls?: boolean;
    /** Disallow combining properties that belong to different component slots. */
    canCombine?: (properties: readonly string[], context: unknown) => boolean;
}): {
    render: (input: StyleInput<K>, context?: unknown) => StyleOutput;
    resolve: (input: StyleInput<K>, context?: unknown) => StyleOutput;
    /** Static, value-free capability rules for stylesheet build tools. */
    catalog(): StyleOutput;
};
export declare const createStyleEngine: typeof createBlockStyleEngine;
/** Combine outputs from every rendered block, deduplicating capability rules. */
export declare function compileBlockStyleRules(outputs: readonly Pick<StyleOutput, "rules">[]): string;
export declare const compileStyleRules: typeof compileBlockStyleRules;
/** Collect one view's resolved styles. The caller decides where to attach or publish the CSS. */
export declare function createStyleCollector<Node, Output extends StyleOutput<string>>(resolve: (node: Node) => Output): {
    forNode(node: Node): Output;
    stylesheet: () => string;
    diagnostics: () => StyleDiagnostic<string>[];
};
//# sourceMappingURL=index.d.ts.map