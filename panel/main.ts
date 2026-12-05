import { connectHost } from "@openchamber/sdk";
import { applyHostReady, GUEST_UI_LOOK_CSS } from "@openchamber/sdk/ui";
import {
  asString,
  nextAvailableSessionName,
  type ActivityEventItem,
  type AgentBrowserSessionSummary,
  type ConsoleEventItem,
  type DockStateSnapshot,
  type PickedElementPayload,
  type SurfaceInspectMode,
  type ViewerScale,
  type ViewportPreset,
} from "../shared/types.ts";
import {
  SHARED_SURFACE_CSS,
  createIcon,
  formatConsoleDisplay,
  formatShortTime,
  showCopyFeedback,
} from "./ui-shared.ts";

const DOCK_STYLES = `
${GUEST_UI_LOOK_CSS}
${SHARED_SURFACE_CSS}
:root {
  --target-size: 26px;
  --ab-control-radius: calc(var(--oc-radius, 9px) - 2px);
  --ab-small-radius: calc(var(--oc-radius, 9px) - 4px);
  --ab-focus-ring: 0 0 0 2px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 55%, transparent);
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
:root:root {
  scrollbar-gutter: auto;
  overflow: hidden;
}
body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: var(--oc-bg, transparent);
  color: var(--oc-fg, inherit);
  font-family: var(--oc-font, system-ui, sans-serif);
  font-size: 0.8125rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
:root:root[data-host-clamped="true"],
:root:root[data-host-clamped="true"] body {
  overflow-x: hidden;
  overflow-y: auto;
}
#root {
  container: dock / inline-size;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.35rem 0.5rem;
  background: var(--oc-bg, transparent);
}
:where(button, select, input) {
  font: inherit;
  color: inherit;
  min-block-size: var(--target-size);
  min-inline-size: var(--target-size);
}
:where(button, select, input):focus-visible {
  outline: none;
  box-shadow: var(--ab-focus-ring);
}
.ab-row {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: wrap;
  min-inline-size: 0;
}
.ab-group {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  min-inline-size: 0;
}
.ab-session-cluster {
  display: flex;
  align-items: center;
  gap: 0.22rem;
  flex: 0 1 auto;
  min-inline-size: 0;
}
.ab-sep {
  inline-size: 1px;
  block-size: 14px;
  background: color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.28)) 85%, transparent);
  flex: 0 0 auto;
  margin-inline: 0.1rem;
}
.ab-select {
  appearance: none;
  color-scheme: inherit;
  block-size: var(--target-size);
  padding: 0 1.45rem 0 0.5rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.25)));
  background-color: var(--oc-sdk-raised-bg, var(--oc-elevated, transparent));
  box-shadow: var(--oc-sdk-raised-lift, none);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%2394a3b8'%3E%3Cpath d='M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.38rem center;
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-size: 0.76rem;
  font-weight: 500;
  max-inline-size: 12rem;
  min-inline-size: 6.25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 140ms ease-out, border-color 140ms ease-out;
}
.ab-select:hover:not(:disabled) {
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='%2394a3b8'%3E%3Cpath d='M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z'/%3E%3C/svg%3E"),
    linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.1)), var(--oc-hover, rgba(128, 128, 128, 0.1)));
}
.ab-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ab-select option {
  background-color: var(--oc-elevated, Canvas);
  color: var(--oc-fg, CanvasText);
}
.ab-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  block-size: var(--target-size);
  padding: 0 0.5rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
  background: var(--oc-sdk-raised-bg, var(--oc-elevated, transparent));
  box-shadow: var(--oc-sdk-raised-lift, none);
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition: background 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out;
}
.ab-btn:hover:not(:disabled) {
  background-image: linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.12)), var(--oc-hover, rgba(128, 128, 128, 0.12)));
}
.ab-btn:active:not(:disabled) {
  background-image: linear-gradient(var(--oc-active, rgba(128, 128, 128, 0.18)), var(--oc-active, rgba(128, 128, 128, 0.18)));
  box-shadow: none;
}
.ab-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}
.ab-btn-ghost {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  color: var(--oc-muted, inherit);
}
.ab-btn-ghost:hover:not(:disabled) {
  background: var(--oc-hover, rgba(128, 128, 128, 0.14));
  background-image: none;
  color: var(--oc-fg, inherit);
}
.ab-btn-ghost:active:not(:disabled) {
  background: var(--oc-active, rgba(128, 128, 128, 0.2));
  background-image: none;
}
.ab-btn[aria-pressed="true"],
.ab-btn[data-tone="active"] {
  background: color-mix(in srgb, var(--oc-primary, #3b82f6) 13%, var(--oc-bg, transparent));
  border-color: color-mix(in srgb, var(--oc-primary, #3b82f6) 42%, transparent);
  color: var(--oc-primary-text, var(--oc-primary, #3b82f6));
  box-shadow: var(--oc-sdk-lit, none);
}
.ab-btn[aria-pressed="true"]:hover:not(:disabled),
.ab-btn[data-tone="active"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--oc-primary, #3b82f6) 19%, var(--oc-bg, transparent));
  background-image: none;
}
.ab-btn[data-copied="true"] {
  background: color-mix(in srgb, var(--oc-success, #22c55e) 14%, var(--oc-bg, transparent));
  border-color: color-mix(in srgb, var(--oc-success, #22c55e) 42%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.ab-btn[data-failed="true"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 14%, var(--oc-bg, transparent));
  border-color: color-mix(in srgb, var(--oc-error, #ef4444) 42%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.ab-icon-btn {
  padding-inline: 0.35rem;
}
.ab-live-dot {
  inline-size: 6px;
  block-size: 6px;
  border-radius: 999px;
  background: var(--oc-success, #22c55e);
  flex: 0 0 auto;
}
.ab-spinning .ab-svg-icon {
  animation: ab-spin 0.8s linear infinite;
}
.ab-tabs {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  flex: 1 1 0%;
  min-inline-size: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.ab-tabs::-webkit-scrollbar {
  display: none;
}
.ab-tab-item {
  display: inline-flex;
  align-items: center;
  min-inline-size: 0;
  max-inline-size: 11.5rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid transparent;
  background: transparent;
  transition: background 140ms ease-out, border-color 140ms ease-out;
}
.ab-tab-item:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.12));
}
.ab-tab-item[data-active="true"] {
  background: var(--oc-sdk-raised-bg, var(--oc-selection, rgba(128, 128, 128, 0.18)));
  border-color: var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.28)));
  box-shadow: var(--oc-sdk-raised-lift, none);
}
.ab-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  block-size: calc(var(--target-size) - 2px);
  min-block-size: calc(var(--target-size) - 2px);
  min-inline-size: 0;
  padding: 0 0.45rem;
  border: 0;
  border-radius: var(--ab-control-radius);
  background: transparent;
  color: var(--oc-muted, inherit);
  font-size: 0.75rem;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
}
.ab-tab-item:hover .ab-tab,
.ab-tab-item[data-active="true"] .ab-tab {
  color: var(--oc-fg, inherit);
}
.ab-tab-item[data-active="true"] .ab-tab {
  font-weight: 500;
}
.ab-tab-label {
  overflow: hidden;
  text-overflow: ellipsis;
  max-inline-size: 8.5rem;
}
.ab-tab-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 20px;
  min-block-size: 20px;
  inline-size: 20px;
  block-size: 20px;
  margin-inline-end: 0.15rem;
  padding: 0;
  border: 0;
  border-radius: var(--ab-small-radius);
  background: transparent;
  color: var(--oc-muted, inherit);
  cursor: pointer;
  transition: background 120ms ease-out, color 120ms ease-out, opacity 120ms ease-out;
}
@media (hover: hover) {
  .ab-tab-close {
    opacity: 0.45;
  }
  .ab-tab-item:hover .ab-tab-close,
  .ab-tab-item:focus-within .ab-tab-close,
  .ab-tab-item[data-active="true"] .ab-tab-close {
    opacity: 1;
  }
}
.ab-tab-close:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.22));
  color: var(--oc-fg, inherit);
}
.ab-omnibox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex: 1 1 8rem;
  min-inline-size: 0;
  block-size: var(--target-size);
  overflow: hidden;
  padding: 0 0.25rem 0 0.5rem;
  border-radius: var(--ab-control-radius);
  background: var(--oc-sdk-field-bg, var(--oc-elevated, rgba(128, 128, 128, 0.06)));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.26))), var(--oc-sdk-field-lift, none);
  transition: box-shadow 140ms ease-out, background 140ms ease-out;
}
.ab-omnibox:hover:not(:focus-within) {
  background-image: linear-gradient(var(--oc-hover, rgba(128, 128, 128, 0.08)), var(--oc-hover, rgba(128, 128, 128, 0.08)));
}
.ab-omnibox:focus-within {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 75%, transparent), var(--oc-sdk-field-lift, none);
}
.ab-omnibox-progress {
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0;
  block-size: 2px;
  overflow: hidden;
  pointer-events: none;
}
.ab-omnibox-progress::after {
  content: "";
  display: block;
  inline-size: 45%;
  block-size: 100%;
  background: var(--oc-primary, #3b82f6);
  animation: ab-indeterminate 1.1s ease-in-out infinite;
}
.ab-url-icon {
  color: var(--oc-muted, inherit);
  opacity: 0.72;
  flex: 0 0 auto;
}
.ab-url-input {
  flex: 1 1 0%;
  inline-size: 0;
  min-inline-size: 0;
  min-block-size: 22px;
  block-size: 100%;
  border: 0;
  outline: none;
  box-shadow: none !important;
  background: transparent;
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  text-overflow: ellipsis;
}
.ab-url-input::placeholder {
  font-family: var(--oc-font, system-ui, sans-serif);
  color: var(--oc-muted, gray);
}
.ab-pill-group {
  display: inline-flex;
  align-items: center;
  gap: 0.18rem;
  padding-inline-start: 0.25rem;
  border-inline-start: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.22)) 75%, transparent);
  flex: 0 0 auto;
}
.ab-pill {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  min-inline-size: auto;
  min-block-size: 20px;
  block-size: 20px;
  gap: 0.22rem;
  padding: 0 0.36rem;
  border-radius: 999px;
  border: 1px solid transparent;
  background: color-mix(in srgb, var(--oc-fg, currentColor) 6%, transparent);
  color: var(--oc-muted, inherit);
  font-size: 0.69rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition: background 120ms ease-out, color 120ms ease-out, border-color 120ms ease-out;
}
.ab-pill:hover {
  background: color-mix(in srgb, var(--oc-fg, currentColor) 12%, transparent);
  color: var(--oc-fg, inherit);
}
.ab-pill[aria-expanded="true"] {
  background: var(--oc-selection, rgba(59, 130, 246, 0.2));
  border-color: color-mix(in srgb, var(--oc-primary, #3b82f6) 45%, transparent);
  color: var(--oc-selection-fg, var(--oc-fg, inherit));
}
.ab-pill[data-tone="error"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 14%, transparent);
  color: var(--oc-error-text, #ef4444);
  border-color: color-mix(in srgb, var(--oc-error, #ef4444) 36%, transparent);
}
.ab-pill[data-tone="error"]:hover {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 22%, transparent);
}
.ab-pill[data-tone="warn"] {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 14%, transparent);
  color: var(--oc-warning-text, #f59e0b);
  border-color: color-mix(in srgb, var(--oc-warning, #f59e0b) 36%, transparent);
}
.ab-pill[data-tone="warn"]:hover {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 22%, transparent);
}
.ab-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.28rem 0.55rem;
  border-radius: var(--ab-control-radius);
  background: color-mix(in srgb, var(--oc-info, var(--oc-primary, #3b82f6)) 11%, transparent);
  color: var(--oc-info-text, var(--oc-fg, inherit));
  font-size: 0.75rem;
}
.ab-hint-lead {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-inline-size: 0;
}
.ab-new-bar {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.38rem 0.48rem;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.25)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.06));
}
.ab-new-fields {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
}
.ab-inline-field {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-inline-size: 0;
}
.ab-inline-field-url {
  flex: 1 1 11rem;
}
.ab-inline-label {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--oc-muted, inherit);
  user-select: none;
  flex: 0 0 auto;
}
.ab-inline-input {
  block-size: var(--target-size);
  padding: 0 0.48rem;
  border: 0;
  border-radius: var(--ab-control-radius);
  background: var(--oc-sdk-field-bg, var(--oc-bg, transparent));
  box-shadow: inset 0 0 0 0.5px var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.26))), var(--oc-sdk-field-lift, none);
  color: var(--oc-elevated-fg, var(--oc-fg, inherit));
  font-size: 0.76rem;
  min-inline-size: 6.5rem;
  inline-size: 100%;
}
.ab-inline-input-mono {
  font-family: var(--oc-mono, ui-monospace, monospace);
}
.ab-inline-input:focus {
  outline: none;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--oc-focus, var(--oc-primary, #3b82f6)) 75%, transparent), var(--oc-sdk-field-lift, none);
}
.ab-inline-err {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.73rem;
  color: var(--oc-error-text, #ef4444);
  padding: 0.15rem 0.2rem 0;
}
.ab-drawer {
  display: flex;
  flex-direction: column;
  border-radius: var(--ab-control-radius);
  border: 1px solid var(--oc-sdk-edge, var(--oc-border, rgba(128, 128, 128, 0.24)));
  background: var(--oc-elevated, rgba(128, 128, 128, 0.05));
  overflow: hidden;
}
.ab-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.25rem 0.4rem 0.25rem 0.55rem;
  border-block-end: 1px solid color-mix(in srgb, var(--oc-border, rgba(128, 128, 128, 0.2)) 80%, transparent);
  background: color-mix(in srgb, var(--oc-fg, currentColor) 3%, transparent);
}
.ab-drawer-title {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--oc-fg, inherit);
}
.ab-drawer-count {
  font-size: 0.69rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--oc-muted, inherit);
}
.ab-drawer-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}
.ab-drawer-list {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  max-block-size: 9.25rem;
  overflow-y: auto;
  padding: 0.25rem 0.3rem;
}
.ab-log-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.18rem 0.32rem;
  border-radius: var(--ab-small-radius);
  font-size: 0.74rem;
  min-inline-size: 0;
  transition: background 120ms ease-out;
}
.ab-log-row:hover {
  background: var(--oc-hover, rgba(128, 128, 128, 0.11));
}
.ab-log-empty {
  padding: 0.65rem 0.5rem;
  text-align: center;
  color: var(--oc-muted, gray);
  font-size: 0.75rem;
}
.ab-log-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 3.3rem;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.67rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  padding: 0.08rem 0.32rem;
  border-radius: 4px;
  background: color-mix(in srgb, var(--oc-fg, currentColor) 8%, transparent);
  color: var(--oc-muted, inherit);
  flex: 0 0 auto;
}
.ab-log-badge[data-status="error"] {
  background: color-mix(in srgb, var(--oc-error, #ef4444) 16%, transparent);
  color: var(--oc-error-text, #ef4444);
}
.ab-log-badge[data-status="warn"] {
  background: color-mix(in srgb, var(--oc-warning, #f59e0b) 16%, transparent);
  color: var(--oc-warning-text, #f59e0b);
}
.ab-log-badge[data-status="ok"] {
  background: color-mix(in srgb, var(--oc-success, #22c55e) 15%, transparent);
  color: var(--oc-success-text, #22c55e);
}
.ab-log-badge[data-status="running"] {
  background: color-mix(in srgb, var(--oc-info, var(--oc-primary, #3b82f6)) 16%, transparent);
  color: var(--oc-info-text, var(--oc-primary-text, #3b82f6));
}
.ab-log-main {
  flex: 1 1 auto;
  min-inline-size: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.73rem;
}
.ab-log-target {
  color: var(--oc-muted, gray);
  margin-inline-start: 0.35rem;
}
.ab-log-time {
  flex: 0 0 auto;
  font-family: var(--oc-mono, ui-monospace, monospace);
  font-size: 0.68rem;
  font-variant-numeric: tabular-nums;
  color: var(--oc-muted, gray);
}
.ab-row-attach {
  block-size: 22px;
  min-block-size: 22px;
  padding: 0 0.42rem;
  font-size: 0.71rem;
  flex: 0 0 auto;
}
@media (hover: hover) {
  .ab-row-attach {
    opacity: 0.65;
  }
  .ab-log-row:hover .ab-row-attach,
  .ab-log-row:focus-within .ab-row-attach {
    opacity: 1;
  }
}
.ab-soft-kb {
  display: none;
}
@media (pointer: coarse) {
  .ab-soft-kb {
    display: inline-flex;
  }
  .ab-tab-close {
    min-inline-size: 36px;
    min-block-size: 36px;
    inline-size: 36px;
    block-size: 36px;
    margin-inline-end: 0.1rem;
  }
  .ab-pill {
    min-inline-size: 36px;
    min-block-size: 32px;
    block-size: 32px;
    justify-content: center;
    padding: 0 0.48rem;
    font-size: 0.75rem;
  }
  .ab-row-attach {
    block-size: 36px;
    min-block-size: 36px;
    min-inline-size: 36px;
    padding: 0 0.6rem;
    font-size: 0.75rem;
  }
  .ab-url-input,
  .ab-inline-input,
  .ab-hidden-kb {
    font-size: max(16px, 1rem);
  }
}
.ab-hidden-kb {
  position: fixed;
  opacity: 0;
  pointer-events: none;
  inline-size: 1px;
  block-size: 1px;
  inset-block-start: 0;
  inset-inline-start: 0;
}
@container dock (inline-size < 48rem) {
  .ab-row-nav .ab-btn-text-optional {
    display: none;
  }
}
@container dock (inline-size < 42rem) {
  .ab-row-top .ab-sep {
    display: none;
  }
  .ab-session-cluster {
    flex: 1 1 0%;
    min-inline-size: 0;
  }
  .ab-session-cluster .ab-select {
    inline-size: 0;
    flex: 1 1 0%;
    min-inline-size: 4.5rem;
    max-inline-size: none;
  }
  .ab-tabs {
    order: 3;
    flex: 1 0 100%;
    padding-block-start: 0.08rem;
  }
  .ab-btn-text-optional {
    display: none;
  }
  .ab-log-time {
    display: none;
  }
}
@container dock (inline-size < 38rem) {
  .ab-omnibox {
    flex: 1 0 100%;
    order: -1;
  }
  .ab-row-nav {
    gap: 0.22rem;
  }
  .ab-row-nav .ab-sep {
    display: none;
  }
  .ab-row-nav .ab-select {
    flex: 1 1 4.5rem;
    min-inline-size: 4.5rem;
    max-inline-size: 9.5rem;
  }
  .ab-drawer-list {
    max-block-size: 8rem;
  }
}
@container dock (inline-size < 34rem) {
  .ab-btn-text-narrow-hide {
    display: none;
  }
}
`;

