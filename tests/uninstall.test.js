import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, mkdir, readdir, readFile, rename, symlink, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { createTemporaryProject, runCli } from "./helpers/project.js";

function skillDirectory(project, agent = "claude") {
  return join(project, agent === "claude" ? ".claude/skills/shadcn-ui" : ".agents/skills/shadcn-ui");
}

function install(project, agent = "claude") {
  return runCli(["install", "--agent", agent, "--target", project]);
}

function uninstall(project, agent = "claude") {
  return runCli(["uninstall", "--agent", agent, "--target", project]);
}

test("uninstall removes unchanged managed files and installer-created empty directories", async () => {
  const project = await createTemporaryProject();
  try {
    const installed = install(project.directory);
    assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 0, removed.error?.message ?? removed.stderr);
    await assert.rejects(access(skillDirectory(project.directory)), { code: "ENOENT" });
    await assert.rejects(access(join(project.directory, ".claude")), { code: "ENOENT" });
  } finally {
    await project.cleanup();
  }
});

test("Codex skills can be installed and fully removed", async () => {
  const project = await createTemporaryProject();
  try {
    const installed = install(project.directory, "codex");
    assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);

    const removed = uninstall(project.directory, "codex");
    assert.equal(removed.status, 0, removed.error?.message ?? removed.stderr);
    await assert.rejects(access(join(project.directory, ".agents")), { code: "ENOENT" });
  } finally {
    await project.cleanup();
  }
});

test("uninstall preserves untracked files and pre-existing agent directories", async () => {
  const project = await createTemporaryProject();
  try {
    const skillsDirectory = join(project.directory, ".claude", "skills");
    await mkdir(skillsDirectory, { recursive: true });
    await writeFile(join(skillsDirectory, "another-skill.txt"), "keep the other skill\n");

    const installed = install(project.directory);
    assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);
    const destination = skillDirectory(project.directory);
    await writeFile(join(destination, "user-notes.md"), "keep my notes\n");

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 0, removed.error?.message ?? removed.stderr);
    assert.equal(await readFile(join(destination, "user-notes.md"), "utf8"), "keep my notes\n");
    assert.equal(await readFile(join(skillsDirectory, "another-skill.txt"), "utf8"), "keep the other skill\n");
    await assert.rejects(access(join(destination, "SKILL.md")), { code: "ENOENT" });
    await assert.rejects(access(join(destination, ".shadcn-ui-manifest.json")), { code: "ENOENT" });
    await access(skillsDirectory);
  } finally {
    await project.cleanup();
  }
});

test("a modified managed file aborts uninstall without partial deletion", async () => {
  const project = await createTemporaryProject();
  try {
    const installed = install(project.directory);
    assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);
    const destination = skillDirectory(project.directory);
    const skillPath = join(destination, "SKILL.md");
    await writeFile(skillPath, "local edit must survive\n");

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 1, removed.error?.message ?? removed.stderr);
    assert.match(removed.stderr, /modified/i);
    assert.equal(await readFile(skillPath, "utf8"), "local edit must survive\n");
    await access(join(destination, "rules", "01-stack.md"));
    await access(join(destination, ".shadcn-ui-manifest.json"));
  } finally {
    await project.cleanup();
  }
});

test("a missing managed file aborts uninstall before other files are removed", async () => {
  const project = await createTemporaryProject();
  try {
    const installed = install(project.directory);
    assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);
    const destination = skillDirectory(project.directory);
    await unlink(join(destination, "rules", "01-stack.md"));

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 1, removed.error?.message ?? removed.stderr);
    assert.match(removed.stderr, /missing/i);
    await access(join(destination, "SKILL.md"));
    await access(join(destination, ".shadcn-ui-manifest.json"));
  } finally {
    await project.cleanup();
  }
});

test("a created directory replaced by a symlink aborts uninstall", async () => {
  const project = await createTemporaryProject();
  try {
    const installed = install(project.directory);
    assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);

    const originalDirectory = join(project.directory, ".claude-original");
    const outsideDirectory = join(project.directory, "outside");
    await rename(join(project.directory, ".claude"), originalDirectory);
    await mkdir(outsideDirectory);
    await symlink(outsideDirectory, join(project.directory, ".claude"), process.platform === "win32" ? "junction" : "dir");

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 1, removed.error?.message ?? removed.stderr);
    assert.match(removed.stderr, /(symbolic link|symlink)/i);
    await access(join(originalDirectory, "skills", "shadcn-ui", "SKILL.md"));
    assert.deepEqual(await readdir(outsideDirectory), []);
  } finally {
    await project.cleanup();
  }
});

test("uninstall still removes an unchanged legacy shadcn-forms installation", async () => {
  const project = await createTemporaryProject();
  try {
    const destination = join(project.directory, ".claude/skills/shadcn-forms");
    const managedContent = "legacy skill content\n";
    await mkdir(destination, { recursive: true });
    await writeFile(join(destination, "SKILL.md"), managedContent);
    await writeFile(join(destination, ".shadcn-forms-manifest.json"), `${JSON.stringify({
      formatVersion: 1,
      packageVersion: "0.1.0",
      agent: "claude",
      createdDirectories: [".claude", ".claude/skills", ".claude/skills/shadcn-forms"],
      managedFiles: [{
        path: "SKILL.md",
        sha256: createHash("sha256").update(managedContent).digest("hex"),
      }],
    }, null, 2)}\n`);

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 0, removed.error?.message ?? removed.stderr);
    await assert.rejects(access(destination), { code: "ENOENT" });
  } finally {
    await project.cleanup();
  }
});

test("uninstall preserves modified files in a legacy installation", async () => {
  const project = await createTemporaryProject();
  try {
    const destination = join(project.directory, ".claude/skills/shadcn-forms");
    const originalContent = "original legacy content\n";
    const modifiedContent = "user-modified legacy content\n";
    await mkdir(destination, { recursive: true });
    await writeFile(join(destination, "SKILL.md"), modifiedContent);
    await writeFile(join(destination, ".shadcn-forms-manifest.json"), `${JSON.stringify({
      formatVersion: 1,
      packageVersion: "0.1.0",
      agent: "claude",
      createdDirectories: [".claude", ".claude/skills", ".claude/skills/shadcn-forms"],
      managedFiles: [{
        path: "SKILL.md",
        sha256: createHash("sha256").update(originalContent).digest("hex"),
      }],
    }, null, 2)}\n`);

    const removed = uninstall(project.directory);
    assert.equal(removed.status, 1, removed.error?.message ?? removed.stderr);
    assert.match(removed.stderr, /modified/i);
    assert.equal(await readFile(join(destination, "SKILL.md"), "utf8"), modifiedContent);
    await access(join(destination, ".shadcn-forms-manifest.json"));
  } finally {
    await project.cleanup();
  }
});

test("uninstall reports when no managed installation exists", async () => {
  const project = await createTemporaryProject();
  try {
    const removed = uninstall(project.directory, "codex");
    assert.equal(removed.status, 1, removed.error?.message ?? removed.stderr);
    assert.match(removed.stderr, /no installed skill/i);
  } finally {
    await project.cleanup();
  }
});