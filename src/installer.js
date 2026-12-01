import { createHash, randomUUID } from "node:crypto";
import {
  lstat,
  mkdir,
  open,
  readFile,
  readdir,
  realpath,
  rename,
  rmdir,
  unlink,
} from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join, posix, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST_NAME = ".shadcn-ui-manifest.json";
const LEGACY_MANIFEST_NAME = ".shadcn-forms-manifest.json";
const MANIFEST_FORMAT_VERSION = 1;

const AGENT_DESTINATIONS = {
  claude: ".claude/skills/shadcn-ui",
  codex: ".agents/skills/shadcn-ui",
};

const LEGACY_AGENT_DESTINATIONS = {
  claude: ".claude/skills/shadcn-forms",
  codex: ".agents/skills/shadcn-forms",
};

const RESOURCE_PATHS = [
  "SKILL.md",
  "rules/01-stack.md",
  "rules/02-form-primitives.md",
  "rules/03-validation.md",
  "rules/05-submission.md",
  "rules/06-review.md",
  "rules/07-a11y.md",
  "rules/08-components.md",
  "rules/09-theming.md",
  "rules/10-ui-review.md",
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
  "anti-patterns/index.md",
];

const RESOURCE_PATH_SET = new Set(RESOURCE_PATHS);

export class InstallerError extends Error {
  constructor(message) {
    super(message);
    this.name = "InstallerError";
  }
}

function fail(message) {
  throw new InstallerError(message);
}

function validateRelativePath(value, label) {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.includes("\\") ||
    value.includes(":") ||
    value.includes("\0") ||
    posix.isAbsolute(value) ||
    posix.normalize(value) !== value ||
    value.split("/").some((part) => part === "" || part === "." || part === "..")
  ) {
    fail(`Unsafe ${label}: ${String(value)}`);
  }
  return value;
}

function resolveInside(root, relativePath, label) {
  const safeRelative = validateRelativePath(relativePath, label);
  const fullPath = resolve(root, ...safeRelative.split("/"));
  const resolvedRelative = relative(root, fullPath);
  if (
    resolvedRelative === "" ||
    resolvedRelative === ".." ||
    resolvedRelative.startsWith(`..${sep}`)
  ) {
    fail(`Path escapes its allowed root: ${relativePath}`);
  }
  return fullPath;
}

function destinationFor(agent) {
  const destination = AGENT_DESTINATIONS[agent];
  if (!destination) {
    fail(`Unsupported agent: ${String(agent)}. Choose claude or codex.`);
  }
  return destination;
}