function formatPickedMarkdownClient(picked: PickedElementPayload): string {
  const heading = picked.ref
    ? `### Picked Element \`${picked.ref}\` (\`<${picked.tag}>\` in \`${picked.session}\`)`
    : `### Picked Element \`<${picked.tag}>\` (in \`${picked.session}\`)`;
  const styleSummary = Object.entries(picked.styles)
    .slice(0, 8)
    .map(([k, v]) => `${k}: ${v}`)
    .join("; ");
  return [
    heading,
    `- **Page**: ${picked.title} (${picked.url})`,
    ...(picked.ref ? [`- **agent-browser ref**: \`${picked.ref}\``] : []),
    `- **Selector**: \`${picked.selector}\``,
    ...(picked.role ? [`- **Role**: \`${picked.role}\``] : []),
    ...(picked.accessibleName
      ? [`- **Accessible Name**: ${JSON.stringify(picked.accessibleName)}`]
      : []),
    `- **Bounds**: \`${picked.bounds.width}×${picked.bounds.height}\` at \`(${picked.bounds.x}, ${picked.bounds.y})\``,
    ...(picked.textSnippet
      ? [`- **Text**: ${JSON.stringify(picked.textSnippet)}`]
      : []),
    ...(styleSummary ? [`- **Styles**: \`${styleSummary}\``] : []),
  ].join("\n");
}

