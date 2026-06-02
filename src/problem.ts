import { ScopedElementsMixin as LitScopedElementMixin } from "@open-wc/scoped-elements/lit-element.js"
import { ScopedElementsMixin as HtmlScopedElementMixin } from "@open-wc/scoped-elements/html-element.js"
import { LitElement } from "lit"

// Can't be express in the output `.d.ts` file because the type is not exported by the module
// The resulting type would be something like:
//   declare const LteSampleWrapper_base: typeof LitElement & import("@open-wc/dedupe-mixin").Constructor<import("@open-wc/scoped-elements/types.js").ScopedElementsHost> & import("@open-wc/scoped-elements/types.js").ScopedElementsHostConstructor;
//   export declare class LteSampleWrapper extends LteSampleWrapper_base { }
// But since "types.js" isn't a part of the export contract for the package, it can't actually be referenced this way
export class Problem1 extends LitScopedElementMixin(LitElement) {

}

export class Problem2 extends HtmlScopedElementMixin(HTMLElement) {

}