import { spawnSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const repositoryRoot = fileURLToPath(new URL("../../", import.meta.url));

export async function createTemporaryProject() {
  const directory = await mkdtemp(join(tmpdir(), "shadcn-ui-skill-test-"));
  return {
    directory,
    cleanup: () => rm(directory, { recursive: true, force: true }),
  };
}

export function runCli(args, { cwd = repositoryRoot } = {}) {
  return spawnSync(process.execPath, [join(repositoryRoot, "bin/shadcn-ui-skill.js"), ...args], {
    cwd,
    encoding: "utf8",
  });
}