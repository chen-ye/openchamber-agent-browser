import type { ConsoleEventItem } from "../shared/types.ts";

const SVG_NS = "http://www.w3.org/2000/svg";

export type IconName =
  | "pin"
  | "terminal"
  | "check"
  | "plusSquare"
  | "plus"
  | "close"
  | "arrowLeft"
  | "arrowRight"
  | "reload"
  | "activity"
  | "error"
  | "warning"
  | "crosshair"
  | "code"
  | "listBox"
  | "externalLink"
  | "keyboard"
  | "attach"
  | "copy"
  | "globe"
  | "chevronDown"
  | "filter";

const ICON_PATHS: Readonly<Record<IconName, readonly string[]>> = {
  pin: [
    "M12 17v5",
    "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
  ],
  terminal: ["M4 17l6-5-6-5", "M12 19h8"],
  check: ["M5 13l4 4L19 7"],
  plusSquare: [
    "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
    "M12 8v8",
    "M8 12h8",
  ],
  plus: ["M12 5v14", "M5 12h14"],
  close: ["M18 6L6 18", "M6 6l12 12"],
  arrowLeft: ["M19 12H5", "M12 19l-7-7 7-7"],
  arrowRight: ["M5 12h14", "M12 5l7 7-7 7"],
  reload: [
    "M21 12a9 9 0 1 1-2.64-6.36",
    "M21 3v6h-6",
  ],
  activity: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  error: [
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
    "M15 9l-6 6",
    "M9 9l6 6",
  ],
  warning: [
    "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
    "M12 9v4",
    "M12 17h.01",
  ],
  crosshair: [
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
    "M22 12h-4",
    "M6 12H2",
    "M12 6V2",
    "M12 22v-4",
  ],
  code: ["M16 18l6-6-6-6", "M8 6l-6 6 6 6"],
  listBox: [
    "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
    "M7 9h6",
    "M7 13h10",
    "M7 17h7",
    "M16 9l1.5 1.5L19 9",
  ],
  externalLink: [
    "M15 3h6v6",
    "M10 14L21 3",
    "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  ],
  keyboard: [
    "M3 6h18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
    "M6 10h.01",
    "M10 10h.01",
    "M14 10h.01",
    "M18 10h.01",
    "M8 14h8",
  ],
  attach: [
    "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48",
  ],
  copy: [
    "M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z",
    "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
  ],
  globe: [
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
    "M2 12h20",
    "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
  ],
  chevronDown: ["M6 9l6 6 6-6"],
  filter: ["M22 3H2l8 9.46V19l4 2v-8.54L22 3z"],
};

export function createIcon(
  name: IconName,
  size = 14,
  className = "ab-svg-icon",
): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.75");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  if (className) svg.setAttribute("class", className);
  for (const d of ICON_PATHS[name]) {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
  }
  return svg;
}

