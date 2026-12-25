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

import type { PlasmoCSConfig } from "plasmo";
import { useEffect } from "react";

import i18n from "../i18n";
import { DOM_SELECTORS, TEXT_TRUNCATE_LIMIT } from "../constants";
import { createActionButton, injectActionButtonStyles } from "../utils/action-button";
import { getMessageIds } from "../utils/gemini-dom";
import { initLanguageSync } from "../utils/language";
import { getPrompts, savePrompts } from "../utils/storage";

export const config: PlasmoCSConfig = {
  matches: ["https://gemini.google.com/*"]
};

// --- DOM EXTRACTORS ---
const extractQueryText = (copyBtn: Element): string => {
  const queryContainer = copyBtn.closest(DOM_SELECTORS.PROMPT_CONTAINER);
  if (!queryContainer) return "";

  const queryTextEl = queryContainer.querySelector(DOM_SELECTORS.PROMPT_TEXT);
  if (!queryTextEl) return "";

  // Clone to cleanly remove visually hidden angular elements without affecting the real DOM
  const clone = queryTextEl.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(".cdk-visually-hidden").forEach(n => n.remove());

  const text = clone.innerText?.trim() || "";
  return text.length > TEXT_TRUNCATE_LIMIT ? text.slice(0, TEXT_TRUNCATE_LIMIT) + "..." : text;
};

// --- LOGIC ---
/** Returns whether the prompt is saved afterwards */
async function togglePrompt(copyBtn: Element, promptId: string, conversationId: string): Promise<boolean | undefined> {
  const text = extractQueryText(copyBtn);
  if (!text) return undefined;

  const prompts = await getPrompts();
  const index = prompts.findIndex(p => p.id === promptId);
  const isCurrentlySaved = index !== -1;

  if (isCurrentlySaved) {
    prompts.splice(index, 1);
  } else {
    prompts.unshift({
      id: promptId,
      text,
      conversationId,
      savedAt: Date.now(),
      url: window.location.href
    });
  }

  await savePrompts(prompts);
  window.dispatchEvent(new CustomEvent("PROMPTS_UPDATED"));
  return !isCurrentlySaved;
}

// --- INJECTION ---
function mountButtonTo(copyBtn: Element, savedIds: Set<string>) {
  const { responseId: promptId, conversationId = "" } = getMessageIds(copyBtn);
  if (!promptId || copyBtn.hasAttribute("data-gb-mounted")) return;

  // Angular wraps the button in <gem-icon-button>, React doesn't
  const angularWrapper = copyBtn.closest("gem-icon-button");

  // Mark immediately to prevent race conditions during async operations
  copyBtn.setAttribute("data-gb-mounted", "true");

  const container = document.createElement("div");
  container.className = "gb-save-container ng-star-inserted";
  container.appendChild(createActionButton({
    className: "gb-save-btn",
    icon: "bookmark",
    isActive: savedIds.has(promptId),
    getLabel: isActive => i18n.t(isActive ? "removePrompt" : "savePrompt"),
    // React opens its tooltips above the button, Angular below
    tooltipPlacement: angularWrapper ? "below" : "above",
    onToggle: () => togglePrompt(copyBtn, promptId, conversationId)
  }));

  (angularWrapper ?? copyBtn).insertAdjacentElement("beforebegin", container);
}

// --- OBSERVER ---
function initObserver() {
  let isProcessing = false;

  const processDOM = async () => {
    if (isProcessing) return;
    isProcessing = true;

    try {
      const copyBtns = Array.from(document.querySelectorAll(DOM_SELECTORS.PROMPT_COPY_BTN))
        .filter(btn => !btn.hasAttribute("data-gb-mounted"));
      if (copyBtns.length === 0) return;

      const prompts = await getPrompts();
      // Use O(1) Set for faster lookups
      const savedIds = new Set(prompts.map(p => p.id));

      copyBtns.forEach(btn => mountButtonTo(btn, savedIds));
    } finally {
      isProcessing = false;
    }
  };

  // Initial process
  processDOM();

  const observer = new MutationObserver((mutations) => {
    // Only process if elements were added to the DOM (efficient filtering)
    if (mutations.some(m => m.addedNodes.length > 0)) {
      requestAnimationFrame(processDOM);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  return () => observer.disconnect();
}

// --- MAIN COMPONENT ---
export default function GeminiSavePrompt() {
  useEffect(() => {
    const cleanupLang = initLanguageSync(i18n);
    injectActionButtonStyles();
    const cleanupObserver = initObserver();

    return () => {
      cleanupObserver();
      cleanupLang();
    };
  }, []);

  return null;
}
