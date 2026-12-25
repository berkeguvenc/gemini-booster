/*
 * Copyright (C) 2026 Yağız Berke Güvenç
 *
 * This file is part of gemini-booster.
 *
 * gemini-booster is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * gemini-booster is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with gemini-booster. If not, see <https://www.gnu.org/licenses/>.
 */

// constants.ts — Shared constants across the project

/** Maximum characters to store for a favorite or prompt text */
export const TEXT_TRUNCATE_LIMIT = 500

/** Character count threshold for showing the "Read more" button in list items */
export const EXPAND_THRESHOLD = 200

/** Duration (ms) to show the "Copied" feedback after clipboard copy */
export const COPY_FEEDBACK_TIMEOUT_MS = 2000

/** Wait durations (ms) used during the bulk-delete DOM automation flow */
export const DELETE_WAIT_MS = {
  // Original defaults (kept for backward compatibility or simple waits)
  MENU_OPEN: 400,
  CONFIRM_DIALOG: 400,
  POST_DELETE: 800,
  
  // Advanced polling and animation delays
  YIELD_EVENT_LOOP: 150,
  POLL_INTERVAL: 100,
  CLEANUP_MAX: 3000,
  MENU_OPEN_MAX: 2000,
  MENU_ANIMATION: 200,
  MENU_NOT_FOUND: 300,
  DIALOG_APPEAR_MAX: 2000,
  DIALOG_ANIMATION: 300,
  DIALOG_CLOSE_MAX: 1500,
  RETRY_CLICK_WAIT: 500,
  DISAPPEAR_MAX: 4000
} as const

/**
 * DOM Selectors used for scraping and interaction.
 *
 * Google serves two Gemini frontends side by side, depending on the account:
 *  - Angular: custom elements such as `gem-nav-list-item` and `thumb-up-button`
 *  - React: sidebar in `[data-test-id="side-nav"]`, `data-testid` on message buttons
 * Every selector has to cover both.
 */
export const DOM_SELECTORS = {
  // "Library" entry in the sidebar ("My stuff" in older Angular builds)
  SIDEBAR_ANCHOR: [
    '[data-test-id="library-side-nav-entry-button"]',
    '[data-test-id="my-stuff-side-nav-entry-button"]',
    // Gemini carries query params such as ?hl=tr over to its own links
    '[data-test-id="side-nav"] div:has(> :is(a[href$="/library"], a[href*="/library?"]))'
  ].join(", "),
  CHATS_SECTION: 'expandable-section[data-test-id="chats-expandable-section"]',
  // Holds the filter button, to the right of the chat list title
  CHATS_HEADER_ACTIONS: [
    'expandable-section[data-test-id="chats-expandable-section"] .expandable-section-header-actions',
    '[data-test-id="side-nav"] section:has([data-test-id="conversation"]) > div:first-child > button[aria-controls] + div'
  ].join(", "),
  // Used as a prefix for descendant selectors, so it can't be a list
  CHAT_ITEM: '[data-test-id="conversation"]',
  ACTIONS_BTN: 'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"] button',
  ACTIONS_BTN_FALLBACK: '.mat-mdc-menu-trigger',
  MENU_PANEL: '.mat-mdc-menu-panel, [role="menu"]',
  MENU_ITEM: '.mat-mdc-menu-panel [role="menuitem"], [role="menu"] [role="menuitem"]',
  DIALOG_CONTAINER: 'mat-dialog-container, [role="dialog"]:has([data-test-id="confirm-button"])',
  CONFIRM_BTN_WRAPPER: [
    'mat-dialog-container [data-test-id="confirm-button"]',
    '.mdc-dialog [data-test-id="confirm-button"]',
    '[role="dialog"] [data-test-id="confirm-button"]',
    // Some Angular builds have no test id; the confirm action is the dialog's initial focus target
    'mat-dialog-container mat-dialog-actions [cdkfocusinitial]'
  ].join(", "),
  MENU_ICON: 'mat-icon, .mat-icon, .google-symbols',
  THUMB_UP: 'thumb-up-button, [data-testid="response-thumbs-up-button"]',
  PROMPT_COPY_BTN: '[data-test-id="prompt-copy-button"] button, [data-testid="user-turn-copy-button"]',
  PROMPT_CONTAINER: '.user-query-container, [data-test-id="user-query"]',
  PROMPT_TEXT: '.query-text, [data-testid="user-prompt-content"]'
} as const

/** Pulse animation duration (ms) for star/bookmark button feedback */
export const PULSE_ANIMATION_MS = 300

/** Chrome storage keys — single source of truth */
export const STORAGE_KEYS = {
  LOCAL: {
    FAVORITES: "gemini_favorites",
    PROMPTS: "gemini_prompts",
    NOTES: "gemini_notes",
    FOLDERS: "gemini_folders"
  },
  SYNC: {
    LANGUAGE: "gbr_settings_language",
    BULK_DELETE: "gbr_settings_bulk_delete"
  }
} as const
