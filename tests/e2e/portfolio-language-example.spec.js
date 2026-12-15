const { test, expect } = require("@playwright/test");

test("switching to English selects the English CV", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.locator("#cv-download"))
    .toHaveAttribute("href", "src/cv/DEV_Rapha_CV_EN.pdf");
});
