import { connectHost } from "@openchamber/sdk";
import {
  GUEST_UI_LOOK_CSS,
  applyHostReady,
  mountBadge,
  mountButton,
  mountEmpty,
  mountSearchField,
  mountSelect,
  mountTabs,
  mountTextField,
  type BadgeHandle,
  type ButtonHandle,
  type SearchFieldHandle,
  type SelectHandle,
  type TabsHandle,
} from "@openchamber/sdk/ui";
import {
  asString,
  nextAvailableSessionName,
  type ActivityEventItem,
  type ConsoleEventItem,
  type DockStateSnapshot,
  type NetworkRequestDetail,
  type NetworkRequestItem,
  type ObservatorySnapshot,
  type StorageSnapshot,
} from "../shared/types.ts";
import {
  SHARED_SURFACE_CSS,
  appendTextWithRedacted,
  createIcon,
  formatConsoleDisplay,
  formatShortTime,
  prettyFormatBody,
  showCopyFeedback,
  splitUrlDisplay,
} from "./ui-shared.ts";

const OBSERVATORY_STYLES = `
${GUEST_UI_LOOK_CSS}
${SHARED_SURFACE_CSS}
:root {
  --target-size: 26px;
  --obs-radius: var(--oc-radius, 9px);
  --obs-control-radius: calc(var(--obs-radius) - 2px);
  --obs-small-radius: calc(var(--obs-radius) - 4px);
  --obs-focus-ring: 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 55%, transparent);
}
@media (pointer: coarse) {
  :root {
    --target-size: 40px;
  }
}
*, *::before, *::after {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
body {
  margin: 0;
  padding: 0;
  background: var(--oc-bg, transparent);
  color: var(--oc-fg, inherit);
  font-family: var(--oc-font, system-ui, sans-serif);
  font-size: 0.875rem;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
h1, h2, h3 {
  text-wrap: balance;
  margin: 0;
}
p, li {
  text-wrap: pretty;
}
#root {
  container: observatory / inline-size;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(0.75rem, 2vw, 1.15rem);
  min-block-size: 100dvh;
}
.obs-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding-block-end: 0.75rem;
  border-block-end: 1px solid var(--oc-border, rgba(128, 128, 128, 0.22));
}
.obs-title-stack {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-inline-size: 0;
  flex: 1 1 16rem;
}
.obs-title-group {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  min-inline-size: 0;
}
.obs-title {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
}
.obs-session-context {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-inline-size: 0;
  font-size: 0.78rem;
  color: var(--oc-muted, gray);
}
.obs-session-url {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-inline-size: 0;
}
.obs-controls {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}
.obs-tabs-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
}
.obs-toolbar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.obs-search-wrap {
  flex: 1 1 15rem;
  min-inline-size: 0;
}
.obs-search-wrap .oc-sdk-input {
  text-overflow: ellipsis;
}
.obs-count-label {
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  color: var(--oc-muted, gray);
  white-space: nowrap;
}
@container observatory (inline-size < 32rem) {
  .obs-search-wrap {
    flex-basis: 100%;
  }
}
.obs-pane {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-inline-size: 0;
}
.obs-feed {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.obs-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.65rem 0.8rem;
  border-radius: var(--obs-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.22)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.05));
}
.obs-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.obs-card-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  min-inline-size: 0;
  flex: 1 1 auto;
}
.obs-card-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex: 0 0 auto;
}
.obs-section-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.3;
}
.obs-mono {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.78rem;
}
.obs-tabular {
  font-variant-numeric: tabular-nums;
}
.obs-muted {
  color: var(--oc-muted, gray);
  font-size: 0.76rem;
}
.obs-target-preview {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  color: var(--oc-muted, gray);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-inline-size: 28rem;
}
.obs-pre {
  margin: 0;
  padding: 0.55rem 0.7rem;
  border-radius: var(--obs-control-radius);
  background: var(--oc-sdk-field-bg, color-mix(in srgb, var(--oc-fg, currentColor) 5%, transparent));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.18)));
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  max-block-size: 16rem;
  overflow-y: auto;
}
.obs-pre[data-tone="error"] {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--oc-error, #ef4444) 40%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.obs-pre[data-tone="error-subtle"] {
  color: var(--oc-error-text, #ef4444);
}
.obs-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.08rem 0.45rem;
  border-radius: 999px;
  font-size: 0.69rem;
  font-weight: 600;
  line-height: 1.35;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-variant-numeric: tabular-nums;
  background: color-mix(in srgb, var(--oc-fg, currentColor) 8%, transparent);
  color: var(--oc-muted, inherit);
  white-space: nowrap;
}
.obs-pill[data-tone="ok"] {
  background: color-mix(in srgb, var(--oc-success, #22c55e) 15%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.obs-pill[data-tone="error"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 16%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.obs-pill[data-tone="warn"] {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 16%, transparent);
  color: var(--oc-warning-text, #f59e0b);
}
.obs-pill[data-tone="info"] {
  background: color-mix(in srgb, var(--oc-info, var(--oc-primary, #3b82f6)) 16%, transparent);
  color: var(--oc-info-text, var(--oc-primary-text, #3b82f6));
}
.ab-redacted-tag {
  display: inline-flex;
  align-items: center;
  padding: 0 0.3rem;
  margin-inline: 0.08rem;
  border-radius: 4px;
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 14%, transparent);
  color: var(--oc-warning-text, #f59e0b);
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.69rem;
  font-weight: 600;
}
.obs-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  min-block-size: var(--target-size);
  min-inline-size: var(--target-size);
  padding: 0 0.55rem;
  border-radius: var(--obs-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.25)));
  background: var(--oc-sdk-raised-bg, transparent);
  box-shadow: var(--oc-sdk-raised-lift, none);
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font: inherit;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition: background 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out;
}
.obs-action-btn:hover:not(:disabled) {
  background-image: linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.12)), var(--oc-hover, rgba(128, 128, 128, 0.12)));
}
.obs-action-btn:active:not(:disabled) {
  background-image: linear-gradient(var(--oc-active, rgba(128, 128, 128, 0.2)), var(--oc-active, rgba(128, 128, 128, 0.2)));
  box-shadow: none;
}
.obs-action-btn:focus-visible {
  outline: none;
  box-shadow: var(--obs-focus-ring);
}
.obs-action-btn-ghost {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  color: var(--oc-muted, inherit);
}
.obs-action-btn-ghost:hover:not(:disabled) {
  background: var(--oc-hover, rgba(128, 128, 128, 0.14));
  background-image: none;
  color: var(--oc-fg, inherit);
}
.obs-action-btn[data-copied="true"] {
  border-color: color-mix(in srgb, var(--oc-success, #22c55e) 42%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.obs-action-btn-icon {
  padding-inline: 0.35rem;
}
.obs-details {
  border-radius: var(--obs-control-radius);
  border: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.2)) 80%, transparent);
  background: color-mix(in srgb, var(--oc-fg, currentColor) 2.5%, transparent);
  overflow: hidden;
}
.obs-details > summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.38rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--oc-muted, inherit);
  cursor: pointer;
  user-select: none;
  list-style: none;
}
.obs-details > summary::-webkit-details-marker {
  display: none;
}
.obs-details > summary:hover {
  color: var(--oc-fg, inherit);
  background: var(--oc-hover, rgba(128, 128, 128, 0.08));
}
.obs-details > summary:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 55%, transparent);
}
.obs-details > summary .ab-svg-icon {
  transition: transform 160ms ease-out;
}
.obs-details[open] > summary .ab-svg-icon {
  transform: rotate(180deg);
}
.obs-details-summary-actions {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}
.obs-details-body {
  padding: 0.5rem 0.65rem 0.6rem;
  border-block-start: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.18)) 75%, transparent);
}
.obs-details-body-flush {
  padding: 0;
  border-block-start: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.18)) 75%, transparent);
}
.obs-details-body-flush > .obs-pre {
  border-radius: 0;
  box-shadow: none;
  background: var(--oc-sdk-field-bg, color-mix(in srgb, var(--oc-fg, currentColor) 4%, transparent));
}
.obs-kv-grid {
  display: grid;
  grid-template-columns: minmax(7.5rem, 12rem) minmax(0, 1fr);
  gap: 0.3rem 0.75rem;
  margin: 0;
  font-size: 0.75rem;
}
@container observatory (inline-size < 30rem) {
  .obs-kv-grid {
    grid-template-columns: 1fr;
    gap: 0.15rem;
  }
}
.obs-kv-key {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-weight: 500;
  color: var(--oc-muted, gray);
  overflow-wrap: anywhere;
}
.obs-kv-val {
  margin: 0;
  font-family: var(--oc-mono, ui-monospace, monospace);
  color: var(--oc-fg, inherit);
  overflow-wrap: anywhere;
}
.obs-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
  min-inline-size: 0;
}
@container observatory (inline-size > 54rem) {
  .obs-split[data-has-detail="true"] {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: start;
  }
}
.obs-split .obs-pre {
  max-block-size: min(22rem, 52dvh);
}
.obs-table-region {
  container: nettable / inline-size;
  overflow: auto;
  max-inline-size: 100%;
  max-block-size: min(36rem, 70dvh);
  border-radius: var(--obs-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.22)));
  background: var(--oc-bg, transparent);
}
.obs-table-region:focus-visible {
  outline: none;
  box-shadow: var(--obs-focus-ring);
}
.obs-table {
  inline-size: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 0.78rem;
  table-layout: fixed;
}
.obs-table caption {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.obs-table thead {
  position: sticky;
  inset-block-start: 0;
  z-index: 2;
  background: var(--oc-elevated, Canvas);
}
.obs-table thead th {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--oc-muted, gray);
  border-block-end: 1px solid var(--oc-border, rgba(128, 128, 128, 0.22));
}
.obs-table th,
.obs-table td {
  padding: 0.48rem 0.65rem;
  text-align: left;
  border-block-end: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.18)) 75%, transparent);
  vertical-align: middle;
}
.obs-col-url {
  inline-size: auto;
}
.obs-col-method {
  inline-size: 5rem;
}
.obs-col-status {
  inline-size: 5.5rem;
}
.obs-col-type {
  inline-size: 6.5rem;
}
.obs-table tbody th {
  font-weight: 400;
  min-inline-size: 0;
}
.obs-url-cell {
  display: flex;
  flex-direction: column;
  gap: 0.08rem;
  min-inline-size: 0;
}
.obs-url-path {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--oc-fg, inherit);
}
.obs-url-origin {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.7rem;
  color: var(--oc-muted, gray);
}
.obs-table tbody tr:last-child > * {
  border-block-end: 0;
}
.obs-table tbody tr {
  cursor: pointer;
  transition: background 110ms ease-out;
}
.obs-table tbody tr:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.1));
}
.obs-table tbody tr:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 60%, transparent);
}
.obs-table tbody tr[data-selected="true"] {
  background: var(--oc-selection, rgba(59, 130, 246, 0.2));
}
.obs-table tbody tr[data-selected="true"] .obs-url-path {
  color: var(--oc-selection-fg, var(--oc-fg, inherit));
}
@container nettable (inline-size < 28rem) {
  .obs-table {
    table-layout: auto;
  }
  .obs-table,
  .obs-table thead,
  .obs-table tbody,
  .obs-table tr,
  .obs-table th,
  .obs-table td {
    display: block;
  }
  .obs-table thead {
    display: none;
  }
  .obs-table tbody tr {
    margin: 0.45rem;
    border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
    border-radius: var(--obs-control-radius);
    overflow: hidden;
  }
  .obs-table th,
  .obs-table td {
    padding: 0.34rem 0.55rem;
  }
  .obs-table tbody th {
    position: sticky;
    inset-block-start: 0;
    z-index: 1;
    background: var(--oc-elevated, Canvas);
    font-weight: 500;
  }
  .obs-url-path {
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .obs-table td[data-col] {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .obs-table td[data-col]::before {
    content: attr(data-col);
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--oc-muted, gray);
  }
}
.obs-repl-box {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.75rem;
  border-radius: var(--obs-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.05));
}
.obs-repl-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.obs-repl-out-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.obs-har-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.4rem 0.65rem;
  border-radius: var(--obs-control-radius);
  background: color-mix(in srgb, var(--oc-error, #ef4444) 10%, transparent);
  color: var(--oc-error-text, #ef4444);
  font-size: 0.76rem;
}
.obs-har-dot {
  inline-size: 7px;
  block-size: 7px;
  border-radius: 999px;
  background: var(--oc-error, #ef4444);
  display: inline-block;
  flex: 0 0 auto;
}
.obs-detail-url-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding: 0.42rem 0.55rem;
  border-radius: var(--obs-control-radius);
  background: var(--oc-sdk-field-bg, color-mix(in srgb, var(--oc-fg, currentColor) 4%, transparent));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.18)));
}
.obs-detail-url-text {
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.74rem;
  overflow-wrap: anywhere;
  min-inline-size: 0;
  flex: 1 1 auto;
}
.obs-cookie-row {
  display: grid;
  grid-template-columns: minmax(7rem, 11rem) minmax(0, 1fr) auto;
  gap: 0.45rem 0.75rem;
  align-items: start;
  padding: 0.45rem 0;
  border-block-end: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.16)) 80%, transparent);
  font-size: 0.76rem;
}
.obs-cookie-row:last-child {
  border-block-end: 0;
  padding-block-end: 0;
}
.obs-cookie-flags {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex-wrap: wrap;
}
@container observatory (inline-size < 34rem) {
  .obs-cookie-row {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
`;

