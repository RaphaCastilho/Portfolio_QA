const { test, expect } = require("@playwright/test");

test.describe("Portfolio language and CV links", () => {
  test("switches from PT-BR to EN-US and updates the primary CV link", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("#nav-home")).toHaveText("Início");
    await expect(page.locator("a#cv-download").first()).toHaveAttribute("href", /DEV_Rapha_CV_PT\.pdf/);

    await expect(page.locator("#experience-list .exp-card").first()).toContainText("Jan/2025 — Dez/2026");
    await expect(page.locator("#experience-list .exp-card").first()).toContainText("Autônomo");
    await expect(page.locator("#evidence-spec-link")).toHaveText(/Ver código do teste/);
    await expect(page.locator("#evidence-spec-link")).toHaveAttribute("href", /tests\/e2e\/portfolio-language-example\.spec\.js$/);

    await expect(page.locator("#qa-case-title")).toHaveText("Quando o formulário e a API mostravam dados diferentes");

    await page.locator("#lang-toggle").click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en-US");
    await expect(page.locator("#nav-home")).toHaveText("Home");
    await expect(page.locator("#qa-case-title")).toHaveText("When the form and API showed different data");
    await expect(page.locator("#experience-list .exp-card").first()).toContainText("Jan/2025 — Dec/2026");
    await expect(page.locator("#experience-list .exp-card").first()).toContainText("Independent Consultant");
    await expect(page.locator("#evidence-spec-link")).toHaveText(/View test code/);
    await expect(page.locator("a#cv-download").first()).toHaveAttribute("href", /DEV_Rapha_CV_EN\.pdf/);
    await expect(page.locator("a#cv-web").first()).toHaveAttribute("href", /DEV_Rapha_CV_EN\.html/);
  });
});
