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

// utils/gemini-dom.ts — Helpers for reading metadata from Gemini's DOM

export interface MessageIds {
  responseId?: string
  conversationId?: string
}

/**
 * Gemini keeps the response/conversation ids in the `jslog` attribute.
 * Newer builds base64-encode them as `BardVeMetadataKey:<base64 JSON>`,
 * older builds have them as plain JSON.
 */
const decodeJslog = (jslog: string): string => {
  const encoded = jslog.match(/BardVeMetadataKey:([A-Za-z0-9+/_-]+)/)?.[1]
  if (!encoded) return jslog

  try {
    const decoded = atob(encoded.replace(/-/g, "+").replace(/_/g, "/"))
    return decoded.includes('"r_') ? decoded : jslog
  } catch {
    return jslog
  }
}

/** Read the response and conversation ids from an element's `jslog` attribute */
export const getMessageIds = (el: Element | null): MessageIds => {
  const data = decodeJslog(el?.getAttribute("jslog") ?? "")
  return {
    responseId: data.match(/"(r_[a-z0-9]+)"/)?.[1],
    conversationId: data.match(/"r_[a-z0-9]+","(c_[a-z0-9]+)"/)?.[1]
  }
}
