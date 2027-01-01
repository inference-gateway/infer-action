<div align="center">

# Infer Agent Action

A GitHub Action that automatically runs the
[Infer CLI](https://github.com/inference-gateway/cli) agent on GitHub issues.
The agent can analyze issues, provide solutions, and post results as comments
using various AI providers (Anthropic, OpenAI, Google, Ollama, Ollama Cloud,
Groq, Moonshot and more).

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![GitHub release](https://img.shields.io/github/v/release/inference-gateway/infer-action)](https://github.com/inference-gateway/infer-action/releases)
[![GitHub issues](https://img.shields.io/github/issues/inference-gateway/infer-action)](https://github.com/inference-gateway/infer-action/issues)

</div>

## Features

- 🤖 Automatically trigger AI agents on GitHub issues
- 🔄 Support for multiple AI providers (Anthropic Claude, OpenAI GPT, Google Gemini)
- 🎯 Customizable trigger phrases
- 🔀 Dynamic model selection - override the default model per-issue or per-comment
- 📝 Automatic comment posting with results and progress tracking
- 🔀 Automatic pull request creation when file changes are made
- ⚙️ Configurable agent behavior and iteration limits
- 🚀 Easy setup with minimal configuration

## Quick Start

Create a workflow file (e.g., `.github/workflows/infer-agent.yml`):

```yaml
name: Infer Agent

on:
  issues:
    types:
      - opened
      - edited
  issue_comment:
    types:
      - created
  pull_request_review_comment:
    types:
      - created
  pull_request_review:
    types:
      - submitted

permissions:
  issues: write
  contents: write
  pull-requests: write

jobs:
  run-agent:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7.0.0

      - uses: inference-gateway/infer-action@main
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          model: deepseek/deepseek-v4-flash
          deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
```

## Usage Examples

### Basic Usage with Anthropic Claude

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: anthropic/claude-opus-5
    anthropic-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
```

### Using OpenAI GPT-5

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: openai/gpt-5
    openai-api-key: ${{ secrets.OPENAI_API_KEY }}
```

### Using Google Gemini 3

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: google/gemini-3-pro
    google-api-key: ${{ secrets.GOOGLE_API_KEY }}
```

### Self-hosted models

Ollama and llama.cpp take a server URL instead of an API key. The CLI runs its gateway as a binary on
the runner, so the URL must be reachable from the runner: a public endpoint, a self-hosted runner on
the same network, or a server started inside the job. Both URLs end in `/v1`.

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: ollama/qwen3:1.7b
    ollama-api-url: http://localhost:11434/v1
```

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: llamacpp/qwen3-8b
    llamacpp-api-url: ${{ secrets.LLAMACPP_API_URL }}
    llamacpp-api-key: ${{ secrets.LLAMACPP_API_KEY }}
```

`llamacpp-api-key` is only needed when the llama.cpp server was started with `--api-key`. Leave it
unset for an open server. [`examples/with-ollama.yml`](examples/with-ollama.yml) starts Ollama as a
service container, pulls a model, and runs the agent with no provider key.

### Custom Trigger Phrase

By default, the action triggers on `@infer`. You can customize this:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    trigger-phrase: "@ai-helper"
```

### Dynamic Model Selection

You can override the default model on a per-issue or per-comment basis using the `/model`
parameter. This allows you to experiment with different models without changing your workflow
configuration.

**Usage in issue comments:**

```text
@infer /model deepseek/deepseek-v4-flash can you explain what this project does?
```

**Usage in issue bodies:**

```text
@infer /model openai/gpt-5 please analyze this bug and suggest a fix
```

**Supported model format:**

The model parameter accepts any valid model identifier in the format `provider/model-name`, such as:

- `deepseek/deepseek-v4-flash`
- `openai/gpt-5`
- `google/gemini-3-pro`
- `anthropic/claude-opus-5-5`
- `ollama_cloud/qwen3-coder:480b`
- `moonshot/kimi-k2`

The model specified in the workflow configuration serves as the default when no `/model` parameter is provided.

> **Choosing a model.** Capable models (Sonnet, Opus, GPT-5, Gemini-3-Pro) follow the branch/commit/PR protocol best and produce clean, self-contained PRs.
> Flash/mini tiers (Haiku, GPT-5-mini, Gemini-3-Flash) are faster and cheaper but more often skip the git workflow, leaning on the salvage net to rescue their work.
> For production repos where PR quality matters, prefer a capable model. For triage, Q&A, and lightweight tasks the flash tiers are a good fit.

### Review Mode

Ask the agent to review instead of change code, and it produces feedback only - the Edit, Write,
and Delete tools are hard-disabled for the run, so even a weak model cannot modify files, commit,
or push. It reads the diff and reports findings (including proposed changes as descriptions or
fenced diffs) in a single comment.

Trigger review mode either way:

```text
@infer /review
@infer review this PR for correctness and simplification
@infer can you review this?
```

A request where "review" is a noun behind a change verb still edits normally - e.g.
`@infer fix the review comments` or `@infer address the review feedback` are treated as ordinary
code-change tasks.

### Inline Review Comments (`review-inline`)

By default, review results are posted as a single issue/PR comment. Set
`review-inline: true` to also submit a real GitHub pull request review with
inline, line-anchored comments. The agent ends its response with a structured
`json:findings` block carrying a `verdict` and its findings - the runner parses
it, submits the review, and strips the block from the summary comment so only
the prose remains visible. An `approve` verdict with no findings is submitted as
an approval, anything else is a comment review. GitHub rejects approving your
own PR, so on a PR opened by the same identity the approval becomes a comment
review.

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    review-inline: true
```

The review is submitted for any review-mode run in a PR context. Trigger from
`issue_comment` (PR conversation comment), `pull_request_review` (submitted
review body), or `pull_request_review_comment` (inline review comment) - all
three give the run the `pull_request` context the report step requires. Then
make the request a review request (`/review`, or `review` as the verb right
after the trigger phrase, e.g. `@infer review this PR`). For an inline review
comment trigger the submitted review links back to the reply in that thread.
`review-inline` does nothing for runs that are not in review mode and for
direct-prompt (`workflow_dispatch`) runs, which have no PR context. See
[`examples/with-inline-review.yml`](examples/with-inline-review.yml) for a
complete workflow.

### Limiting Agent Iterations

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    max-turns: 30
```

Add a wall-clock budget on top of the turn limit. Set the job's `timeout-minutes` and keep `time-budget-minutes`
under it (CLI >= v0.232.0, infer-action >= v0.58.0): a wrap-up reminder fires at 80% of the budget so the agent
commits and pushes and makes sure the draft PR exists, and at 100% the CLI ends the run after the current tool
call with exit code 3, so the salvage and report steps still run inside the job. Keep it under 60 minutes when
`github-token` comes from `actions/create-github-app-token` - that token lives one hour and those steps need it
alive.

```yaml
jobs:
  infer:
    runs-on: ubuntu-24.04
    timeout-minutes: 30
    steps:
      - uses: inference-gateway/infer-action@main
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          model: deepseek/deepseek-v4-flash
          deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
          max-turns: 30
          time-budget-minutes: 20
```

The complete workflow, including the follow-up step that reads the action outputs, lives in
[`examples/with-time-budget.yml`](examples/with-time-budget.yml).

### Using Specific CLI Version

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    version: v0.208.0
```

Pin at v0.166.0 or above: the runner invokes `infer headless` (src/runner.ts), which needs CLI >= v0.166.0, so
older pins fail the run-agent step with an unknown-command error. Some inputs need newer CLIs still:
`record-demo` >= v0.215.0, `time-budget-minutes` >= v0.232.0 and `effort: none` >= v0.277.0.

Every download is verified against the release's `checksums.txt` (SHA-256) before the binary is extracted - a
mismatch fails the install step with a `::error::` instead of extracting. CLI releases that do not ship
`checksums.txt` fall back to the legacy unverified asset with a `::warning::`.

### Apt Packages

Use the `apt` input to install system packages before the agent runs
(Debian/Ubuntu runners only):

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: anthropic/claude-opus-5
    anthropic-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
    apt: libwebkit2gtk-4.1-dev libxdo-dev libssl-dev
```

The downloaded `.deb` files are cached with `actions/cache`, keyed on the
runner OS, architecture, and the normalized package list. Repeat runs with
the same list restore the packages from the cache instead of re-downloading
them from the apt mirrors, changing the list produces a new cache key and
installs the new set. Caching is best-effort: any cache restore or save
failure falls back to a normal uncached install.

### Language Toolchains

Use the `languages` input to install toolchains for your project's
languages before the agent runs. For `go`, `node`/`typescript` and
`python` the action only passes a version file (`go.mod`, `.nvmrc`,
`.python-version`), read from the repository root - a version file in a
subdirectory is not picked up. With no version file at the root the
runner image's pre-installed toolchain is used, not the latest stable
one. Only `rust` always installs the latest stable toolchain.

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: anthropic/claude-opus-5
    anthropic-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
    languages: |
      go
      typescript
```

### Adding Custom Instructions

The action includes comprehensive default instructions for the agent that cover:

- Creating and posting a plan with todos
- Real-time progress updates
- Making file changes
- Creating branches and commits
- Opening pull requests
- Posting results with PR links

You can provide **additional** project-specific instructions that will be appended to the defaults:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    custom-instructions: |
      - Always run tests before committing changes
      - Follow the project's coding style guide in CONTRIBUTING.md
      - Add JSDoc comments for any new functions
      - Update relevant documentation when making changes
```

The custom instructions enhance the agent's behavior without replacing the core workflow.

### Overriding System Prompts

For full control, the `system-prompt-*` inputs replace the bundled system
prompts entirely:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    system-prompt-issue: |
      You are an agent for issue #{{issueNumber}}.
      <your full instructions here>
```

> **Warning:** These inputs **replace**, not merge with, the bundled defaults.
> The defaults carry a git-safety block (branch-first, commit-per-todo, push,
> draft PR, finish checklist) that guards against lost work on the ephemeral
> runner. An override that omits those instructions silently drops that guard.
> When `enable-git-operations` is true the action emits a `::warning::` in the
> run log listing the missing git-safety markers so the drop is visible. Prefer
> `custom-instructions` to layer extras on top of the default unless you need a
> complete replacement - if you do replace, re-add the branch/commit/push/PR
> discipline to your text.

### Overriding Task Templates

Every run gets two prompts: a system prompt (see above) and a task template that
carries the actual issue, PR, or direct-prompt request. The `task-*` inputs
**replace** the bundled task templates - copy the bundled one and edit it, keeping
every `{{placeholder}}`:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    task-issue: |
      Resolve the following GitHub issue.

      Issue #{{issueNumber}}: {{issueTitle}}

      {{issueBody}}{{existingWorkSection}}{{recentCommentsSection}}{{triggeringCommentSection}}

      House rules: follow CONTRIBUTING.md and run the lint plus test tasks before every commit.
```

The bundled defaults to start from:

- `task-issue` - [src/prompts/task-issue.md](src/prompts/task-issue.md), substituting
  `{{issueNumber}}`, `{{issueTitle}}`, `{{issueBody}}`, `{{triggeringCommentSection}}`,
  `{{existingWorkSection}}`, `{{recentCommentsSection}}`
- `task-pr` - [src/prompts/task-pr.md](src/prompts/task-pr.md), substituting `{{prNumber}}`,
  `{{prTitle}}`, `{{headRef}}`, `{{baseRef}}`, `{{forkNotice}}`, `{{prBody}}`,
  `{{triggerSection}}`, `{{otherCommentsSection}}`, `{{diffStatSection}}`, `{{ciChecksSection}}`
- `task-direct` - [src/prompts/task-direct.md](src/prompts/task-direct.md), substituting
  `{{prompt}}` (the free-text `direct-prompt`)

Notes:

- Substitution is **strict**: a `{{name}}` your template carries that the input does
  not substitute fails the run instead of silently rendering empty, so leave the
  bundled placeholders in place.
- Section placeholders (`{{existingWorkSection}}`, `{{recentCommentsSection}}`,
  `{{triggeringCommentSection}}`, `{{forkNotice}}`, `{{triggerSection}}`,
  `{{otherCommentsSection}}`, `{{diffStatSection}}`, `{{ciChecksSection}}`) expand to
  an empty string when nothing applies, so keep them where the prose ends - on the end
  of a line or paragraph - just like the bundled template does.
- `task-pr` applies to PR **conversation** comments and submitted reviews only. Inline
  review-comment triggers (`pull_request_review_comment`) always use the bundled
  [src/prompts/task-pr-review.md](src/prompts/task-pr-review.md) template (file, line,
  and diff-hunk focus), and no input overrides it.

See [`examples/with-task-templates.yml`](examples/with-task-templates.yml) for a complete copy-paste workflow.

### Custom Reminders

The runner composes its own CLI reminders (step 5 of [How It Works](#how-it-works)) that keep the
branch, draft PR, and pushes current on writable runs. Pass your own YAML to `reminders-config` to
add reminders of your own - the action's reminders are **appended** to your `reminders:` list, and
an entry with the same name **replaces** the action's (so you can re-state its guidance your way):

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    reminders-config: |
      enabled: true
      merge: true
      reminders:
        # Your own: fires right before every 10th reply.
        - name: house-style
          hook: pre_stream
          trigger: interval
          interval: 10
          text: <system-reminder>Before committing, run the repo's lint and test tasks and fix every failure.</system-reminder>
        # Same name as an action reminder - replaces it. Re-state the guidance it carried:
        - name: infer-action-context
          hook: pre_stream
          trigger: interval
          interval: 5
          text: <system-reminder>Keep your TodoWrite plan current. Commit and push after each step - unpushed work is lost when the run ends.</system-reminder>
```

Top-level keys:

- **`enabled`** - set `false` to switch every reminder off.
- **`merge`** - `true` layers your list on top of the CLI's built-in reminders (todo-hygiene,
  memory nudges) - omit the key to replace those built-ins with exactly what you listed.
- **`reminders`** - entries of `{name, hook, trigger, interval?, threshold?, text, guidance?, when?}`. Hooks:
  `pre_session`, `pre_stream`, `post_stream`, `pre_tool`, `post_tool`, `pre_queue_drain`,
  `post_queue_drain`, `post_session`. Triggers: `always`, `interval`, `once_after`,
  `turns_before_max`, `elapsed_minutes`, `once`, `on_failure` (`on_failure` requires hook
  `post_tool`), `on_mode_change`, `on_repeated_failure`, `on_truncation`, `on_stalled_todos`,
  `on_empty_response`.

The action's reminder names - an entry with the same name replaces it:

- `infer-action-context` - the periodic keep-your-plan-current nudge (every 5 turns)
- `infer-action-wrap-up` - the commit-and-push-now nudge near the turn limit
- `infer-action-wrap-up-time` - the clock variant, composed only when `time-budget-minutes` is set (fires at 80% of the budget)
- `infer-action-failed-tool` - re-states the "a failed call means the change did not happen" rule after a failed tool call
- `infer-action-record-demo` - points at the CLI's `demo` skill, composed only for runs that asked for a demo

> Requires CLI >= v0.130.0 (the default `version` pin already satisfies this).

See [`examples/with-reminders.yml`](examples/with-reminders.yml) for a complete copy-paste workflow.

### Loading Agent Skills

Infer skills are reusable Markdown packages (a folder with a `SKILL.md` frontmatter file) that the agent
loads on startup and invokes by name. The action can install skills before the agent runs:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    skills: |
      maintainer
      # acme/internal-comms
      # https://github.com/anthropics/skills/tree/main/skills/pdf
```

Each line is passed directly to `infer skills install`, which accepts three forms:

- **Bare skill name** - `maintainer` resolves to `inference-gateway/skills/skills/maintainer/`
- **`<org>/<skill>` pair** - `acme/internal-comms` resolves to `acme/skills/skills/internal-comms/`
- **Full GitHub tree URL** - for any layout, branch, or tag: `https://github.com/<owner>/<repo>/tree/<ref>/<path>`

Lines beginning with `#` are treated as comments. Blank lines are ignored.

**Notes:**

- Skills are installed to `~/.infer/skills/` on the runner (`--user --overwrite`). Your working tree is not modified.
- Providing any skill automatically sets `INFER_AGENT_SKILLS_ENABLED=true` for the agent run.
- Skill discovery and the first-party skill catalog live at [inference-gateway/skills](https://github.com/inference-gateway/skills).
- Skill installs are authenticated with the `github-token` you provide (passed to the CLI as `GITHUB_TOKEN`), so they use the 5,000 requests/hour authenticated limit
  and can reach private repositories the token can access. Without a token, GitHub's 60 requests/hour-per-IP anonymous limit applies and is easily exhausted on shared CI runners.

### Catalog Skill Discovery

By default (`skills-discovery: true`), the agent sees the full published skill catalog
and downloads a skill on demand when a prompt names it. The catalog index is fetched
once per process (one cached HTTP GET, 3s timeout, best-effort) and the prompt block
listing available skills is hard-capped at 4000 chars, so the cost is bounded regardless
of catalog size.

**Security caveat for public repositories.** In headless CI mode a named skill downloads
with no approval gate, since there is nobody to ask. On public repositories the prompt
text comes from third-party issue/comment bodies. A comment naming a skill causes the
runner to fetch that skill's instructions from the configured `skills-repository`. The
model cannot trigger this on its own. The trigger is always human-authored prompt text.
Set `skills-discovery: false` to disable catalog discovery entirely.

**Version pin note.** `v0.156.1` is the skills-discovery feature minimum only - the action as a whole invokes
`infer headless` and needs CLI >= v0.166.0 (see [Using Specific CLI Version](#using-specific-cli-version)), so pin
there or later or the run-agent step fails. The default `version` (see the [Inputs](#inputs) table) also includes
the bounded prompt block (CLI commit d266380d). If you pin to an earlier release, catalog discovery may regress
token cost on large catalogs - upgrade the pin.

**Private fork example.** Redirect the install shorthand, on-demand downloads, and the
catalog index to a private fork in one setting:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    skills-repository: my-org/private-skills
```

When `skills-repository` is set, bare skill names like `maintainer` resolve against
`my-org/private-skills` instead of `inference-gateway/skills`, and the catalog index
is fetched from the same repo. The GitHub token is only ever sent to GitHub hosts.

### Loading Infer Plugins

Infer plugins are Claude Code-format packages (an `AGENTS.md` instructions file plus optional skills) that
extend the agent's capabilities. The action can install plugins before the agent runs:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    plugins: |
      # community plugin
      DietrichGebert/ponytail
      # pinned ref
      my-org/my-plugin@v2.1.0
      # full GitHub URL
      https://github.com/my-org/agent-plugins/tree/v1.0
```

Each line is passed directly to `infer plugins install --yes`, which accepts three forms:

- **`owner/repo`** - `DietrichGebert/ponytail` resolves to `github.com/DietrichGebert/ponytail`
- **`owner/repo@ref`** - pins a specific tag, branch, or commit: `my-org/my-plugin@v2.1.0`
- **Full GitHub URL** - for any layout, branch, or tag: `https://github.com/<owner>/<repo>[/tree/<ref>]`

Lines beginning with `#` are treated as comments. Blank lines are ignored.

**Security model:** Plugins are content-only mapping (skills + instructions). Plugin code
(`hooks/`, `commands/`, `agents/`) is detected by the CLI but never executed or installed.
This is especially important on unattended CI runners - the action inherits this safety
from the CLI.

**Notes:**

- Plugins are installed to `~/.infer/plugins/` on the runner with `--yes` (non-interactive).
  Your working tree is not modified.
- A failing install fails the step with a log line naming the entry.
- After installation, `infer plugins list` is printed to the job log.
- Plugin skills surface through normal skills discovery (scope `plugin`), and each enabled
  plugin's `AGENTS.md` is injected into the system prompt as a labeled
  `PLUGIN INSTRUCTIONS (<name>)` section.
- If the pinned CLI version predates the `infer plugins` subcommand, the install step fails
  loudly, which is acceptable - upgrade the `version` pin.
- No extra wiring is needed beyond the install: plugins are enabled by default in the CLI.

### Spinning up A2A Agents

> **Advanced / experimental.** A2A (Agent-to-Agent) lets the main agent delegate
> sub-tasks to other agents running as **local Docker containers** on the runner.

The `agents` input registers one or more A2A agents before the run, starts them as
containers, and exposes them to the model via the A2A tools:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    agents: |
      browser-agent
      documentation-agent
      # custom image:
      # my-agent=ghcr.io/my-org/my-agent:latest
```

Each comma/newline-separated entry is one of:

- **A first-party agent name the CLI knows** - `browser-agent`, `mock-agent`,
  `google-calendar-agent`, `documentation-agent`, or `n8n-agent`. The CLI resolves
  the OCI image and a localhost URL for you, so the bare name is enough.
- **A `name:tag` pair** - pins a specific OCI image tag of a first-party agent
  (e.g. `browser-agent:lightpanda`), maps to `infer agents add <name> --tag <tag>`.
- **A `name=oci-image` pair** - registers a custom image on an auto-assigned
  localhost port (e.g. `my-agent=ghcr.io/my-org/my-agent:latest`).

Lines beginning with `#` are comments. Blank lines are ignored.

For each entry the action runs `infer agents add ... --run --model <model>`,
enables it, and sets `INFER_A2A_ENABLED=true` so `infer headless` starts the
containers and can delegate to them. Under the hood this writes the CLI's
project-level `.infer/agents.yaml`, which the action keeps out of the agent's
commits (the "Hide Infer workspace from git" step).

**Notes:**

- **Docker is required** on the runner. The default `ubuntu-24.04` GitHub-hosted
  runner has it pre-installed, the agents run as local containers.
- **Registration is best-effort.** An unknown name or a failed `infer agents add`
  logs a warning and is skipped - it does not fail the run. A missing Docker
  daemon warns rather than aborting.
- **Agents default to the same `model` as the main run** (the model your workflow
  already has a provider key for). For per-agent models, configure
  `.infer/agents.yaml` directly.
- Container lifecycle is managed by the CLI, the action also tears down any
  leftover `inference-agent-*` containers on cleanup, so they do not leak between
  runs on self-hosted runners.

### Bash Commands (allow-list)

The agent runs bash through the Infer CLI's allow-list. As of CLI **v0.121.0** the **CLI owns a
curated read-only baseline** that every run inherits - you no longer configure it here. In the
pinned CLI (the default `version` pin from the [Inputs](#inputs) table, `tools.bash.mode.all.allow`)
it covers inspection (`ls`, `pwd`, `find`, `head`, `tail`, `wc`, `sort`, `uniq`, `tree`, `echo`,
`sleep`, `which`), `mkdir` and `ln -s`, read-only
git (`git status|branch|log|diff|remote|show|rev-parse|merge-base|ls-remote`), read-only `gh`
(`gh issue|pr|repo|release|run|workflow list|view|status|diff|checks`, `gh auth status`,
`gh search issues|code|prs|repos|commits`, `gh api repos/<owner>/<repo>/contents/<path>`,
`gh api user/repos`) - **including `gh project list|view|item-list|field-list`** (reading project
boards) - and `infer binaries status`. It has no git or `gh` writes, but it does let the agent
create directories (`mkdir`) and symlinks (`ln -s`).

Build runners such as `task` and `make` are **not** in the baseline - add the ones your project
needs with `bash-allow-append` (e.g. `task( .*)?,make( .*)?`).

On top of that baseline:

- When git operations are enabled (the default), the action appends exactly the writes its PR
  workflow needs: `git add/commit/push/checkout/switch/fetch`, `git restore`, `git reset`,
  `git stash`, `gh pr create`, `gh pr ready`, a scoped `gh pr edit` limited to
  `--title`/`--body`/`--body-file`, an anonymous `gh api graphql` query, and the single
  `resolveReviewThread` mutation (so the agent can resolve a review thread it addressed).
  The `git push` entry is narrowed to plain **fast-forward pushes of a single named branch** -
  `git push`, `git push origin <branch>`, `git push -u origin <branch>`. Force pushes
  (`--force`, `-f`, `--force-with-lease`), branch deletion (`--delete`, `-d`, a `:<branch>`
  refspec), `<src>:<dst>` refspecs, `--mirror` and `--all` are **not** in the default
  allow-list - the prompts tell the agent to branch, never to rewrite or delete remote history.
  If a consumer really wants more, opt in via **`bash-allow-append`**, e.g.
  `bash-allow-append: "git push( --force-with-lease)?( .*)?"`.
  `gh pr merge`, `gh pr close`, and `gh pr review` are
  deliberately **never** appended - the agent opens and maintains its own PR but a human
  reviews and merges.
- Use **`bash-allow-append`** to add your project's tooling. Entries are **Go regexes**, each
  anchored to the whole command, comma- or newline-separated:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    # Add project tooling on top of the CLI baseline + the action's git-write append:
    bash-allow-append: "npm( .*)?,pnpm( .*)?,node( .*)?,go test( .*)?"
```

> **Migrating from older versions (pre-CLI v0.121.0):** the `bash-whitelist-commands`,
> `bash-whitelist-commands-append`, `bash-whitelist-patterns`, and
> `bash-whitelist-patterns-append` inputs are **removed**, along with the action's own default
> command/pattern lists - the CLI now owns the read-only baseline. Move everything you used to
> append into the single **`bash-allow-append`** input, and rewrite each entry as a **regex
> anchored to the whole command**: a bare command name no longer matches its arguments, so
> `npm` becomes `npm( .*)?` and `^npm .*` becomes `npm( .*)?`. The baseline itself is
> `tools.bash.mode.all.allow` in `~/.infer/tools.yaml` on the runner. The CLI reads the tools
> policy only from that file - there is no project-level `.infer/` override, so a checked-out
> repository can never widen or replace it. `bash-allow-append` maps to
> `INFER_TOOLS_BASH_ALLOW_APPEND`, which can only append.

**Security notes:**

- Only allow commands you trust the agent to run.
- Entries are evaluated as regex (comma- or newline-separated - no commas _inside_ a single
  pattern).
- The CLI's clean-command guard rejects pipes and chaining (`|`, `;`, `&&`), command
  substitution (`$()`, backticks), and file-writing redirects (`>`, `>>`, `&>file`) before
  matching, so an allow entry cannot be widened that way. Benign redirects (`2>&1`,
  `>/dev/null`) are stripped and allowed. `$VAR` expansion is rejected only in printing or
  publishing commands (`echo`, `printf`, `gh issue/pr create|comment|edit`) - `ls $DIR` is
  allowed.

**Example appends:**

- Node.js projects: `bash-allow-append: "npm( .*)?,pnpm( .*)?,node( .*)?"`
- Python projects: `bash-allow-append: "python3( .*)?,pip( .*)?,pytest( .*)?"`
- Build tools: `bash-allow-append: "cargo( .*)?,cmake( .*)?,mvn( .*)?"`

### Disabling Git Operations (Comment-Only Mode)

By default, the agent can create branches, commits, and pull requests. If you want the agent to only analyze
issues and post comments without making code changes, disable git operations:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    enable-git-operations: false
```

When `enable-git-operations: false`:

- The action does not append the git-write commands or `gh pr create`, so the agent keeps only
  the CLI's read-only baseline (it can still read with `git log` / `gh ... view`, but cannot
  commit, push, or open a PR)
- The agent can only analyze code, provide suggestions, and post comments
- No branches, commits, or pull requests will be created
- Useful for advisory-only workflows or testing the action safely

### Repo Git Hooks

By default the action enables the repository's own git hooks before the agent runs:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
```

- **On by default** (`enable-git-hooks: true`) - the action runs
  `git config core.hooksPath <hooks-path>` on its workspace (default
  `.githooks`, override with `hooks-path` for a non-standard location), so
  every commit the agent makes triggers the repo-defined `pre-commit` hook.
  The repo owns the hook path and contents - the action only turns it on.
- **No hooks, no problem** - when the hooks path does not exist (no `.githooks`
  directory / no hook), the action skips silently and the run is unaffected.
- Set `enable-git-hooks: false` to skip entirely.
  The salvage step commits with `--no-verify` and the agent is prompted to fall
  back to `--no-verify` over losing unpushed work, so a failing hook never
  strands the run's output.

### Git Push Authentication and Checkout persist-credentials

The action authenticates `git push` against the workflow repo itself - both of its push
paths, the agent's in-run push and the always-run salvage step's push, work without a
checkout-persisted credential. The Configure Git step installs a git credential helper
scoped to this GitHub host (from `github.server_url`) that answers push challenges with
the `github-token` input, and the Cleanup step removes the helper and its config again,
so no token outlives the run:

```yaml
- name: Checkout repository
  uses: actions/checkout@v7.0.0
  with:
    # Safe with infer-action: push auth comes from the action's github-token
    # input, so no token is persisted into .git/config in the first place.
    persist-credentials: false
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
```

How the two checkout configurations interact:

- **`persist-credentials: true` (checkout's default)** - checkout persists its
  `AUTHORIZATION` extraheader into `.git/config`; pushes authenticate with it and the
  action's helper is never consulted (helper credentials are only requested after a 401
  challenge, which an already-authenticated push never produces). Behavior is unchanged.
- **`persist-credentials: false`** - nothing is persisted; the action's helper
  authenticates both push paths - the no-token-on-disk posture the helper exists for.
- The helper applies to this GitHub host only, over HTTPS; SSH remotes are untouched.

### Direct Prompt (Manual `workflow_dispatch` Runs)

By default the action triggers from `issues` / `issue_comment` /
`pull_request_review_comment` / `pull_request_review` events and reads the task
from the issue, comment, or review body. To run the agent against a free-text task with
no issue or comment - for example from a manual `workflow_dispatch` form - pass the
text through `direct-prompt`:

```yaml
name: Infer (manual)

on:
  workflow_dispatch:
    inputs:
      prompt:
        description: "Task for the agent to work on"
        required: true
        type: string

permissions:
  contents: write
  pull-requests: write

jobs:
  infer:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v7.0.0

      - uses: inference-gateway/infer-action@main
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          model: deepseek/deepseek-v4-flash
          deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
          direct-prompt: ${{ inputs.prompt }}
```

When `direct-prompt` is non-empty:

- The agent runs against that text instead of an issue/comment body, so no `issues`
  or `issue_comment` event is required - the action works under `workflow_dispatch`
  (or any event).
- There is no issue/PR thread to reply to, so the agent commits its work to a new
  branch and opens a pull request, then the run's result and the PR link are written
  to the workflow **job summary** (and the PR URL is exposed as the `pr-url` output).
- All other inputs (`model`, `skills`, `max-turns`, `compact-auto-at`,
  `bash-allow-append`, provider keys, `debug`, ...) compose as usual. A `/model`
  override embedded in the prompt is honored, just like in event-driven mode.
- Leave `direct-prompt` empty (the default) and event-driven behavior is unchanged.

When `enable-git-operations: false`, direct-prompt runs in advisory mode: the agent
only writes its findings to the job summary (no branch or PR).

## Persistent Agent Memory

Give the agent a **cross-run memory** backed by a git repository. The Infer CLI stores
durable facts as Markdown files under `~/.infer/memory`, with the git backend enabled
it pulls that directory from a remote at run start and commits + pushes when a fact
changes - so what the agent learns in one issue run is available in the next.

**Opt-in and inert by default.** When `memory-repo` is empty no memory env vars are
set and nothing changes for existing users. The action only surfaces the inputs, wires
up auth for the memory remote, and exports the bot committer identity - the CLI (the
source of truth for defaults and sync behavior) does the actual syncing.

Dedicated memory repo over ssh with a [deploy key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys#deploy-keys)
(create the key with write access on the memory repo):

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    memory-repo: git@github.com:my-org/agent-memory.git
    memory-deploy-key: ${{ secrets.MEMORY_DEPLOY_KEY }}
```

Or over https with a token (a fine-grained PAT or GitHub App installation token with
`contents: write` on the memory repo):

```yaml
memory-repo: https://github.com/my-org/agent-memory
memory-token: ${{ secrets.MEMORY_TOKEN }}
```

**Lightest setup - a memory branch of the workflow repo itself.** When `memory-repo`
is an https URL on the same GitHub instance and no credential input is set, the action
falls back to `github-token`, which can already write to the workflow repo. No extra
secret needed - just make sure the job has `contents: write`:

```yaml
memory-repo: https://github.com/${{ github.repository }}
memory-branch: agent-memory
```

Details:

- **Auth scoping.** A deploy key is written to `~/.ssh/infer-memory-deploy-key` and
  wired via `core.sshCommand`, a token is applied as a git `insteadOf` rewrite scoped
  to the memory repo URL. Both are removed again in the action's cleanup step, and
  both credentials are auto-masked in logs and redacted from the cooking comment.
- **Identity.** Memory commits are attributed to the same bot identity as the agent's
  code commits: `<github-app-slug>[bot]` when set, else `github-actions[bot]`
  (exported as `GIT_AUTHOR_*`/`GIT_COMMITTER_*`).
- **Defaults live in the CLI.** Branch `main`, pull on start, push on finish, 60s
  per-git-op timeout, commit message `chore(memory): sync`. The `memory-branch` /
  `memory-sync-on-*` inputs override them only when set.
- **Concurrent runs** pushing the same memory remote are reconciled by the CLI's
  push -> pull-rebase -> retry loop - no action-side locking is needed.
- **Sync is best-effort** - a memory pull/push failure logs a warning and never fails
  the run. An empty remote is adopted on first push.
- **Independent of `enable-git-operations`** - memory sync happens inside the CLI
  process, not through the agent's bash allow-list, so it works in comment-only mode
  too.

> Requires Infer CLI >= v0.127.0 (the default `version` pin already satisfies this).

See [`examples/with-memory.yml`](examples/with-memory.yml) for a complete copy-paste
workflow.

## OpenTelemetry Observability

The action wires OpenTelemetry across everything that runs in the job: the
`infer` CLI, the in-job gateway, and the A2A agent containers - all correlated
into one distributed trace (the CLI propagates `traceparent`/baggage on every
A2A call).

**A local collector runs by default.** Two modes, combinable:

| `otel-collector` | `otel-exporter-otlp-endpoint` | Behavior                                                                                                                        |
| ---------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `true` (default) | empty                         | Temporary local collector, traces fan back to the CLI so the result footer shows the full distributed tree (when `debug: true`) |
| `true` (default) | set                           | Local collector, forwarding traces/metrics/logs to the remote with `otel-exporter-otlp-headers` attached                        |
| `false`          | empty                         | No telemetry beyond the CLI's own local trace files                                                                             |
| `false`          | set                           | CLI, gateway, and agents export directly to the remote endpoint                                                                 |

### Local collector (`otel-collector: true`, the default)

Deploys `otel/opentelemetry-collector-contrib` as a temporary Docker container
(host network) for the duration of the job - this is on by default, set
`otel-collector: "false"` to opt out. The CLI and gateway push to
`localhost:4318`, agent containers to `172.17.0.1:4318`, and the collector fans
traces back to the CLI's local receiver - so the `Traces` section in the result
footer and step summary shows the full tree, including `a2a.request` sub-spans
inside the agents. The `Traces` (and `Stats`) footer sections render only when
`debug: true` - the example below sets it:

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    agents: mock-agent
    debug: true
```

Local mode is traces-first: metrics and logs land in the collector's `debug`
exporter (dumped to the job log during cleanup when `debug: true`). Add
`otel-exporter-otlp-endpoint` to forward all three signals to a real backend.
Requires Docker on the runner (Linux - the same requirement as `agents`). If you
want the raw trace files as a build artifact, add a consumer-side step:

```yaml
- uses: actions/upload-artifact@v7.0.1
  if: always()
  with:
    name: infer-traces
    path: ~/.infer/telemetry/*.jsonl
```

### Remote endpoint (`otel-exporter-otlp-endpoint`)

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    otel-exporter-otlp-endpoint: http://my-collector:4318
    otel-exporter-otlp-headers: "Authorization=Bearer my-otel-token"
```

Note: in remote-only mode the headers are attached to the CLI's exports but not
to the gateway's or agents' - set `otel-collector: "true"` alongside the
endpoint if your backend requires authentication on every producer (the
collector then attaches the headers on the forwarding leg).

### Resource attributes

The CLI adds GitHub Actions context (actor, repo, run id, workflow url) to
`OTEL_RESOURCE_ATTRIBUTES` automatically. Additional attributes can be passed
via the `otel-resource-attributes` input.

### Best-effort & safe

- Telemetry never blocks or fails the run - a missing Docker or a failed
  collector start logs a warning and continues without it.
- The `otel-exporter-otlp-headers` input is secret and auto-masked.
- Honors `dry-run`: the OTel setup step is skipped entirely.
- The collector container is removed in the cleanup step. A hard cancel before
  cleanup can leave it running - harmless on ephemeral GitHub-hosted runners,
  worth knowing on self-hosted ones (ports 4318/4319 must also be free there,
  and `172.17.0.1` assumes the default Docker bridge).

## Working with images

Two independent image capabilities, both powered by the Infer CLI:

### Reading images (screenshots in issues/PRs)

Opt in by setting `vision-model` to any vision-capable model your gateway serves
(requires CLI >= v0.159.0):

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-chat # the session model does NOT need vision
    vision-model: anthropic/claude-haiku-4-5-20251001
    anthropic-api-key: ${{ secrets.ANTHROPIC_API_KEY }}
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
```

This enables the CLI's `ImageDecode` tool (a side-call to `vision-model` through
the gateway) and adds guidance to the system prompt: when the issue or PR text
embeds an image (`![...](url)`), the agent downloads it with WebFetch and reads
it with `ImageDecode` before starting work. The default `web-fetch-domains`
already include the `githubusercontent.com` hosts that
`github.com/user-attachments` links redirect to.

**Limitation:** attachments on **private** repositories redirect to signed URLs
that WebFetch requests unauthenticated, so private-repo screenshots may fail to
download - the agent is instructed to say so and continue with the text. Public
repositories work.

### Generating images

The CLI's `ImageGeneration`/`ImageEdit`/`ImageVariation` tools are **on by
default** and call the gateway's `/v1/images/*` endpoints with
`openai/gpt-image-2` - so image generation already works if you pass
`openai-api-key`. Set `image-model` to use a different image model. Generated
images land in the session's artifacts directory and surface through [Run artifacts](#run-artifacts):
uploaded with the run artifact and embedded inline in the result comment (when
`png`/`jpg`/`jpeg`/`gif`/`webp` and within the 10-image / 5 MB caps, other
formats are listed as files).

## Run artifacts

Files the agent downloads or produces during a run land in the Infer CLI's artifact
directories (`.infer/artifacts` in the workspace, each session's `~/.infer/projects/<project>/artifacts/<session>`
and `~/.infer/artifacts`) - for example a
screenshot an A2A browser agent produced that the agent WebFetched, or any
binary content the CLI auto-saved. With `upload-artifacts: true` (the default),
the action harvests those directories after the run:

- Files matching `artifact-extensions` (case-insensitive - default covers common
  image, text, and document types) are uploaded as a single GitHub Actions run
  artifact named `infer-artifacts-<run_id>`, visible on the run's summary page.
- The result comment gets an **Artifacts** section: `png`, `jpg`, `jpeg`, `gif`
  and `webp` images are embedded inline, everything else - including `svg`,
  which is in the default `artifact-extensions` but is not rendered inline by
  GitHub's camo proxy - is listed with sizes next to a download link for the
  run artifact.
- To make images render in the comment, the action pushes them to an
  `infer-artifacts` branch in the repository (under `<run_id>/`) and embeds
  their raw URLs - run artifacts themselves are auth-gated zips and cannot
  serve inline images. The push happens on private repositories too, only a
  failed push (fork PRs, read-only tokens) makes images fall back to the
  plain file list. Up to 10 images of at most 5 MB each are embedded per run.
- When the run produces nothing, there is no upload and no Artifacts section.

Set `upload-artifacts: "false"` to turn the whole feature off.

## Demo recordings

Set `record-demo: "true"` to let the agent record a short terminal demo of the
feature it just built, then ask for one in the request, e.g.
`@infer add a --hello flag and create a demo`. The recording appears as a GIF in
the result comment (requires CLI >= v0.215.0):

```yaml
- uses: inference-gateway/infer-action@main
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
    record-demo: "true"
```

The flag only makes recording possible. A run records a demo only when its
request - the triggering comment, else the issue or PR that triggered the run,
else the direct prompt - says "demo" or "demonstrate". Every run with the flag
on starts a virtual display (Xvfb) with xterm attached to a tmux session named
`demo` - only a run whose request asks for a demo gets the CLI's
`RecordStart`/`RecordStop` tools, the `tmux`/`ffmpeg` allow-list entries, and
a reminder on the first turn. That reminder points the agent at the CLI's
built-in `demo` skill, which plans
the demo up front, rehearses it unrecorded, records one take (at most 60
seconds) after the work is pushed, and converts it with `ffmpeg` to a single
GIF in the session's artifacts directory. The [run artifacts](#run-artifacts) flow embeds it
in the comment, so keep `upload-artifacts` enabled (the default).

> **Security:** `tmux send-keys` runs any command in the demo shell, so a run
> that asked for a demo gets an unrestricted shell on the runner, bypassing
> the bash allow-list, including credentials on disk such as a token
> persisted by `actions/checkout`. Only enable it on workflows whose triggers
> you trust.

Gate the job so only trusted authors can trigger it (`workflow_dispatch`
already needs write access):

```yaml
jobs:
  infer:
    if: >-
      github.event_name == 'workflow_dispatch' ||
      contains(fromJSON('["OWNER","MEMBER","COLLABORATOR"]'),
        github.event.comment.author_association || github.event.issue.author_association)
```

[`examples/with-demo-recording.yml`](examples/with-demo-recording.yml) is a
complete workflow with this gate.

To demo a desktop GUI app, also set `computer-use: "true"`. It gives the agent
the CLI's Computer tool (screenshot, click, type, key) on the same display, so
it can open the app with `DISPLAY=:99` from the demo shell and click through
it. The display also runs a session D-Bus with AT-SPI (`at-spi2-core`), so the
tool's `accessibility` and `press` actions can reach GTK3/WebKitGTK apps by
element name and those apps start without the accessibility-bus stall. Apps
without an AT-SPI tree still need screenshots, so use a vision-capable model or
set `vision-model`. `computer-use` also works without `record-demo`, for GUI work
that needs no recording. Because the Computer tool can type into the xterm, it
gives **every** run an unrestricted shell, not only runs that asked for a demo,
so use the same trusted-author `if:` gate.
[`examples/with-computer-use.yml`](examples/with-computer-use.yml) wires
`computer-use`, `apt` for a GTK3 app, and `vision-model` with its provider key
behind that gate.

## Dry-run / Local Testing

Set `dry-run: true` to run the whole action in a **plan-only** mode - ideal for
trying a workflow locally with [`act`](https://github.com/nektos/act) before it
ever runs for real:

```yaml
- uses: ./ # or inference-gateway/infer-action@<tag>
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    dry-run: true
```

In dry-run the action:

- **Forces the bundled mock agent** - no real CLI install and no provider token,
  so it composes with any `model` without spending anything.
- **Simulates every GitHub mutation.** Instead of creating/updating a comment, the
  eyes reaction, the "I'm cooking..." comment, comment zones, or the spinner, it
  prints a `[dry-run] would ...` line (e.g. `[dry-run] would create a github issue
comment on issue #1 (https://github.com/owner/repo/issues/1)`). Secret values are
  still redacted in the printed bodies.
- **Prints a DRY RUN banner** with the exact `SYSTEM` / `TASK` / `REMINDER` prompts
  and the resolved bash allow-list append (the entries the action adds on top of the
  CLI's read-only baseline) the agent would receive.
- **Keeps GitHub reads real**, so you see the actual target issue/PR/comment thread.
  Reads degrade gracefully when no token is available (a public-repo read still
  works unauthenticated, otherwise it warns and continues with env-derived data).

Ready-to-run example workflows and the
`task test:issue | test:comment | test:review | test:direct` helpers live in [`examples/local/`](examples/local) - see
[examples/README.md](examples/README.md#testing-locally-with-act).

## Complete Workflow Example

```yaml
name: Infer Action

on:
  issues:
    types:
      - opened
      - edited
  issue_comment:
    types:
      - created
  pull_request_review_comment:
    types:
      - created
  pull_request_review:
    types:
      - submitted

permissions:
  issues: write
  contents: write
  pull-requests: write

jobs:
  infer:
    runs-on: ubuntu-24.04

    steps:
      - name: Checkout repository
        uses: actions/checkout@v7.0.0

      - name: Run Infer Agent
        uses: inference-gateway/infer-action@main
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          trigger-phrase: "@infer"
          model: deepseek/deepseek-v4-flash
          deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}
          max-turns: 50
```

## How It Works

1. **Trigger Detection**: The action monitors issues, comments, submitted PR
   reviews, and inline PR review comments for your configured trigger phrase
   (default: `@infer`).
   Optionally, you can specify a model override using
   `/model provider/model-name` in the trigger message. Context stays lean:
   conversation triggers include the opening body plus the last 3 human
   comments (older ones are summarised as an "N earlier comments omitted"
   note), and a ping on an inline review comment gives the agent only that
   code section (file, line, diff hunk) - when the ping is a reply, the whole
   review thread is included so earlier suggestions stay visible
2. **Skill Loading** (optional): If the `skills` input lists any skills, they
   are installed into the runner's user-global skill directory (`~/.infer/skills/`)
   and enabled for the agent
3. **A2A Agent Setup** (optional): If the `agents` input lists any A2A agents,
   they are registered and enabled, A2A is turned on, and `infer headless` starts
   each one as a local Docker container the model can delegate to (see
   [Spinning up A2A Agents](#spinning-up-a2a-agents))
4. **Plan Creation**: The agent uses TodoWrite to track its plan, the action's
   runner mirrors the todos to the issue comment in real time as the agent
   makes progress
5. **Agent Execution**: The agent runs with your specified model (or the
   override model if provided). For code-change requests, the agent creates
   the `fix/issue-{number}` working branch and pushes it _before_ any file
   edits, then commits and pushes after each completed todo so partial work
   survives even if the run is cut short. The runner configures the CLI's
   native reminders (passed via `INFER_REMINDERS_CONFIG` with `merge: true`,
   CLI >= v0.130.0): a periodic nudge to keep the branch, draft PR, and pushes
   current, a wrap-up reminder near the turn limit telling the agent to commit
   and push everything now, and a `post_tool` `on_failure` nudge that re-states
   the "a failed call means the change did not happen" rule after each _failed_
   tool call on writable runs. With `time-budget-minutes` set, the runner also
   composes a wall-clock wrap-up reminder on the `elapsed_minutes` trigger that
   fires at 80% of the budget (like the turn-limit one, only on writable runs),
   telling the agent the same commit-and-push-now message before the clock ends
   the run. These merge onto the CLI's built-in defaults, so
   the built-in todo-hygiene and memory reminders stay intact. Power users can
   pass their own `reminders-config` YAML as the base: the action appends its
   reminders to it, and an entry with the same name replaces the action's
6. **Pull Request Creation**: The agent opens a **draft** pull request with
   `gh pr create --draft --body-file` (writing the description to a file first
   to avoid shell-quoting problems) as soon as its first commit is pushed,
   then marks it ready with `gh pr ready` once all work is pushed and checks
   pass. After the agent exits, the `report` step looks up the open PR for
   the branch and adds its URL to the issue comment - if the agent left a thin
   body (e.g. a bare `Fixes #{number}`), it backfills a real summary from the
   commit log. The agent is blocked from merging, closing, or reviewing PRs
7. **Result Posting**: The action posts a final summary to the same issue
   comment with:
   - Status icon and exit code - success / failure / stopped early
     (timeout, max-turns limit, salvaged or otherwise unfinished work)
   - The agent's final response, shown as a visible (non-collapsed) section
     directly under the status header
   - The model that was used
   - Token usage for the run (prompt / completion / total, plus request count)
   - Per-session cost for the run (input / output / total), when the CLI reports pricing
   - Total tool calls made, with the run's success rate
   - Any failed tool calls (collapsed, shown when `debug: true`)

## Pull Request Workflow

When the agent needs to make code changes to resolve an issue, the agent owns
the git/PR flow on the happy path - with an `always()` **salvage step** as a
model-independent safety net that recovers the work if the agent skips it (or if
the job times out before it finishes):

1. **Agent creates the working branch** `fix/issue-{number}` and pushes it
   _before_ any file edits - this is the first thing the agent does for any
   code-change request, so partial progress is recoverable if the run ends
   early
2. **Agent commits and pushes after each completed todo** - using
   Conventional Commits - rather than batching everything to the end, after
   running the repo's own checks (lint / format / tests) and fixing failures
3. **Agent opens a draft pull request** with `gh pr create --draft --body-file`
   as soon as its first commit is pushed, writing the description to a file
   first (to avoid shell-quoting problems) - the title plus a real body
   (`Resolves #{number}`, a `## Summary`, and a `## Changes` list) - then marks
   it ready with `gh pr ready` once all work is pushed and checks pass
4. **The report step links the PR** in the issue comment by looking up the open
   PR for the branch after the agent exits. As a safety net it backfills the PR
   body from the commit log when the agent left it thin (empty or a bare
   `Fixes #{number}`)
5. **The salvage step rescues unpushed work on every outcome** - when a weak
   model skips the flow above, when the job times out mid-run, _and when the
   agent exits "successfully" without ever pushing_. If the agent edited files
   but never branched/committed/pushed/opened a PR (or left commits unpushed),
   it commits the work onto a `fix/issue-{number}` branch (never
   `main`/`master`), pushes it, and opens a **draft** PR titled `… (salvaged)` -
   so your work is never lost just because the model ignored its instructions
   or the run was cut short. On a pull-request run it pushes the leftover work
   to the existing PR branch instead. It never opens a duplicate (an existing
   open/merged/closed PR for the branch blocks creation) and never merges.
   Because it runs as an `always()` step it survives a job `timeout-minutes`
   cancellation that kills the agent mid-run. A salvaged run is reported as a
   ⚠️ stopped-early status, never ✅ (see the `stopped-early` / `timed-out`
   outputs)

The runner is ephemeral: the branch-first / commit-per-todo discipline plus the
`always()` salvage step are what make the workflow resilient to mid-run
termination, job `timeout-minutes` cancellations, max-turns limits, and provider
errors. `max-turns` is counted in turns, so a slow run (a flash-tier model, browser use on
software WebGL) can spend the job's `timeout-minutes` before its wrap-up turn arrives and be killed
mid-read with nothing to salvage. `time-budget-minutes` adds the clock through the CLI (>= v0.232.0):
the wrap-up reminder fires at 80% of it (the `elapsed_minutes` reminder trigger), and at 100% the
CLI's `agent.max_duration_minutes` ends the run after the current tool call with exit code 3, which
is reported as timed out. Keep it under `timeout-minutes`, and under 60 minutes when `github-token`
comes from `create-github-app-token`, since that token lives one hour and the salvage and report
steps need it alive. Because CI runs only _after_ the job ends, the agent runs the
repo's checks locally before committing rather than relying on CI feedback it
can't see.

### Required Permissions

For the pull request workflow to work, your workflow must have these permissions:

```yaml
permissions:
  issues: write # Post comments and read issue details
  contents: write # Create branches and commit changes
  pull-requests: write # Create pull requests
```

## Inputs

| Input                         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required | Default                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------------------------- |
| `github-token`                | GitHub token for API access                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Yes      | -                          |
| `github-app-slug`             | Slug of the GitHub App whose bot identity authors the agent's commits (e.g. `infer-bot`). Resolved via `GET /users/{slug}[bot]` (skipped when `github-app-user-id` is provided). Falls back to `github-actions[bot]` when empty or on failure                                                                                                                                                                                                                                                                                                                                                                                                      | No       | `''`                       |
| `github-app-user-id`          | Numeric user id of the GitHub App bot (`<slug>[bot]`). Used directly to build the commit author email, skipping the `GET /users/{slug}[bot]` lookup. Prefer passing it from a step that already resolved it (the reusable workflow does) so attribution does not depend on a second API call                                                                                                                                                                                                                                                                                                                                                       | No       | `''`                       |
| `trigger-phrase`              | Phrase to trigger the agent                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | No       | `@infer`                   |
| `direct-prompt`               | Free-text task to run directly (bypasses issue/comment triggers, enables `workflow_dispatch` runs)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | No       | `''`                       |
| `model`                       | AI model to use                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Yes      | -                          |
| `version`                     | Infer CLI version to install (the tarball download is checksum-verified against the release's `checksums.txt` before extraction; releases without a checksum file install unverified with a `::warning::` )                                                                                                                                                                                                                                                                                                                                                                                                                                        | No       | `v0.276.3`                 |
| `ollama-cloud-api-key`        | Ollama Cloud API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | No\*     | -                          |
| `groq-api-key`                | Groq API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | No\*     | -                          |
| `llamacpp-api-key`            | llama.cpp API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | No\*     | -                          |
| `openai-api-key`              | OpenAI API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | No\*     | -                          |
| `cloudflare-api-key`          | Cloudflare API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | No\*     | -                          |
| `cohere-api-key`              | Cohere API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | No\*     | -                          |
| `anthropic-api-key`           | Anthropic API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | No\*     | -                          |
| `deepseek-api-key`            | DeepSeek API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | No\*     | -                          |
| `google-api-key`              | Google API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | No\*     | -                          |
| `mistral-api-key`             | Mistral API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | No\*     | -                          |
| `minimax-api-key`             | MiniMax API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | No\*     | -                          |
| `moonshot-api-key`            | Moonshot API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | No\*     | -                          |
| `nvidia-api-key`              | Nvidia API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | No\*     | -                          |
| `zai-api-key`                 | Zai API key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | No\*     | -                          |
| `llamacpp-api-url`            | llama.cpp API URL                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | No\*     | -                          |
| `ollama-api-url`              | Ollama API URL                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | No\*     | -                          |
| `max-turns`                   | Maximum agent iterations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | No       | `150`                      |
| `time-budget-minutes`         | Wall-clock budget for the agent run in whole minutes (CLI >= v0.232.0): the wrap-up reminder is sent at 80% of it and the CLI ends the run at 100% (exit code 3), so salvage and report run inside the job. Keep it under `timeout-minutes`, and under 60 with a `create-github-app-token` token                                                                                                                                                                                                                                                                                                                                                   | No       | `` (off)                   |
| `effort`                      | Reasoning effort for models that expose one: `none`, `minimal`, `low`, `medium`, `high`, `xhigh` or `max`. Each model takes a subset of them. Empty leaves the provider default in place                                                                                                                                                                                                                                                                                                                                                                                                                                                           | No       | `''`                       |
| `custom-instructions`         | Additional instructions appended to default behavior                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | No       | `''`                       |
| `system-prompt-issue`         | Override the bundled system prompt for issue triggers. Substitutes `{{issueNumber}}`. REPLACES (not merges with) the default - an override missing the git-safety block emits a `::warning::`. See [Overriding System Prompts](#overriding-system-prompts)                                                                                                                                                                                                                                                                                                                                                                                         | No       | `''`                       |
| `system-prompt-pr`            | Override the bundled system prompt for PR-comment triggers on same-repo PRs. Substitutes `{{prNumber}}`, `{{headRef}}`, `{{baseRef}}`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | No       | `''`                       |
| `system-prompt-pr-fork`       | Override the bundled system prompt for PR-comment triggers on fork PRs (view-only). Substitutes `{{prNumber}}`, `{{headRef}}`, `{{headRepoFullName}}`, `{{baseRef}}`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | No       | `''`                       |
| `system-prompt-direct`        | Override the bundled system prompt for direct-prompt (`workflow_dispatch`) runs. No variables                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | No       | `''`                       |
| `task-issue`                  | Override the bundled task template for issue triggers. Substitutes `{{issueNumber}}`, `{{issueTitle}}`, `{{issueBody}}`, `{{triggeringCommentSection}}`, `{{existingWorkSection}}`, `{{recentCommentsSection}}`                                                                                                                                                                                                                                                                                                                                                                                                                                    | No       | `''`                       |
| `task-pr`                     | Override the bundled task template for PR conversation comments and submitted reviews. Substitutes `{{prNumber}}`, `{{prTitle}}`, `{{headRef}}`, `{{baseRef}}`, `{{forkNotice}}`, `{{prBody}}`, `{{triggerSection}}`, `{{otherCommentsSection}}`, `{{diffStatSection}}`, `{{ciChecksSection}}`. Does **not** apply to inline review-comment triggers (`pull_request_review_comment`), which always use the bundled `task-pr-review.md` template (`{{prNumber}}`, `{{prTitle}}`, `{{headRef}}`, `{{baseRef}}`, `{{forkNotice}}`, `{{filePath}}`, `{{lineInfo}}`, `{{diffHunk}}`, `{{threadSection}}`, `{{triggerSection}}`) - no input overrides it | No       | `''`                       |
| `task-direct`                 | Override the bundled task template for direct-prompt runs. Substitutes `{{prompt}}`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | No       | `''`                       |
| `reminders-config`            | Your own reminders YAML, used as the base of `INFER_REMINDERS_CONFIG`. The action's reminders (`infer-action-context`, `infer-action-wrap-up`, `infer-action-wrap-up-time` when `time-budget-minutes` is set, `infer-action-failed-tool`, and `infer-action-record-demo` when a run asked for a demo) are appended to your `reminders:` list, an entry with the same name replaces the action's. Your `enabled` and `merge` keys are kept (`merge: true` keeps the CLI's built-in reminders). Needs CLI >= v0.130.0 - see the CLI `config/reminders.go` for the schema                                                                             | No       | `''`                       |
| `skills`                      | Newline-separated list of skills installed via `infer skills install`. Auto-enables skills.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | No       | `''`                       |
| `skills-discovery`            | Enable catalog skill discovery (default: `true`). When true, the agent sees the full published skill catalog and downloads a skill on demand when a prompt names it. Sets `INFER_AGENT_SKILLS_ENABLED=true`. **Security:** In headless CI a named skill downloads with no approval gate. On public repos the prompt text comes from third parties. Set to `false` to disable. The feature needs CLI >= v0.156.1, but the action as a whole requires >= v0.166.0 (the runner invokes `infer headless` - see [Using Specific CLI Version](#using-specific-cli-version)).                                                                             | No       | `true`                     |
| `skills-repository`           | GitHub repository hosting the skill catalog (default: `inference-gateway/skills`). Redirects install shorthand, on-demand downloads, and the catalog index in one setting. Maps to `INFER_AGENT_SKILLS_REPOSITORY`.                                                                                                                                                                                                                                                                                                                                                                                                                                | No       | `inference-gateway/skills` |
| `plugins`                     | Newline-separated list of plugins installed via `infer plugins install --yes`. Content-only mapping (skills + instructions) - plugin code is never executed. See [Loading Infer Plugins](#loading-infer-plugins)                                                                                                                                                                                                                                                                                                                                                                                                                                   | No       | `''`                       |
| `agents`                      | Comma/newline-separated list of A2A agents to run as local Docker containers (first-party names like `browser-agent`, `name:tag` pairs like `browser-agent:lightpanda`, or `name=oci-image` pairs). Registers + enables each, turns on A2A, and defaults them to the main `model`. Requires Docker. See [Spinning up A2A Agents](#spinning-up-a2a-agents)                                                                                                                                                                                                                                                                                          | No       | `''`                       |
| `bash-allow-append`           | Go regex entries appended to the CLI's read-only bash allow-list (e.g., `npm( .*)?,pnpm( .*)?`), each is anchored to the whole command. See [Bash Commands](#bash-commands-allow-list)                                                                                                                                                                                                                                                                                                                                                                                                                                                             | No       | `''`                       |
| `web-fetch-domains`           | Domains the WebFetch tool may use, passed as the `INFER_TOOLS_WEB_FETCH_ALLOWED_DOMAINS` env var (maps to `tools.web_fetch.allowed_domains`, replaces the CLI default). Empty = `github.com,raw.githubusercontent.com,api.github.com` plus the `githubusercontent.com` hosts issue/PR image attachments redirect to                                                                                                                                                                                                                                                                                                                                | No       | `''`                       |
| `vision-model`                | `provider/model` of a vision-capable model for the CLI's image annotator (`INFER_VISION_ANNOTATOR_MODEL` + `INFER_VISION_ANNOTATOR_ENABLED=true`). Enables the `ImageDecode` tool so the agent can read screenshots/diagrams embedded in issues and PRs. Needs that provider's API key and CLI >= v0.159.0. Empty = image understanding off. See [Working with images](#working-with-images)                                                                                                                                                                                                                                                       | No       | `''`                       |
| `image-model`                 | `provider/model` for the ImageGeneration/ImageEdit/ImageVariation tools' one-off `/v1/images/*` requests (`INFER_TOOLS_IMAGE_GENERATION_MODEL` etc.). Empty = CLI default (`openai/gpt-image-2`, needs `OPENAI_API_KEY`). See [Working with images](#working-with-images)                                                                                                                                                                                                                                                                                                                                                                          | No       | `''`                       |
| `apt`                         | Newline- or space-separated list of apt packages to install before the agent runs (Debian/Ubuntu runners only). Downloaded `.deb` files are cached with `actions/cache`, keyed on the runner OS, architecture, and the normalized package list, repeat runs with the same list skip the re-download, and cache failures fall back to a normal uncached install. See [Apt Packages](#apt-packages)                                                                                                                                                                                                                                                  | No       | `''`                       |
| `languages`                   | Newline- or space-separated list of programming languages whose toolchains to install before the agent runs. Supported: `go`, `rust`, `node` (alias: `typescript`), `python`. For `go`, `node`/`typescript` and `python` a version file (`go.mod`, `.nvmrc`, `.python-version`) at the repository root is respected - without one the runner's pre-installed toolchain is used. `rust` always installs the latest stable toolchain. See [Language Toolchains](#language-toolchains)                                                                                                                                                                | No       | `''`                       |
| `memory-repo`                 | Git remote URL backing the agent's persistent cross-run memory (ssh or https). Enables the CLI's memory git backend: pull on run start, commit + push when a fact changes. Empty = feature off. See [Persistent Agent Memory](#persistent-agent-memory)                                                                                                                                                                                                                                                                                                                                                                                            | No       | `''`                       |
| `memory-branch`               | Branch of `memory-repo` to sync (`INFER_MEMORY_BACKEND_GIT_BRANCH`). Empty = CLI default (`main`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | No       | `''`                       |
| `memory-sync-on-start`        | Pull memory at run start: `pull` or `off` (`INFER_MEMORY_BACKEND_GIT_SYNC_ON_START`). Empty = CLI default (`pull`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | No       | `''`                       |
| `memory-sync-on-finish`       | Push memory changes at run finish: `push` or `off` (`INFER_MEMORY_BACKEND_GIT_SYNC_ON_FINISH`). Empty = CLI default (`push`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | No       | `''`                       |
| `memory-deploy-key`           | SSH private key (e.g. a deploy key with write access) authenticating an ssh `memory-repo`. Secret, auto-masked. See [Persistent Agent Memory](#persistent-agent-memory)                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | No       | `''`                       |
| `memory-token`                | Token authenticating an https `memory-repo` (scoped git insteadOf rewrite). Secret, auto-masked. Empty on a same-instance https URL = falls back to `github-token`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | No       | `''`                       |
| `enable-git-operations`       | Enable git operations and PR creation. Set to `false` for comment-only mode                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | No       | `true`                     |
| `enable-git-hooks`            | Enable the repo's own git hooks before the agent runs (`git config core.hooksPath <hooks-path>`) so the agent's commits trigger its `pre-commit` - skipped silently when the hooks path does not exist. See [Repo Git Hooks](#repo-git-hooks)                                                                                                                                                                                                                                                                                                                                                                                                      | No       | `true`                     |
| `hooks-path`                  | Hooks directory wired to `git config core.hooksPath` while `enable-git-hooks` is true (workspace-local only)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | No       | `.githooks`                |
| `enable-heuristic-redaction`  | Apply regex heuristics to redact unknown token shapes (`ghp_*`, `github_pat_*`, `sk-*`, `AIza*`, `xox[bpoa]-*`, JWTs) from the cooking comment and step summary, on top of the known-value redaction that always runs. May false-positive on legitimate strings                                                                                                                                                                                                                                                                                                                                                                                    | No       | `false`                    |
| `review-inline`               | When `true` and the run is in review mode, submit a real GitHub PR review with inline, line-anchored comments (including suggestion blocks): an approval when the PR is ready with no findings, otherwise a comment review. See [Review Mode](#review-mode)                                                                                                                                                                                                                                                                                                                                                                                        | No       | `false`                    |
| `debug`                       | Enable debug logs, stdout stream events (reminder injection, compaction triggers), and stdout transcript mirroring (unless `mirror-agent-logs: "false"`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | No       | `false`                    |
| `compact-auto-at`             | Auto-compaction threshold as % of model context window. Valid range 20-100                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | No       | `80`                       |
| `mirror-agent-logs`           | Mirror the agent's verbose stdout transcript to the workflow log. Empty (the default) follows `debug`, set `"false"` to stay muted even in debug, `"true"` to mirror regardless. stderr (crashes, stack-traces) is always mirrored regardless. The `/tmp/agent-output.txt` file that the report step reads for the comment footer is always written. A minimal heartbeat still prints.                                                                                                                                                                                                                                                             | No       | `""` (follows `debug`)     |
| `no-color`                    | Disable colored output from Infer CLI commands (passes `--no-colors` to the `infer` invocations the action makes) - avoids raw ANSI escape sequences (mojibake) in the result comment from piped command output                                                                                                                                                                                                                                                                                                                                                                                                                                    | No       | `false`                    |
| `show-footer`                 | Show the result footer in the cooking comment. When `false`, the entire result section (status header, agent response, metadata, token usage, cost, tool-call stats, traces, logs, and the attribution line) is omitted from the comment. The step summary and action outputs are still written regardless                                                                                                                                                                                                                                                                                                                                         | No       | `true`                     |
| `upload-artifacts`            | Collect files the agent left in the Infer artifact directories (`.infer/artifacts`, `~/.infer/projects/*/artifacts` and `~/.infer/artifacts`) after the run, upload them as a run artifact (`infer-artifacts-<run_id>`), and render an Artifacts section in the result comment - images embedded inline (via the repo's `infer-artifacts` branch), other files listed with the download link. See [Run artifacts](#run-artifacts)                                                                                                                                                                                                                  | No       | `true`                     |
| `artifact-extensions`         | Comma-separated, case-insensitive list of file extensions eligible for collection when `upload-artifacts` is enabled                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | No       | `png,jpg,...` (see action) |
| `record-demo`                 | Let the agent record a terminal demo when the request asks for one ("demo"/"demonstrate"), embedded as a GIF in the result comment: Xvfb + xterm + tmux session `demo`, `RecordStart`/`RecordStop` without approval (60 s cap), and a first-turn reminder to follow the CLI's `demo` skill. **A run that asked for a demo gets an unrestricted shell on the runner** via `tmux send-keys`. Ubuntu runners, CLI >= v0.215.0. See [Demo recordings](#demo-recordings)                                                                                                                                                                                | No       | `false`                    |
| `computer-use`                | Give the agent the CLI's Computer tool (screenshot, click, type, key) on the same virtual display as `record-demo`, to drive desktop GUI apps. The display runs a session D-Bus with AT-SPI (`at-spi2-core`), so `accessibility`/`press` reach GTK3/WebKitGTK apps by name, apps without an AT-SPI tree need a vision-capable model or `vision-model`. **Every run gets an unrestricted shell on the runner** via the display's xterm. Ubuntu runners. See [Demo recordings](#demo-recordings)                                                                                                                                                     | No       | `false`                    |
| `dry-run`                     | Plan-only local-testing mode: forces the bundled mock agent, simulates every GitHub mutation (`[dry-run] would ...`), prints the SYSTEM/TASK/REMINDER prompts and bash allow-list, reads run                                                                                                                                                                                                                                                                                                                                                                                                                                                       | No       | `false`                    |
| `mock-agent-scenario`         | Mock scenario the bundled mock agent runs when `dry-run: true` - `happy`, `failures`, `no-todos`, `empty`, `incomplete`, `no-git`, `commit-no-push`, or `hang`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | No       | `happy`                    |
| `otel-exporter-otlp-endpoint` | OpenTelemetry OTLP HTTP endpoint (e.g. `http://localhost:4318`). Empty (default) = no remote export - under the default `otel-collector: true` the local collector still runs and the CLI still exports to it. Passed through to the `infer` CLI subprocess. Maps to `OTEL_EXPORTER_OTLP_ENDPOINT`.                                                                                                                                                                                                                                                                                                                                                | No       | `''`                       |
| `otel-exporter-otlp-headers`  | Comma-separated key=value headers for OTLP HTTP requests (e.g. `Authorization=Bearer my-token`). Secret, auto-masked. Passed through to the `infer` CLI subprocess. Maps to `OTEL_EXPORTER_OTLP_HEADERS`.                                                                                                                                                                                                                                                                                                                                                                                                                                          | No       | `''`                       |
| `otel-service-name`           | Value for the `service.name` resource attribute. Defaults to `infer-action`. Passed through to the `infer` CLI subprocess. Maps to `OTEL_SERVICE_NAME`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | No       | `infer-action`             |
| `otel-resource-attributes`    | Extra resource attributes in `key=val,key2=val2` format. Passed through to the `infer` CLI subprocess. Maps to `OTEL_RESOURCE_ATTRIBUTES`. The CLI also adds GitHub Actions context automatically.                                                                                                                                                                                                                                                                                                                                                                                                                                                 | No       | `''`                       |
| `otel-collector`              | Deploy a temporary OTel collector (Docker, host network) for the job. CLI, in-job gateway, and A2A agents push traces/metrics/logs to it, traces fan back to the CLI so the result footer shows the full distributed tree (when `debug: true`). Combines with `otel-exporter-otlp-endpoint` to forward all signals to a remote with headers attached. On by default - set to `false` to opt out. Best-effort, never fails.                                                                                                                                                                                                                         | No       | `true`                     |

\* Required if using the corresponding provider

## Outputs

| Output                    | Description                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `result`                  | Human-readable result message                                                                                                                                                                    |
| `exit-code`               | Exit code from the agent command: `2` at the turn limit, `3` at the time budget (normalised to `0` on a job-timeout stop, where the work is recovered)                                           |
| `pr-url`                  | URL of the pull request the agent opened, or the draft PR the salvage step opened for left-behind work (empty if none)                                                                           |
| `run-duration-ms`         | Wall-clock duration of the agent run in milliseconds (0 if unavailable)                                                                                                                          |
| `stopped-early`           | `true` if the agent stopped before finishing (unfinished todos, uncommitted or unpushed work, a job-timeout stop, or work the salvage step had to rescue)                                        |
| `timed-out`               | `true` if the job hit its `timeout-minutes`, or the run its `time-budget-minutes`, before the agent finished - work is recovered into a draft PR and reported as ⚠️ stopped early, not a failure |
| `failed-tool-calls-count` | Number of failed tool calls detected in agent output                                                                                                                                             |
| `total-tool-calls-count`  | Total number of tool calls made by the agent                                                                                                                                                     |
| `action-version`          | The ref the action ran at (`github.action_ref`): a version tag or a commit SHA, linked in the result footer and cooking comment                                                                  |
| `cli-version`             | Infer CLI tag installed (the latest CLI release when the `version` input is empty, empty in dry-run)                                                                                             |

Both versions also land on the workflow step summary and stay visible even when `show-footer: false` omits the comment footer.

### Using the outputs

Give the action step an `id`, then an `if: always()` follow-up step can read the run's outcome. The example
writes it to the job summary and fails only on an unexpected exit code: `0` finished, `2` hit the turn limit,
`3` hit the time budget (a job-timeout stop is normalised to `0`), anything else is a real failure.
`timed-out` and `stopped-early` are informational - the work is recovered into a draft PR, not a failure.
The complete workflow is [`examples/with-time-budget.yml`](examples/with-time-budget.yml).

```yaml
- uses: inference-gateway/infer-action@main
  id: infer
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
    model: deepseek/deepseek-v4-flash
    deepseek-api-key: ${{ secrets.DEEPSEEK_API_KEY }}

- name: Report run outcome
  if: always()
  env:
    EXIT_CODE: ${{ steps.infer.outputs.exit-code }}
    TIMED_OUT: ${{ steps.infer.outputs.timed-out }}
    STOPPED_EARLY: ${{ steps.infer.outputs.stopped-early }}
    PR_URL: ${{ steps.infer.outputs.pr-url }}
  run: |
    {
      echo "### Infer agent outcome"
      echo ""
      echo "| Output | Value |"
      echo "| --- | --- |"
      echo "| exit-code | ${EXIT_CODE:-empty} |"
      echo "| timed-out | ${TIMED_OUT:-empty} |"
      echo "| stopped-early | ${STOPPED_EARLY:-empty} |"
      echo "| pr-url | ${PR_URL:-empty} |"
    } >> "$GITHUB_STEP_SUMMARY"
    case "$EXIT_CODE" in
      0|2|3) echo "Exit code $EXIT_CODE is an expected ending" ;;
      "") echo "Agent did not run" ;;
      *) echo "::error::unexpected exit code $EXIT_CODE" && exit 1 ;;
    esac
```

## Supported Models

Models use the `provider/model` format. Each prefix below needs the matching input from the
[Inputs](#inputs) table.

| Provider     | Prefix          | Input                                     | Example model                |
| ------------ | --------------- | ----------------------------------------- | ---------------------------- |
| Anthropic    | `anthropic/`    | `anthropic-api-key`                       | `anthropic/claude-opus-5-5`  |
| Cloudflare   | `cloudflare/`   | `cloudflare-api-key`                      | -                            |
| Cohere       | `cohere/`       | `cohere-api-key`                          | -                            |
| DeepSeek     | `deepseek/`     | `deepseek-api-key`                        | `deepseek/deepseek-v4-flash` |
| Google       | `google/`       | `google-api-key`                          | `google/gemini-3-pro`        |
| Groq         | `groq/`         | `groq-api-key`                            | -                            |
| llama.cpp    | `llamacpp/`     | `llamacpp-api-url` (+ `llamacpp-api-key`) | `llamacpp/qwen3-8b`          |
| MiniMax      | `minimax/`      | `minimax-api-key`                         | -                            |
| Mistral      | `mistral/`      | `mistral-api-key`                         | -                            |
| Moonshot     | `moonshot/`     | `moonshot-api-key`                        | `moonshot/kimi-k2`           |
| Nvidia       | `nvidia/`       | `nvidia-api-key`                          | -                            |
| Ollama       | `ollama/`       | `ollama-api-url`                          | `ollama/qwen3:1.7b`          |
| Ollama Cloud | `ollama_cloud/` | `ollama-cloud-api-key`                    | `ollama_cloud/glm-5.3-flash` |
| OpenAI       | `openai/`       | `openai-api-key`                          | `openai/gpt-5`               |
| Zai          | `zai/`          | `zai-api-key`                             | -                            |

Self-hosted servers are covered in [Self-hosted models](#self-hosted-models).

## Security Best Practices

1. **Never commit API keys** - Always use GitHub Secrets
2. **Use minimal permissions** - Only grant necessary workflow permissions
3. **Review agent outputs** - Monitor what the agent posts to your issues
4. **Set appropriate max-turns and time-budget-minutes** - Prevent runaway execution, in turns and on the clock
5. **Carefully extend the bash allow-list** - Only add commands you trust the AI to execute via
   `bash-allow-append`. The CLI's read-only baseline is safe by default

## Setting Up Secrets

1. Go to your repository settings
2. Navigate to "Secrets and variables" → "Actions"
3. Click "New repository secret"
4. Add your API key(s):
   - `ANTHROPIC_API_KEY`
   - `DEEPSEEK_API_KEY`
   - `OPENAI_API_KEY`
   - `GOOGLE_API_KEY`

The secret must match the provider prefix of your `model` - e.g. a `deepseek/...` model needs `DEEPSEEK_API_KEY`.

## Troubleshooting

### Action doesn't trigger

- Ensure your trigger phrase matches exactly (case-sensitive)
- Check that the workflow has proper event triggers (`issues`, `issue_comment`,
  `pull_request_review_comment`, `pull_request_review`)
- Verify workflow permissions include `issues: write`

### Agent fails to run

- Check that the correct API key is provided for your chosen model
- Verify the model name is correct
- Review the action logs for specific error messages

### Comments not posting

- Ensure `github-token` has write permissions
- Check that the workflow has `issues: write` permission

### Pull requests not being created

- Verify the workflow has `contents: write` permission for branch creation
- Ensure the workflow has `pull-requests: write` permission
- Check that the repository allows pull requests from workflows
- Review the action logs for git/gh CLI errors

## License

Apache-2.0

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

- [Report Issues](https://github.com/inference-gateway/infer-action/issues)
- [CLI Documentation](https://docs.inference-gateway.com/cli)
- [Inference Gateway](https://github.com/inference-gateway/inference-gateway)
