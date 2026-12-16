import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { ReactNode } from "react";
import { ContentProvider, useContent } from "../content";

function wrapper({ children }: { children: ReactNode }) {
  return <ContentProvider>{children}</ContentProvider>;
}

describe("Local content store", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("creates, updates, publishes and deletes an admin record", () => {
    const { result } = renderHook(() => useContent(), { wrapper });
    let id = "";

    act(() => {
      id = result.current.addItem("testimonials", {
        title: "Verification record",
        category: "Test",
        summary: "Initial summary",
        description: "Initial description",
        image: "",
        status: "Draft",
        order: 1,
        fields: { author: "Test author" },
      });
    });

    expect(result.current.content.testimonials).toHaveLength(1);
    expect(result.current.content.testimonials[0]?.status).toBe("Draft");

    act(() => {
      result.current.updateItem("testimonials", id, { summary: "Updated summary", status: "Published" });
    });

    expect(result.current.content.testimonials[0]?.summary).toBe("Updated summary");
    expect(result.current.content.testimonials[0]?.status).toBe("Published");

    act(() => {
      result.current.deleteItem("testimonials", id);
    });

    expect(result.current.content.testimonials).toHaveLength(0);
  });
});
