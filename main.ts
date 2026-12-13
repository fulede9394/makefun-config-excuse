// Files the agent's excuse for the overbuilt greeting config.
import fs from "node:fs";
import path from "node:path";

const excuseBooth = {
  characterCap: 300,
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  plea:
    "In my defense, hello world is one line; the config's other 399 are feature flags deciding whether the world has earned a hello.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("excuse must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`excuse exceeds ${cap} characters`);
  }
  return trimmed;
}

function fileExcuse(): void {
  const text = validate(excuseBooth.plea, excuseBooth.characterCap);
  fs.mkdirSync(path.dirname(excuseBooth.destination), { recursive: true });
  fs.writeFileSync(excuseBooth.destination, `${text}\n`, "utf8");
}

fileExcuse();
