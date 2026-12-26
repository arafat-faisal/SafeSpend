import { test, expect } from "@playwright/test";

test("landing page links to signup", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Track Every Taka/i })).toBeVisible();
  await page.getByRole("link", { name: /Get Started/i }).first().click();
  await expect(page).toHaveURL(/\/signup$/);
});

test("login shows validation for invalid credentials", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email Address").fill("invalid-user@example.com");
  await page.getByLabel("Password").fill("WrongPassword123!");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.locator("p.rounded-lg.bg-red-50")).toBeVisible({ timeout: 15000 });
});

test("signup validates mismatched and short passwords", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("Full Name").fill("QA Test");
  await page.getByLabel("Email Address").fill("qa-test@example.com");
  await page.getByLabel("Password", { exact: true }).fill("Test@123");
  await page.getByLabel("Confirm Password").fill("Different@123");
  await page.getByRole("button", { name: "Create Account" }).click();
  await expect(page.getByText("Passwords do not match.")).toBeVisible();
  await page.getByLabel("Confirm Password").fill("Test@123");
  await page.getByLabel("Password", { exact: true }).fill("123");
  await page.getByLabel("Confirm Password", { exact: true }).fill("123");
  await page.getByRole("button", { name: /create account|sign up/i }).click();
  await expect(page.getByText("Password must be at least 6 characters.")).toBeVisible();
});

test("authenticated user can navigate core modules", async ({ page }) => {
  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;
  test.skip(!email || !password, "Set TEST_EMAIL and TEST_PASSWORD for authenticated E2E.");
  await page.goto("/login");
  await page.getByLabel("Email Address").fill(email!);
  await page.getByLabel("Password").fill(password!);
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  for (const [route, heading] of [
    ["/expenses", "Expenses"],
    ["/budgets", "Budgets"],
    ["/dashboard", "Dashboard"],
    ["/reports", "Reports"],
  ]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { name: heading }).first()).toBeVisible();
  }
});
