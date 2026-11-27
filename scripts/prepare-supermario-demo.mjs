import { readdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

// The game currently uses root-relative assets. Rewrite only the build checkout
// so its runtime sprite URLs and JSX image URLs share the deployment subpath.
export function rewriteAssetPaths(source) {
  return source.replace(/(["'`])\/assets\//g, "$1/SuperMarioSurvivors/assets/");
}

async function prepareDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = new URL(entry.name, directory);
    if (entry.isDirectory()) {
      await prepareDirectory(new URL(`${entry.name}/`, directory));
    } else if (/\.(?:tsx?|jsx?)$/.test(entry.name)) {
      const source = await readFile(path, "utf8");
      const updated = rewriteAssetPaths(source);
      if (updated !== source) await writeFile(path, updated);
    }
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await prepareDirectory(new URL("../.supermario-build/src/", import.meta.url));
  console.log("Prepared SuperMarioSurvivors asset paths for subpath hosting.");
}
