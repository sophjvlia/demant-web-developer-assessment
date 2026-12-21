// @vitest-environment jsdom

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { SummarizePanel } from "@/components/summarize-panel";

const labels = {
  summarize: "Summarize",
  summaryHeading: "A little more about this pick",
  cancel: "Cancel",
  retry: "Retry",
  waiting: "Preparing your summary…",
  summaryError: "We couldn't create a summary just now. Please try again.",
  cancelled: "Summary cancelled.",
  summaryLabel: "Product summary",
};

describe("SummarizePanel", () => {
  it("renders streamed summary content as plain text", async () => {
    const maliciousLookingText = '<img src=x onerror=alert(1)> Still plain text';
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(maliciousLookingText));
        controller.close();
      },
    });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, body } as Response),
    );

    const { container } = render(<SummarizePanel slug="sample-product" labels={labels} />);
    expect(screen.queryByLabelText("Product summary")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Summarize" }));

    const output = await screen.findByLabelText("Product summary");
    await waitFor(() => expect(output).toHaveTextContent(maliciousLookingText));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Summarize" })).toBeDisabled(),
    );
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });

  it("aborts the active request and stops receiving streamed text when cancelled", async () => {
    let activeSignal: AbortSignal | undefined;
    vi.stubGlobal(
      "fetch",
      vi.fn((_input: RequestInfo | URL, init?: RequestInit) => {
        activeSignal = init?.signal ?? undefined;
        const body = new ReadableStream<Uint8Array>({
          start(controller) {
            let timer: ReturnType<typeof setTimeout>;
            activeSignal?.addEventListener("abort", () => {
              clearTimeout(timer);
              controller.error(new DOMException("Aborted", "AbortError"));
            });
            controller.enqueue(new TextEncoder().encode("First piece. "));
            timer = setTimeout(() => {
              controller.enqueue(new TextEncoder().encode("This should not arrive."));
            }, 60);
          },
        });
        return Promise.resolve({ ok: true, body } as Response);
      }),
    );

    render(<SummarizePanel slug="sample-product" labels={labels} />);
    fireEvent.click(screen.getByRole("button", { name: "Summarize" }));
    const output = await screen.findByLabelText("Product summary");
    await waitFor(() => expect(output).toHaveTextContent("First piece."));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(activeSignal?.aborted).toBe(true);
    expect(await screen.findByRole("status")).toHaveTextContent("Summary cancelled.");
    await new Promise((resolve) => setTimeout(resolve, 80));
    expect(output).toHaveTextContent("First piece.");
    expect(output).not.toHaveTextContent("This should not arrive.");
  });
});
