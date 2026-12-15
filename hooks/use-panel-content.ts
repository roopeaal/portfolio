"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type PanelContent = typeof import("@/components/portfolio-panel-content");

// Warm the previews for a mouse. Touch screens have no hover cards, so the
// first pointer or keyboard event can start the same import before activation.
export function usePanelContent() {
  const [content, setContent] = useState<PanelContent | null>(null);
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  const prepare = useCallback(() => {
    if (started.current) return;
    started.current = true;
    import("@/components/portfolio-panel-content").then(setContent, () => {
      started.current = false;
      setFailed(true);
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(any-hover: hover)").matches) prepare();
  }, [prepare]);

  return { content, prepare, failed: failed && !content };
}
