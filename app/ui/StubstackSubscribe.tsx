"use client";
import { useEffect, useState } from "react";

export function SubstackSubscribe() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }
  return (
    <div
      className="flex flex-col items-center
 gap-3 mb-20"
    >
      <div
        data-supascribe-embed-id="390900353742"
        data-supascribe-subscribe
        className="flex flex-col items-center"
      ></div>

      <script
        src="https://js.supascribe.com/v1/loader/Gs5pW4KTkDe6fWa6D3o1nAJfALF3.js"
        async
      ></script>
    </div>
  );
}