const host = connectHost();
const root = document.querySelector<HTMLElement>("#root")!;

const styleEl = document.createElement("style");
styleEl.textContent = DOCK_STYLES;
document.head.appendChild(styleEl);

let state: DockStateSnapshot = {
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
};

let themeMode: "dark" | "light" = "dark";
let isPhone = false;
let drawerTab: "none" | "activity" | "console" = "none";
let consoleDrawerOnlyErrors = false;
let showNewSessionForm = false;
let newSessionError: string | null = null;
let creatingSession = false;
let navigating = false;
let pendingNavUrl: string | null = null;
let urlEditing = false;
let lastSentScale = 0;
let lastReportedHeight = 0;
let heightSyncRaf: number | null = null;
let hostClampTimer: number | null = null;
let lastSessionsSig = "";
let lastTabsSig = "";
let lastDashSig = "";
let lastErrIconKind: "error" | "warning" | null = null;
let mounted = false;

function updateHostClampedState(): void {
  const contentH = Math.ceil(root.getBoundingClientRect().height);
  if (window.innerHeight > 0 && contentH > window.innerHeight + 2) {
    document.documentElement.dataset.hostClamped = "true";
  } else {
    delete document.documentElement.dataset.hostClamped;
  }
}

function scheduleDockHeightSync(): void {
  if (!mounted || heightSyncRaf !== null) return;
  heightSyncRaf = window.requestAnimationFrame(() => {
    heightSyncRaf = null;
    (window as Window & { requestResize?: () => void }).requestResize?.();
    const rawH = Math.ceil(root.getBoundingClientRect().height);
    // Add 2px headroom: OpenChamber's dock wrapper (`border-b`) includes a 1px border inside `height`
    // plus 1px subpixel margin so the iframe viewport never triggers a 1px vertical scrollbar.
    const measured = Math.max(48, Math.min(440, rawH + 2));
    if (measured !== lastReportedHeight) {
      lastReportedHeight = measured;
      void host.setHeight(measured).catch(() => {});
    }
    if (hostClampTimer !== null) window.clearTimeout(hostClampTimer);
    hostClampTimer = window.setTimeout(() => {
      hostClampTimer = null;
      updateHostClampedState();
    }, 260);
  });
}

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

function getActiveSummary(): AgentBrowserSessionSummary | null {
  if (!state.activeSession) return state.sessions[0] ?? null;
  return (
    state.sessions.find((s) => s.session === state.activeSession) ??
    state.sessions[0] ??
    null
  );
}

function detectViewerScale(): ViewerScale {
  const raw = Math.round(window.devicePixelRatio || 1);
  if (raw >= 3) return 3;
  if (raw === 2) return 2;
  return 1;
}

async function syncViewerScaleAndTheme(): Promise<void> {
  const scale = detectViewerScale();
  if (scale === lastSentScale) return;
  lastSentScale = scale;
  try {
    state = await callApi<DockStateSnapshot>("POST", "/api/viewport", {
      viewerScale: scale,
      colorScheme: themeMode,
    });
    render();
  } catch {
    // Service may still be starting.
  }
}

let sessionSelectEl!: HTMLSelectElement;
let pinSessionBtn!: HTMLButtonElement;
let copySessionBtn!: HTMLButtonElement;
let copySessionIconSlot!: HTMLSpanElement;
let copyLiveEl!: HTMLSpanElement;
let tabsContainer!: HTMLDivElement;
let newSessionBtn!: HTMLButtonElement;
let dashBtn!: HTMLButtonElement;
let newBarEl!: HTMLDivElement;
let newNameInput!: HTMLInputElement;
let newUrlInput!: HTMLInputElement;
let newErrEl!: HTMLDivElement;
let launchSubmit!: HTMLButtonElement;
let cancelNewBtn!: HTMLButtonElement;

let backBtn!: HTMLButtonElement;
let fwdBtn!: HTMLButtonElement;
let reloadBtn!: HTMLButtonElement;
let urlForm!: HTMLDivElement;
let urlProgressEl!: HTMLDivElement;
let urlInput!: HTMLInputElement;
let activityPill!: HTMLButtonElement;
let activityCountEl!: HTMLSpanElement;
let errorsPill!: HTMLButtonElement;
let errorsIconSlot!: HTMLSpanElement;
let errorsCountEl!: HTMLSpanElement;
let pickBtn!: HTMLButtonElement;
let devtoolsBtn!: HTMLButtonElement;
let presetSelect!: HTMLSelectElement;
let selectCompatBtn!: HTMLButtonElement;
let softKbBtn!: HTMLButtonElement;
let hiddenKbInput!: HTMLTextAreaElement;

let hintBarEl!: HTMLDivElement;
let drawerEl!: HTMLDivElement;

