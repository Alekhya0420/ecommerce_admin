import { test, expect, type Page } from "@playwright/test";
const control = "http://127.0.0.1:4400/control";
async function login(page: Page, email = "admin@example.com") {
  await page.goto("/main/auth/login");
  await expect(
    page.getByRole("heading", { name: "Welcome back" }),
  ).toBeVisible();
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
}
test.beforeEach(async ({ request }) => {
  await request.post(`${control}/reset`);
});
test("anonymous routes redirect, invalid credentials and users cannot enter", async ({
  page,
}) => {
  await page.goto("/main/dashboard/products/add");
  await expect(page).toHaveURL(/auth\/login/);
  await page.getByLabel("Email", { exact: true }).fill("admin@example.com");
  await page.getByLabel("Password", { exact: true }).fill("wrong");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(
    page.getByRole("alert").filter({ hasText: "Invalid credentials" }),
  ).toBeVisible();
  await login(page, "user@example.com");
  await expect(
    page
      .getByRole("alert")
      .filter({ hasText: "Administrator access required" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/auth\/login/);
  expect(await page.context().cookies()).toHaveLength(0);
});
test("admin CRUD for both modules, validation, filtering and bulk deletion", async ({
  page,
}) => {
  await login(page);
  await expect(
    page.getByRole("heading", { name: "Store overview" }),
  ).toBeVisible();
  for (const [module, singular, initial] of [
    ["categories", "category", "electronics"],
    ["products", "product", "Desk lamp"],
  ]) {
    await page.goto(`/main/dashboard/${module}`);
    await expect(
      page.getByRole("link", { name: initial, exact: true }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: `Add ${singular}`, exact: true })
      .click();
    await page.getByRole("button", { name: `Create ${singular}` }).click();
    await expect(
      page.getByText("Name is required", { exact: true }),
    ).toBeVisible();
    await page.getByLabel("Name", { exact: true }).fill("New entry");
    await page.getByLabel("Description").fill("Description");
    if (module === "products") {
      await page.getByLabel("SKU", { exact: true }).fill("NEW-01");
      await page.getByLabel("Brand").fill("Brand");
      await page.getByLabel("Cost price").fill("100");
      await page.getByLabel("Selling price").fill("150");
    }
    await page.getByRole("button", { name: `Create ${singular}` }).click();
    await expect(
      page.getByRole("link", { name: "New entry", exact: true }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Edit New entry", exact: true })
      .click();
    await expect(page.getByLabel("Name", { exact: true })).toHaveValue(
      "New entry",
    );
    await page.getByLabel("Name", { exact: true }).fill("Updated entry");
    await page.getByLabel("Status", { exact: true }).selectOption("inactive");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("link", { name: "Updated entry", exact: true }),
    ).toBeVisible();
    await page
      .getByRole("combobox", { name: "Filter status" })
      .selectOption("active");
    await expect(
      page.getByRole("link", { name: "Updated entry", exact: true }),
    ).toBeHidden();
    await page
      .getByRole("combobox", { name: "Filter status" })
      .selectOption("");
    await page.getByRole("textbox", { name: "Search" }).fill("Updated");
    await expect(
      page.getByRole("link", { name: initial, exact: true }),
    ).toBeHidden();
    await page.getByRole("textbox", { name: "Search" }).fill("");
    await expect(
      page.getByRole("link", { name: initial, exact: true }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Delete Updated entry", exact: true })
      .click();
    await page.getByRole("button", { name: "Cancel", exact: true }).click();
    await expect(
      page.getByRole("link", { name: "Updated entry", exact: true }),
    ).toBeVisible();
    await page
      .getByRole("checkbox", { name: "Select page", exact: true })
      .check();
    await page.getByRole("button", { name: /Delete selected/ }).click();
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(
      page.getByText(
        "No records found. Adjust filters or add your first entry.",
      ),
    ).toBeVisible();
  }
});
test("concurrent catalog 401s share refresh; failed refresh redirects", async ({
  page,
  request,
}) => {
  await login(page);
  await expect(page.getByRole("link", { name: /^Desk lamp/ })).toBeVisible();
  const cookies = await page.context().cookies();
  expect(
    cookies
      .filter((cookie) => cookie.name.startsWith("admin_"))
      .every((cookie) => cookie.httpOnly && cookie.sameSite === "Lax"),
  ).toBe(true);
  await request.post(`${control}/expire`);
  await page.reload();
  await expect(page.getByRole("link", { name: /^Desk lamp/ })).toBeVisible();
  expect((await (await request.get(`${control}/stats`)).json()).rotations).toBe(
    1,
  );
  await request.post(`${control}/expire`, { data: { fail: true } });
  await page.reload();
  await expect(page).toHaveURL(/auth\/login/);
  expect(await page.context().cookies()).toHaveLength(0);
});
test("gateway blocks user cookies and unknown staff endpoints; logout revokes session", async ({
  page,
}) => {
  await login(page);
  await expect(
    page.getByRole("heading", { name: "Store overview" }),
  ).toBeVisible();
  const unknown = await page.request.post("/api/backend/staff", {
    data: { name: "Staff" },
  });
  expect(unknown.status()).toBe(404);
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(page).toHaveURL(/auth\/login/);
  expect(await page.context().cookies()).toHaveLength(0);
  const denied = await page.request.post("/api/backend/products", {
    data: { name: "Forbidden" },
  });
  expect(denied.status()).toBe(401);
});
test("mobile login and navigation fit viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await login(page);
  await expect(
    page.getByRole("heading", { name: "Store overview" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByRole("link", { name: "Categories", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Categories", exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
