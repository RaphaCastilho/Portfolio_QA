const { test, expect } = require("@playwright/test");

test("features a single portfolio test as the Playwright example", async ({ page }) => {
  await page.goto("/");
  const example = page.locator("#automation-evidence");

  await expect(example.getByRole("heading")).toHaveText("Troca de idioma e download do currículo");
  await expect(example.getByRole("link"))
    .toHaveAttribute("href", /tests\/e2e\/portfolio-language-example\.spec\.js$/);
  await expect(page.locator("#projects-grid article")).toHaveCount(1);
  await expect(page.getByTestId("evidence-total")).toHaveCount(0);

  await page.locator("#lang-toggle").click();
  await expect(example.getByRole("heading")).toHaveText("Language switching and résumé download");
});
