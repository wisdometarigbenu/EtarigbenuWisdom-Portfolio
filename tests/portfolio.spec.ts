import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("mobile and desktop layout and accessibility", async ({ page }) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Wisdom",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (width === 360) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await expect(
        page.getByRole("navigation", { name: "Main" }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
    }
  }
  for (const slug of ["/", "/projects/", "/about/", "/contact/", "/resume/"]) {
    await page.goto(slug);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        results.violations.map((v) => [
          slug,
          v.id,
          v.nodes.map((n) => n.target),
        ]),
      )
      .toEqual([]);
  }
});
test("filter by technology and search", async ({ page }) => {
  await page.goto("/projects/");
  await page
    .getByLabel("Technology", { exact: true })
    .selectOption({ label: "Prisma" });
  await expect(page.locator(".card")).toHaveCount(1);
  await page.getByText("Clear filters").click();
  await page.getByRole("searchbox").fill("PixelSlim");
  await page.locator(".cardLink").first().click();
  await expect(
    page.getByText("Why I built this", { exact: true }).last(),
  ).toBeVisible();
  await page.getByText("Preview application").click();
  await page.getByRole("button", { name: "Mobile" }).click();
  await page.getByText("Launch preview").click();
  const frame = page.frameLocator("iframe");
  await frame.locator("#sample").click();
  await expect(
    frame.getByText("moraine-lake.jpg", { exact: false }).first(),
  ).toBeVisible();
});
test("persistent theme and CV", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByText("View résumé", { exact: true }).click();
  const pending = page.waitForEvent("download");
  await page.getByText("Download résumé", { exact: true }).click();
  expect((await pending).suggestedFilename()).toMatch(/\.pdf$/);
});