async function lstatIfPresent(fullPath) {
  try {
    return await lstat(fullPath);
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

async function getProjectRoot(target) {
  if (typeof target !== "string" || target.length === 0) {
    fail("Target directory must be a non-empty path.");
  }

  const requestedPath = resolve(target);
  let projectRoot;
  try {
    projectRoot = await realpath(requestedPath);
  } catch (error) {
    if (error.code === "ENOENT") {
      fail(`Target directory does not exist: ${requestedPath}`);
    }
    throw error;
  }

  const targetInfo = await lstat(projectRoot);
  if (!targetInfo.isDirectory()) {
    fail(`Target is not a directory: ${projectRoot}`);
  }

  let homePath;
  try {
    homePath = await realpath(homedir());
  } catch {
    homePath = resolve(homedir());
  }
  if (projectRoot === homePath) {
    fail("The user home directory is not a supported target; choose a project directory.");
  }

  return projectRoot;
}

function directoryPrefixes(relativePath) {
  const parts = relativePath.split("/");
  return parts.map((_, index) => parts.slice(0, index + 1).join("/"));
}

function allowedCreatedDirectories(agent, destination = destinationFor(agent)) {
  const allowed = new Set(directoryPrefixes(destination));

  for (const resource of RESOURCE_PATHS) {
    const parent = posix.dirname(resource);
    if (parent !== ".") {
      for (const prefix of directoryPrefixes(`${destination}/${parent}`)) {
        allowed.add(prefix);
      }
    }
  }

  return allowed;
}

function requiredDirectories(agent, sourcePaths) {
  const destination = destinationFor(agent);
  const required = new Set(directoryPrefixes(destination));

  for (const sourcePath of sourcePaths) {
    const parent = posix.dirname(sourcePath);
    if (parent !== ".") {
      for (const prefix of directoryPrefixes(`${destination}/${parent}`)) {
        required.add(prefix);
      }
    }
  }

  return [...required].sort((left, right) => {
    const depth = left.split("/").length - right.split("/").length;
    return depth || left.localeCompare(right);
  });
}

async function inspectDirectoryPath(projectRoot, relativePath) {
  validateRelativePath(relativePath, "directory path");
  const parts = relativePath.split("/");
  const existing = new Set();
  const missing = new Set();

  for (let index = 0; index < parts.length; index += 1) {
    const prefix = parts.slice(0, index + 1).join("/");
    const fullPath = resolveInside(projectRoot, prefix, "directory path");
    const info = await lstatIfPresent(fullPath);

    if (!info) {
      for (let remaining = index; remaining < parts.length; remaining += 1) {
        missing.add(parts.slice(0, remaining + 1).join("/"));
      }
      break;
    }

    if (info.isSymbolicLink()) {
      fail(`Symbolic link in managed directory path: ${prefix}`);
    }
    if (!info.isDirectory()) {
      fail(`Expected a directory at managed path: ${prefix}`);
    }
    existing.add(prefix);
  }

  return { existing, missing };
}

async function inspectFilePath(projectRoot, destination, filePath) {
  validateRelativePath(filePath, "managed file path");
  const destinationRelativePath = `${destination}/${filePath}`;
  const parent = posix.dirname(destinationRelativePath);
  if (parent !== ".") {
    const parentState = await inspectDirectoryPath(projectRoot, parent);
    if (parentState.missing.size > 0) {
      return null;
    }
  }

  const fullPath = resolveInside(projectRoot, destinationRelativePath, "managed file path");
  const info = await lstatIfPresent(fullPath);
  if (!info) {
    return null;
  }
  if (info.isSymbolicLink()) {
    fail(`Symbolic link in managed file path: ${filePath}`);
  }
  if (!info.isFile()) {
    fail(`Expected a regular file at managed path: ${filePath}`);
  }

  return { fullPath, bytes: await readFile(fullPath) };
}

async function readPackageResources() {
  const files = new Map();

  for (const relativePath of RESOURCE_PATHS) {
    const fullPath = resolveInside(PACKAGE_ROOT, relativePath, "package resource path");
    let currentPath = PACKAGE_ROOT;
    const parts = relativePath.split("/");

    for (let index = 0; index < parts.length; index += 1) {
      currentPath = join(currentPath, parts[index]);
      const info = await lstatIfPresent(currentPath);
      if (!info) {
        fail(`Packaged resource is missing: ${relativePath}`);
      }
      if (info.isSymbolicLink()) {
        fail(`Symbolic link in package resource path: ${relativePath}`);
      }
      if (index < parts.length - 1 && !info.isDirectory()) {
        fail(`Invalid package resource directory: ${relativePath}`);
      }
      if (index === parts.length - 1 && !info.isFile()) {
        fail(`Package resource is not a regular file: ${relativePath}`);
      }
    }

    files.set(relativePath, await readFile(fullPath));
  }

  return files;
}

async function packageVersion() {
  const packagePath = resolveInside(PACKAGE_ROOT, "package.json", "package metadata path");
  const info = await lstatIfPresent(packagePath);
  if (!info || info.isSymbolicLink() || !info.isFile()) {
    fail("Package metadata is missing or unsafe.");
  }

  try {
    const metadata = JSON.parse(await readFile(packagePath, "utf8"));
    if (typeof metadata.version !== "string" || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(metadata.version)) {
      fail("Package metadata has an invalid semantic version.");
    }
    return metadata.version;
  } catch (error) {
    if (error instanceof InstallerError) {
      throw error;
    }
    fail(`Unable to read package metadata: ${error.message}`);
  }
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function requireExactKeys(value, expectedKeys, label) {
  const keys = Object.keys(value).sort();
  const expected = [...expectedKeys].sort();
  if (keys.length !== expected.length || keys.some((key, index) => key !== expected[index])) {
    fail(`Invalid ${label} fields.`);
  }
}

function validateManifest(value, agent, destination) {
  if (!isRecord(value)) {
    fail("Installation manifest must be a JSON object.");
  }
  requireExactKeys(value, ["formatVersion", "packageVersion", "agent", "createdDirectories", "managedFiles"], "manifest");

  if (value.formatVersion !== MANIFEST_FORMAT_VERSION) {
    fail(`Unsupported installation manifest format: ${String(value.formatVersion)}`);
  }
  if (typeof value.packageVersion !== "string" || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(value.packageVersion)) {
    fail("Installation manifest has an invalid package version.");
  }
  if (value.agent !== agent) {
    fail(`Installation manifest agent mismatch: expected ${agent}.`);
  }
  if (!Array.isArray(value.managedFiles) || !Array.isArray(value.createdDirectories)) {
    fail("Installation manifest file and directory lists must be arrays.");
  }

  const files = new Set();
  for (const entry of value.managedFiles) {
    if (!isRecord(entry)) {
      fail("Installation manifest contains an invalid managed-file entry.");
    }
    requireExactKeys(entry, ["path", "sha256"], "managed-file entry");
    const filePath = validateRelativePath(entry.path, "manifest file path");
    if (!RESOURCE_PATH_SET.has(filePath) || filePath === MANIFEST_NAME) {
      fail(`Installation manifest references an unowned file path: ${filePath}`);
    }
    if (files.has(filePath)) {
      fail(`Installation manifest contains a duplicate file path: ${filePath}`);
    }
    if (typeof entry.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(entry.sha256)) {
      fail(`Installation manifest has an invalid digest for ${filePath}.`);
    }
    files.add(filePath);
  }

  const allowedDirectories = allowedCreatedDirectories(agent, destination);
  const directories = new Set();
  for (const directory of value.createdDirectories) {
    const safeDirectory = validateRelativePath(directory, "manifest directory path");
    if (!allowedDirectories.has(safeDirectory)) {
      fail(`Installation manifest references an unowned directory path: ${safeDirectory}`);
    }
    if (directories.has(safeDirectory)) {
      fail(`Installation manifest contains a duplicate directory path: ${safeDirectory}`);
    }
    directories.add(safeDirectory);
  }

  return {
    formatVersion: value.formatVersion,
    packageVersion: value.packageVersion,
    agent: value.agent,
    managedFiles: value.managedFiles,
    createdDirectories: value.createdDirectories,
  };
}

async function loadManifest(destinationPath, agent, destination, manifestName = MANIFEST_NAME) {
  const manifestPath = join(destinationPath, manifestName);
  const info = await lstatIfPresent(manifestPath);
  if (!info) {
    fail("Existing skill destination is unmanaged; ownership manifest is missing.");
  }
  if (info.isSymbolicLink() || !info.isFile()) {
    fail("Ownership manifest is not a regular file.");
  }

  let raw;
  try {
    raw = JSON.parse(await readFile(manifestPath, "utf8"));
  } catch (error) {
    fail(`Invalid ownership manifest JSON: ${error.message}`);
  }

  return validateManifest(raw, agent, destination);
}

function digest(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

async function writeAtomically(fullPath, bytes) {
  const temporaryPath = join(dirname(fullPath), `.${basename(fullPath)}.${randomUUID()}.tmp`);
  let handle;
  try {
    handle = await open(temporaryPath, "wx", 0o644);
    await handle.writeFile(bytes);
    await handle.close();
    handle = undefined;
    await rename(temporaryPath, fullPath);
  } catch (error) {
    if (handle) {
      await handle.close().catch(() => {});
    }
    await unlink(temporaryPath).catch(() => {});
    throw error;
  }
}

async function createRequiredDirectories(projectRoot, required, missing, ownedDirectories) {
  for (const directory of required) {
    if (!missing.has(directory)) {
      continue;
    }

    const fullPath = resolveInside(projectRoot, directory, "created directory path");
    try {
      await mkdir(fullPath);
      ownedDirectories.add(directory);
    } catch (error) {
      if (error.code !== "EEXIST") {
        throw error;
      }
      const info = await lstatIfPresent(fullPath);
      if (!info || info.isSymbolicLink() || !info.isDirectory()) {
        fail(`Unsafe directory appeared during installation: ${directory}`);
      }
    }
  }
}

export async function installSkill({ agent, target = process.cwd() }) {
  const destination = destinationFor(agent);
  const projectRoot = await getProjectRoot(target);
  const legacyDestination = LEGACY_AGENT_DESTINATIONS[agent];
  const legacyState = await inspectDirectoryPath(projectRoot, legacyDestination);
  if (!legacyState.missing.has(legacyDestination)) {
    fail(`Legacy skill installation found at ${legacyDestination}; uninstall it before installing the renamed skill.`);
  }
  const sourceFiles = await readPackageResources();
  const version = await packageVersion();
  const destinationPath = resolveInside(projectRoot, destination, "skill destination");
  const required = requiredDirectories(agent, sourceFiles.keys());

  const existingDirectories = new Set();
  const missingDirectories = new Set();
  for (const directory of required) {
    const state = await inspectDirectoryPath(projectRoot, directory);
    for (const existing of state.existing) existingDirectories.add(existing);
    for (const missing of state.missing) missingDirectories.add(missing);
  }

  const destinationExists = existingDirectories.has(destination);
  let previousManifest = null;
  const previousFiles = new Map();

  if (destinationExists) {
    previousManifest = await loadManifest(destinationPath, agent, destination);

    for (const directory of previousManifest.createdDirectories) {
      const state = await inspectDirectoryPath(projectRoot, directory);
      for (const existing of state.existing) existingDirectories.add(existing);
      for (const missing of state.missing) missingDirectories.add(missing);
    }

    for (const entry of previousManifest.managedFiles) {
      const current = await inspectFilePath(projectRoot, destination, entry.path);
      if (!current) {
        fail(`Managed file is missing: ${entry.path}`);
      }
      if (digest(current.bytes) !== entry.sha256) {
        fail(`Managed file was modified: ${entry.path}`);
      }
      previousFiles.set(entry.path, entry);
    }
  }

  for (const relativePath of sourceFiles.keys()) {
    const current = await inspectFilePath(projectRoot, destination, relativePath);
    if (current && !previousFiles.has(relativePath)) {
      fail(`Unmanaged file already exists at the installation path: ${relativePath}`);
    }
  }

  const createdDirectories = new Set();
  if (previousManifest) {
    for (const directory of previousManifest.createdDirectories) {
      if (existingDirectories.has(directory)) {
        createdDirectories.add(directory);
      }
    }
  }
  await createRequiredDirectories(projectRoot, required, missingDirectories, createdDirectories);

  const managedFiles = [];
  for (const [relativePath, bytes] of sourceFiles) {
    const current = await inspectFilePath(projectRoot, destination, relativePath);
    if (current && !previousFiles.has(relativePath)) {
      fail(`Unmanaged file appeared during installation: ${relativePath}`);
    }
    if (!current || !current.bytes.equals(bytes)) {
      const destinationFile = resolveInside(projectRoot, `${destination}/${relativePath}`, "managed file path");
      await writeAtomically(destinationFile, bytes);
    }
    managedFiles.push({ path: relativePath, sha256: digest(bytes) });
  }

  managedFiles.sort((left, right) => left.path.localeCompare(right.path));
  const manifest = {
    formatVersion: MANIFEST_FORMAT_VERSION,
    packageVersion: version,
    agent,
    createdDirectories: [...createdDirectories].sort((left, right) => {
      const depth = left.split("/").length - right.split("/").length;
      return depth || left.localeCompare(right);
    }),
    managedFiles,
  };

  const manifestPath = join(destinationPath, MANIFEST_NAME);
  const manifestBytes = Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`);
  const oldManifestInfo = await lstatIfPresent(manifestPath);
  if (oldManifestInfo && (oldManifestInfo.isSymbolicLink() || !oldManifestInfo.isFile())) {
    fail("Ownership manifest was replaced during installation.");
  }
  const oldManifestBytes = oldManifestInfo ? await readFile(manifestPath) : null;
  if (!oldManifestBytes || !oldManifestBytes.equals(manifestBytes)) {
    await writeAtomically(manifestPath, manifestBytes);
  }

  return { agent, destination: destinationPath, managedFileCount: managedFiles.length };
}

export async function uninstallSkill({ agent, target = process.cwd() }) {
  const projectRoot = await getProjectRoot(target);
  let destination = destinationFor(agent);
  let manifestName = MANIFEST_NAME;
  let destinationState = await inspectDirectoryPath(projectRoot, destination);
  if (destinationState.missing.has(destination)) {
    destination = LEGACY_AGENT_DESTINATIONS[agent];
    manifestName = LEGACY_MANIFEST_NAME;
    destinationState = await inspectDirectoryPath(projectRoot, destination);
  }
  if (destinationState.missing.size > 0) {
    fail(`No installed skill was found for ${agent} in ${projectRoot}.`);
  }

  const destinationPath = resolveInside(projectRoot, destination, "skill destination");
  const manifest = await loadManifest(destinationPath, agent, destination, manifestName);
  const managedFiles = [];

  for (const entry of manifest.managedFiles) {
    const current = await inspectFilePath(projectRoot, destination, entry.path);
    if (!current) {
      fail(`Managed file is missing: ${entry.path}`);
    }
    if (digest(current.bytes) !== entry.sha256) {
      fail(`Managed file was modified: ${entry.path}`);
    }
    managedFiles.push(current.fullPath);
  }

  const existingCreatedDirectories = [];
  for (const directory of manifest.createdDirectories) {
    const state = await inspectDirectoryPath(projectRoot, directory);
    if (state.missing.size === 0) {
      existingCreatedDirectories.push(directory);
    }
  }

  for (const filePath of managedFiles) {
    await unlink(filePath);
  }
  await unlink(join(destinationPath, manifestName));

  existingCreatedDirectories.sort((left, right) => {
    const depth = right.split("/").length - left.split("/").length;
    return depth || right.localeCompare(left);
  });

  for (const directory of existingCreatedDirectories) {
    const fullPath = resolveInside(projectRoot, directory, "created directory path");
    const contents = await readdir(fullPath);
    if (contents.length === 0) {
      await rmdir(fullPath);
    }
  }

  return { agent, destination: destinationPath, removedFileCount: managedFiles.length };
}