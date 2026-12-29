"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/products";

interface SummaryLabels {
  summarize: string;
  cancel: string;
  retry: string;
  waiting: string;
  summaryError: string;
  cancelled: string;
  summaryLabel: string;
}

interface SummarizePanelProps {
  slug: string;
  locale?: Locale;
  labels: SummaryLabels;
}

type SummaryStatus = "idle" | "loading" | "done" | "error" | "cancelled";

export function SummarizePanel({ slug, locale = "en-MY", labels }: SummarizePanelProps) {
  const [status, setStatus] = useState<SummaryStatus>("idle");
  const [summary, setSummary] = useState("");
  const controllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);

  useEffect(
    () => () => {
      requestIdRef.current += 1;
      controllerRef.current?.abort();
      controllerRef.current = null;
    },
    [],
  );

  async function startSummary() {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;
    setSummary("");
    setStatus("loading");

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, locale }),
        signal: controller.signal,
      });

      if (!response.ok) throw new Error(`Summary request failed: ${response.status}`);
      if (!response.body) throw new Error("The summary response did not contain a stream.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done || requestIdRef.current !== requestId) break;
        setSummary((current) => current + decoder.decode(value, { stream: true }));
      }

      if (requestIdRef.current === requestId) {
        setSummary((current) => current + decoder.decode());
        setStatus("done");
      }
    } catch {
      if (requestIdRef.current !== requestId) return;
      if (controller.signal.aborted) {
        setStatus("cancelled");
      } else {
        setStatus("error");
      }
    } finally {
      if (controllerRef.current === controller) controllerRef.current = null;
    }
  }

  function cancelSummary() {
    if (!controllerRef.current) return;
    requestIdRef.current += 1;
    controllerRef.current.abort();
    controllerRef.current = null;
    setStatus("cancelled");
  }

  return (
    <div className="summary-section">
      <div className="summary-actions">
        <button
          className="button button-primary"
          type="button"
          onClick={startSummary}
          disabled={status === "done"}
        >
          {status === "loading" ? (
            <span className="streaming-dot" aria-hidden="true" />
          ) : (
            <span aria-hidden="true">✦</span>
          )}
          {labels.summarize}
        </button>
        {status === "loading" ? (
          <button className="button button-secondary cancel-button" type="button" onClick={cancelSummary}>
            {labels.cancel}
          </button>
        ) : null}
      </div>
      {status !== "idle" ? (
        <div className="summary-output-frame" aria-busy={status === "loading"}>
          {status === "loading" ? (
            <p className="summary-status" role="status">
              <span className="streaming-dot" aria-hidden="true" />
              {labels.waiting}
            </p>
          ) : null}
          {status === "error" ? (
            <div className="summary-error" role="alert">
              <p>{labels.summaryError}</p>
              <button className="text-button" type="button" onClick={startSummary}>
                {labels.retry} <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : null}
          {status === "cancelled" ? (
            <p className="summary-status" role="status">
              {labels.cancelled}
            </p>
          ) : null}
          <p className="summary-output" aria-label={labels.summaryLabel} aria-live="polite">
            {summary}
          </p>
        </div>
      ) : null}
    </div>
  );
}
