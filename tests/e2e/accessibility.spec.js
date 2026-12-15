const { test, expect } = require("@playwright/test");

const pages = ["/"];

test.describe("Basic accessibility contract", () => {
  for (const route of pages) {
    test(`${route} has language, one h1 and labelled navigation`, async ({ page }) => {
      await page.goto(route);

      await expect(page.locator("html")).toHaveAttribute("lang", /pt-BR|en-US/);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("nav").first()).toHaveAttribute("aria-label");
    });
  }
});
