import { test, expect } from "@playwright/test";

test.describe("Eda birthday site", () => {
  test("hero and challenge sections render", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1")).toBeVisible({ timeout: 15_000 });
    await expect(page.locator("h1")).toContainText("Eda'm");
    await expect(
      page.getByRole("heading", { name: /Faruğu seviyor musun/i }),
    ).toBeVisible();
    await expect(page.getByTestId("challenge-yes")).toBeVisible();
  });

  test("clicking Yes unlocks album", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("album-lock")).toBeVisible();

    await page.getByTestId("challenge-yes").click();

    await expect
      .poll(async () =>
        page.evaluate(() =>
          window.sessionStorage.getItem("eda-birthday-unlocked"),
        ),
      )
      .toBe("true");

    await expect(page.getByTestId("album-lock")).toBeHidden({
      timeout: 10_000,
    });
  });
});
