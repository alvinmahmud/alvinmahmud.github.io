import assert from "node:assert/strict";
import test from "node:test";
import { fetchPinnedRepositories } from "./sync-pinned-repositories.mjs";

const repository = {
  databaseId: 1,
  name: "Example",
  nameWithOwner: "alvinmahmud/Example",
  url: "https://github.com/alvinmahmud/Example",
  description: null,
  primaryLanguage: { name: "TypeScript" },
  stargazerCount: 2,
  forkCount: 0,
  updatedAt: "2026-11-27T00:00:00Z",
  isFork: false,
  isArchived: false,
  isPrivate: false,
};

const resultWith = (nodes) => ({
  data: { user: { pinnedItems: { nodes } } },
});

test("maps public pins in GitHub order and keeps credentials out of output", async () => {
  const pins = await fetchPinnedRepositories(
    "test-token",
    async (url, options) => {
      assert.equal(url, "https://api.github.com/graphql");
      assert.equal(options.headers.Authorization, "Bearer test-token");
      return Response.json(
        resultWith([
          repository,
          {
            ...repository,
            databaseId: 2,
            name: "Second",
            primaryLanguage: null,
          },
          { ...repository, databaseId: 3, isPrivate: true },
          null,
        ]),
      );
    },
  );

  assert.deepEqual(
    pins.map((pin) => pin.name),
    ["Example", "Second"],
  );
  assert.equal(pins[0].id, 1);
  assert.equal(pins[0].full_name, repository.nameWithOwner);
  assert.equal(pins[0].language, "TypeScript");
  assert.equal(pins[1].language, null);
  assert.equal(JSON.stringify(pins).includes("test-token"), false);
});

test("supports an unpinned profile", async () => {
  assert.deepEqual(
    await fetchPinnedRepositories("test-token", async () =>
      Response.json(resultWith([])),
    ),
    [],
  );
});

test("requires a token before making requests", async () => {
  await assert.rejects(fetchPinnedRepositories(""), /GH_TOKEN is required/);
});

test("rejects HTTP and GraphQL errors", async () => {
  await assert.rejects(
    fetchPinnedRepositories(
      "test-token",
      async () => new Response(null, { status: 403 }),
    ),
    /GitHub returned 403/,
  );
  await assert.rejects(
    fetchPinnedRepositories("test-token", async () =>
      Response.json({ errors: [{ message: "Denied" }] }),
    ),
    /could not retrieve/,
  );
});

test("rejects missing pin data instead of silently clearing the snapshot", async () => {
  await assert.rejects(
    fetchPinnedRepositories("test-token", async () =>
      Response.json({ data: { user: null } }),
    ),
    /invalid pinned repository list/,
  );
});
