# Gogh

Gogh is an **anti-AI slop** skill for mobile-first web design. It helps AI coding agents and chat models follow your design preferences instead of falling back on generic layouts and copy. Gogh remembers your choices for each project and checks interfaces for inconsistent styling and accessibility issues.

## Install with a prompt

Open your project in a coding agent with terminal and GitHub access. Click the copy button on **one** of the prompts below, then paste it into your agent's chat.

### This project only (recommended)

```text
Install Gogh from https://github.com/tscabral1/gogh in the current project only, following the README and preserving my existing instructions.
```

### All projects for my user account

```text
Install Gogh globally for my current coding agent from https://github.com/tscabral1/gogh using the README’s user-wide installation steps, keeping design decisions separate for each project.
```

## Install from the terminal

With Git and Node.js installed, run these commands from the project root. Use a fresh folder beside the project for the download.

```sh
git clone https://github.com/tscabral1/gogh.git ../gogh-source
node ../gogh-source/dist/install.mjs "." codex
```

This adds `.gogh/` to the current project and a reminder to the agent's project instructions. Replace `codex` with `claude` or `gemini`, list several names separated by spaces, or omit the name for manual activation. For other agents, see [project adapters](GUIDE.md#project-tools).

**Already downloaded [Gogh.zip](Gogh.zip)?** Extract it and run `node dist/install.mjs "/path/to/project" codex` from the extracted folder. Replace the example path with your project root.

### Optional global installation

For user-wide access, clone or extract Gogh and run **one** command from the downloaded Gogh folder. This replaces the project installation step.

| Agent | Command | User skill folder |
| --- | --- | --- |
| Codex | `node dist/install.mjs --global codex` | `~/.agents/skills/gogh` |
| Claude Code | `node dist/install.mjs --global claude` | `~/.claude/skills/gogh` |
| Gemini CLI | `node dist/install.mjs --global gemini` | `~/.gemini/skills/gogh` |

Restart the agent after installation. Other agents that scan `~/.agents/skills` may also discover the Codex installation. Project preferences stay in each project's `.gogh/project/` folder. To remove a global installation, remove only its Gogh folder after checking for local changes.

## Install manually

Copy the entire [dist/.gogh](dist/.gogh) folder into the project root, including hidden files. Preserve local changes if it already exists. For a manual global installation, copy the contents into the user skill folder listed above, with `SKILL.md` directly inside `gogh/`.

## Start using Gogh

In the project chat, ask your agent to **use Gogh and start or resume setup with `gogh init`**. For manual project activation, tell it to read `.gogh/SKILL.md` first. `gogh init` is a chat instruction.

## Use without installing

- **Chat models** — Attach [GOGH.md](dist/GOGH.md) and your latest decisions.
- **Small context windows** — Start with [GOGH-Lite.md](dist/GOGH-Lite.md) and provide the requested sections of the full guide as needed.
- **Offline setup** — Download [Gogh Helper](dist/Gogh-Helper.html) and open it in a browser.

[User guide](GUIDE.md) · [Release notes](CHANGELOG.md) · [Download Gogh 3.0.1](Gogh.zip)