const host = connectHost();
const root = document.querySelector<HTMLElement>("#root")!;

const styleEl = document.createElement("style");
styleEl.textContent = OBSERVATORY_STYLES;
document.head.appendChild(styleEl);

let selectedSession: string | null = null;
let activeTab: "activity" | "console" | "network" | "storage" = "activity";
let activityQuery = "";
let activityStatusFilter = "all";
let consoleQuery = "";
let consoleLevelFilter = "all";
let networkQuery = "";
let networkTypeFilter = "";
let storageQuery = "";
let replCode = "({ title: document.title, url: location.href })";
let replEvaluating = false;
let replOutput: { ok: boolean; text: string } | null = null;
let loadingRequestDetailId: string | null = null;

let snapshot: ObservatorySnapshot = {
  state: {
    sessions: [],
    activeSession: null,
    sessionPinned: false,
    mode: "viewport",
    viewportPreset: "fit",
    customViewport: { width: 1280, height: 800 },
    viewerScale: 1,
    selectCompatibility: false,
    harRecording: false,
    lastHarPath: null,
    dashboardUrl: "http://localhost:4848",
    dashboardRunning: false,
    controller: "none",
    viewGeneration: 1,
    recentActivity: [],
    recentConsole: [],
  },
  activity: [],
  consoleEvents: [],
};

let networkItems: readonly NetworkRequestItem[] = [];
let selectedRequestDetail: NetworkRequestDetail | null = null;
let storageData: StorageSnapshot | null = null;

let mounted = false;
let sessionPicker!: SelectHandle;
let statusBadge!: BadgeHandle;
let sessionContextEl!: HTMLDivElement;
let dashBtnHandle!: ButtonHandle;
let tabsHandle!: TabsHandle;
let copyLiveEl!: HTMLSpanElement;

let activityPane!: HTMLElement;
let activitySearchHandle!: SearchFieldHandle;
let activityStatusHandle!: SelectHandle;
let activityCountEl!: HTMLSpanElement;
let activityFeedEl!: HTMLDivElement;

let consolePane!: HTMLElement;
let consoleSearchHandle!: SearchFieldHandle;
let consoleLevelHandle!: SelectHandle;
let consoleCountEl!: HTMLSpanElement;
let consoleFeedEl!: HTMLDivElement;
let runReplBtn!: ButtonHandle;
let attachReplBtn!: ButtonHandle;
let clearReplBtn!: HTMLButtonElement;
let replOutputWrap!: HTMLDivElement;
let replOutputBadge!: HTMLSpanElement;
let replOutputEl!: HTMLPreElement;

let networkPane!: HTMLElement;
let harBtnHandle!: ButtonHandle;
let harBannerEl!: HTMLDivElement;
let networkCountEl!: HTMLSpanElement;
let networkSplitEl!: HTMLDivElement;
let networkTableBody!: HTMLTableSectionElement;
let networkDetailEl!: HTMLDivElement;

let storagePane!: HTMLElement;
let storageSearchHandle!: SearchFieldHandle;
let storageBodyEl!: HTMLDivElement;
let attachStorageBtn!: ButtonHandle;

