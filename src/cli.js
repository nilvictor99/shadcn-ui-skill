import { installSkill, uninstallSkill } from "./installer.js";

const USAGE = [
  "Usage:",
  "  shadcn-ui-skill install --agent <claude|codex> [--target <existing-directory>]",
  "  shadcn-ui-skill uninstall --agent <claude|codex> [--target <existing-directory>]",
  "  shadcn-ui-skill --help",
].join("\n");

class UsageError extends Error {}

function parseArguments(args) {
  if (args.length === 1 && (args[0] === "--help" || args[0] === "-h")) {
    return { help: true };
  }

  const [command, ...options] = args;
  if (command !== "install" && command !== "uninstall") {
    throw new UsageError("Choose install or uninstall.");
  }

  let agent;
  let target;
  for (let index = 0; index < options.length; index += 1) {
    const option = options[index];
    if (option !== "--agent" && option !== "--target") {
      throw new UsageError(`Unknown option: ${option}`);
    }

    const value = options[index + 1];
    if (!value || value.startsWith("--")) {
      throw new UsageError(`Missing value for ${option}.`);
    }
    index += 1;

    if (option === "--agent") {
      if (agent !== undefined) {
        throw new UsageError("Use --agent only once.");
      }
      if (value !== "claude" && value !== "codex") {
        throw new UsageError(`Unsupported agent: ${value}. Choose claude or codex.`);
      }
      agent = value;
    } else {
      if (target !== undefined) {
        throw new UsageError("Use --target only once.");
      }
      target = value;
    }
  }

  if (!agent) {
    throw new UsageError("The --agent option is required.");
  }

  return { command, agent, target };
}

export async function main(args, { stdout = process.stdout, stderr = process.stderr } = {}) {
  let options;
  try {
    options = parseArguments(args);
  } catch (error) {
    stderr.write(`${error.message}\n${USAGE}\n`);
    return 2;
  }

  if (options.help) {
    stdout.write(`${USAGE}\n`);
    return 0;
  }

  try {
    if (options.command === "install") {
      const result = await installSkill(options);
      stdout.write(`Installed ${result.managedFileCount} files for ${result.agent} at ${result.destination}\n`);
    } else {
      const result = await uninstallSkill(options);
      stdout.write(`Removed ${result.removedFileCount} files for ${result.agent} from ${result.destination}\n`);
    }
    return 0;
  } catch (error) {
    stderr.write(`${error.message}\n`);
    return 1;
  }
}