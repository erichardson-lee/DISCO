import * as JSONC from "@std/jsonc";

export default function buildJtdSpec() {
  // deno-lint-ignore no-explicit-any
  const read = (path: string): any => {
    try {
      const text = Deno.readTextFileSync(path);
      return JSONC.parse(text);
    } catch (error) {
      console.error(`Error reading or parsing ${path}:`, error);
      throw error;
    }
  };

  const assets = read("./src/assets/asset.jtd.jsonc");
  const requirements = read("./src/requirements/requirement.jtd.jsonc");
  const policies = read("./src/policies/policy.jtd.jsonc");
  const evidences = read("./src/evidences/evidence.jtd.jsonc");

  const disco = read("./disco.jtd.json");

  for (const jtd of [assets, requirements, policies, evidences]) {
    const type = jtd?.metadata?.type;
    if (!type) throw new Error("Missing type in metadata");

    // Remove the type from metadata since it's now represented in the discriminator
    delete jtd.metadata.type;
    if (Object.keys(jtd.metadata).length === 0) delete jtd.metadata;

    // Remove the type property since it's now represented in the discriminator
    delete jtd.properties.type;

    disco.mapping[type] = jtd;
  }

  return disco;
}

// If this script is run directly, build the JTD spec and save it to a file
if (import.meta.main) {
  const disco = buildJtdSpec();

  if (Deno.args.includes("--check")) {
    const actualText = Deno.readTextFileSync("./disco.jtd.json");
    const actualDisco = JSON.parse(actualText);
    if (JSON.stringify(disco) !== JSON.stringify(actualDisco)) {
      console.error(
        "disco.jtd.json is out of date. Please run `deno task buildJtd` to update it.",
      );
      Deno.exit(1);
    }
    console.log("disco.jtd.json is up to date.");
    Deno.exit(0);
  }

  Deno.writeTextFileSync("./disco.jtd.json", JSON.stringify(disco));
  Deno.spawnAndWaitSync("deno", ["fmt", "./disco.jtd.json"]);

  console.log(
    "Disco JTD schema has been successfully built and saved to ./disco.jtd.json",
  );
}
