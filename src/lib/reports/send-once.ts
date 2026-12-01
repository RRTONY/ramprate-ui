import { writeClient } from "@/lib/sanity/write-client";

// Makes the daily and weekly report emails go out at most once per period.
//
// Why: the Netlify scheduled functions that trigger the reports are cut off
// at ~30s, and Netlify then runs them again. Each run called the report
// route afresh, so on a slow morning Tony got the same daily report twice
// (seen 2026-12-01 07:01 PT: two emails 15s apart, a third run timed out).
//
// How: the run record gets a fixed id per period (reportRun-daily-2026-12-01)
// and is created right before sending. Sanity rejects a second document with
// the same id, so only the first run to get there sends. Claiming just
// before the send (not at the start) means a run that is cut off during the
// slow page checks doesn't block the re-run that follows it.

type ReportType = "daily" | "weekly";

/** The Pacific calendar date (YYYY-MM-DD) - the reports run at 7am Pacific. */
export function pacificDateKey(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function reportRunId(type: ReportType, now: Date = new Date()): string {
  return `reportRun-${type}-${pacificDateKey(now)}`;
}

/** Cheap early exit so a re-run skips the slow page checks when the report already went out. */
export async function reportAlreadySent(id: string): Promise<boolean> {
  return Boolean(await writeClient.getDocument(id));
}

function isAlreadyExists(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const { statusCode, message } = err as {
    statusCode?: unknown;
    message?: unknown;
  };
  return (
    statusCode === 409 ||
    (typeof message === "string" && /already exists/i.test(message))
  );
}

/**
 * Claims the period by creating its run record, sends the email, then
 * records the email id. Returns null when another run already claimed it.
 * If sending fails, the claim is removed so a re-run can try again.
 */
export async function sendReportOnce(
  id: string,
  doc: { _type: "reportRun"; type: ReportType } & Record<string, unknown>,
  send: () => Promise<{ id: string }>,
): Promise<{ emailId: string; reportRunId: string } | null> {
  try {
    await writeClient.create({ ...doc, _id: id, emailIds: [] });
  } catch (err) {
    if (isAlreadyExists(err)) return null;
    throw err;
  }

  let emailId: string;
  try {
    ({ id: emailId } = await send());
  } catch (err) {
    await writeClient.delete(id).catch((cleanupErr) => {
      console.error(
        `report ${id}: could not remove the claim after a failed send:`,
        cleanupErr,
      );
    });
    throw err;
  }

  // The email is out; failing to note its id must not turn into an error
  // (an error response would only invite another attempt).
  await writeClient
    .patch(id)
    .set({ emailIds: [emailId] })
    .commit()
    .catch((err) =>
      console.error(
        `report ${id}: sent, but could not save the email id:`,
        err,
      ),
    );

  return { emailId, reportRunId: id };
}
