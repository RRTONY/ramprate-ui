import { afterEach, describe, expect, it } from "vitest";
import ClarityScript from "../src/components/shared/ClarityScript";

describe("ClarityScript", () => {
  const original = process.env.NEXT_PUBLIC_CLARITY_ID;
  afterEach(() => {
    if (original === undefined) delete process.env.NEXT_PUBLIC_CLARITY_ID;
    else process.env.NEXT_PUBLIC_CLARITY_ID = original;
  });

  it("renders nothing when NEXT_PUBLIC_CLARITY_ID is unset", () => {
    delete process.env.NEXT_PUBLIC_CLARITY_ID;
    expect(ClarityScript()).toBeNull();
  });

  it("renders nothing for a blank or unsafe id", () => {
    process.env.NEXT_PUBLIC_CLARITY_ID = "  ";
    expect(ClarityScript()).toBeNull();
    process.env.NEXT_PUBLIC_CLARITY_ID = 'x");alert(1);//';
    expect(ClarityScript()).toBeNull();
  });

  it("renders the clarity-init script when the id is set", () => {
    process.env.NEXT_PUBLIC_CLARITY_ID = "abc123xyz";
    const el = ClarityScript() as unknown as {
      props: { id: string; strategy: string; children: string };
    };
    expect(el.props.id).toBe("clarity-init");
    expect(el.props.strategy).toBe("afterInteractive");
    expect(el.props.children).toContain("clarity.ms/tag/");
    expect(el.props.children).toContain('"abc123xyz"');
  });
});
