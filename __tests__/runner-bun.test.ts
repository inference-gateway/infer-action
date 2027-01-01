import { describe, expect, test } from "bun:test";
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const action = await Bun.file(new URL("../action.yml", import.meta.url)).text();

function stepScript(id: string): string {
  const step = action
    .split(/\n {4}- name: /)
    .find((s) => s.includes(`id: ${id}\n`));
  if (!step) throw new Error(`no step with id ${id}`);
  const body = step.split("      run: |\n")[1] ?? "";
  return body
    .split("\n")
    .map((line) => line.replace(/^ {8}/, ""))
    .join("\n");
}

function runWithBun(version: string | undefined): string {
  const dir = mkdtempSync(join(tmpdir(), "runner-bun-"));
  const output = join(dir, "output");
  writeFileSync(output, "");
  if (version !== undefined) {
    writeFileSync(join(dir, "bun"), `#!/bin/sh\necho ${version}\n`);
    chmodSync(join(dir, "bun"), 0o755);
  }
  const ran = Bun.spawnSync(["bash", "-c", stepScript("runner-bun")], {
    env: { PATH: `${dir}:/usr/bin:/bin`, GITHUB_OUTPUT: output },
  });
  expect(ran.exitCode).toBe(0);
  return readFileSync(output, "utf8");
}

describe("Reuse a compatible Bun already on the runner", () => {
  test("a Bun of the pinned minor version is left in place", () => {
    const pinned = /pinned=(\d+)\.(\d+)\.\d+/.exec(runWithBun(undefined));
    expect(pinned).not.toBeNull();
    const sameMinor = `${pinned![1]}.${pinned![2]}.0`;
    expect(runWithBun(sameMinor)).toContain("compatible=true");
  });

  test("no Bun, or one of another minor version, has the pinned one set up", () => {
    expect(runWithBun(undefined)).not.toContain("compatible=true");
    expect(runWithBun("0.9.9")).not.toContain("compatible=true");
  });

  test("setup-bun runs only without a compatible Bun, at the version the step pins", () => {
    expect(action).toMatch(
      /steps\.runner-bun\.outputs\.compatible != 'true'\n\s+uses: oven-sh\/setup-bun@/,
    );
    expect(action).toMatch(
      /bun-version: \$\{\{ steps\.runner-bun\.outputs\.pinned \}\}/,
    );
  });
});
