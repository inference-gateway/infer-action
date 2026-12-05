import { describe, expect, test } from "bun:test";

const action = await Bun.file(new URL("../action.yml", import.meta.url)).text();

describe("git push auth from github-token (persist-credentials: false support)", () => {
  test("Configure Git installs a credential helper scoped to the GitHub host", () => {
    expect(action).toMatch(/SERVER_URL: \$\{\{ github\.server_url \}\}/);
    expect(action).toMatch(
      /\[\[ -n "\$\{GH_TOKEN:-\}" && -n "\$\{SERVER_URL:-\}" \]\]/,
    );
    expect(action).toMatch(/echo "::add-mask::\$\{GH_TOKEN\}"/);
    expect(action).toMatch(
      /git config --global --add "credential\.https:\/\/\$\{SERVER_HOST\}\.helper" "\$HELPER_FILE"/,
    );
    expect(action).toMatch(
      /INFER_PUSH_CREDENTIAL_SCOPE=https:\/\/\$\{SERVER_HOST\}" >> "\$GITHUB_ENV"/,
    );
  });

  test("the helper answers only a get probe and embeds the token verbatim", () => {
    expect(action).toMatch(
      /HELPER_FILE="\$\{RUNNER_TEMP:-\/tmp\}\/infer-git-credential\.sh"/,
    );
    expect(action).toMatch(/\[\[ "\$\{1:-\}" == "get" \]\] \|\| exit 0/);
    expect(action).toMatch(/echo "username=x-access-token"/);
    expect(action).toMatch(/echo "password=%s"/);
  });

  test("Cleanup removes the helper file and only the action's helper entry", () => {
    expect(action).toMatch(
      /rm -f "\$\{RUNNER_TEMP:-\/tmp\}\/infer-git-credential\.sh"/,
    );
    expect(action).toMatch(/git config --global --unset-all/);
    expect(action).toMatch(
      /"credential\.\$\{INFER_PUSH_CREDENTIAL_SCOPE\}\.helper"/,
    );
    expect(action).toMatch(/'infer-git-credential\\\.sh'/);
  });
});
