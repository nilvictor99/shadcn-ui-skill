import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, stat, symlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { createTemporaryProject, runCli } from "./helpers/project.js";

function destinationFor(project, agent) {
  const relative = agent === "claude"
    ? ".claude/skills/shadcn-ui"
    : ".agents/skills/shadcn-ui";
  return join(project, relative);
}

for (const agent of ["claude", "codex"]) {
  test(`${agent} installs the skill and records each managed file`, async () => {
    const project = await createTemporaryProject();
    try {
      const result = runCli(["install", "--agent", agent, "--target", project.directory]);
      assert.equal(result.status, 0, result.error?.message ?? result.stderr);

      const destination = destinationFor(project.directory, agent);
      const manifest = JSON.parse(await readFile(join(destination, ".shadcn-ui-manifest.json"), "utf8"));
      assert.equal(manifest.formatVersion, 1);
      assert.equal(manifest.packageVersion, "0.1.0");
      assert.equal(manifest.agent, agent);
      assert.ok(manifest.managedFiles.some((file) => file.path === "SKILL.md"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "rules/01-stack.md"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "rules/06-review.md"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "rules/08-components.md"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "rules/09-theming.md"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "rules/10-ui-review.md"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "templates/button.tsx"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "templates/input.tsx"));
      assert.ok(manifest.managedFiles.some((file) => file.path === "examples/login/form.tsx"));
      assert.ok(manifest.createdDirectories.includes(agent === "claude" ? ".claude" : ".agents"));
      assert.ok(manifest.createdDirectories.includes(agent === "claude" ? ".claude/skills" : ".agents/skills"));
      assert.ok(manifest.createdDirectories.includes(agent === "claude"
        ? ".claude/skills/shadcn-ui"
        : ".agents/skills/shadcn-ui"));
      assert.equal(new Set(manifest.createdDirectories).size, manifest.createdDirectories.length);
      assert.ok(manifest.managedFiles.every((file) => !/^(?:src|bin|tests|specs|\.specify)\//.test(file.path)));

      for (const file of manifest.managedFiles) {
        const bytes = await readFile(join(destination, ...file.path.split("/")));
        const digest = createHash("sha256").update(bytes).digest("hex");
        assert.equal(file.sha256, digest, `digest mismatch for ${file.path}`);
      }
    } finally {
      await project.cleanup();
    }
  });

  test(`${agent} repeat installation skips unchanged files`, async () => {
    const project = await createTemporaryProject();
    try {
      const args = ["install", "--agent", agent, "--target", project.directory];
      const first = runCli(args);
      assert.equal(first.status, 0, first.error?.message ?? first.stderr);

      const destination = destinationFor(project.directory, agent);
      const skillPath = join(destination, "SKILL.md");
      const manifestPath = join(destination, ".shadcn-ui-manifest.json");
      const before = await Promise.all([stat(skillPath), stat(manifestPath)]);
      const second = runCli(args);
      assert.equal(second.status, 0, second.error?.message ?? second.stderr);
      const after = await Promise.all([stat(skillPath), stat(manifestPath)]);

      assert.deepEqual(after.map((file) => file.mtimeMs), before.map((file) => file.mtimeMs));
    } finally {
      await project.cleanup();
    }
  });
}

test("an unmanaged destination is preserved and not adopted", async () => {
  const project = await createTemporaryProject();
  try {
    const destination = destinationFor(project.directory, "claude");
    await mkdir(destination, { recursive: true });
    await writeFile(join(destination, "user-notes.md"), "keep this file\n");

    const result = runCli(["install", "--agent", "claude", "--target", project.directory]);
    assert.equal(result.status, 1, result.error?.message ?? result.stderr);
    assert.match(result.stderr, /(unmanaged|manifest|conflict)/i);
    assert.equal(await readFile(join(destination, "user-notes.md"), "utf8"), "keep this file\n");
    await assert.rejects(readFile(join(destination, "SKILL.md")), { code: "ENOENT" });
  } finally {
    await project.cleanup();
  }
});

test("pre-existing agent directories are not claimed by the installation", async () => {
  const project = await createTemporaryProject();
  try {
    await mkdir(join(project.directory, ".claude", "skills"), { recursive: true });
    const result = runCli(["install", "--agent", "claude", "--target", project.directory]);
    assert.equal(result.status, 0, result.error?.message ?? result.stderr);

    const destination = destinationFor(project.directory, "claude");
    const manifest = JSON.parse(await readFile(join(destination, ".shadcn-ui-manifest.json"), "utf8"));
    assert.ok(!manifest.createdDirectories.includes(".claude"));
    assert.ok(!manifest.createdDirectories.includes(".claude/skills"));
    assert.ok(manifest.createdDirectories.includes(".claude/skills/shadcn-ui"));
  } finally {
    await project.cleanup();
  }
});

test("installation refuses to overwrite a locally modified managed file", async () => {
  const project = await createTemporaryProject();
  try {
    const args = ["install", "--agent", "claude", "--target", project.directory];
    const initial = runCli(args);
    assert.equal(initial.status, 0, initial.error?.message ?? initial.stderr);

    const skillPath = join(destinationFor(project.directory, "claude"), "SKILL.md");
    await writeFile(skillPath, "local edits must survive\n");
    const result = runCli(args);
    assert.equal(result.status, 1, result.error?.message ?? result.stderr);
    assert.match(result.stderr, /(modified|local|conflict)/i);
    assert.equal(await readFile(skillPath, "utf8"), "local edits must survive\n");
  } finally {
    await project.cleanup();
  }
});

test("installation rejects malformed and traversal manifests", async () => {
  const project = await createTemporaryProject();
  try {
    const destination = destinationFor(project.directory, "codex");
    await mkdir(destination, { recursive: true });
    const manifestPath = join(destination, ".shadcn-ui-manifest.json");
    await writeFile(manifestPath, "not json\n");

    const malformed = runCli(["install", "--agent", "codex", "--target", project.directory]);
    assert.equal(malformed.status, 1, malformed.error?.message ?? malformed.stderr);
    assert.match(malformed.stderr, /(manifest|json)/i);
    assert.equal(await readFile(manifestPath, "utf8"), "not json\n");

    await writeFile(join(project.directory, "outside.txt"), "outside stays untouched\n");
    await writeFile(manifestPath, JSON.stringify({
      formatVersion: 1,
      packageVersion: "0.1.0",
      agent: "codex",
      managedFiles: [{ path: "../outside.txt", sha256: "0".repeat(64) }],
    }));
    const traversal = runCli(["install", "--agent", "codex", "--target", project.directory]);
    assert.equal(traversal.status, 1, traversal.error?.message ?? traversal.stderr);
    assert.match(traversal.stderr, /(manifest|travers)/i);
    assert.equal(await readFile(join(project.directory, "outside.txt"), "utf8"), "outside stays untouched\n");

    await writeFile(manifestPath, JSON.stringify({
      formatVersion: 1,
      packageVersion: "0.1.0",
      agent: "codex",
      createdDirectories: [],
      managedFiles: [{ path: "C:/outside.txt", sha256: "0".repeat(64) }],
    }));
    const drivePath = runCli(["install", "--agent", "codex", "--target", project.directory]);
    assert.equal(drivePath.status, 1, drivePath.error?.message ?? drivePath.stderr);
    assert.match(drivePath.stderr, /(unsafe|manifest|path)/i);
    assert.equal(await readFile(join(project.directory, "outside.txt"), "utf8"), "outside stays untouched\n");
  } finally {
    await project.cleanup();
  }
});

test("installation asks to remove a legacy skill before creating the renamed one", async () => {
  const project = await createTemporaryProject();
  try {
    const legacyDestination = join(project.directory, ".claude/skills/shadcn-forms");
    await mkdir(legacyDestination, { recursive: true });
    await writeFile(join(legacyDestination, "user-notes.md"), "keep this file\n");

    const result = runCli(["install", "--agent", "claude", "--target", project.directory]);
    assert.equal(result.status, 1, result.error?.message ?? result.stderr);
    assert.match(result.stderr, /legacy skill installation.*uninstall/i);
    assert.equal(await readFile(join(legacyDestination, "user-notes.md"), "utf8"), "keep this file\n");
    await assert.rejects(readFile(join(project.directory, ".claude/skills/shadcn-ui/SKILL.md")), { code: "ENOENT" });
  } finally {
    await project.cleanup();
  }
});

test("installation refuses a symlink in the destination chain", async () => {
  const project = await createTemporaryProject();
  try {
    const outside = join(project.directory, "outside");
    await mkdir(outside);
    await symlink(outside, join(project.directory, ".claude"), process.platform === "win32" ? "junction" : "dir");

    const result = runCli(["install", "--agent", "claude", "--target", project.directory]);
    assert.equal(result.status, 1, result.error?.message ?? result.stderr);
    assert.match(result.stderr, /(symlink|symbolic link)/i);
    assert.deepEqual(await readdir(outside), []);
  } finally {
    await project.cleanup();
  }
});