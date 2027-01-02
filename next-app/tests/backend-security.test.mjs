import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const migration = await readFile(new URL("../supabase/migrations/202603010001_phase2_backend_foundation.sql", import.meta.url), "utf8");
const media = await readFile(new URL("../src/app/api/admin/media/route.ts", import.meta.url), "utf8");
const preflight = await readFile(new URL("../supabase/preflight-security.sql", import.meta.url), "utf8");
const postflight = await readFile(new URL("../supabase/postflight-security.sql", import.meta.url), "utf8");

test("migration separates admin-only policies", () => {
  assert.match(migration, /admin_manage_settings/);
  assert.match(migration, /admin_manage_profiles/);
  assert.match(migration, /admin_manage_messages/);
  assert.match(migration, /public\.is_admin\(\)/);
});

test("migration protects guestbook moderation fields", () => {
  assert.match(migration, /reviewed_by IS NULL AND reviewed_at IS NULL/);
});

test("media route validates MIME, signatures, paths, and references", () => {
  assert.match(media, /image\/jpeg/);
  assert.match(media, /detectType/);
  assert.match(media, /pathPattern/);
  assert.match(media, /Media is still referenced by content/);
  assert.match(media, /public-media/);
});

test("inspection and verification scripts remain read-only", () => {
  assert.doesNotMatch(preflight, /\\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|CREATE)\\b/i);
  assert.match(postflight, /EXPECTED_POLICY_ASSERTION/);
});

test("migration removes old public policies before replacement", async () => {
  const sql = await readFile(new URL("../supabase/migrations/202603010001_phase2_backend_foundation.sql", import.meta.url), "utf8");
  assert.match(sql, /FOREACH target_table/);
  assert.match(sql, /staff_read_own_profile/);
  assert.doesNotMatch(sql, /videos\/\(19\|20\|21\)/);
});
