import assert from "node:assert/strict";
import test from "node:test";
import {
  compileStyleRules,
  createStyleCollector,
  createStyleEngine,
} from "../dist/index.js";

test("createStyleEngine supports @layer wrapping, deterministic spacing grouping, and allowExternalUrls", () => {
  const engine = createStyleEngine({
    layer: "cms",
    allowExternalUrls: false,
  });

  const a = engine.resolve({
    "padding-top": { base: "1rem", breakpoints: { tablet: "2rem", desktop: "3rem" } },
    "padding-bottom": { breakpoints: { desktop: "3rem", tablet: "2rem" }, base: "1rem" },
  });
  // Opposite key insertion order still collapses into a shared vertical padding class.
  assert.equal(a.classes.length, 3);
  assert.ok(a.classes.every((c) => c.includes("py")));

  const collector = createStyleCollector((input) => engine.resolve(input));
  collector.forNode({
    "padding-top": { base: "1rem", breakpoints: { tablet: "2rem", desktop: "3rem" } },
    "padding-bottom": { breakpoints: { desktop: "3rem", tablet: "2rem" }, base: "1rem" },
  });
  const css = collector.stylesheet();
  assert.match(css, /^@layer cms\{/);
  assert.match(css, /padding-top:var\(/);
  assert.match(css, /padding-bottom:var\(/);
  assert.deepEqual(collector.diagnostics(), []);

  // External url() blocked by default / allowExternalUrls: false
  const blocked = engine.resolve({
    "background-image": "url(https://evil.example/bg.png)",
  });
  assert.equal(blocked.diagnostics.length > 0, true);

  const permissive = createStyleEngine({ allowExternalUrls: true });
  const allowed = permissive.resolve({
    "background-image": "url(https://cdn.example/bg.png)",
  });
  assert.equal(allowed.diagnostics.length, 0);
  assert.equal(
    allowed.variables["--cms-bg-img"],
    "url(https://cdn.example/bg.png)",
  );
  assert.match(compileStyleRules([allowed]), /background-image:var\(--cms-bg-img\)/);
});
