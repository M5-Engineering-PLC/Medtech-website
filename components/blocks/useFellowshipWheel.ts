import { useEffect, type RefObject } from "react";

const WHEEL_INTENT = 48;
const WHEEL_IDLE = 180;

export function useFellowshipWheel(
  stage: RefObject<HTMLButtonElement | null>,
  activeIndex: RefObject<number>,
  count: number,
  select: (index: number) => void,
) {
  useEffect(() => {
    const image = stage.current;
    if (!image || count < 2) return;

    let direction = 0;
    let distance = 0;
    let lastInput = 0;
    let stepped = false;

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.defaultPrevented || !event.cancelable) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const nextDirection = Math.sign(event.deltaY);
      const next = activeIndex.current + nextDirection;
      if (next < 0 || next >= count) return;

      event.preventDefault();
      if (nextDirection !== direction || event.timeStamp - lastInput > WHEEL_IDLE) {
        direction = nextDirection;
        distance = 0;
        stepped = false;
      }
      lastInput = event.timeStamp;
      if (stepped) return;

      // Line and page deltas from a mouse wheel represent deliberate steps.
      distance += event.deltaMode === 0 ? Math.abs(event.deltaY) : WHEEL_INTENT;
      if (distance < WHEEL_INTENT) return;
      stepped = true;
      select(next);
    }

    image.addEventListener("wheel", onWheel, { passive: false });
    return () => image.removeEventListener("wheel", onWheel);
  }, [stage, activeIndex, count, select]);
}
