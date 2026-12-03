import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  PortableText,
  portableTextComponents,
} from "@/lib/sanity/portable-text";

const render = (value: unknown[]) =>
  renderToStaticMarkup(
    createElement(PortableText, {
      value: value as never,
      components: portableTextComponents,
    }),
  );

const table = (rows: string[][], caption?: string) => ({
  _type: "table",
  _key: "t1",
  caption,
  rows: rows.map((cells, i) => ({ _type: "tableRow", _key: `r${i}`, cells })),
});

describe("portable text table", () => {
  it("renders a header row, row labels and data cells", () => {
    const html = render([
      table(
        [
          ["Factor", "ACH", "Wire"],
          ["FX", "None", "Required"],
        ],
        "Compare rails",
      ),
    ]);
    expect(html).toContain("<caption");
    expect(html).toContain("Compare rails");
    expect(html).toContain('<th scope="col"');
    expect(html).toContain('<th scope="row"');
    expect(html).toMatch(/<td[^>]*>Required<\/td>/);
  });

  it("only forces a minimum width on wide tables", () => {
    expect(
      render([
        table([
          ["Size", "Evaluation"],
          ["$10,000", "Test"],
        ]),
      ]),
    ).not.toContain("min-w-180");
    expect(
      render([
        table([
          ["a", "b", "c", "d", "e"],
          ["1", "2", "3", "4", "5"],
        ]),
      ]),
    ).toContain("min-w-180");
  });

  it("renders nothing for an empty or header-only table", () => {
    expect(render([table([])])).toBe("");
    expect(render([table([["Only", "Header"]])])).toBe("");
    expect(render([{ _type: "table", _key: "t2" }])).toBe("");
  });
});

describe("portable text faq accordion", () => {
  const faq = (items: unknown[]) => ({ _type: "faq", _key: "f1", items });

  it("renders each question as a collapsed details/summary pair", () => {
    const html = render([
      faq([
        { _key: "q1", question: "Is it legal?", answer: "Yes, with limits." },
      ]),
    ]);
    expect(html).toContain("<details");
    expect(html).not.toContain("<details open");
    expect(html).toMatch(/<summary[^>]*>Is it legal\?/);
    expect(html).toContain("Yes, with limits.");
  });

  it("skips incomplete questions and renders nothing when none are left", () => {
    const html = render([
      faq([
        { _key: "q1", question: "Q only" },
        { _key: "q2", question: "Q", answer: "A" },
      ]),
    ]);
    expect(html.match(/<details/g)).toHaveLength(1);
    expect(render([faq([])])).toBe("");
    expect(render([{ _type: "faq", _key: "f2" }])).toBe("");
  });
});

describe("portable text: no single-word last lines (widows)", () => {
  const NBSP = " ";
  const block = (children: unknown[], extra: Record<string, unknown> = {}) => ({
    _type: "block",
    _key: "b1",
    style: "normal",
    markDefs: [],
    children,
    ...extra,
  });
  const span = (text: string, marks: string[] = []) => ({
    _type: "span",
    _key: `s${text.length}`,
    text,
    marks,
  });

  it("joins the last two words of a list item (Plan B 'three direct repudiations')", () => {
    const html = render([
      block([span("Ballot measures directly blocking data centers,")], {
        listItem: "number",
        level: 1,
      }),
    ]);
    expect(html).toContain(`data${NBSP}centers,`);
    expect(html).toContain("text-pretty");
  });

  it("joins the last two words of a paragraph, including inside italics", () => {
    expect(render([block([span("One two three four five")])])).toContain(
      `four${NBSP}five`,
    );
    const html = render([
      block([span("What Tuesday's results did to the playbook.", ["em"])]),
    ]);
    expect(html).toContain(`the${NBSP}playbook.`);
    expect(html).toContain("<em");
  });

  it("leaves short lines and empty blocks alone", () => {
    const short = render([block([span("Just three words")])]);
    expect(short).toContain("Just three words");
    expect(short).not.toContain(NBSP);
    expect(() => render([block([])])).not.toThrow();
    expect(() => render([block([span("")])])).not.toThrow();
  });

  it("keeps trailing spaces and a single trailing word untouched", () => {
    expect(render([block([span("one two three four ")])])).toContain(
      `three${NBSP}four `,
    );
    expect(
      render([block([span("alpha beta gamma "), span("delta", ["strong"])])]),
    ).toContain("delta");
  });
});
