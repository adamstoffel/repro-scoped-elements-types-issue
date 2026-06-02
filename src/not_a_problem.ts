import type { ScopedElementsMap as _ScopedElementsMap } from "@open-wc/scoped-elements/html-element.js"

// Because this references a type that IS exported by the module, the `.d.ts` file 
// gets generated with a direct reference to "@open-wc/scoped-elements/html-element.js", 
// even though that type does reference an "internal" type that isn't exported.
// The output is:
//   import type { ScopedElementsMap as _ScopedElementsMap } from '@open-wc/scoped-elements/html-element.js';
//   export type ScopedElementsMap = _ScopedElementsMap;
export type ScopedElementsMap = _ScopedElementsMap