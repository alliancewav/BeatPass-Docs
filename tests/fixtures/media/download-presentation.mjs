// Original: scripts/ci/browser-smoke/listening-dialog-assertions.mjs
// Keep the synthetic attachment GET, single handoff and receipt checks.
// Capture the intermediate screenshot at the native viewport to preserve touch emulation.
import { writeFile } from "node:fs/promises";

export async function assertDownloadPresentation(page, { output, id, lines }) {
  const dialog = await page.$("[data-download-dialog]");
  if (!dialog) throw new Error("Download details are missing");
  await page.screenshot({
    path: `${output}/${id}-download-dialog.png`,
    fullPage: false,
    captureBeyondViewport: false,
  });
  const facts = await dialog.evaluate((el) => ({
    rows: el.querySelectorAll("dl > div").length,
    overflow: el.scrollWidth > el.clientWidth + 1,
    footer: [...el.querySelectorAll("button")]
      .filter((button) =>
        ["Download audio", "Cancel"].includes(button.textContent.trim()),
      )
      .map((button) => {
        const r = button.getBoundingClientRect();
        return {
          label: button.textContent.trim(),
          width: r.width,
          height: r.height,
        };
      }),
  }));
  if (facts.rows !== 3 || facts.overflow)
    throw new Error("Download facts are incomplete or clipped");
  // Exercise the real attachment GET against local synthetic audio. The frame
  // must retain the player page; no production license or provider is involved.
  const downloadSession = await page.createCDPSession();
  await downloadSession.send("Browser.setDownloadBehavior", {
    behavior: "allow",
    downloadPath: output,
  });
  const handoffs = [];
  const recordHandoff = (request) => {
    if (
      request.method() === "GET" &&
      request.url().includes("/tracks/11/download")
    )
      handoffs.push(request.url());
  };
  page.on("request", recordHandoff);
  const originalPageUrl = page.url();
  const attachmentRequest = page.waitForRequest(
    (request) =>
      request.method() === "GET" &&
      request.url().includes("/tracks/11/download"),
  );
  const label = lines["Download audio"] || "Download audio";
  await page.waitForFunction(
    (label) =>
      [...document.querySelectorAll("[data-download-dialog] button")].some(
        (button) => !button.disabled && button.textContent.trim() === label,
      ),
    {},
    label,
  );
  const action = await page.evaluateHandle(
    (label) =>
      [...document.querySelectorAll("[data-download-dialog] button")].find(
        (button) => button.textContent.trim() === label,
      ),
    label,
  );
  await action.asElement().click();
  await action.dispose();
  await attachmentRequest;
  await page.waitForFunction(
    (label) =>
      document
        .querySelector("[data-download-dialog] h2")
        ?.textContent.trim() === label,
    {},
    lines["Download requested"] || "Download requested",
  );
  const receipt = await page.$eval("[data-download-dialog]", (el) => ({
    licenseLink: !!el.querySelector('a[href="/library/licenses"]'),
    status: !!el.querySelector('[role="status"]'),
  }));
  receipt.handoffs = handoffs;
  receipt.pagePreserved = page.url() === originalPageUrl;
  page.off("request", recordHandoff);
  await downloadSession.detach();
  if (
    receipt.handoffs.length !== 1 ||
    !receipt.licenseLink ||
    !receipt.status ||
    !receipt.pagePreserved
  )
    throw new Error(
      "Download handoff lacks certificate guidance or issued twice",
    );
  await writeFile(
    `${output}/${id}-download.json`,
    JSON.stringify({ facts, receipt }, null, 2),
  );
}

// Re-reviewed 2026-12-27 (Path 4 cycle 0157): the app helper's current bytes
// were re-read in full; every assertion copied below is unchanged (3 fact
// rows, no overflow, Download audio/Cancel footer, single GET
// /tracks/11/download handoff, Download requested receipt, license link,
// status role, page preserved). Pin updated after that review.
// Re-reviewed 2026-12-25 (Stage 3 refresh): the app helper gained an additive
// waitForCommerceSheet settle-wait and one extra receipt screenshot in the
// app-side test. Every assertion copied below (3 fact rows, no overflow,
// Download audio/Cancel footer, single GET /tracks/11/download handoff,
// Download requested receipt, license link, status role, page preserved)
// is unchanged in the original; pin updated after that review.
export const originalDownloadHelper = {
  path: "scripts/ci/browser-smoke/listening-dialog-assertions.mjs",
  sha256: "b47875046213a567ae76258b0b939c81930b349d53401ec9eeb2dd754147719f",
};
