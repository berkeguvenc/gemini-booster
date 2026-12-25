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
import { getFavorites, saveFavorites } from "../utils/storage";

export const config: PlasmoCSConfig = {
  matches: ["https://gemini.google.com/*"]
};

// --- DOM EXTRACTORS ---
const extractResponseText = (responseId: string): string => {
  const contentEl =
    document.getElementById(`message-content-id-${responseId}`) ??
    document.querySelector<HTMLElement>(`[data-model-response-turn-id="${responseId}"]`);
  if (!contentEl) return "";
  const rawText = contentEl.innerText?.trim() || "";
  return rawText.length > TEXT_TRUNCATE_LIMIT ? rawText.slice(0, TEXT_TRUNCATE_LIMIT) + "..." : rawText;
};

// --- LOGIC ---
/** Returns whether the response is a favorite afterwards */
async function toggleFavorite(responseId: string, conversationId: string): Promise<boolean | undefined> {
  const text = extractResponseText(responseId);
  if (!text) return undefined;

  const favorites = await getFavorites();
  const index = favorites.findIndex(f => f.id === responseId);
  const isCurrentlySaved = index !== -1;

  if (isCurrentlySaved) {
    favorites.splice(index, 1);
  } else {
    favorites.unshift({
      id: responseId,
      text,
      conversationId,
      savedAt: Date.now(),
      url: window.location.href
    });
  }

  await saveFavorites(favorites);
  window.dispatchEvent(new CustomEvent("FAVORITES_UPDATED"));
  return !isCurrentlySaved;
}

// --- INJECTION ---
function mountButtonTo(thumbUpBtn: Element, favoritedIds: Set<string>) {
  const { responseId, conversationId = "" } = getMessageIds(
    thumbUpBtn.matches("button") ? thumbUpBtn : thumbUpBtn.querySelector("button[jslog]")
  );
  if (!responseId || thumbUpBtn.hasAttribute("data-gb-mounted")) return;

  // Mark immediately to prevent race conditions during async operations
  thumbUpBtn.setAttribute("data-gb-mounted", "true");

  const btn = createActionButton({
    className: "gb-fav-btn",
    icon: "star",
    isActive: favoritedIds.has(responseId),
    getLabel: isActive => i18n.t(isActive ? "removeFromFavorites" : "addToFavorites"),
    // React opens its tooltips above the button, Angular below
    tooltipPlacement: thumbUpBtn.matches("button") ? "above" : "below",
    onToggle: () => toggleFavorite(responseId, conversationId)
  });

  thumbUpBtn.insertAdjacentElement("beforebegin", btn);
}

// --- OBSERVER ---
function initObserver() {
  let isProcessing = false;

  const processDOM = async () => {
    if (isProcessing) return;
    isProcessing = true;

    try {
      // Find thumb-up buttons that haven't been processed
      const thumbUpBtns = Array.from(document.querySelectorAll(DOM_SELECTORS.THUMB_UP))
        .filter(btn => !btn.hasAttribute("data-gb-mounted"));
      if (thumbUpBtns.length === 0) return;

      const favorites = await getFavorites();
      // O(1) Set lookup for favorited IDs
      const favoritedIds = new Set(favorites.map(f => f.id));

      thumbUpBtns.forEach(btn => mountButtonTo(btn, favoritedIds));
    } finally {
      isProcessing = false;
    }
  };

  // Initial process
  processDOM();

  const observer = new MutationObserver((mutations) => {
    // Process only if real nodes were added
    if (mutations.some(m => m.addedNodes.length > 0)) {
      requestAnimationFrame(processDOM);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  return () => observer.disconnect();
}

// --- MAIN COMPONENT ---
export default function GeminiFavorites() {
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
