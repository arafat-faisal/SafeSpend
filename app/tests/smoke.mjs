import assert from "node:assert/strict";

const baseUrl = process.env.BASE_URL || "http://localhost:3000";
const publicRoutes = ["/", "/login", "/signup"];
const protectedRoutes = ["/dashboard", "/expenses", "/budgets", "/reports"];

async function check(path, expectedStatus, expectedLocation) {
  const response = await fetch(new URL(path, baseUrl), { redirect: "manual" });
  const location = response.headers.get("location") || "";
  const ok = expectedLocation
    ? response.status === expectedStatus && new URL(location, baseUrl).pathname === expectedLocation
    : response.status === expectedStatus;
  console.log(`${ok ? "PASS" : "FAIL"} ${path}: status=${response.status}${location ? `, location=${location}` : ""}`);
  assert.ok(ok, `Unexpected response for ${path}`);
}

for (const route of publicRoutes) await check(route, 200);
for (const route of protectedRoutes) await check(route, 307, "/login");
console.log("Smoke tests completed.");
