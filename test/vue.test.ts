import { describe, expect, it } from "vitest";
import { BIVROTHA_KEY, createBivrothaVue, createInstance, type VueLike } from "../src/index";

describe("@bivrotha/vue", () => {
  it("installs an instance through the plugin", () => {
    const provided = new Map<unknown, unknown>();
    const vue: VueLike = {
      ref: (value) => ({ value }),
      inject: (k) => provided.get(k) as never,
      onScopeDispose: () => {},
    };
    const bv = createBivrothaVue(vue);
    const app = {
      provide: (k: unknown, v: unknown) => provided.set(k, v),
      config: { globalProperties: {} as Record<string, unknown> },
    };
    bv.plugin.install(app, { propertyKey: "bvp_test", name: "vuetest" });
    expect(provided.get(BIVROTHA_KEY)).toBe(app.config.globalProperties.$bv);
    expect(bv.useBivrotha()).toBe(provided.get(BIVROTHA_KEY));
    expect(bv.useFlag("checkout").value).toBe("control");
    expect(bv.useLookalike({ localHour: 9 }).value).toBeNull(); // null until the edge answers
    expect(bv.useLookalikeScore("best_customers").value).toBeNull();
    bv.useBivrotha().destroy();
    expect(typeof createInstance).toBe("function");
  });
});
