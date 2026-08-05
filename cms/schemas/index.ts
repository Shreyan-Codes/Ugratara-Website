import { objectTypes } from "./objects";
import { documentTypes } from "./documents";
import { singletonTypes } from "./singletons";

/** Complete schema registry passed to `defineConfig({ schema: { types } })`. */
export const schemaTypes = [...objectTypes, ...documentTypes, ...singletonTypes];

export { objectTypes, documentTypes, singletonTypes };
export { singletonNames } from "./singletons";
