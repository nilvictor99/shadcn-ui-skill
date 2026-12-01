import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { createTemporaryProject, runCli } from "./helpers/project.js";

function assertStatus(result, expected) {
  assert.equal(result.status, expected, result.error?.message ?? result.stderr);
}

test("help prints the supported commands", () => {
  const result = runCli(["--help"]);
  assertStatus(result, 0);
  assert.match(result.stdout, /shadcn-ui-skill/);
  assert.match(result.stdout, /install --agent <claude\|codex>/);
  assert.match(result.stdout, /uninstall --agent <claude\|codex>/);
});

test("missing and unsupported agents are usage errors", () => {
  assertStatus(runCli(["install"]), 2);
  assertStatus(runCli(["install", "--agent", "cursor"]), 2);
});

test("unknown options and missing option values are usage errors", () => {
  assertStatus(runCli(["install", "--agent", "claude", "--force"]), 2);
  assertStatus(runCli(["install", "--agent"]), 2);
  assertStatus(runCli(["install", "--agent", "claude", "--agent", "codex"]), 2);
});

test("a nonexistent target is a filesystem error", async () => {
  const project = await createTemporaryProject();
  try {
    const missing = join(project.directory, "not-created");
    const result = runCli(["install", "--agent", "claude", "--target", missing]);
    assertStatus(result, 1);
    assert.match(result.stderr, /(target|directory|exist)/i);
  } finally {
    await project.cleanup();
  }
});

test("the target defaults to the current directory", async () => {
  const project = await createTemporaryProject();
  try {
    const result = runCli(["install", "--agent", "claude"], { cwd: project.directory });
    assertStatus(result, 0);
    await access(join(project.directory, ".claude/skills/shadcn-ui/SKILL.md"));
  } finally {
    await project.cleanup();
  }
});

test("the user home directory is rejected as a global install target", () => {
  const result = runCli(["install", "--agent", "claude", "--target", homedir()]);
  assertStatus(result, 1);
  assert.match(result.stderr, /user home directory is not a supported target/i);
});