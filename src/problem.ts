import { ScopedElementsMixin as LitScopedElementMixin } from "@open-wc/scoped-elements/lit-element.js"
import { ScopedElementsMixin as HtmlScopedElementMixin } from "@open-wc/scoped-elements/html-element.js"
import { LitElement } from "lit"

// This type can't be expressed in the output `.d.ts` file because part of the type signature is not exported by the module
// The resulting type would be something like (problematic part called out):
//   declare const LteSampleWrapper_base: typeof LitElement & import("@open-wc/dedupe-mixin").Constructor<import("@open-wc/scoped-elements/types.js").ScopedElementsHost> & import("@open-wc/scoped-elements/types.js").ScopedElementsHostConstructor;
//                                                                                                        ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
//   export declare class LteSampleWrapper extends LteSampleWrapper_base { }
// Since "types.js" isn't a part of the export contract for the package, it can't actually be referenced this way
export class Problem1 extends LitScopedElementMixin(LitElement) {

}

export class Problem2 extends HtmlScopedElementMixin(HTMLElement) {

}