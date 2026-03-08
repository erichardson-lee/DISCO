// :[description](./filepath/foo.md)
// regex to match the above pattern and extract the filepath and the description
const includeRegex = /:\[(?<description>.*?)\]\((?<filepath>.*?)\)/g;

function resolveIncludePath(filepath: string, baseDir: string): string {
  if (filepath.startsWith("./")) {
    return `${baseDir}/${filepath.slice(2)}`;
  }
  return `${baseDir}/${filepath}`;
}

export function processIncludes(
  content: string,
  baseDir: string,
  depth = 0,
): string {
  if (depth > 10) {
    throw new Error(
      "Include depth exceeded 10 levels - possible circular reference",
    );
  }

  let result = content;
  let hasIncludes = true;

  // Keep processing until no more includes are found
  while (hasIncludes) {
    hasIncludes = false;
    const matches = Array.from(result.matchAll(includeRegex));

    for (const match of matches) {
      const { description, filepath } = match.groups!;
      const indent = "  ".repeat(depth);
      console.log(`${indent}Including: ${filepath} (${description})`);

      const resolvedPath = resolveIncludePath(filepath, baseDir);
      const fileContent = Deno.readTextFileSync(resolvedPath);

      // Determine the directory of the included file for nested includes
      const fileDir = resolvedPath.substring(0, resolvedPath.lastIndexOf("/"));

      // Recursively process includes in the loaded content
      const processedContent = processIncludes(fileContent, fileDir, depth + 1);

      result = result.replace(match[0], processedContent);
      hasIncludes = true;
    }
  }

  return result;
}
