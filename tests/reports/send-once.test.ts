import { beforeEach, describe, expect, it, vi } from "vitest";

// A tiny in-memory Sanity: create() refuses an id that already exists, as the real API does (409).
const docs = new Map<string, Record<string, unknown>>();
const fake = vi.hoisted(() => ({ client: null as unknown }));

vi.mock("@/lib/sanity/write-client", () => ({
  get writeClient() {
    return fake.client;
  },
}));

function conflict(id: string) {
  return Object.assign(new Error(`Document by ID "${id}" already exists`), {
    statusCode: 409,
  });
}

beforeEach(() => {
  docs.clear();
  fake.client = {
    getDocument: vi.fn(async (id: string) => docs.get(id)),
    create: vi.fn(async (doc: Record<string, unknown>) => {
      const id = doc._id as string;
      if (docs.has(id)) throw conflict(id);
      docs.set(id, { ...doc });
      return doc;
    }),
    delete: vi.fn(async (id: string) => {
      docs.delete(id);
    }),
    patch: vi.fn((id: string) => ({
      set: (fields: Record<string, unknown>) => ({
        commit: async () => {
          docs.set(id, { ...docs.get(id), ...fields });
        },
      }),
    })),
  };
});

import {
  pacificDateKey,
  reportAlreadySent,
  reportRunId,
  sendReportOnce,
} from "@/lib/reports/send-once";

const DOC = {
  _type: "reportRun" as const,
  type: "daily" as const,
  summary: "x",
};

describe("report run ids", () => {
  it("use the Pacific date, not UTC", () => {
    // 2026-12-02 03:00 UTC is still Dec 1 in California.
    expect(pacificDateKey(new Date("2026-12-02T03:00:00Z"))).toBe("2026-12-01");
    expect(reportRunId("daily", new Date("2026-12-01T15:01:00Z"))).toBe(
      "reportRun-daily-2026-12-01",
    );
    expect(reportRunId("weekly", new Date("2026-11-30T15:01:00Z"))).toBe(
      "reportRun-weekly-2026-11-30",
    );
  });
});

describe("sendReportOnce", () => {
  it("sends once and saves the email id on the run record", async () => {
    const send = vi.fn(async () => ({ id: "email-1" }));
    const result = await sendReportOnce(
      "reportRun-daily-2026-12-01",
      DOC,
      send,
    );
    expect(result).toEqual({
      emailId: "email-1",
      reportRunId: "reportRun-daily-2026-12-01",
    });
    expect(send).toHaveBeenCalledTimes(1);
    expect(docs.get("reportRun-daily-2026-12-01")).toMatchObject({
      type: "daily",
      emailIds: ["email-1"],
    });
    expect(await reportAlreadySent("reportRun-daily-2026-12-01")).toBe(true);
  });

  it("a second run for the same day (Netlify's re-run) sends nothing", async () => {
    const first = vi.fn(async () => ({ id: "email-1" }));
    const second = vi.fn(async () => ({ id: "email-2" }));
    const [a, b] = await Promise.all([
      sendReportOnce("reportRun-daily-2026-12-01", DOC, first),
      sendReportOnce("reportRun-daily-2026-12-01", DOC, second),
    ]);
    expect([a, b].filter(Boolean)).toHaveLength(1);
    expect(first.mock.calls.length + second.mock.calls.length).toBe(1);
  });

  it("frees the day again when sending fails, so a re-run can send", async () => {
    await expect(
      sendReportOnce("reportRun-daily-2026-12-01", DOC, async () => {
        throw new Error("Resend down");
      }),
    ).rejects.toThrow("Resend down");
    expect(await reportAlreadySent("reportRun-daily-2026-12-01")).toBe(false);

    const retry = await sendReportOnce(
      "reportRun-daily-2026-12-01",
      DOC,
      async () => ({ id: "email-2" }),
    );
    expect(retry?.emailId).toBe("email-2");
  });

  it("still reports success if only saving the email id fails", async () => {
    (fake.client as { patch: unknown }).patch = vi.fn(() => ({
      set: () => ({
        commit: async () => Promise.reject(new Error("Sanity hiccup")),
      }),
    }));
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await sendReportOnce(
      "reportRun-daily-2026-12-01",
      DOC,
      async () => ({ id: "email-1" }),
    );
    expect(result?.emailId).toBe("email-1");
    expect(errors).toHaveBeenCalled();
    errors.mockRestore();
  });

  it("passes on other Sanity errors instead of treating them as 'already sent'", async () => {
    (fake.client as { create: unknown }).create = vi.fn(async () => {
      throw Object.assign(new Error("Unauthorized"), { statusCode: 401 });
    });
    const send = vi.fn(async () => ({ id: "email-1" }));
    await expect(
      sendReportOnce("reportRun-daily-2026-12-01", DOC, send),
    ).rejects.toThrow("Unauthorized");
    expect(send).not.toHaveBeenCalled();
  });
});