export const SHARED_SURFACE_CSS = `
:root {
  accent-color: var(--oc-primary, #3b82f6);
  caret-color: var(--oc-primary, #3b82f6);
  scrollbar-color: color-mix(in srgb, var(--oc-fg, currentColor) 28%, transparent) transparent;
}
::selection {
  background: var(--oc-selection, rgba(59, 130, 246, 0.28));
  color: var(--oc-selection-fg, inherit);
}
.ab-svg-icon {
  flex: 0 0 auto;
  display: inline-block;
  vertical-align: middle;
}
.ab-sr-only {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ab-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.05rem 0.32rem;
  border-radius: 4px;
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.28)));
  background: var(--oc-sdk-raised-bg, var(--oc-elevated, transparent));
  box-shadow: 0 1px 0 color-mix(in srgb, var(--oc-fg, currentColor) 10%, transparent);
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.68rem;
  line-height: 1.3;
  color: var(--oc-muted, inherit);
}
@keyframes ab-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes ab-indeterminate {
  0% {
    transform: translateX(-100%) scaleX(0.35);
  }
  50% {
    transform: translateX(65%) scaleX(0.55);
  }
  100% {
    transform: translateX(220%) scaleX(0.35);
  }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

/**
 * Unwrap raw CDP RemoteObject JSON previews (e.g. {"type":"string","value":"..."})
 * and deduplicate against the console event's primary message text.
 */
export function formatConsoleDisplay(item: ConsoleEventItem): string {
  const primary = item.text.trim();
  const extraLines: string[] = [];

  for (const raw of item.argsPreview) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    let unpacked = trimmed;
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const obj = JSON.parse(trimmed) as Record<string, unknown>;
        if (typeof obj.type === "string") {
          if (obj.type === "string" && typeof obj.value === "string") {
            unpacked = obj.value.trim();
          } else if (
            typeof obj.value === "number" ||
            typeof obj.value === "boolean"
          ) {
            unpacked = String(obj.value);
          } else if (obj.type === "undefined") {
            unpacked = "undefined";
          } else if (
            typeof obj.description === "string" &&
            obj.description.trim()
          ) {
            unpacked = obj.description.trim();
          } else if (obj.value !== undefined) {
            unpacked = JSON.stringify(obj.value, null, 2);
          }
        }
      } catch {
        // Keep raw preview if not JSON.
      }
    }
    if (!unpacked) continue;
    if (unpacked === primary || primary.includes(unpacked)) continue;
    if (!extraLines.includes(unpacked)) {
      extraLines.push(unpacked);
    }
  }

  return extraLines.length > 0
    ? `${item.text}\n${extraLines.join("\n")}`
    : item.text;
}

export function prettyFormatBody(raw: string): {
  readonly formatted: string;
  readonly isJson: boolean;
} {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
    (trimmed.startsWith("[") && trimmed.endsWith("]"))
  ) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      return { formatted: JSON.stringify(parsed, null, 2), isJson: true };
    } catch {
      return { formatted: raw, isJson: false };
    }
  }
  return { formatted: raw, isJson: false };
}

export function splitUrlDisplay(rawUrl: string): {
  readonly origin: string;
  readonly path: string;
} {
  try {
    const u = new URL(rawUrl);
    const pathAndQuery = `${u.pathname || "/"}${u.search}${u.hash}`;
    return {
      origin: u.host,
      path: pathAndQuery,
    };
  } catch {
    return { origin: "", path: rawUrl };
  }
}

export function formatShortTime(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString(undefined, {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "";
  }
}

/**
 * Append text containing optional `[REDACTED]` markers as highlighted spans
 * without ever using unsafe HTML interpolation.
 */
export function appendTextWithRedacted(
  container: HTMLElement,
  text: string,
  badgeClass = "ab-redacted-tag",
): void {
  const marker = "[REDACTED]";
  if (!text.includes(marker)) {
    container.textContent = text;
    return;
  }
  container.textContent = "";
  const parts = text.split(marker);
  for (let i = 0; i < parts.length; i += 1) {
    if (parts[i]) {
      container.appendChild(document.createTextNode(parts[i]!));
    }
    if (i < parts.length - 1) {
      const tag = document.createElement("span");
      tag.className = badgeClass;
      tag.textContent = marker;
      container.appendChild(tag);
    }
  }
}

const copyTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
let lastLiveAnnouncement = "";

export function showCopyFeedback(
  button: HTMLButtonElement,
  liveRegion: HTMLElement | null,
  ok: boolean,
  onRestore?: () => void,
): void {
  const existing = copyTimers.get(button);
  if (existing) clearTimeout(existing);
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "true");

  if (liveRegion) {
    let msg = ok ? "Copied" : "Copy failed";
    if (msg === lastLiveAnnouncement) {
      msg += "\u00A0";
    }
    lastLiveAnnouncement = msg;
    liveRegion.textContent = "";
    requestAnimationFrame(() => {
      liveRegion.textContent = msg;
    });
  }

  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      if (liveRegion) liveRegion.textContent = "";
      onRestore?.();
    }, 1800),
  );
}
