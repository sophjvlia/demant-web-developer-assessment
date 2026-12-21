"use client";

import { useEffect, useState } from "react";

interface ResultAnnouncerProps {
  count: number;
  filterKey: string;
  message: string;
}

export function ResultAnnouncer({ count, filterKey, message }: ResultAnnouncerProps) {
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    setAnnouncement(message);
  }, [count, filterKey, message]);

  return (
    <p className="result-count" aria-live="polite" aria-atomic="true">
      {announcement}
    </p>
  );
}
