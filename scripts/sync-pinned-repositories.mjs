import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const query = `
  query {
    user(login: "alvinmahmud") {
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            databaseId
            name
            nameWithOwner
            url
            description
            primaryLanguage { name }
            stargazerCount
            forkCount
            updatedAt
            isFork
            isArchived
            isPrivate
          }
        }
      }
    }
  }
`;

export async function fetchPinnedRepositories(token, request = fetch) {
  if (!token) throw new Error("GH_TOKEN is required to sync GitHub pins.");

  const response = await request("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) throw new Error(`GitHub returned ${response.status}.`);

  const result = await response.json();
  if (result.errors?.length) {
    throw new Error("GitHub could not retrieve pinned repositories.");
  }

  const nodes = result.data?.user?.pinnedItems?.nodes;
  if (!Array.isArray(nodes)) {
    throw new Error("GitHub returned an invalid pinned repository list.");
  }

  return nodes
    .filter((repository) => repository && !repository.isPrivate)
    .map((repository) => ({
      id: repository.databaseId,
      name: repository.name,
      full_name: repository.nameWithOwner,
      html_url: repository.url,
      description: repository.description,
      language: repository.primaryLanguage?.name ?? null,
      stargazers_count: repository.stargazerCount,
      forks_count: repository.forkCount,
      updated_at: repository.updatedAt,
      fork: repository.isFork,
      archived: repository.isArchived,
    }));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const repositories = await fetchPinnedRepositories(process.env.GH_TOKEN);
    await writeFile(
      new URL("../src/pinned-repositories.json", import.meta.url),
      JSON.stringify(repositories, null, 2) + "\n",
    );
    console.log(
      `Synced ${repositories.length} pinned repositories from GitHub.`,
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
