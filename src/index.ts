// @bivrotha/vue: the Vue 3 bindings (WEB-11). Vue is passed in, so this package has no Vue
// dependency and works with any Vue 3 build:
//   import * as vue from "vue";
//   import { createBivrothaVue } from "@bivrotha/vue";
//   export const bv = createBivrothaVue(vue);
//   app.use(bv.plugin, { propertyKey: "bvp_…", consent: "MyCmp" });
//   const variant = bv.useFlag("checkout"); // Ref<string>, in setup()
export {
  type AnyEvents,
  createInstance,
  type EventMap,
  type FeatureMap,
  type FullOptions,
  type Instance,
  type LookalikeContext,
  type LookalikeOpts,
  BivrothaError,
  type RecItem,
  type RecItems,
  type RecommendOpts,
  type RemovedItem,
} from "@bivrotha/sdk";
export { BIVROTHA_KEY, createBivrothaVue, type RouteLike, type VueLike } from "@bivrotha/sdk/vue";