function buildDomOnce(): void {
  const row1 = document.createElement("div");
  row1.className = "ab-row ab-row-top";

  const sessionCluster = document.createElement("div");
  sessionCluster.className = "ab-session-cluster";

  sessionSelectEl = document.createElement("select");
  sessionSelectEl.className = "ab-select";
  sessionSelectEl.setAttribute("aria-label", "Active agent-browser session");
  sessionSelectEl.addEventListener("change", () => {
    const chosen = sessionSelectEl.value;
    if (!chosen) return;
    void callApi<DockStateSnapshot>("POST", "/api/session/select", {
      session: chosen,
    })
      .then((next) => {
        state = next;
        render();
      })
      .catch((err: unknown) => {
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  });

  pinSessionBtn = document.createElement("button");
  pinSessionBtn.type = "button";
  pinSessionBtn.className = "ab-btn ab-btn-ghost ab-icon-btn";
  pinSessionBtn.setAttribute(
    "aria-label",
    "Pin current session (disable auto-follow on browser.open)",
  );
  pinSessionBtn.title = "Pin session so browser.open does not switch away";
  pinSessionBtn.appendChild(createIcon("pin", 14));
  pinSessionBtn.addEventListener("click", () => {
    void callApi<DockStateSnapshot>("POST", "/api/session/pin", {
      pinned: !state.sessionPinned,
    })
      .then((next) => {
        state = next;
        render();
      })
      .catch((err: unknown) => {
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  });

  copySessionBtn = document.createElement("button");
  copySessionBtn.type = "button";
  copySessionBtn.className = "ab-btn ab-btn-ghost";
  copySessionBtn.setAttribute(
    "aria-label",
    "Copy agent-browser --session flag",
  );
  copySessionIconSlot = document.createElement("span");
  copySessionIconSlot.style.display = "inline-flex";
  copySessionIconSlot.appendChild(createIcon("terminal", 13));
  const copyLabel = document.createElement("span");
  copyLabel.className = "ab-btn-text-narrow-hide";
  copyLabel.textContent = "CLI";
  copySessionBtn.append(copySessionIconSlot, copyLabel);

  copyLiveEl = document.createElement("span");
  copyLiveEl.className = "ab-sr-only";
  copyLiveEl.setAttribute("role", "status");

  copySessionBtn.addEventListener("click", () => {
    const active = getActiveSummary();
    if (!active) return;
    const cmd = `agent-browser --session ${active.session}`;
    void host
      .writeClipboard(cmd)
      .then(() => {
        copySessionIconSlot.replaceChildren(createIcon("check", 13));
        showCopyFeedback(copySessionBtn, copyLiveEl, true, () => {
          copySessionIconSlot.replaceChildren(createIcon("terminal", 13));
        });
        return host.toast({
          kind: "success",
          message: `Copied: ${cmd}`,
        });
      })
      .catch((err: unknown) => {
        showCopyFeedback(copySessionBtn, copyLiveEl, false);
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  });

  newSessionBtn = document.createElement("button");
  newSessionBtn.type = "button";
  newSessionBtn.className = "ab-btn";
  newSessionBtn.setAttribute("aria-label", "Start new browser session");
  const newSessionLabel = document.createElement("span");
  newSessionLabel.className = "ab-btn-text-optional";
  newSessionLabel.textContent = "Session";
  newSessionBtn.append(createIcon("plusSquare", 13), newSessionLabel);
  newSessionBtn.addEventListener("click", () => {
    if (creatingSession) return;
    showNewSessionForm = !showNewSessionForm;
    newSessionError = null;
    if (showNewSessionForm) {
      newNameInput.value = nextAvailableSessionName(
        state.sessions.map((s) => s.session),
      );
      if (!newUrlInput.value.trim()) {
        newUrlInput.value = "https://example.com";
      }
    }
    render();
    if (showNewSessionForm) {
      newUrlInput.focus();
      newUrlInput.select();
    }
  });

  sessionCluster.append(
    sessionSelectEl,
    newSessionBtn,
    pinSessionBtn,
    copySessionBtn,
    copyLiveEl,
  );

  const row1Sep = document.createElement("span");
  row1Sep.className = "ab-sep";
  row1Sep.setAttribute("aria-hidden", "true");

  tabsContainer = document.createElement("div");
  tabsContainer.className = "ab-tabs";
  tabsContainer.setAttribute("role", "tablist");
  tabsContainer.setAttribute("aria-label", "Browser tabs");

  dashBtn = document.createElement("button");
  dashBtn.type = "button";
  dashBtn.className = "ab-btn";
  dashBtn.setAttribute(
    "aria-label",
    "Open full agent-browser dashboard on port 4848",
  );
  dashBtn.addEventListener("click", () => {
    if (isPhone) {
      void host.toast({
        kind: "info",
        message:
          "The :4848 dashboard binds to host localhost and is unavailable on phone.",
      });
      return;
    }
    void callApi<{ running: boolean; url: string; error?: string }>(
      "POST",
      "/api/dashboard/start",
      {},
    )
      .then(async (res) => {
        if (!res.running) {
          await host.toast({
            kind: "error",
            message: res.error || "Could not start :4848 dashboard",
          });
          return;
        }
        await host.openUrl(res.url);
      })
      .catch((err: unknown) => {
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  });

  row1.append(sessionCluster, row1Sep, tabsContainer, dashBtn);

  // Inline new-session form bar
  newBarEl = document.createElement("div");
  newBarEl.className = "ab-new-bar";
  newBarEl.hidden = true;

  const newFields = document.createElement("div");
  newFields.className = "ab-new-fields";

  const nameField = document.createElement("label");
  nameField.className = "ab-inline-field";
  const nameLabel = document.createElement("span");
  nameLabel.className = "ab-inline-label";
  nameLabel.textContent = "Name";
  newNameInput = document.createElement("input");
  newNameInput.className = "ab-inline-input ab-inline-input-mono";
  newNameInput.placeholder = "default";
  newNameInput.value = "default";
  newNameInput.setAttribute("aria-label", "New session name");
  nameField.append(nameLabel, newNameInput);

  const urlField = document.createElement("label");
  urlField.className = "ab-inline-field ab-inline-field-url";
  const urlFieldLabel = document.createElement("span");
  urlFieldLabel.className = "ab-inline-label";
  urlFieldLabel.textContent = "URL";
  newUrlInput = document.createElement("input");
  newUrlInput.className = "ab-inline-input ab-inline-input-mono";
  newUrlInput.placeholder = "https://example.com";
  newUrlInput.value = "https://example.com";
  newUrlInput.setAttribute("aria-label", "Initial URL");
  urlField.append(urlFieldLabel, newUrlInput);

  launchSubmit = document.createElement("button");
  launchSubmit.type = "button";
  launchSubmit.className = "ab-btn";
  launchSubmit.dataset.tone = "active";
  launchSubmit.textContent = "Launch";

  cancelNewBtn = document.createElement("button");
  cancelNewBtn.type = "button";
  cancelNewBtn.className = "ab-btn ab-btn-ghost";
  cancelNewBtn.textContent = "Cancel";
  cancelNewBtn.addEventListener("click", () => {
    if (creatingSession) return;
    showNewSessionForm = false;
    newSessionError = null;
    render();
    newSessionBtn.focus();
  });

  newErrEl = document.createElement("div");
  newErrEl.className = "ab-inline-err";
  newErrEl.setAttribute("role", "alert");
  newErrEl.hidden = true;

  const submitNewSession = (): void => {
    if (creatingSession) return;
    const session =
      newNameInput.value.trim() ||
      nextAvailableSessionName(state.sessions.map((s) => s.session));
    const url = newUrlInput.value.trim() || "https://example.com";
    creatingSession = true;
    newSessionError = null;
    render();
    void callApi<DockStateSnapshot>("POST", "/api/session/create", {
      session,
      url,
    })
      .then((next) => {
        state = next;
        showNewSessionForm = false;
        newSessionError = null;
      })
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : String(err);
        newSessionError = msg;
        void host.toast({
          kind: "error",
          message: msg,
        });
      })
      .finally(() => {
        creatingSession = false;
        render();
      });
  };

  launchSubmit.addEventListener("click", submitNewSession);
  for (const inputEl of [newNameInput, newUrlInput]) {
    inputEl.addEventListener("input", () => {
      if (newSessionError) {
        newSessionError = null;
        render();
      }
    });
    inputEl.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" && !ev.isComposing) {
        ev.preventDefault();
        submitNewSession();
      } else if (ev.key === "Escape" && !creatingSession) {
        ev.preventDefault();
        showNewSessionForm = false;
        newSessionError = null;
        render();
        newSessionBtn.focus();
      }
    });
  }

  newFields.append(nameField, urlField, launchSubmit, cancelNewBtn);
  newBarEl.append(newFields, newErrEl);

  // Row 2: Navigation + Omnibox + Inspector & Viewport tools
  const row2 = document.createElement("div");
  row2.className = "ab-row ab-row-nav";

  const navGroup = document.createElement("div");
  navGroup.className = "ab-group";

  backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "ab-btn ab-btn-ghost ab-icon-btn";
  backBtn.setAttribute("aria-label", "Back");
  backBtn.title = "Back";
  backBtn.appendChild(createIcon("arrowLeft", 14));
  backBtn.addEventListener("click", () => void runNav("back"));

  fwdBtn = document.createElement("button");
  fwdBtn.type = "button";
  fwdBtn.className = "ab-btn ab-btn-ghost ab-icon-btn";
  fwdBtn.setAttribute("aria-label", "Forward");
  fwdBtn.title = "Forward";
  fwdBtn.appendChild(createIcon("arrowRight", 14));
  fwdBtn.addEventListener("click", () => void runNav("forward"));

  reloadBtn = document.createElement("button");
  reloadBtn.type = "button";
  reloadBtn.className = "ab-btn ab-btn-ghost ab-icon-btn";
  reloadBtn.setAttribute("aria-label", "Reload page");
  reloadBtn.title = "Reload page";
  reloadBtn.appendChild(createIcon("reload", 14));
  reloadBtn.addEventListener("click", () => void runNav("reload"));

  navGroup.append(backBtn, fwdBtn, reloadBtn);

  urlForm = document.createElement("div");
  urlForm.className = "ab-omnibox";

  const urlIcon = createIcon("globe", 13, "ab-svg-icon ab-url-icon");

  urlInput = document.createElement("input");
  urlInput.type = "text";
  urlInput.className = "ab-url-input";
  urlInput.placeholder = "Enter URL to open in agent-browser…";
  urlInput.setAttribute("aria-label", "Page URL");
  urlInput.setAttribute("spellcheck", "false");
  urlInput.setAttribute("autocomplete", "off");
  urlInput.addEventListener("focus", () => {
    urlEditing = true;
    urlInput.select();
  });
  urlInput.addEventListener("blur", () => {
    urlEditing = false;
    render();
  });
  urlInput.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && !ev.isComposing) {
      ev.preventDefault();
      const targetUrl = urlInput.value.trim();
      if (!targetUrl) return;
      urlEditing = false;
      urlInput.blur();
      void runNav("navigate", { url: targetUrl });
    } else if (ev.key === "Escape") {
      urlEditing = false;
      urlInput.blur();
    }
  });

  const pillGroup = document.createElement("div");
  pillGroup.className = "ab-pill-group";

  activityPill = document.createElement("button");
  activityPill.type = "button";
  activityPill.className = "ab-pill";
  activityPill.setAttribute("aria-label", "Toggle live command activity feed");
  activityPill.title = "Toggle live command activity";
  activityCountEl = document.createElement("span");
  activityCountEl.textContent = "0";
  activityPill.append(createIcon("activity", 12), activityCountEl);
  activityPill.addEventListener("click", () => {
    drawerTab = drawerTab === "activity" ? "none" : "activity";
    render();
  });

  errorsPill = document.createElement("button");
  errorsPill.type = "button";
  errorsPill.className = "ab-pill";
  errorsPill.setAttribute(
    "aria-label",
    "Toggle console and page errors drawer",
  );
  errorsPill.title = "Toggle console and page errors";
  errorsIconSlot = document.createElement("span");
  errorsIconSlot.style.display = "inline-flex";
  errorsIconSlot.appendChild(createIcon("warning", 12));
  errorsCountEl = document.createElement("span");
  errorsCountEl.textContent = "0";
  errorsPill.append(errorsIconSlot, errorsCountEl);
  errorsPill.addEventListener("click", () => {
    drawerTab = drawerTab === "console" ? "none" : "console";
    render();
  });

  pillGroup.append(activityPill, errorsPill);

  urlProgressEl = document.createElement("div");
  urlProgressEl.className = "ab-omnibox-progress";
  urlProgressEl.hidden = true;

  urlForm.append(urlIcon, urlInput, pillGroup, urlProgressEl);

  const inspectGroup = document.createElement("div");
  inspectGroup.className = "ab-group";

  pickBtn = document.createElement("button");
  pickBtn.type = "button";
  pickBtn.className = "ab-btn";
  pickBtn.setAttribute(
    "aria-label",
    "Pick element on page and attach @eN ref to chat",
  );
  pickBtn.title = "Pick element and attach @eN ref to chat";
  const pickLabel = document.createElement("span");
  pickLabel.className = "ab-btn-text-optional";
  pickLabel.textContent = "Pick @ref";
  pickBtn.append(createIcon("crosshair", 13), pickLabel);
  pickBtn.addEventListener("click", () => {
    const nextMode: SurfaceInspectMode =
      state.mode === "pick" ? "viewport" : "pick";
    void switchMode(nextMode);
  });

  devtoolsBtn = document.createElement("button");
  devtoolsBtn.type = "button";
  devtoolsBtn.className = "ab-btn";
  devtoolsBtn.setAttribute("aria-label", "Toggle Chrome DevTools inspector");
  const devtoolsLabel = document.createElement("span");
  devtoolsLabel.className = "ab-btn-text-optional";
  devtoolsLabel.textContent = "DevTools";
  devtoolsBtn.append(createIcon("code", 13), devtoolsLabel);
  devtoolsBtn.addEventListener("click", () => {
    const nextMode: SurfaceInspectMode =
      state.mode === "devtools" ? "viewport" : "devtools";
    void switchMode(nextMode);
  });

  inspectGroup.append(pickBtn, devtoolsBtn);

  const row2Sep = document.createElement("span");
  row2Sep.className = "ab-sep";
  row2Sep.setAttribute("aria-hidden", "true");

  presetSelect = document.createElement("select");
  presetSelect.className = "ab-select";
  presetSelect.setAttribute("aria-label", "Viewport size preset");
  for (const [val, label] of [
    ["fit", "Fit panel"],
    ["mobile", "Mobile 390×844"],
    ["tablet", "Tablet 768×1024"],
    ["desktop", "Desktop 1280×800"],
  ] as const) {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = label;
    presetSelect.appendChild(opt);
  }
  presetSelect.addEventListener("change", () => {
    const preset = presetSelect.value as ViewportPreset;
    void callApi<DockStateSnapshot>("POST", "/api/viewport", {
      preset,
      viewerScale: detectViewerScale(),
      colorScheme: themeMode,
    })
      .then((next) => {
        state = next;
        render();
      })
      .catch((err: unknown) => {
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  });

  selectCompatBtn = document.createElement("button");
  selectCompatBtn.type = "button";
  selectCompatBtn.className = "ab-btn ab-btn-ghost";
  selectCompatBtn.title = "Render native <select> popups in-page (base-select)";
  selectCompatBtn.setAttribute(
    "aria-label",
    "Toggle in-page native select rendering",
  );
  const selectCompatLabel = document.createElement("span");
  selectCompatLabel.className = "ab-btn-text-optional";
  selectCompatLabel.textContent = "Selects";
  selectCompatBtn.append(createIcon("listBox", 13), selectCompatLabel);
  selectCompatBtn.addEventListener("click", () => {
    void callApi<DockStateSnapshot>("POST", "/api/viewport", {
      selectCompatibility: !state.selectCompatibility,
    })
      .then((next) => {
        state = next;
        render();
      })
      .catch((err: unknown) => {
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  });

  softKbBtn = document.createElement("button");
  softKbBtn.type = "button";
  softKbBtn.className = "ab-btn ab-btn-ghost ab-icon-btn ab-soft-kb";
  softKbBtn.setAttribute("aria-label", "Open touch keyboard");
  softKbBtn.appendChild(createIcon("keyboard", 14));

  hiddenKbInput = document.createElement("textarea");
  hiddenKbInput.className = "ab-hidden-kb";
  hiddenKbInput.setAttribute("aria-hidden", "true");
  hiddenKbInput.tabIndex = -1;
  let lastKbValue = "";
  softKbBtn.addEventListener("click", () => {
    lastKbValue = "";
    hiddenKbInput.value = "";
    hiddenKbInput.focus();
  });
  hiddenKbInput.addEventListener("input", () => {
    const nextVal = hiddenKbInput.value;
    if (nextVal.endsWith("\n")) {
      const clean = nextVal.slice(0, -1);
      const common = commonPrefixLen(lastKbValue, clean);
      const backspaces = lastKbValue.length - common;
      const added = clean.slice(common);
      lastKbValue = "";
      hiddenKbInput.value = "";
      void callApi("POST", "/api/type", {
        backspaces,
        text: added,
        enter: true,
      });
      return;
    }
    const common = commonPrefixLen(lastKbValue, nextVal);
    const backspaces = lastKbValue.length - common;
    const added = nextVal.slice(common);
    lastKbValue = nextVal;
    void callApi("POST", "/api/type", {
      backspaces,
      text: added,
      enter: false,
    });
  });

  row2.append(
    navGroup,
    urlForm,
    inspectGroup,
    row2Sep,
    presetSelect,
    selectCompatBtn,
    softKbBtn,
    hiddenKbInput,
  );

  hintBarEl = document.createElement("div");
  hintBarEl.className = "ab-hint";
  hintBarEl.hidden = true;

  drawerEl = document.createElement("div");
  drawerEl.className = "ab-drawer";
  drawerEl.hidden = true;

  root.append(row1, newBarEl, row2, hintBarEl, drawerEl);

  document.addEventListener("keydown", (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "l") {
      ev.preventDefault();
      urlInput.focus();
      urlInput.select();
      return;
    }
    if (ev.key === "Escape" && !ev.defaultPrevented) {
      if (drawerTab !== "none") {
        const trigger = drawerTab === "activity" ? activityPill : errorsPill;
        drawerTab = "none";
        render();
        trigger.focus();
      } else if (state.mode === "pick") {
        void switchMode("viewport");
      } else if (showNewSessionForm && !creatingSession) {
        showNewSessionForm = false;
        newSessionError = null;
        render();
        newSessionBtn.focus();
      }
    }
  });

  const ro = new ResizeObserver(() => {
    scheduleDockHeightSync();
  });
  ro.observe(root);
  window.addEventListener("resize", () => {
    updateHostClampedState();
  });
  scheduleDockHeightSync();
}

function commonPrefixLen(a: string, b: string): number {
  const max = Math.min(a.length, b.length);
  let i = 0;
  while (i < max && a[i] === b[i]) i += 1;
  return i;
}

async function runNav(
  op:
    | "navigate"
    | "back"
    | "forward"
    | "reload"
    | "tab_new"
    | "tab_switch"
    | "tab_close",
  extra: { url?: string; tabId?: string } = {},
): Promise<void> {
  const attemptedUrl = op === "navigate" ? extra.url : undefined;
  let failed = false;
  if (attemptedUrl || op === "reload" || op === "back" || op === "forward") {
    if (attemptedUrl) pendingNavUrl = attemptedUrl;
    navigating = true;
    render();
  }
  try {
    state = await callApi<DockStateSnapshot>("POST", "/api/nav", {
      op,
      ...extra,
    });
  } catch (err) {
    failed = true;
    await host.toast({
      kind: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  } finally {
    navigating = false;
    pendingNavUrl = null;
    render();
    if (failed && attemptedUrl) {
      urlInput.value = attemptedUrl;
    }
  }
}

async function switchMode(nextMode: SurfaceInspectMode): Promise<void> {
  try {
    state = await callApi<DockStateSnapshot>("POST", "/api/mode", {
      mode: nextMode,
      colorScheme: themeMode,
    });
    render();
  } catch (err) {
    await host.toast({
      kind: "error",
      message: err instanceof Error ? err.message : String(err),
    });
  }
}

function attachActivityRow(item: ActivityEventItem): void {
  const text = [
    `### agent-browser Command (\`${item.session}\`)`,
    `- **Action**: \`${item.action}\``,
    `- **Params**: \`${JSON.stringify(item.params)}\``,
    `- **Status**: **${item.status.toUpperCase()}**${item.durationMs !== null ? ` (${item.durationMs}ms)` : ""}`,
    ...(item.dataPreview ? [`- **Result**: \`${item.dataPreview}\``] : []),
  ].join("\n");
  const active = getActiveSummary();
  void host
    .attach({
      providerId: "agent-browser",
      id: `act-${item.id}`,
      title: `${item.action} (${item.status})`,
      url: active?.url || "http://localhost:4848",
      text,
    })
    .then(() =>
      host.toast({
        kind: "success",
        message: `Attached ${item.action} to composer`,
      }),
    )
    .catch((err: unknown) => {
      void host.toast({
        kind: "error",
        message: err instanceof Error ? err.message : String(err),
      });
    });
}

function attachConsoleRow(item: ConsoleEventItem): void {
  const active = getActiveSummary();
  const formatted = formatConsoleDisplay(item);
  const text = [
    `### Browser ${item.kind === "page_error" ? "Uncaught Exception" : `Console ${item.level.toUpperCase()}`} (\`${item.session}\`)`,
    `- **Page**: ${active?.url || "about:blank"}`,
    ...(item.line !== null
      ? [
          `- **Line**: ${item.line}${item.column !== null ? `:${item.column}` : ""}`,
        ]
      : []),
    "```text",
    formatted,
    "```",
  ].join("\n");
  void host
    .attach({
      providerId: "agent-browser",
      id: `con-${item.seq}`,
      title: `[${item.level.toUpperCase()}] ${item.text.slice(0, 48)}`,
      url: active?.url || "http://localhost:4848",
      text,
    })
    .then(() =>
      host.toast({
        kind: "success",
        message: "Attached console event to composer",
      }),
    )
    .catch((err: unknown) => {
      void host.toast({
        kind: "error",
        message: err instanceof Error ? err.message : String(err),
      });
    });
}

function render(): void {
  if (!mounted) return;
  const active = getActiveSummary();
  const hasSession = Boolean(active);

  const sessionsSig =
    state.sessions.length === 0
      ? "empty"
      : `${active?.session ?? ""}|${state.sessions
          .map((s) => `${s.session}:${s.engine}`)
          .join(",")}`;
  if (sessionsSig !== lastSessionsSig) {
    lastSessionsSig = sessionsSig;
    sessionSelectEl.innerHTML = "";
    if (state.sessions.length === 0) {
      const emptyOpt = document.createElement("option");
      emptyOpt.value = "";
      emptyOpt.textContent = "No session";
      sessionSelectEl.appendChild(emptyOpt);
      sessionSelectEl.disabled = true;
      sessionSelectEl.title = "No active agent-browser session";
    } else {
      sessionSelectEl.disabled = false;
      for (const s of state.sessions) {
        const opt = document.createElement("option");
        opt.value = s.session;
        const originLabel = s.session.startsWith("oc-") ? "chat" : "panel";
        opt.textContent = `${s.session} · ${originLabel} (${s.engine})`;
        opt.selected = s.session === active?.session;
        sessionSelectEl.appendChild(opt);
      }
      sessionSelectEl.title = active
        ? `${active.session} (${active.session.startsWith("oc-") ? "openchamber_web chat session" : "panel/CLI session"})`
        : "Active agent-browser session";
    }
  }

  pinSessionBtn.disabled = !hasSession;
  pinSessionBtn.setAttribute(
    "aria-pressed",
    state.sessionPinned ? "true" : "false",
  );
  pinSessionBtn.title = state.sessionPinned
    ? "Pinned: browser.open will not switch away from this session"
    : "Pin current session (prevent auto-follow on browser.open)";

  copySessionBtn.disabled = !hasSession;
  copySessionBtn.title = active
    ? `Copy: agent-browser --session ${active.session}`
    : "No active session to copy";

  newSessionBtn.disabled = creatingSession;
  newSessionBtn.dataset.tone =
    !hasSession || showNewSessionForm ? "active" : "";
  newBarEl.hidden = !showNewSessionForm;
  newNameInput.disabled = creatingSession;
  newUrlInput.disabled = creatingSession;
  launchSubmit.disabled = creatingSession;
  launchSubmit.textContent = creatingSession ? "Launching…" : "Launch";
  cancelNewBtn.disabled = creatingSession;
  if (newSessionError) {
    newErrEl.hidden = false;
    newErrEl.replaceChildren(
      createIcon("error", 13),
      document.createTextNode(newSessionError),
    );
  } else {
    newErrEl.hidden = true;
  }

  tabsContainer.hidden = !hasSession;
  const resolvedTabs = active
    ? active.tabs.length > 0
      ? active.tabs
      : [
          {
            tabId: "t1",
            title: active.title || "Tab 1",
            url: active.url,
            type: "page",
            active: true,
          },
        ]
    : [];
  const tabsSig = active
    ? `${active.session}|${resolvedTabs
        .map((t) => `${t.tabId}:${t.active ? "1" : "0"}:${t.title || t.url}`)
        .join("|")}`
    : "none";
  if (tabsSig !== lastTabsSig) {
    lastTabsSig = tabsSig;
    tabsContainer.innerHTML = "";
    if (active) {
      for (const tab of resolvedTabs) {
        const itemWrap = document.createElement("div");
        itemWrap.className = "ab-tab-item";
        itemWrap.dataset.active = tab.active ? "true" : "false";

        const tabBtn = document.createElement("button");
        tabBtn.type = "button";
        tabBtn.className = "ab-tab";
        tabBtn.setAttribute("role", "tab");
        tabBtn.setAttribute("aria-selected", tab.active ? "true" : "false");
        tabBtn.dataset.active = tab.active ? "true" : "false";
        tabBtn.title = `${tab.title || tab.url || tab.tabId}`;
        tabBtn.addEventListener("click", () => {
          if (!tab.active) {
            void runNav("tab_switch", { tabId: tab.tabId });
          }
        });

        const labelSpan = document.createElement("span");
        labelSpan.className = "ab-tab-label";
        labelSpan.textContent = tab.title || tab.url || tab.tabId;
        tabBtn.appendChild(labelSpan);
        itemWrap.appendChild(tabBtn);

        if (resolvedTabs.length > 1) {
          const closeBtn = document.createElement("button");
          closeBtn.type = "button";
          closeBtn.className = "ab-tab-close";
          closeBtn.setAttribute("aria-label", `Close ${tab.title || tab.tabId}`);
          closeBtn.title = `Close ${tab.title || tab.tabId}`;
          closeBtn.appendChild(createIcon("close", 11));
          closeBtn.addEventListener("click", () => {
            void runNav("tab_close", { tabId: tab.tabId });
          });
          itemWrap.appendChild(closeBtn);
        }
        tabsContainer.appendChild(itemWrap);
      }

      const addTabBtn = document.createElement("button");
      addTabBtn.type = "button";
      addTabBtn.className = "ab-btn ab-btn-ghost ab-icon-btn";
      addTabBtn.setAttribute("aria-label", "New tab");
      addTabBtn.title = "Open new tab";
      addTabBtn.appendChild(createIcon("plus", 14));
      addTabBtn.addEventListener(
        "click",
        () => void runNav("tab_new", { url: "about:blank" }),
      );
      tabsContainer.appendChild(addTabBtn);
    }
  }

  dashBtn.hidden = isPhone;
  const dashSig = `${state.dashboardRunning ? "live" : "idle"}`;
  if (dashSig !== lastDashSig) {
    lastDashSig = dashSig;
    dashBtn.replaceChildren();
    if (state.dashboardRunning) {
      const dot = document.createElement("span");
      dot.className = "ab-live-dot";
      dot.setAttribute("aria-hidden", "true");
      const txt = document.createElement("span");
      txt.textContent = ":4848";
      dashBtn.append(dot, createIcon("dashboard", 12), txt);
      dashBtn.title = "Standalone agent-browser dashboard is running on :4848";
    } else {
      const txt = document.createElement("span");
      txt.textContent = ":4848";
      dashBtn.append(createIcon("dashboard", 12), txt);
      dashBtn.title =
        "Start and open standalone agent-browser dashboard (:4848)";
    }
    dashBtn.dataset.tone = state.dashboardRunning ? "active" : "";
  }

  backBtn.disabled = !hasSession || navigating;
  fwdBtn.disabled = !hasSession || navigating;
  reloadBtn.disabled = !hasSession || navigating;
  reloadBtn.classList.toggle("ab-spinning", navigating);

  urlProgressEl.hidden = !navigating;
  urlInput.disabled = navigating || creatingSession;
  urlInput.placeholder = hasSession
    ? "Enter URL or path…"
    : "Enter URL to launch a browser session…";
  if (!urlEditing) {
    urlInput.value = pendingNavUrl ?? active?.url ?? "";
  }

  const cmdCount = active?.commandCount ?? state.recentActivity.length;
  activityCountEl.textContent = String(cmdCount);
  activityPill.setAttribute(
    "aria-expanded",
    drawerTab === "activity" ? "true" : "false",
  );

  const errCount = active?.errorCount ?? 0;
  const warnCount = active?.warningCount ?? 0;
  const problemCount = errCount + warnCount;
  const nextErrIconKind = errCount > 0 ? "error" : "warning";
  if (nextErrIconKind !== lastErrIconKind) {
    lastErrIconKind = nextErrIconKind;
    errorsIconSlot.replaceChildren(createIcon(nextErrIconKind, 12));
  }
  errorsCountEl.textContent = String(problemCount);
  errorsPill.dataset.tone =
    errCount > 0 ? "error" : warnCount > 0 ? "warn" : "";
  errorsPill.setAttribute(
    "aria-expanded",
    drawerTab === "console" ? "true" : "false",
  );

  pickBtn.disabled = !hasSession;
  pickBtn.setAttribute(
    "aria-pressed",
    state.mode === "pick" ? "true" : "false",
  );

  const canDevTools = Boolean(active?.canInspectDevTools);
  devtoolsBtn.hidden = isPhone && state.mode !== "devtools";
  devtoolsBtn.disabled = !canDevTools;
  devtoolsBtn.title = canDevTools
    ? "Inspect live tab with bundled Chrome DevTools"
    : "Chrome DevTools requires an active local Chrome session";
  devtoolsBtn.setAttribute(
    "aria-pressed",
    state.mode === "devtools" ? "true" : "false",
  );

  presetSelect.value = state.viewportPreset;
  presetSelect.disabled = !hasSession;
  selectCompatBtn.disabled = !hasSession;
  selectCompatBtn.setAttribute(
    "aria-pressed",
    state.selectCompatibility ? "true" : "false",
  );

  if (state.mode === "pick") {
    hintBarEl.hidden = false;
    hintBarEl.replaceChildren();
    const lead = document.createElement("span");
    lead.className = "ab-hint-lead";
    const msg = document.createElement("span");
    msg.textContent = isPhone
      ? "Pick mode — tap any element to attach its @eN ref to chat."
      : "Pick mode — hover any element to preview its @eN ref, then click to attach it to chat.";
    lead.append(createIcon("crosshair", 14), msg);
    if (!isPhone) {
      const kbd = document.createElement("kbd");
      kbd.className = "ab-kbd";
      kbd.textContent = "Esc";
      lead.appendChild(kbd);
    }

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "ab-btn";
    cancelBtn.textContent = isPhone ? "Cancel" : "Cancel (Esc)";
    cancelBtn.addEventListener("click", () => void switchMode("viewport"));
    hintBarEl.append(lead, cancelBtn);
  } else if (isPhone && state.mode === "devtools") {
    hintBarEl.hidden = false;
    hintBarEl.replaceChildren();
    const lead = document.createElement("span");
    lead.className = "ab-hint-lead";
    const msg = document.createElement("span");
    msg.textContent =
      "Chrome DevTools is sized for desktop — switch back to page view for phone.";
    lead.append(createIcon("code", 14), msg);

    const exitBtn = document.createElement("button");
    exitBtn.type = "button";
    exitBtn.className = "ab-btn";
    exitBtn.textContent = "Back to Page";
    exitBtn.addEventListener("click", () => void switchMode("viewport"));
    hintBarEl.append(lead, exitBtn);
  } else {
    hintBarEl.hidden = true;
  }

  if (drawerTab === "none") {
    drawerEl.hidden = true;
  } else {
    drawerEl.hidden = false;
    drawerEl.replaceChildren();

    const head = document.createElement("div");
    head.className = "ab-drawer-head";

    const titleWrap = document.createElement("div");
    titleWrap.className = "ab-drawer-title";

    const controlsWrap = document.createElement("div");
    controlsWrap.className = "ab-drawer-controls";

    const listEl = document.createElement("div");
    listEl.className = "ab-drawer-list";

    if (drawerTab === "activity") {
      const items = [...state.recentActivity].reverse().slice(0, 25);
      const countSpan = document.createElement("span");
      countSpan.className = "ab-drawer-count";
      countSpan.textContent = `${items.length}`;
      titleWrap.append(
        createIcon("activity", 13),
        document.createTextNode("Command Activity"),
        countSpan,
      );

      if (items.length === 0) {
        const empty = document.createElement("div");
        empty.className = "ab-log-empty";
        empty.textContent =
          "No agent-browser commands recorded yet in this session.";
        listEl.appendChild(empty);
      } else {
        for (const item of items) {
          const row = document.createElement("div");
          row.className = "ab-log-row";

          const badge = document.createElement("span");
          badge.className = "ab-log-badge";
          badge.dataset.status = item.status;
          badge.textContent =
            item.status === "running"
              ? "RUN"
              : item.durationMs !== null
                ? `${item.durationMs}ms`
                : item.status.toUpperCase();

          const main = document.createElement("span");
          main.className = "ab-log-main";
          const targetHint = asString(
            item.params.selector ?? item.params.url ?? item.params.key,
          );
          main.textContent = item.action;
          if (targetHint) {
            const tgt = document.createElement("span");
            tgt.className = "ab-log-target";
            tgt.textContent = targetHint;
            main.appendChild(tgt);
          }
          main.title = JSON.stringify(item.params);

          const timeEl = document.createElement("span");
          timeEl.className = "ab-log-time";
          timeEl.textContent = formatShortTime(
            item.finishedAt ?? item.startedAt,
          );

          const attachBtn = document.createElement("button");
          attachBtn.type = "button";
          attachBtn.className = "ab-btn ab-btn-ghost ab-row-attach";
          attachBtn.append(
            createIcon("attach", 11),
            document.createTextNode("Attach"),
          );
          attachBtn.addEventListener("click", () => attachActivityRow(item));

          row.append(badge, main, timeEl, attachBtn);
          listEl.appendChild(row);
        }
      }
    } else {
      const allLogs = [...state.recentConsole].reverse();
      const filteredLogs = consoleDrawerOnlyErrors
        ? allLogs.filter(
            (l) => l.level === "error" || l.kind === "page_error",
          )
        : allLogs;
      const logs = filteredLogs.slice(0, 25);

      const countSpan = document.createElement("span");
      countSpan.className = "ab-drawer-count";
      countSpan.textContent = consoleDrawerOnlyErrors
        ? `${logs.length} of ${allLogs.length}`
        : `${allLogs.length}`;
      titleWrap.append(
        createIcon(errCount > 0 ? "error" : "warning", 13),
        document.createTextNode("Console & Errors"),
        countSpan,
      );

      if (allLogs.length > 0 && errCount > 0 && errCount < allLogs.length) {
        const filterBtn = document.createElement("button");
        filterBtn.type = "button";
        filterBtn.className = "ab-btn ab-btn-ghost ab-row-attach";
        filterBtn.setAttribute(
          "aria-pressed",
          consoleDrawerOnlyErrors ? "true" : "false",
        );
        filterBtn.textContent = consoleDrawerOnlyErrors
          ? "Show all"
          : "Errors only";
        filterBtn.addEventListener("click", () => {
          consoleDrawerOnlyErrors = !consoleDrawerOnlyErrors;
          render();
        });
        controlsWrap.appendChild(filterBtn);
      }

      if (logs.length === 0) {
        const empty = document.createElement("div");
        empty.className = "ab-log-empty";
        empty.textContent = consoleDrawerOnlyErrors
          ? "No console errors in this session."
          : "No console messages or page errors recorded.";
        listEl.appendChild(empty);
      } else {
        for (const log of logs) {
          const row = document.createElement("div");
          row.className = "ab-log-row";

          const badge = document.createElement("span");
          badge.className = "ab-log-badge";
          badge.dataset.status =
            log.level === "error" || log.kind === "page_error"
              ? "error"
              : log.level === "warn"
                ? "warn"
                : "neutral";
          badge.textContent =
            log.kind === "page_error" ? "ERR" : log.level.toUpperCase();

          const formatted = formatConsoleDisplay(log);
          const main = document.createElement("span");
          main.className = "ab-log-main";
          main.textContent = formatted;
          main.title = formatted;

          const timeEl = document.createElement("span");
          timeEl.className = "ab-log-time";
          timeEl.textContent = formatShortTime(log.timestamp);

          const attachBtn = document.createElement("button");
          attachBtn.type = "button";
          attachBtn.className = "ab-btn ab-btn-ghost ab-row-attach";
          attachBtn.append(
            createIcon("attach", 11),
            document.createTextNode("Attach"),
          );
          attachBtn.addEventListener("click", () => attachConsoleRow(log));

          row.append(badge, main, timeEl, attachBtn);
          listEl.appendChild(row);
        }
      }
    }

    const closeDrawerBtn = document.createElement("button");
    closeDrawerBtn.type = "button";
    closeDrawerBtn.className = "ab-btn ab-btn-ghost ab-icon-btn ab-row-attach";
    closeDrawerBtn.setAttribute("aria-label", "Close drawer");
    closeDrawerBtn.title = "Close (Esc)";
    closeDrawerBtn.appendChild(createIcon("close", 12));
    closeDrawerBtn.addEventListener("click", () => {
      const trigger = drawerTab === "activity" ? activityPill : errorsPill;
      drawerTab = "none";
      render();
      trigger.focus();
    });
    controlsWrap.appendChild(closeDrawerBtn);

    head.append(titleWrap, controlsWrap);
    drawerEl.append(head, listEl);
  }
  scheduleDockHeightSync();
}

host.onReady((ctx) => {
  applyHostReady(ctx, document.documentElement);
  themeMode = ctx.theme.mode;
  isPhone = ctx.device?.formFactor === "phone";

  if (!mounted) {
    mounted = true;
    buildDomOnce();
    void callApi<DockStateSnapshot>("GET", "/api/state")
      .then((initial) => {
        state = initial;
        render();
        void syncViewerScaleAndTheme();
      })
      .catch(() => {
        render();
      });
    matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener(
      "change",
      () => {
        lastSentScale = 0;
        void syncViewerScaleAndTheme();
      },
    );
  } else {
    lastSentScale = 0;
    void syncViewerScaleAndTheme();
    render();
  }
});

host.onServiceEvent((ev) => {
  if (ev.topic === "state" && ev.data && typeof ev.data === "object") {
    state = ev.data as unknown as DockStateSnapshot;
    render();
    return;
  }
  if (ev.topic === "activity" && ev.data && typeof ev.data === "object") {
    const item = ev.data as unknown as ActivityEventItem;
    if (item.session === (state.activeSession ?? state.sessions[0]?.session)) {
      const idx = state.recentActivity.findIndex((a) => a.id === item.id);
      const updated =
        idx >= 0
          ? state.recentActivity.map((a, i) => (i === idx ? item : a))
          : [...state.recentActivity.slice(-39), item];
      state = { ...state, recentActivity: updated };
      if (drawerTab === "activity") render();
    }
    return;
  }
  if (ev.topic === "console" && ev.data && typeof ev.data === "object") {
    const item = ev.data as unknown as ConsoleEventItem;
    if (item.session === (state.activeSession ?? state.sessions[0]?.session)) {
      state = {
        ...state,
        recentConsole: [...state.recentConsole.slice(-39), item],
      };
      if (drawerTab === "console") render();
    }
    return;
  }
  if (ev.topic === "element-picked" && ev.data && typeof ev.data === "object") {
    const picked = ev.data as unknown as PickedElementPayload;
    const label = picked.ref
      ? `${picked.ref} <${picked.tag}>${picked.accessibleName ? ` "${picked.accessibleName.slice(0, 24)}"` : ""}`
      : `<${picked.tag}> ${picked.selector.slice(0, 28)}`;
    void host
      .attach({
        providerId: "agent-browser",
        id: `pick-${Date.now()}`,
        title: label,
        url: picked.url || "http://localhost:4848",
        text: formatPickedMarkdownClient(picked),
      })
      .then(() =>
        host.toast({
          kind: "success",
          message: `Attached ${label} to chat composer`,
        }),
      )
      .catch((err: unknown) => {
        void host.toast({
          kind: "error",
          message: err instanceof Error ? err.message : String(err),
        });
      });
  }
});
