# @bivrotha/vue

Vue 3 bindings for the Bivrotha browser SDK (`@bivrotha/sdk`). Vue is passed in, so the package adds
no Vue dependency.

```
npm install @bivrotha/sdk @bivrotha/vue
```

`@bivrotha/sdk` is a peer dependency: install it next to this package and keep one copy (`npm ls @bivrotha/sdk`). Formats: ESM only; source maps ship with the package. Jest needs `transformIgnorePatterns` (or `--experimental-vm-modules`) for an ESM-only package; Vitest needs nothing.

```ts
import * as vue from "vue";
import { createBivrothaVue } from "@bivrotha/vue";

export const bv = createBivrothaVue(vue);
app.use(bv.plugin, { propertyKey: "bvp_…", consent: "MyCmp" });
bv.trackRouter(app.config.globalProperties.$bv, router); // with autocapture.pageView off

// in setup():
const variant = bv.useFlag("checkout"); // Ref<string>, "control" until known
const profile = bv.useProfile(["affinity:*", "intent"]); // { "affinity:commerce.fashion": 0.7, intent: 2 }; {} without personalization consent
const items = bv.useRecommendations({ candidateIds });
const consent = bv.useConsent();
```

| Export                             | Returns                                                 |
| ---------------------------------- | ------------------------------------------------------- |
| `bv.plugin`                        | `app.use(bv.plugin, options)`: creates the instance     |
| `bv.useBivrotha()`                 | the instance (also `this.$bv` and `inject("bivrotha")`) |
| `bv.useFlag(key, fallback?)`       | `Ref<string>`, live with `pollMs`                       |
| `bv.useProfile(patterns?)`         | `Ref<FeatureMap>`                                       |
| `bv.useRecommendations(opts)`      | `Ref<{ id, score }[]>`                                  |
| `bv.useLookalike(ctx, opts)`       | `Ref<answer \| null>` for the current anonymous visitor |
| `bv.useLookalikeScore(seed, opts)` | `Ref<{ score, percentile } \| null>` against a seed     |
| `bv.useConsent()`                  | `Ref<{ analytics, personalization, … }>`                |
| `bv.trackRouter(instance, router)` | `page_view` per path change; returns the unsubscriber   |

On the server (Nuxt SSR) the instance is inert. See the SDK's `docs/frameworks.md`.

Found a problem with this package or its docs? [Open an issue](https://github.com/bivrotha-dev/bivrotha-vue/issues/new?template=sdk.yml).
