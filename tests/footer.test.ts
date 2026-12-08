import assert from "node:assert/strict";
import { test } from "node:test";
import { footerHours } from "../lib/footerLinks.ts";

test("footer hours omit N/A days", () => {
  assert.deepEqual(
    footerHours(["Monday - Friday: 7:00 AM - 6:00 PM", "Saturday: N/A", "Sunday: N/A"]),
    ["Monday - Friday: 7:00 AM - 6:00 PM"]
  );
});

test("footer credit is one followed link to Digital Haptics", async () => {
  const { readFileSync } = await import("node:fs");
  const footer = readFileSync(new URL("../components/Footer.tsx", import.meta.url), "utf8");
  assert.match(
    footer,
    /Website by\{" "\}\s*<a href="https:\/\/digitalhaptics\.dev\/" target="_blank" rel="noopener">\s*Digital Haptics\s*<\/a>/
  );
  assert.doesNotMatch(footer, /nofollow|sponsored|ugc/);
});
