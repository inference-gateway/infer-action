import { describe, expect, test } from "bun:test";

const action = await Bun.file(new URL("../action.yml", import.meta.url)).text();

describe("Install Infer CLI checksum verification", () => {
  test("downloads checksums.txt and verifies the tarball sha256 before extraction", () => {
    expect(action).toMatch(
      /--pattern "checksums\.txt" --dir "\$STAGING" --clobber/,
    );
    expect(action).toMatch(
      /EXPECTED=\$\(grep -E "\^\[0-9a-fA-F\]\{64\}\[\[:space:\]\]\+\$TARBALL\\\$" "\$STAGING\/checksums\.txt"/,
    );
    expect(action).toMatch(/ACTUAL=\$\(sha256sum "\$STAGING\/\$TARBALL"/);
    expect(action).toMatch(
      /::error::Checksum verification failed: checksums\.txt from \$VERSION has no entry for \$TARBALL/,
    );
    expect(action).toMatch(
      /::error::Checksum mismatch for \$TARBALL from \$VERSION: expected \$EXPECTED, got \$ACTUAL/,
    );
    expect(action).toMatch(
      /tar -xzf "\$STAGING\/\$TARBALL" -C "\$INSTALL_DIR" infer/,
    );
  });

  test("falls back to a user-owned directory on the PATH when /usr/local/bin is not writable", () => {
    expect(action).toMatch(
      /INSTALL_DIR=\/usr\/local\/bin\n\s+if \[\[ ! -w "\$INSTALL_DIR" \]\]; then/,
    );
    expect(action).toMatch(/INSTALL_DIR="\$HOME\/\.local\/bin"/);
    expect(action).toMatch(/echo "\$INSTALL_DIR" >> "\$GITHUB_PATH"/);
    expect(action).toMatch(/export PATH="\$INSTALL_DIR:\$PATH"/);
  });

  test("legacy fallback warns instead of silently installing unverified", () => {
    expect(action).toMatch(
      /::warning::Release \$VERSION does not publish checksums\.txt; downloading \$TARBALL without integrity verification\./,
    );
    expect(action).toMatch(
      /--pattern "infer-linux-\$\{ARCH\}" --output "\$INSTALL_DIR\/infer" --clobber/,
    );
  });
});
