type Frame = { rect: DOMRect; radius: string; clip: string; position: string };
export type StoryOrigin = { visual: HTMLElement; photo: HTMLImageElement; frame: Frame };

function frame(element: HTMLElement): Frame {
  const style = getComputedStyle(element);
  return {
    rect: element.getBoundingClientRect(), radius: style.borderRadius,
    clip: style.clipPath, position: style.objectPosition,
  };
}

export function visibleFrame(visual?: HTMLElement | null) {
  if (!visual?.isConnected) return;
  const origin = frame(visual);
  const { left, top, right, bottom, width, height } = origin.rect;
  if (!width || !height) return;
  let edges = [top, innerWidth - right, innerHeight - bottom, left];
  for (let parent = visual.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
    const bounds = parent.getBoundingClientRect();
    const { overflowX, overflowY } = getComputedStyle(parent);
    const [t, r, b, l] = edges;
    edges = [
      overflowY === "visible" ? t : Math.min(t, top - bounds.top),
      overflowX === "visible" ? r : Math.min(r, bounds.right - right),
      overflowY === "visible" ? b : Math.min(b, bounds.bottom - bottom),
      overflowX === "visible" ? l : Math.min(l, left - bounds.left),
    ];
  }
  const [t, r, b, l] = edges.map((edge) => Math.max(0, -edge));
  if (t + b >= height || r + l >= width) return;
  origin.clip = inset([t, r, b, l]);
  return origin;
}

export function storyOrigin(visual?: HTMLElement | null): StoryOrigin | undefined {
  const photo = visual?.querySelector("img");
  if (!visual || !photo?.complete || !photo.naturalWidth) return;
  const origin = visibleFrame(visual);
  if (!origin) return;
  origin.position = getComputedStyle(photo).objectPosition;
  return { visual, photo, frame: origin };
}

const inset = (values: number[]) => `inset(${values.map((value) => `${value}px`).join(" ")})`;
const full = inset([0, 0, 0, 0]);

export function paperMask(paper: HTMLElement, around: DOMRect) {
  const box = paper.getBoundingClientRect();
  return inset([around.top - box.top, box.right - around.right, box.bottom - around.bottom, around.left - box.left]);
}

function geometry({ rect, radius, clip, position }: Frame): Keyframe {
  return {
    left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`,
    borderRadius: radius, clipPath: clip === "none" ? full : clip, objectPosition: position,
  };
}

export function flight(parent: HTMLElement, photo: HTMLImageElement, from: Frame, to: Frame) {
  const image = document.createElement("img");
  image.className = "story-flight";
  image.alt = "";
  image.setAttribute("aria-hidden", "true");
  image.src = photo.currentSrc;
  Object.assign(image.style, geometry(to));
  parent.append(image);
  const animation = play(image, [geometry(from), geometry(to)], "--motion-glide");
  return { image, animation, current: () => frame(image) };
}

export function dialogueFrame(element: HTMLElement) {
  const result = frame(element);
  const photo = element.querySelector("img");
  if (photo) result.position = getComputedStyle(photo).objectPosition;
  return result;
}

export function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function play(
  element: HTMLElement, keyframes: Keyframe[], duration: string, easing = "--ease-out-expo", delay?: string,
) {
  return element.animate(keyframes, {
    duration: milliseconds(token(duration)),
    delay: delay ? milliseconds(token(delay)) : 0,
    easing: token(easing),
    fill: "both",
  });
}

export function milliseconds(value: string) {
  return parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);
}

export function settlePaper(paper: HTMLElement) {
  return play(paper, [
    { scale: "1", easing: token("--ease-glide") },
    { scale: token("--reader-peak"), offset: .38, easing: token("--ease-glide") },
    { scale: "1" },
  ], "--motion-swift", "--ease-fade", "--motion-glide");
}
