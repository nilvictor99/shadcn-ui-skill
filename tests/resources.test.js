import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import { repositoryRoot } from "./helpers/project.js";

const requiredResources = [
  "rules/01-stack.md",
  "rules/02-form-primitives.md",
  "rules/03-validation.md",
  "rules/05-submission.md",
  "rules/06-review.md",
  "rules/07-a11y.md",
  "rules/08-components.md",
  "rules/09-theming.md",
  "rules/10-ui-review.md",
  "anti-patterns/index.md",
  "examples/login/README.md",
  "examples/login/schema.ts",
  "examples/login/form.tsx",
  "examples/signup/README.md",
  "examples/signup/schema.ts",
  "examples/signup/form.tsx",
  "examples/profile-settings/README.md",
  "examples/profile-settings/schema.ts",
  "examples/profile-settings/form.tsx",
  "templates/field-input.tsx",
  "templates/field-textarea.tsx",
  "templates/field-select.tsx",
  "templates/field-checkbox.tsx",
  "templates/button.tsx",
  "templates/input.tsx",
];

test("the entrypoint stays concise and its linked resources exist", async () => {
  const entrypoint = await readFile(resolve(repositoryRoot, "SKILL.md"), "utf8");
  assert.ok(entrypoint.split(/\r?\n/).length < 300);

  const links = [...entrypoint.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)]
    .map((match) => match[1])
    .filter((target) => !/^(?:https?:|#)/i.test(target));
  assert.ok(links.length > 0, "SKILL.md should link to its on-demand resources");

  for (const resource of [...requiredResources, ...links]) {
    await access(resolve(repositoryRoot, resource));
  }
});

test("project metadata exposes the general shadcn UI identity", async () => {
  const [packageMetadata, lockfile, entrypoint] = await Promise.all([
    readFile(resolve(repositoryRoot, "package.json"), "utf8"),
    readFile(resolve(repositoryRoot, "package-lock.json"), "utf8"),
    readFile(resolve(repositoryRoot, "SKILL.md"), "utf8"),
  ]);
  const packageJson = JSON.parse(packageMetadata);
  const packageLock = JSON.parse(lockfile);

  assert.equal(packageJson.name, "shadcn-ui-skill");
  assert.equal(packageJson.bin["shadcn-ui-skill"], "./bin/shadcn-ui-skill.js");
  assert.equal(packageLock.name, packageJson.name);
  assert.equal(packageLock.packages[""].name, packageJson.name);
  assert.match(entrypoint, /^---\s*\nname: shadcn-ui\s*\n/m);
  await access(resolve(repositoryRoot, "bin/shadcn-ui-skill.js"));
});

test("the entrypoint preserves host stacks and describes trustworthy submission", async () => {
  const entrypoint = await readFile(resolve(repositoryRoot, "SKILL.md"), "utf8");
  assert.match(entrypoint, /preserve.{0,80}(existing|host|project)|existing.{0,80}form (stack|library)/is);
  assert.match(entrypoint, /server.{0,80}validat|validat.{0,80}server/is);
  assert.match(entrypoint, /JavaScript/i);
  assert.match(entrypoint, /does not (provide|guarantee) progressive enhancement/i);
});

test("the entrypoint routes general shadcn UI work to component and theme guidance", async () => {
  const entrypoint = await readFile(resolve(repositoryRoot, "SKILL.md"), "utf8");
  assert.match(entrypoint, /components?.{0,80}(themes?|tokens?)|themes?.{0,80}components?/is);
  assert.match(entrypoint, /\]\(rules\/08-components\.md\)/);
  assert.match(entrypoint, /\]\(rules\/09-theming\.md\)/);
  assert.match(entrypoint, /\]\(rules\/10-ui-review\.md\)/);
  assert.match(entrypoint, /preserve.{0,80}(existing|host|project)/is);
});

test("component guidance covers common UI families and safe host-project adaptation", async () => {
  const components = await readFile(resolve(repositoryRoot, "rules/08-components.md"), "utf8");
  for (const component of ["Button", "Input", "Select", "Checkbox", "Dialog", "Card", "Tabs"]) {
    assert.match(components, new RegExp(component, "i"));
  }
  assert.match(components, /accessib|keyboard|label/i);
  assert.match(components, /variant|composition/i);
  assert.match(components, /existing.{0,60}(component|API|project)|inspect.{0,60}(component|API)/is);
  assert.match(components, /do not install|without.{0,30}install/i);
});

test("theming guidance documents semantic tokens, modes, and contrast", async () => {
  const theming = await readFile(resolve(repositoryRoot, "rules/09-theming.md"), "utf8");
  assert.match(theming, /semantic.{0,30}tokens|tokens.{0,30}semantic/i);
  assert.match(theming, /--background|background.{0,30}foreground/i);
  assert.match(theming, /dark|light/i);
  assert.match(theming, /contrast/i);
  assert.match(theming, /Tailwind/i);
  assert.match(theming, /inspect|existing|host/i);
});

test("button and input snippets preserve native and accessible semantics", async () => {
  const button = await readFile(resolve(repositoryRoot, "templates/button.tsx"), "utf8");
  const input = await readFile(resolve(repositoryRoot, "templates/input.tsx"), "utf8");
  assert.match(button, /<Button type="button">/);
  assert.match(input, /useId\(\)/);
  assert.match(input, /<Label htmlFor=\{id\}>/);
  assert.match(input, /<Input id=\{id\} type="search"/);
});

test("general UI review reports evidence and does not edit review-only requests", async () => {
  const review = await readFile(resolve(repositoryRoot, "rules/10-ui-review.md"), "utf8");
  assert.match(review, /component|button|input/i);
  assert.match(review, /theme|token/i);
  assert.match(review, /accessib|keyboard/i);
  assert.match(review, /severity/i);
  assert.match(review, /file.{0,30}line|line.{0,30}file/i);
  assert.match(review, /review[- ]only|without.{0,40}(change|modify)|do not modify/i);
  assert.match(review, /limitation|cannot verify/i);
});

test("the review guide requires evidence-based findings without claiming automation", async () => {
  const review = await readFile(resolve(repositoryRoot, "rules/06-review.md"), "utf8");
  const entrypoint = await readFile(resolve(repositoryRoot, "SKILL.md"), "utf8");
  assert.match(entrypoint, /review.{0,100}\]\(rules\/06-review\.md\)/is);
  assert.match(review, /server|trusted boundary/i);
  assert.match(review, /accessib|keyboard|label/i);
  assert.match(review, /pending|error|success/i);
  assert.match(review, /severity/i);
  assert.match(review, /file.{0,30}line|line.{0,30}file/i);
  assert.match(review, /review[- ]only|without.{0,40}(change|modify)|do not modify/i);
  assert.match(review, /cannot verify|could not verify|limitation/i);
  assert.match(review, /manual/i);
  assert.match(review, /not an automated scanner|not an automated|not a syntax-aware/i);
});

test("the select template uses shadcn Select primitives", async () => {
  const template = await readFile(resolve(repositoryRoot, "templates/field-select.tsx"), "utf8");
  assert.match(template, /<SelectTrigger>/);
  assert.match(template, /<SelectValue/);
  assert.match(template, /<SelectContent>/);
  assert.match(template, /<SelectItem/);
  assert.doesNotMatch(template, /<option|<Select \{\.\.\.field\}/);
});