async function callApi<T>(
  method: "GET" | "POST",
  path: string,
  body?: unknown,
): Promise<T> {
  const res = await host.serviceRequest({
    method,
    path,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const parsed = res.body
    ? (JSON.parse(res.body) as T & { message?: string })
    : ({} as T & { message?: string });
  if (res.status >= 400) {
    throw new Error(parsed.message || `Request ${path} failed (${res.status})`);
  }
  return parsed;
}

function effectiveSession(): string | null {
  return (
    selectedSession ??
    snapshot.state.activeSession ??
    snapshot.state.sessions[0]?.session ??
    null
  );
}

function copyTextWithFeedback(
  text: string,
  button: HTMLButtonElement,
  toastMsg: string,
): void {
  void host
    .writeClipboard(text)
    .then(() => {
      showCopyFeedback(button, copyLiveEl, true);
      return host.toast({ kind: "success", message: toastMsg });
    })
    .catch((err: unknown) => {
      showCopyFeedback(button, copyLiveEl, false);
      void host.toast({
        kind: "error",
        message: err instanceof Error ? err.message : String(err),
      });
    });
}

function updateTabCounts(): void {
  const storageCount = storageData
    ? storageData.cookies.length +
      Object.keys(storageData.localStorage).length +
      Object.keys(storageData.sessionStorage).length
    : 0;
  tabsHandle.update({
    activeId: activeTab,
    items: [
      { id: "activity", label: "Activity", count: snapshot.activity.length },
      { id: "console", label: "Console", count: snapshot.consoleEvents.length },
      {
        id: "network",
        label: "Network",
        ...(networkItems.length ? { count: networkItems.length } : {}),
      },
      {
        id: "storage",
        label: "Storage",
        ...(storageCount ? { count: storageCount } : {}),
      },
    ],
  });
}

async function refreshAll(): Promise<void> {
  try {
    const sess = effectiveSession();
    const qs = sess ? `?session=${encodeURIComponent(sess)}` : "";
    snapshot = await callApi<ObservatorySnapshot>(
      "GET",
      `/api/observatory${qs}`,
    );
    if (!selectedSession && snapshot.state.activeSession) {
      selectedSession = snapshot.state.activeSession;
    }
    if (activeTab === "network") {
      await refreshNetwork();
    } else if (activeTab === "storage") {
      await refreshStorage();
    }
    render();
  } catch (err) {
    await host.toast({
      kind: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

async function refreshNetwork(clear = false): Promise<void> {
  const sess = effectiveSession();
  if (!sess) {
    networkItems = [];
    selectedRequestDetail = null;
    loadingRequestDetailId = null;
    renderNetworkPane();
    updateTabCounts();
    return;
  }
  try {
    const params = new URLSearchParams({ session: sess });
    if (networkTypeFilter) params.set("type", networkTypeFilter);
    if (clear) params.set("clear", "1");
    const res = await callApi<{ requests: NetworkRequestItem[] }>(
      "GET",
      `/api/network?${params.toString()}`,
    );
    networkItems = res.requests;
    if (clear) {
      selectedRequestDetail = null;
      loadingRequestDetailId = null;
    }
    renderNetworkPane();
    updateTabCounts();
  } catch (err) {
    void host.toast({
      kind: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

async function inspectRequest(requestId: string): Promise<void> {
  const sess = effectiveSession();
  if (!sess) return;
  loadingRequestDetailId = requestId;
  renderNetworkPane();
  try {
    const params = new URLSearchParams({ session: sess, requestId });
    const res = await callApi<{ detail: NetworkRequestDetail | null }>(
      "GET",
      `/api/network/detail?${params.toString()}`,
    );
    if (loadingRequestDetailId === requestId) {
      loadingRequestDetailId = null;
      selectedRequestDetail = res.detail;
      renderNetworkPane();
    }
  } catch (err) {
    if (loadingRequestDetailId === requestId) {
      loadingRequestDetailId = null;
      renderNetworkPane();
    }
    void host.toast({
      kind: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

async function refreshStorage(): Promise<void> {
  const sess = effectiveSession();
  if (!sess) {
    storageData = null;
    renderStoragePane();
    updateTabCounts();
    return;
  }
  try {
    const res = await callApi<{ storage: StorageSnapshot | null }>(
      "GET",
      `/api/storage?session=${encodeURIComponent(sess)}`,
    );
    storageData = res.storage;
    renderStoragePane();
    updateTabCounts();
  } catch (err) {
    void host.toast({
      kind: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

function runReplEvaluation(): void {
  if (replEvaluating || !effectiveSession()) return;
  if (!replCode.trim()) return;
  replEvaluating = true;
  runReplBtn.update({ label: "Evaluating…", loading: true, disabled: true });
  void callApi<{ ok: boolean; output: string }>("POST", "/api/eval", {
    session: effectiveSession(),
    expression: replCode,
  })
    .then((res) => {
      const pretty = prettyFormatBody(res.output);
      replOutput = { ok: res.ok, text: pretty.formatted };
      renderConsolePane();
    })
    .catch((err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      replOutput = { ok: false, text: msg };
      renderConsolePane();
      void host.toast({
        kind: "error",
        message: msg,
      });
    })
    .finally(() => {
      replEvaluating = false;
      runReplBtn.update({
        label: "Evaluate JS",
        loading: false,
        disabled: !effectiveSession(),
      });
    });
}

function buildObservatoryDom(): void {
  copyLiveEl = document.createElement("span");
  copyLiveEl.className = "ab-sr-only";
  copyLiveEl.setAttribute("role", "status");

  const header = document.createElement("header");
  header.className = "obs-header";

  const titleStack = document.createElement("div");
  titleStack.className = "obs-title-stack";

  const titleGroup = document.createElement("div");
  titleGroup.className = "obs-title-group";
  const h1 = document.createElement("h1");
  h1.className = "obs-title";
  h1.textContent = "Agent Browser Observatory";
  const badgeWrap = document.createElement("span");
  statusBadge = mountBadge(badgeWrap, { label: "Idle", tone: "neutral" });
  titleGroup.append(h1, badgeWrap);

  sessionContextEl = document.createElement("div");
  sessionContextEl.className = "obs-session-context";
  sessionContextEl.hidden = true;

  titleStack.append(titleGroup, sessionContextEl);

  const headerControls = document.createElement("div");
  headerControls.className = "obs-controls";
  const selectWrap = document.createElement("div");
  sessionPicker = mountSelect(selectWrap, {
    value: "",
    options: [{ id: "", label: "No active session" }],
    placeholder: "Select session",
    onChange: (next) => {
      selectedSession = next || null;
      selectedRequestDetail = null;
      loadingRequestDetailId = null;
      sessionPicker.update({ value: next });
      void refreshAll();
    },
  });

  const newBtnWrap = document.createElement("span");
  let creatingSession = false;
  const newSessionBtnHandle: ButtonHandle = mountButton(newBtnWrap, {
    label: "New Session",
    variant: "outline",
    size: "sm",
    onClick: () => {
      if (creatingSession) return;
      const nextName = nextAvailableSessionName(
        snapshot.state.sessions.map((s) => s.session),
      );
      creatingSession = true;
      newSessionBtnHandle.update({
        label: "Launching…",
        loading: true,
        disabled: true,
      });
      void callApi<DockStateSnapshot>("POST", "/api/session/create", {
        session: nextName,
        url: "https://example.com",
      })
        .then((created) => {
          selectedSession = created.activeSession ?? nextName;
          return refreshAll();
        })
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        })
        .finally(() => {
          creatingSession = false;
          newSessionBtnHandle.update({
            label: "New Session",
            loading: false,
            disabled: false,
          });
        });
    },
  });

  const refreshWrap = document.createElement("span");
  mountButton(refreshWrap, {
    label: "Refresh",
    variant: "outline",
    size: "sm",
    onClick: () => void refreshAll(),
  });

  const openDashWrap = document.createElement("span");
  dashBtnHandle = mountButton(openDashWrap, {
    label: ":4848 Dashboard",
    variant: "outline",
    size: "sm",
    onClick: () => {
      void callApi<{ running: boolean; url: string; error?: string }>(
        "POST",
        "/api/dashboard/start",
        {},
      )
        .then(async (res) => {
          if (res.running) {
            await host.openUrl(res.url);
          } else {
            await host.toast({
              kind: "error",
              message: res.error || "Failed to launch :4848 dashboard",
            });
          }
        })
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    },
  });

  headerControls.append(selectWrap, newBtnWrap, refreshWrap, openDashWrap);
  header.append(titleStack, headerControls);

  const tabsBar = document.createElement("div");
  tabsBar.className = "obs-tabs-row";
  tabsHandle = mountTabs(tabsBar, {
    items: [
      { id: "activity", label: "Activity", count: 0 },
      { id: "console", label: "Console", count: 0 },
      { id: "network", label: "Network" },
      { id: "storage", label: "Storage" },
    ],
    activeId: activeTab,
    trackBackground: true,
    onChange: (next) => {
      activeTab = next as typeof activeTab;
      tabsHandle.update({ activeId: activeTab });
      updatePaneVisibility();
      if (activeTab === "network") void refreshNetwork();
      if (activeTab === "storage") void refreshStorage();
    },
  });

  // 1. Activity Pane
  activityPane = document.createElement("section");
  activityPane.className = "obs-pane";
  const actToolbar = document.createElement("div");
  actToolbar.className = "obs-toolbar";
  const actSearchWrap = document.createElement("div");
  actSearchWrap.className = "obs-search-wrap";
  activitySearchHandle = mountSearchField(actSearchWrap, {
    value: activityQuery,
    placeholder: "Filter commands, @eN refs, URLs, or payloads…",
    onChange: (v) => {
      activityQuery = v;
      activitySearchHandle.update({ value: v });
      renderActivityPane();
    },
  });
  const actStatusWrap = document.createElement("div");
  activityStatusHandle = mountSelect(actStatusWrap, {
    value: activityStatusFilter,
    options: [
      { id: "all", label: "All statuses" },
      { id: "ok", label: "Succeeded" },
      { id: "error", label: "Failed" },
      { id: "running", label: "Running" },
    ],
    onChange: (v) => {
      activityStatusFilter = v;
      activityStatusHandle.update({ value: v });
      renderActivityPane();
    },
  });
  activityCountEl = document.createElement("span");
  activityCountEl.className = "obs-count-label";
  actToolbar.append(actSearchWrap, actStatusWrap, activityCountEl);
  activityFeedEl = document.createElement("div");
  activityFeedEl.className = "obs-feed";
  activityPane.append(actToolbar, activityFeedEl);

  // 2. Console + REPL Pane
  consolePane = document.createElement("section");
  consolePane.className = "obs-pane";

  const replBox = document.createElement("div");
  replBox.className = "obs-repl-box";
  const replHead = document.createElement("div");
  replHead.className = "obs-repl-head";
  const replHeading = document.createElement("h2");
  replHeading.className = "obs-section-title";
  replHeading.append(
    createIcon("terminal", 14),
    document.createTextNode("Live JavaScript REPL"),
  );
  const replShortcut = document.createElement("span");
  replShortcut.className = "obs-muted";
  const kbd = document.createElement("kbd");
  kbd.className = "ab-kbd";
  kbd.textContent = "⌘↵";
  replShortcut.append(kbd, document.createTextNode(" to evaluate in active tab"));
  replHead.append(replHeading, replShortcut);

  const replFieldWrap = document.createElement("div");
  const replField = mountTextField(replFieldWrap, {
    value: replCode,
    placeholder: "Enter JavaScript expression…",
    multiline: true,
    rows: 2,
    mono: true,
    onChange: (v) => {
      replCode = v;
      replField.update({ value: v });
    },
  });
  replFieldWrap
    .querySelector("textarea")
    ?.setAttribute("aria-label", "JavaScript expression to evaluate in active tab");
  replFieldWrap.addEventListener("keydown", (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter") {
      ev.preventDefault();
      runReplEvaluation();
    }
  });

  const replActions = document.createElement("div");
  replActions.className = "obs-controls";
  const runReplWrap = document.createElement("span");
  runReplBtn = mountButton(runReplWrap, {
    label: "Evaluate JS",
    variant: "default",
    size: "sm",
    onClick: () => runReplEvaluation(),
  });
  const attachReplWrap = document.createElement("span");
  attachReplBtn = mountButton(attachReplWrap, {
    label: "Attach Result",
    variant: "outline",
    size: "sm",
    disabled: true,
    onClick: () => {
      if (!replOutput) return;
      void host
        .attach({
          providerId: "agent-browser",
          id: `repl-${Date.now()}`,
          title: `JS Eval (${effectiveSession() ?? "browser"})`,
          url: "http://localhost:4848",
          text: `### Browser JS Evaluation (\`${effectiveSession() ?? "default"}\`)\n\`\`\`js\n${replCode}\n\`\`\`\n**Result**:\n\`\`\`json\n${replOutput.text}\n\`\`\``,
        })
        .then(() =>
          host.toast({
            kind: "success",
            message: "Attached REPL output to chat",
          }),
        )
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    },
  });
  clearReplBtn = document.createElement("button");
  clearReplBtn.type = "button";
  clearReplBtn.className = "obs-action-btn obs-action-btn-ghost";
  clearReplBtn.textContent = "Clear";
  clearReplBtn.hidden = true;
  clearReplBtn.addEventListener("click", () => {
    replOutput = null;
    renderConsolePane();
  });
  replActions.append(runReplWrap, attachReplWrap, clearReplBtn);

  replOutputWrap = document.createElement("div");
  replOutputWrap.style.display = "flex";
  replOutputWrap.style.flexDirection = "column";
  replOutputWrap.style.gap = "0.35rem";
  replOutputWrap.hidden = true;

  const replOutHead = document.createElement("div");
  replOutHead.className = "obs-repl-out-head";
  replOutputBadge = document.createElement("span");
  replOutputBadge.className = "obs-pill";
  const copyReplBtn = document.createElement("button");
  copyReplBtn.type = "button";
  copyReplBtn.className = "obs-action-btn obs-action-btn-ghost";
  copyReplBtn.append(createIcon("copy", 12), document.createTextNode("Copy"));
  copyReplBtn.addEventListener("click", () => {
    if (!replOutput) return;
    copyTextWithFeedback(replOutput.text, copyReplBtn, "Copied REPL output");
  });
  replOutHead.append(replOutputBadge, copyReplBtn);

  replOutputEl = document.createElement("pre");
  replOutputEl.className = "obs-pre";
  replOutputWrap.append(replOutHead, replOutputEl);

  replBox.append(replHead, replFieldWrap, replActions, replOutputWrap);

  const conToolbar = document.createElement("div");
  conToolbar.className = "obs-toolbar";
  const conSearchWrap = document.createElement("div");
  conSearchWrap.className = "obs-search-wrap";
  consoleSearchHandle = mountSearchField(conSearchWrap, {
    value: consoleQuery,
    placeholder: "Filter console output and page exceptions…",
    onChange: (v) => {
      consoleQuery = v;
      consoleSearchHandle.update({ value: v });
      renderConsolePane();
    },
  });
  const levelWrap = document.createElement("div");
  consoleLevelHandle = mountSelect(levelWrap, {
    value: consoleLevelFilter,
    options: [
      { id: "all", label: "All levels" },
      { id: "error", label: "Errors & exceptions" },
      { id: "warn", label: "Warnings" },
      { id: "log", label: "Logs & info" },
    ],
    onChange: (v) => {
      consoleLevelFilter = v;
      consoleLevelHandle.update({ value: v });
      renderConsolePane();
    },
  });
  consoleCountEl = document.createElement("span");
  consoleCountEl.className = "obs-count-label";
  conToolbar.append(conSearchWrap, levelWrap, consoleCountEl);

  consoleFeedEl = document.createElement("div");
  consoleFeedEl.className = "obs-feed";
  consolePane.append(replBox, conToolbar, consoleFeedEl);

  // 3. Network + HAR Pane
  networkPane = document.createElement("section");
  networkPane.className = "obs-pane";
  const netToolbar = document.createElement("div");
  netToolbar.className = "obs-toolbar";
  const netSearchWrap = document.createElement("div");
  netSearchWrap.className = "obs-search-wrap";
  const netSearch = mountSearchField(netSearchWrap, {
    value: networkQuery,
    placeholder: "Filter request URL or method…",
    onChange: (v) => {
      networkQuery = v;
      netSearch.update({ value: v });
      renderNetworkPane();
    },
  });
  const netTypeWrap = document.createElement("div");
  const netTypeSelect = mountSelect(netTypeWrap, {
    value: networkTypeFilter,
    options: [
      { id: "", label: "All types" },
      { id: "xhr,fetch", label: "XHR / Fetch" },
      { id: "document", label: "Document" },
      { id: "script,stylesheet", label: "JS / CSS" },
    ],
    onChange: (v) => {
      networkTypeFilter = v;
      netTypeSelect.update({ value: v });
      void refreshNetwork();
    },
  });
  const netClearWrap = document.createElement("span");
  mountButton(netClearWrap, {
    label: "Clear",
    variant: "outline",
    size: "sm",
    onClick: () => void refreshNetwork(true),
  });
  const harBtnWrap = document.createElement("span");
  harBtnHandle = mountButton(harBtnWrap, {
    label: "Start HAR Capture",
    variant: "outline",
    size: "sm",
    onClick: () => {
      void callApi<DockStateSnapshot>("POST", "/api/har/toggle", {
        session: effectiveSession(),
      })
        .then((nextState) => {
          snapshot = { ...snapshot, state: nextState };
          renderNetworkPane();
          if (!nextState.harRecording && nextState.lastHarPath) {
            void host.toast({
              kind: "success",
              message: `Saved HAR to ${nextState.lastHarPath}`,
            });
          }
        })
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    },
  });
  networkCountEl = document.createElement("span");
  networkCountEl.className = "obs-count-label";
  netToolbar.append(
    netSearchWrap,
    netTypeWrap,
    netClearWrap,
    harBtnWrap,
    networkCountEl,
  );

  harBannerEl = document.createElement("div");
  harBannerEl.className = "obs-har-banner";
  harBannerEl.hidden = true;

  networkSplitEl = document.createElement("div");
  networkSplitEl.className = "obs-split";
  const tableRegion = document.createElement("div");
  tableRegion.className = "obs-table-region";
  tableRegion.tabIndex = 0;
  tableRegion.setAttribute("role", "region");
  tableRegion.setAttribute("aria-labelledby", "obs-net-caption");

  const netTable = document.createElement("table");
  netTable.className = "obs-table";
  netTable.innerHTML = `
    <caption id="obs-net-caption">Captured browser network requests</caption>
    <thead>
      <tr>
        <th scope="col" class="obs-col-url">Request</th>
        <th scope="col" class="obs-col-method">Method</th>
        <th scope="col" class="obs-col-status">Status</th>
        <th scope="col" class="obs-col-type">Type</th>
      </tr>
    </thead>
  `;
  networkTableBody = document.createElement("tbody");
  netTable.appendChild(networkTableBody);
  tableRegion.appendChild(netTable);

  networkDetailEl = document.createElement("div");
  networkSplitEl.append(tableRegion, networkDetailEl);
  networkPane.append(netToolbar, harBannerEl, networkSplitEl);

  // 4. Storage Pane
  storagePane = document.createElement("section");
  storagePane.className = "obs-pane";
  const storToolbar = document.createElement("div");
  storToolbar.className = "obs-toolbar";
  const storSearchWrap = document.createElement("div");
  storSearchWrap.className = "obs-search-wrap";
  storageSearchHandle = mountSearchField(storSearchWrap, {
    value: storageQuery,
    placeholder: "Filter cookies, localStorage, or sessionStorage keys…",
    onChange: (v) => {
      storageQuery = v;
      storageSearchHandle.update({ value: v });
      renderStoragePane();
    },
  });
  const storRefreshWrap = document.createElement("span");
  mountButton(storRefreshWrap, {
    label: "Reload Storage",
    variant: "outline",
    size: "sm",
    onClick: () => void refreshStorage(),
  });
  const storAttachWrap = document.createElement("span");
  attachStorageBtn = mountButton(storAttachWrap, {
    label: "Attach Summary",
    variant: "outline",
    size: "sm",
    disabled: true,
    onClick: () => {
      if (!storageData) return;
      const md = [
        `### Browser Storage Summary (\`${storageData.session}\`)`,
        `- **Cookies**: ${storageData.cookies.length} (${storageData.cookies.map((c) => c.name).join(", ") || "none"})`,
        `- **localStorage keys**: ${Object.keys(storageData.localStorage).join(", ") || "none"}`,
        `- **sessionStorage keys**: ${Object.keys(storageData.sessionStorage).join(", ") || "none"}`,
      ].join("\n");
      void host
        .attach({
          providerId: "agent-browser",
          id: `stor-${Date.now()}`,
          title: `Storage (${storageData.session})`,
          url: "http://localhost:4848",
          text: md,
        })
        .then(() =>
          host.toast({
            kind: "success",
            message: "Attached storage summary to chat",
          }),
        )
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    },
  });
  storToolbar.append(storSearchWrap, storRefreshWrap, storAttachWrap);
  storageBodyEl = document.createElement("div");
  storageBodyEl.className = "obs-feed";
  storagePane.append(storToolbar, storageBodyEl);

  root.append(
    copyLiveEl,
    header,
    tabsBar,
    activityPane,
    consolePane,
    networkPane,
    storagePane,
  );

  document.addEventListener("keydown", (ev) => {
    if (
      ev.key === "Escape" &&
      activeTab === "network" &&
      selectedRequestDetail
    ) {
      selectedRequestDetail = null;
      loadingRequestDetailId = null;
      renderNetworkPane();
    }
  });

  updatePaneVisibility();
}

function updatePaneVisibility(): void {
  activityPane.hidden = activeTab !== "activity";
  consolePane.hidden = activeTab !== "console";
  networkPane.hidden = activeTab !== "network";
  storagePane.hidden = activeTab !== "storage";
}

function render(): void {
  if (!mounted) return;
  const sessName = effectiveSession();
  const sessSummary =
    snapshot.state.sessions.find((s) => s.session === sessName) ?? null;

  if (snapshot.state.sessions.length === 0) {
    sessionPicker.update({
      value: "",
      options: [{ id: "", label: "No active session" }],
      disabled: true,
    });
    statusBadge.update({ label: "No sessions running", tone: "neutral" });
    sessionContextEl.hidden = true;
  } else {
    sessionPicker.update({
      value: sessName ?? snapshot.state.sessions[0]!.session,
      options: snapshot.state.sessions.map((s) => ({
        id: s.session,
        label: s.session,
        hint: `${s.engine} · ${s.viewportWidth}×${s.viewportHeight}`,
      })),
      disabled: false,
    });
    statusBadge.update({
      label: sessSummary
        ? `${sessSummary.connected ? "Live" : "Idle"} · ${sessSummary.viewportWidth}×${sessSummary.viewportHeight}`
        : "Ready",
      tone: sessSummary?.connected ? "success" : "neutral",
    });

    if (sessSummary && (sessSummary.url || sessSummary.title)) {
      sessionContextEl.hidden = false;
      sessionContextEl.replaceChildren();
      sessionContextEl.appendChild(createIcon("globe", 13));
      const urlSpan = document.createElement("span");
      urlSpan.className = "obs-session-url";
      urlSpan.textContent = sessSummary.title
        ? `${sessSummary.title} — ${sessSummary.url || "about:blank"}`
        : sessSummary.url;
      urlSpan.title = sessSummary.url || sessSummary.title;
      sessionContextEl.appendChild(urlSpan);

      if (sessSummary.errorCount > 0) {
        const errPill = document.createElement("span");
        errPill.className = "obs-pill";
        errPill.dataset.tone = "error";
        errPill.textContent = `${sessSummary.errorCount} err`;
        sessionContextEl.appendChild(errPill);
      }
      if (sessSummary.warningCount > 0) {
        const warnPill = document.createElement("span");
        warnPill.className = "obs-pill";
        warnPill.dataset.tone = "warn";
        warnPill.textContent = `${sessSummary.warningCount} warn`;
        sessionContextEl.appendChild(warnPill);
      }
    } else {
      sessionContextEl.hidden = true;
    }
  }

  dashBtnHandle.update({
    label: snapshot.state.dashboardRunning
      ? ":4848 (Live)"
      : ":4848 Dashboard",
    variant: snapshot.state.dashboardRunning ? "default" : "outline",
  });

  runReplBtn.update({
    disabled: replEvaluating || !sessName,
  });

  updateTabCounts();
  renderActivityPane();
  renderConsolePane();
  renderNetworkPane();
  renderStoragePane();
}

function renderActivityPane(): void {
  activityFeedEl.replaceChildren();
  const q = activityQuery.trim().toLowerCase();
  const total = snapshot.activity.length;
  const filtered = [...snapshot.activity].reverse().filter((item) => {
    if (activityStatusFilter !== "all" && item.status !== activityStatusFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.action.toLowerCase().includes(q) ||
      JSON.stringify(item.params).toLowerCase().includes(q) ||
      (item.dataPreview?.toLowerCase().includes(q) ?? false)
    );
  });

  const isFiltered = Boolean(q) || activityStatusFilter !== "all";
  activityCountEl.textContent = isFiltered
    ? `${filtered.length} of ${total}`
    : `${total} command${total === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    mountEmpty(activityFeedEl, {
      title:
        snapshot.state.sessions.length === 0
          ? "No browser sessions active"
          : isFiltered
            ? "No commands match your filter"
            : "No commands recorded yet",
      body: isFiltered
        ? "Clear the search or status filter to view all recorded commands."
        : "Every agent-browser CLI or provider command streams here in real time with its @eN selector, duration, and return payload.",
      ...(isFiltered
        ? {
            action: {
              label: "Clear filters",
              onClick: () => {
                activityQuery = "";
                activityStatusFilter = "all";
                activitySearchHandle.update({ value: "" });
                activityStatusHandle.update({ value: "all" });
                renderActivityPane();
              },
            },
          }
        : {}),
    });
    return;
  }

  for (const item of filtered.slice(0, 120)) {
    const card = document.createElement("article");
    card.className = "obs-card";

    const head = document.createElement("div");
    head.className = "obs-card-head";

    const meta = document.createElement("div");
    meta.className = "obs-card-meta";

    const statusPill = document.createElement("span");
    statusPill.className = "obs-pill";
    statusPill.dataset.tone =
      item.status === "error"
        ? "error"
        : item.status === "ok"
          ? "ok"
          : "info";
    statusPill.textContent =
      item.status === "running" ? "RUN" : item.status.toUpperCase();

    const actionEl = document.createElement("strong");
    actionEl.className = "obs-mono";
    actionEl.textContent = item.action;

    const targetHint = asString(
      item.params.selector ?? item.params.url ?? item.params.key,
    );
    meta.append(statusPill, actionEl);
    if (targetHint) {
      const targetEl = document.createElement("span");
      targetEl.className = "obs-target-preview";
      targetEl.textContent = targetHint;
      targetEl.title = targetHint;
      meta.appendChild(targetEl);
    }

    const actions = document.createElement("div");
    actions.className = "obs-card-actions";

    const durEl = document.createElement("span");
    durEl.className = "obs-muted obs-mono obs-tabular";
    durEl.textContent =
      item.durationMs !== null ? `${item.durationMs}ms` : "running…";

    const timeEl = document.createElement("span");
    timeEl.className = "obs-muted obs-mono obs-tabular";
    timeEl.textContent = formatShortTime(item.finishedAt ?? item.startedAt);

    const attachBtn = document.createElement("button");
    attachBtn.type = "button";
    attachBtn.className = "obs-action-btn";
    attachBtn.append(
      createIcon("attach", 12),
      document.createTextNode("Attach to Chat"),
    );
    attachBtn.addEventListener("click", () => {
      const md = [
        `### agent-browser Command (\`${item.session}\`)`,
        `- **Action**: \`${item.action}\``,
        `- **Params**: \`${JSON.stringify(item.params)}\``,
        `- **Status**: **${item.status.toUpperCase()}**${item.durationMs !== null ? ` (${item.durationMs}ms)` : ""}`,
        ...(item.dataPreview
          ? [`- **Payload**:\n\`\`\`json\n${item.dataPreview}\n\`\`\``]
          : []),
      ].join("\n");
      void host
        .attach({
          providerId: "agent-browser",
          id: `obs-act-${item.id}`,
          title: `${item.action} (${item.status})`,
          url: "http://localhost:4848",
          text: md,
        })
        .then(() =>
          host.toast({
            kind: "success",
            message: `Attached ${item.action} to chat`,
          }),
        )
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    });

    actions.append(durEl, timeEl, attachBtn);
    head.append(meta, actions);
    card.appendChild(head);

    const userParamKeys = Object.keys(item.params).filter(
      (k) => k !== "action" && k !== "id",
    );
    const hasUserParams = userParamKeys.length > 0;
    const hasPreview = Boolean(item.dataPreview);
    if (hasUserParams || hasPreview) {
      const details = document.createElement("details");
      details.className = "obs-details";
      if (item.status === "error") details.open = true;

      const summary = document.createElement("summary");
      const summaryParts: string[] = [];
      if (hasUserParams) {
        summaryParts.push(
          `Params (${userParamKeys.slice(0, 3).join(", ")}${userParamKeys.length > 3 ? "…" : ""})`,
        );
      }
      if (hasPreview) {
        summaryParts.push(item.status === "error" ? "Error detail" : "Result");
      }
      summary.append(
        document.createTextNode(summaryParts.join(" · ")),
        createIcon("chevronDown", 13),
      );
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "obs-details-body";
      body.style.display = "flex";
      body.style.flexDirection = "column";
      body.style.gap = "0.4rem";

      if (hasUserParams) {
        const filteredParams = Object.fromEntries(
          userParamKeys.map((k) => [k, item.params[k]]),
        );
        const paramsPre = document.createElement("pre");
        paramsPre.className = "obs-pre";
        paramsPre.textContent = JSON.stringify(filteredParams, null, 2);
        body.appendChild(paramsPre);
      }
      if (item.dataPreview) {
        const resPre = document.createElement("pre");
        resPre.className = "obs-pre";
        if (item.status === "error") resPre.dataset.tone = "error";
        resPre.textContent = prettyFormatBody(item.dataPreview).formatted;
        body.appendChild(resPre);
      }
      details.appendChild(body);
      card.appendChild(details);
    }

    activityFeedEl.appendChild(card);
  }
}

function renderConsolePane(): void {
  attachReplBtn.update({ disabled: !replOutput });
  clearReplBtn.hidden = !replOutput;
  if (replOutput) {
    replOutputWrap.hidden = false;
    replOutputBadge.dataset.tone = replOutput.ok ? "ok" : "error";
    replOutputBadge.textContent = replOutput.ok ? "RESULT" : "ERROR";
    replOutputEl.dataset.tone = replOutput.ok ? "" : "error";
    replOutputEl.textContent = replOutput.text;
  } else {
    replOutputWrap.hidden = true;
  }

  consoleFeedEl.replaceChildren();
  const q = consoleQuery.trim().toLowerCase();
  const total = snapshot.consoleEvents.length;
  const filtered = [...snapshot.consoleEvents].reverse().filter((item) => {
    if (
      consoleLevelFilter === "error" &&
      item.level !== "error" &&
      item.kind !== "page_error"
    )
      return false;
    if (consoleLevelFilter === "warn" && item.level !== "warn") return false;
    if (
      consoleLevelFilter === "log" &&
      item.level !== "log" &&
      item.level !== "info" &&
      item.level !== "debug"
    ) {
      return false;
    }
    if (!q) return true;
    const rendered = formatConsoleDisplay(item).toLowerCase();
    return rendered.includes(q);
  });

  const isFiltered = Boolean(q) || consoleLevelFilter !== "all";
  consoleCountEl.textContent = isFiltered
    ? `${filtered.length} of ${total}`
    : `${total} event${total === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    mountEmpty(consoleFeedEl, {
      title: isFiltered ? "No matching console entries" : "Console is clean",
      body: isFiltered
        ? "Clear the search query or level filter to view all captured console entries."
        : "Console messages and uncaught page exceptions stream here automatically.",
      ...(isFiltered
        ? {
            action: {
              label: "Clear filters",
              onClick: () => {
                consoleQuery = "";
                consoleLevelFilter = "all";
                consoleSearchHandle.update({ value: "" });
                consoleLevelHandle.update({ value: "all" });
                renderConsolePane();
              },
            },
          }
        : {}),
    });
    return;
  }

  for (const item of filtered.slice(0, 120)) {
    const card = document.createElement("article");
    card.className = "obs-card";

    const head = document.createElement("div");
    head.className = "obs-card-head";
    const meta = document.createElement("div");
    meta.className = "obs-card-meta";

    const pill = document.createElement("span");
    pill.className = "obs-pill";
    pill.dataset.tone =
      item.kind === "page_error" || item.level === "error"
        ? "error"
        : item.level === "warn"
          ? "warn"
          : item.level === "info"
            ? "info"
            : "";
    pill.textContent =
      item.kind === "page_error" ? "EXCEPTION" : item.level.toUpperCase();

    const loc = document.createElement("span");
    loc.className = "obs-muted obs-mono obs-tabular";
    const locParts: string[] = [];
    if (item.line !== null) {
      locParts.push(
        `line ${item.line}${item.column !== null ? `:${item.column}` : ""}`,
      );
    }
    const timeStr = formatShortTime(item.timestamp);
    if (timeStr) locParts.push(timeStr);
    loc.textContent = locParts.join(" · ");

    meta.append(pill, loc);

    const formattedText = formatConsoleDisplay(item);

    const attachBtn = document.createElement("button");
    attachBtn.type = "button";
    attachBtn.className = "obs-action-btn";
    attachBtn.append(
      createIcon("attach", 12),
      document.createTextNode("Attach to Chat"),
    );
    attachBtn.addEventListener("click", () => {
      void host
        .attach({
          providerId: "agent-browser",
          id: `obs-con-${item.seq}`,
          title: `[${item.level.toUpperCase()}] ${item.text.slice(0, 44)}`,
          url: "http://localhost:4848",
          text: `### Browser Console (${item.session})\n\`\`\`text\n${formattedText}\n\`\`\``,
        })
        .then(() =>
          host.toast({
            kind: "success",
            message: "Attached console entry to chat",
          }),
        )
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    });

    head.append(meta, attachBtn);

    const pre = document.createElement("pre");
    pre.className = "obs-pre";
    if (item.kind === "page_error" || item.level === "error") {
      pre.dataset.tone = "error-subtle";
    }
    pre.textContent = formattedText;

    card.append(head, pre);
    consoleFeedEl.appendChild(card);
  }
}

function createKeyValueGrid(
  entries: Readonly<Record<string, string>>,
): HTMLElement {
  const keys = Object.keys(entries);
  if (keys.length === 0) {
    const empty = document.createElement("div");
    empty.className = "obs-muted";
    empty.textContent = "None";
    return empty;
  }
  const dl = document.createElement("dl");
  dl.className = "obs-kv-grid";
  for (const [k, v] of Object.entries(entries)) {
    const dt = document.createElement("dt");
    dt.className = "obs-kv-key";
    dt.textContent = k;
    const dd = document.createElement("dd");
    dd.className = "obs-kv-val";
    appendTextWithRedacted(dd, v);
    dl.append(dt, dd);
  }
  return dl;
}

function renderNetworkPane(): void {
  const hasSession = Boolean(effectiveSession());
  harBtnHandle.update({
    label: snapshot.state.harRecording
      ? "Stop HAR Capture"
      : "Start HAR Capture",
    variant: snapshot.state.harRecording ? "destructive" : "outline",
    disabled: !hasSession,
  });

  if (snapshot.state.harRecording) {
    harBannerEl.hidden = false;
    harBannerEl.replaceChildren();
    const lead = document.createElement("span");
    lead.style.display = "inline-flex";
    lead.style.alignItems = "center";
    lead.style.gap = "0.45rem";
    const dot = document.createElement("span");
    dot.className = "obs-har-dot";
    dot.setAttribute("aria-hidden", "true");
    lead.append(
      dot,
      document.createTextNode(
        "Recording HAR capture — click Stop HAR Capture to save the archive.",
      ),
    );
    harBannerEl.appendChild(lead);
  } else {
    harBannerEl.hidden = true;
  }

  networkTableBody.replaceChildren();
  const q = networkQuery.trim().toLowerCase();
  const rows = [...networkItems].reverse().filter((r) => {
    if (!q) return true;
    return (
      r.url.toLowerCase().includes(q) ||
      r.method.toLowerCase().includes(q) ||
      r.resourceType.toLowerCase().includes(q)
    );
  });

  networkCountEl.textContent = q
    ? `${rows.length} of ${networkItems.length}`
    : `${networkItems.length} request${networkItems.length === 1 ? "" : "s"}`;

  if (rows.length === 0) {
    const tr = document.createElement("tr");
    tr.style.cursor = "default";
    const td = document.createElement("td");
    td.colSpan = 4;
    td.className = "obs-muted";
    td.style.padding = "1.25rem 0.75rem";
    td.style.textAlign = "center";
    td.textContent = q
      ? "No network requests match your filter."
      : "No network requests recorded yet. Navigate or trigger page activity to inspect traffic.";
    tr.appendChild(td);
    networkTableBody.appendChild(tr);
  } else {
    for (const req of rows.slice(0, 150)) {
      const isSelected =
        (loadingRequestDetailId ?? selectedRequestDetail?.requestId) ===
        req.requestId;
      const tr = document.createElement("tr");
      tr.tabIndex = 0;
      tr.dataset.selected = isSelected ? "true" : "false";
      tr.setAttribute("aria-selected", isSelected ? "true" : "false");
      tr.addEventListener("click", () => void inspectRequest(req.requestId));
      tr.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          void inspectRequest(req.requestId);
        }
      });

      const thUrl = document.createElement("th");
      thUrl.scope = "row";
      thUrl.className = "obs-mono";
      thUrl.title = req.url;

      const { origin, path: reqPath } = splitUrlDisplay(req.url);
      const urlCell = document.createElement("div");
      urlCell.className = "obs-url-cell";
      const pathSpan = document.createElement("span");
      pathSpan.className = "obs-url-path";
      appendTextWithRedacted(pathSpan, reqPath);
      urlCell.appendChild(pathSpan);
      if (origin) {
        const originSpan = document.createElement("span");
        originSpan.className = "obs-url-origin";
        originSpan.textContent = origin;
        urlCell.appendChild(originSpan);
      }
      thUrl.appendChild(urlCell);

      const tdMethod = document.createElement("td");
      tdMethod.dataset.col = "Method";
      tdMethod.className = "obs-mono";
      tdMethod.textContent = req.method;

      const tdStatus = document.createElement("td");
      tdStatus.dataset.col = "Status";
      const statusSpan = document.createElement("span");
      statusSpan.className = "obs-pill";
      statusSpan.dataset.tone =
        req.status === null
          ? ""
          : req.status >= 400
            ? "error"
            : req.status >= 200 && req.status < 300
              ? "ok"
              : "warn";
      statusSpan.textContent =
        req.status === null ? "pending" : String(req.status);
      tdStatus.appendChild(statusSpan);

      const tdType = document.createElement("td");
      tdType.dataset.col = "Type";
      tdType.className = "obs-muted";
      tdType.textContent = req.resourceType;

      tr.append(thUrl, tdMethod, tdStatus, tdType);
      networkTableBody.appendChild(tr);
    }
  }

  networkDetailEl.replaceChildren();
  const showDetail = Boolean(selectedRequestDetail || loadingRequestDetailId);
  networkSplitEl.dataset.hasDetail = showDetail ? "true" : "false";

  if (loadingRequestDetailId && !selectedRequestDetail) {
    const loadingCard = document.createElement("article");
    loadingCard.className = "obs-card";
    const loadingText = document.createElement("div");
    loadingText.className = "obs-muted";
    loadingText.textContent = "Loading request details…";
    loadingCard.appendChild(loadingText);
    networkDetailEl.appendChild(loadingCard);
    return;
  }

  if (selectedRequestDetail) {
    const d = selectedRequestDetail;
    const card = document.createElement("article");
    card.className = "obs-card";

    const head = document.createElement("div");
    head.className = "obs-card-head";
    const meta = document.createElement("div");
    meta.className = "obs-card-meta";

    const methodBadge = document.createElement("strong");
    methodBadge.className = "obs-mono";
    methodBadge.textContent = d.method;

    const statusPill = document.createElement("span");
    statusPill.className = "obs-pill";
    statusPill.dataset.tone =
      d.status === null
        ? ""
        : d.status >= 400
          ? "error"
          : d.status >= 200 && d.status < 300
            ? "ok"
            : "warn";
    statusPill.textContent = d.status === null ? "pending" : String(d.status);

    meta.append(methodBadge, statusPill);
    if (d.mimeType || d.resourceType) {
      const mimeEl = document.createElement("span");
      mimeEl.className = "obs-muted obs-mono";
      mimeEl.textContent = d.mimeType || d.resourceType;
      meta.appendChild(mimeEl);
    }

    const detailActions = document.createElement("div");
    detailActions.className = "obs-card-actions";

    const attachBtn = document.createElement("button");
    attachBtn.type = "button";
    attachBtn.className = "obs-action-btn";
    attachBtn.append(
      createIcon("attach", 12),
      document.createTextNode("Attach Request to Chat"),
    );
    attachBtn.addEventListener("click", () => {
      const md = [
        `### Network Request (\`${d.method} ${d.status ?? "pending"}\`)`,
        `- **URL**: ${d.url}`,
        `- **Headers**: \`${JSON.stringify(d.headers)}\``,
        ...(d.postData
          ? [
              `- **Request Body**:\n\`\`\`\n${d.postData.slice(0, 2000)}\n\`\`\``,
            ]
          : []),
        ...(d.responseBody
          ? [
              `- **Response Body**:\n\`\`\`\n${d.responseBody.slice(0, 3000)}\n\`\`\``,
            ]
          : []),
      ].join("\n");
      void host
        .attach({
          providerId: "agent-browser",
          id: `net-${d.requestId}`,
          title: `${d.method} ${d.status ?? ""} ${d.url.slice(0, 36)}`,
          url: d.url.startsWith("http") ? d.url : "http://localhost:4848",
          text: md,
        })
        .then(() =>
          host.toast({
            kind: "success",
            message: "Attached network request to chat",
          }),
        )
        .catch((err: unknown) => {
          void host.toast({
            kind: "error",
            message: err instanceof Error ? err.message : String(err),
          });
        });
    });

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "obs-action-btn obs-action-btn-ghost obs-action-btn-icon";
    closeBtn.setAttribute("aria-label", "Close request inspector");
    closeBtn.title = "Close (Esc)";
    closeBtn.appendChild(createIcon("close", 14));
    closeBtn.addEventListener("click", () => {
      selectedRequestDetail = null;
      loadingRequestDetailId = null;
      renderNetworkPane();
    });

    detailActions.append(attachBtn, closeBtn);
    head.append(meta, detailActions);

    const urlBar = document.createElement("div");
    urlBar.className = "obs-detail-url-bar";
    const urlLine = document.createElement("div");
    urlLine.className = "obs-detail-url-text";
    appendTextWithRedacted(urlLine, d.url);
    const copyUrlBtn = document.createElement("button");
    copyUrlBtn.type = "button";
    copyUrlBtn.className =
      "obs-action-btn obs-action-btn-ghost obs-action-btn-icon";
    copyUrlBtn.setAttribute("aria-label", "Copy request URL");
    copyUrlBtn.title = "Copy redacted URL";
    copyUrlBtn.appendChild(createIcon("copy", 13));
    copyUrlBtn.addEventListener("click", () => {
      copyTextWithFeedback(d.url, copyUrlBtn, "Copied request URL");
    });
    urlBar.append(urlLine, copyUrlBtn);

    card.append(head, urlBar);

    const makeSection = (
      title: string,
      contentEl: HTMLElement,
      openByDefault: boolean,
      options: { readonly copyPayload?: string; readonly flush?: boolean } = {},
    ): HTMLDetailsElement => {
      const det = document.createElement("details");
      det.className = "obs-details";
      det.open = openByDefault;
      const sum = document.createElement("summary");
      const titleSpan = document.createElement("span");
      titleSpan.textContent = title;
      const rightSlot = document.createElement("span");
      rightSlot.className = "obs-details-summary-actions";
      if (options.copyPayload) {
        const payload = options.copyPayload;
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "obs-action-btn obs-action-btn-ghost";
        copyBtn.style.minBlockSize = "22px";
        copyBtn.style.padding = "0 0.42rem";
        copyBtn.style.fontSize = "0.71rem";
        copyBtn.append(
          createIcon("copy", 11),
          document.createTextNode("Copy"),
        );
        copyBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          copyTextWithFeedback(payload, copyBtn, `Copied ${title}`);
        });
        rightSlot.appendChild(copyBtn);
      }
      rightSlot.appendChild(createIcon("chevronDown", 13));
      sum.append(titleSpan, rightSlot);
      det.appendChild(sum);
      const bodyWrap = document.createElement("div");
      bodyWrap.className = options.flush
        ? "obs-details-body-flush"
        : "obs-details-body";
      bodyWrap.appendChild(contentEl);
      det.appendChild(bodyWrap);
      return det;
    };

    if (d.responseBody) {
      const formatted = prettyFormatBody(d.responseBody);
      const bodyPre = document.createElement("pre");
      bodyPre.className = "obs-pre";
      bodyPre.textContent = formatted.formatted;
      card.appendChild(
        makeSection(
          formatted.isJson ? "Response Body (JSON)" : "Response Body",
          bodyPre,
          true,
          { copyPayload: formatted.formatted, flush: true },
        ),
      );
    }

    if (d.postData) {
      const formatted = prettyFormatBody(d.postData);
      const postPre = document.createElement("pre");
      postPre.className = "obs-pre";
      postPre.textContent = formatted.formatted;
      card.appendChild(
        makeSection(
          formatted.isJson ? "Request Body (JSON)" : "Request Body",
          postPre,
          true,
          { copyPayload: formatted.formatted, flush: true },
        ),
      );
    }

    const reqHdrCount = Object.keys(d.headers).length;
    card.appendChild(
      makeSection(
        `Request Headers (${reqHdrCount})`,
        createKeyValueGrid(d.headers),
        !d.responseBody,
      ),
    );

    const resHdrCount = Object.keys(d.responseHeaders).length;
    card.appendChild(
      makeSection(
        `Response Headers (${resHdrCount})`,
        createKeyValueGrid(d.responseHeaders),
        !d.responseBody,
      ),
    );

    networkDetailEl.appendChild(card);
  }
}

function renderStoragePane(): void {
  attachStorageBtn.update({ disabled: !storageData });
  storageBodyEl.replaceChildren();
  if (!storageData) {
    mountEmpty(storageBodyEl, {
      title: "No storage loaded",
      body: "Select an active session to inspect credential-redacted cookies, localStorage, and sessionStorage.",
    });
    return;
  }

  const q = storageQuery.trim().toLowerCase();

  // Cookies card
  const matchedCookies = storageData.cookies.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.domain.toLowerCase().includes(q) ||
      c.value.toLowerCase().includes(q),
  );
  const cookieCard = document.createElement("article");
  cookieCard.className = "obs-card";
  const cookieHead = document.createElement("div");
  cookieHead.className = "obs-card-head";
  const cookieTitle = document.createElement("h2");
  cookieTitle.className = "obs-section-title";
  const cookieCount = document.createElement("span");
  cookieCount.className = "obs-pill";
  cookieCount.textContent = String(matchedCookies.length);
  cookieTitle.append(document.createTextNode("Cookies"), cookieCount);
  const redactNote = document.createElement("span");
  redactNote.className = "obs-muted";
  redactNote.textContent = "Sensitive & HttpOnly values are redacted";
  cookieHead.append(cookieTitle, redactNote);
  cookieCard.appendChild(cookieHead);

  if (matchedCookies.length === 0) {
    const empty = document.createElement("div");
    empty.className = "obs-muted";
    empty.textContent = q
      ? "No cookies match your filter."
      : "No cookies set on the current origin.";
    cookieCard.appendChild(empty);
  } else {
    const list = document.createElement("div");
    for (const c of matchedCookies) {
      const row = document.createElement("div");
      row.className = "obs-cookie-row";

      const nameCol = document.createElement("div");
      const nameEl = document.createElement("div");
      nameEl.className = "obs-mono";
      nameEl.style.fontWeight = "600";
      nameEl.textContent = c.name;
      const scopeEl = document.createElement("div");
      scopeEl.className = "obs-muted obs-mono";
      scopeEl.textContent = `${c.domain}${c.path}`;
      nameCol.append(nameEl, scopeEl);

      const valCol = document.createElement("div");
      valCol.className = "obs-mono";
      appendTextWithRedacted(valCol, c.value);

      const flagsCol = document.createElement("div");
      flagsCol.className = "obs-cookie-flags";
      if (c.httpOnly) {
        const p = document.createElement("span");
        p.className = "obs-pill";
        p.textContent = "HttpOnly";
        flagsCol.appendChild(p);
      }
      if (c.secure) {
        const p = document.createElement("span");
        p.className = "obs-pill";
        p.dataset.tone = "ok";
        p.textContent = "Secure";
        flagsCol.appendChild(p);
      }
      if (c.sameSite) {
        const p = document.createElement("span");
        p.className = "obs-pill";
        p.textContent = `SameSite=${c.sameSite}`;
        flagsCol.appendChild(p);
      }

      row.append(nameCol, valCol, flagsCol);
      list.appendChild(row);
    }
    cookieCard.appendChild(list);
  }

  const buildKvCard = (
    title: string,
    record: Readonly<Record<string, string>>,
  ): HTMLElement => {
    const entries = Object.entries(record).filter(
      ([k, v]) =>
        !q || k.toLowerCase().includes(q) || v.toLowerCase().includes(q),
    );
    const card = document.createElement("article");
    card.className = "obs-card";
    const heading = document.createElement("h2");
    heading.className = "obs-section-title";
    const count = document.createElement("span");
    count.className = "obs-pill";
    count.textContent = String(entries.length);
    heading.append(document.createTextNode(title), count);
    card.appendChild(heading);

    if (entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "obs-muted";
      empty.textContent = q ? `No ${title} entries match your filter.` : "Empty";
      card.appendChild(empty);
    } else {
      card.appendChild(createKeyValueGrid(Object.fromEntries(entries)));
    }
    return card;
  };

  storageBodyEl.append(
    cookieCard,
    buildKvCard("localStorage", storageData.localStorage),
    buildKvCard("sessionStorage", storageData.sessionStorage),
  );
}

