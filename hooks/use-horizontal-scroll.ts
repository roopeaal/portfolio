"use client";

import { useEffect, type RefObject } from "react";

// Leave horizontal trackpad gestures and touch scrolling to the browser.
// A vertical mouse wheel and a mouse drag should also move a horizontal list.
export function useHorizontalScroll(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const row = ref.current;
    if (!row) return;

    const gallery = row.closest<HTMLElement>("[data-project-gallery]");
    let remainder = 0;
    const onWheel = (event: WheelEvent) => {
      if (!event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY) || row.scrollWidth <= row.clientWidth) return;
      // On short screens the gallery itself needs vertical scrolling.
      if (gallery && gallery.scrollHeight > gallery.clientHeight + 1) return;

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? row.clientWidth : 1;
      remainder += event.deltaY * unit;
      const pixels = Math.trunc(remainder);
      remainder -= pixels;
      event.preventDefault();
      row.scrollLeft += pixels;
    };

    let drag: { id: number; x: number; left: number } | null = null;
    let dragged = false;
    const onPointerDown = (event: PointerEvent) => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0 || !event.isPrimary) return;
      if (row.scrollWidth <= row.clientWidth) return;
      drag = { id: event.pointerId, x: event.clientX, left: row.scrollLeft };
      // Keep clicks on the original button and receive release outside the row.
      if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return;
      const distance = drag.x - event.clientX;
      if (!dragged && Math.abs(distance) < 5) return;
      dragged = true;
      row.scrollLeft = drag.left + distance;
    };
    const release = () => { drag = null; };
    const preventDrag = (event: DragEvent) => event.preventDefault();
    const onClick = (event: MouseEvent) => {
      if (!dragged || !event.detail) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const controller = new AbortController();
    const { signal } = controller;
    const wheelTarget = row.closest("nav") ?? row;
    wheelTarget.addEventListener("wheel", onWheel, { passive: false, signal });
    row.addEventListener("pointerdown", onPointerDown, { signal });
    row.addEventListener("pointermove", onPointerMove, { signal });
    row.addEventListener("lostpointercapture", release, { signal });
    row.addEventListener("dragstart", preventDrag, { signal });
    row.addEventListener("click", onClick, { capture: true, signal });
    return () => controller.abort();
  }, [ref]);
}
