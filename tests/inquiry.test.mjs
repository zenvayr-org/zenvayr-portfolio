// Run: npm test  (node --experimental-strip-types --test tests/*.test.mjs)
import { test } from "node:test";
import assert from "node:assert/strict";
import { inquirySchema, fieldErrorsFromZod } from "../src/lib/inquiry.ts";
import { projects } from "../src/lib/projects.ts";
import { services } from "../src/lib/services.ts";

const valid = {
  name: "Jane Client",
  email: "jane@company.com",
  company: "Acme Ltd",
  service: "Web Development",
  budget: "$3,000 – $10,000",
  timeline: "1 – 3 months",
  description: "We need a new company website with a quote builder.",
  website: "",
};

test("valid inquiry passes and trims fields", () => {
  const result = inquirySchema.safeParse({ ...valid, name: "  Jane Client  " });
  assert.equal(result.success, true);
  assert.equal(result.data.name, "Jane Client");
  assert.equal(result.data.company, "Acme Ltd");
});

test("company is optional and empty becomes undefined", () => {
  const result = inquirySchema.safeParse({ ...valid, company: "   " });
  assert.equal(result.success, true);
  assert.equal(result.data.company, undefined);
});

test("invalid email is rejected with a field error", () => {
  const result = inquirySchema.safeParse({ ...valid, email: "not-an-email" });
  assert.equal(result.success, false);
  assert.ok(fieldErrorsFromZod(result.error).email);
});

test("unknown service, budget and timeline are rejected", () => {
  for (const patch of [
    { service: "SEO" },
    { budget: "Free" },
    { timeline: "Yesterday" },
  ]) {
    assert.equal(inquirySchema.safeParse({ ...valid, ...patch }).success, false);
  }
});

test("short description and short name are rejected", () => {
  assert.equal(
    inquirySchema.safeParse({ ...valid, description: "Hi" }).success,
    false,
  );
  assert.equal(inquirySchema.safeParse({ ...valid, name: "J" }).success, false);
});

test("every listed service is accepted by the schema", () => {
  for (const service of services) {
    assert.equal(
      inquirySchema.safeParse({ ...valid, service: service.name }).success,
      true,
      service.name,
    );
  }
  assert.equal(services.length, 6);
});

test("projects carry honest status labels and live URLs", () => {
  assert.equal(projects.length, 3);
  for (const project of projects) {
    assert.match(project.liveUrl, /^https:\/\//);
    assert.match(project.status, /demo|concept|portfolio/i);
    assert.ok(project.gallery.length >= 3);
    assert.ok(project.features.length >= 5);
    assert.ok(project.stack.length >= 4);
  }
});
