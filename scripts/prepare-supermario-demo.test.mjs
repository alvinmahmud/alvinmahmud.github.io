import assert from "node:assert/strict";
import test from "node:test";
import { rewriteAssetPaths } from "./prepare-supermario-demo.mjs";

test("rewrites quoted sprite paths and JSX image sources", () => {
  assert.equal(
    rewriteAssetPaths('this.load.image("mario", "/assets/sprites/mario.png")'),
    'this.load.image("mario", "/SuperMarioSurvivors/assets/sprites/mario.png")',
  );
  assert.equal(
    rewriteAssetPaths('<img src="/assets/game-logo.png" />'),
    '<img src="/SuperMarioSurvivors/assets/game-logo.png" />',
  );
  assert.equal(
    rewriteAssetPaths("'/assets/example.png'"),
    "'/SuperMarioSurvivors/assets/example.png'",
  );
});

test("preserves interpolation in enemy sprite paths", () => {
  assert.equal(
    rewriteAssetPaths("`/assets/sprites/enemies/${kind}.png`"),
    "`/SuperMarioSurvivors/assets/sprites/enemies/${kind}.png`",
  );
});

test("leaves unrelated URLs unchanged and is safe to run twice", () => {
  const source =
    '"https://example.com/assets/image.png"; "/assets-other/image.png"; "./assets/image.png"';
  assert.equal(rewriteAssetPaths(source), source);
  const prepared = rewriteAssetPaths('"/assets/game-logo.png"');
  assert.equal(rewriteAssetPaths(prepared), prepared);
});