host.onReady((ctx) => {
  applyHostReady(ctx, document.documentElement);
  if (!mounted) {
    mounted = true;
    buildObservatoryDom();
    void refreshAll();
  } else {
    render();
  }
});

host.onServiceEvent((ev) => {
  if (ev.topic === "state" && ev.data && typeof ev.data === "object") {
    snapshot = { ...snapshot, state: ev.data as unknown as DockStateSnapshot };
    render();
    return;
  }
  if (ev.topic === "activity" && ev.data && typeof ev.data === "object") {
    const item = ev.data as unknown as ActivityEventItem;
    if (item.session === effectiveSession()) {
      const idx = snapshot.activity.findIndex((a) => a.id === item.id);
      const nextAct =
        idx >= 0
          ? snapshot.activity.map((a, i) => (i === idx ? item : a))
          : [...snapshot.activity, item];
      snapshot = { ...snapshot, activity: nextAct };
      if (activeTab === "activity") renderActivityPane();
      updateTabCounts();
    }
    return;
  }
  if (ev.topic === "console" && ev.data && typeof ev.data === "object") {
    const item = ev.data as unknown as ConsoleEventItem;
    if (item.session === effectiveSession()) {
      snapshot = {
        ...snapshot,
        consoleEvents: [...snapshot.consoleEvents, item],
      };
      if (activeTab === "console") renderConsolePane();
      updateTabCounts();
    }
  }
});
