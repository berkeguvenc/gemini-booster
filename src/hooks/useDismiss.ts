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

// hooks/useDismiss.ts — Close the topmost modal with Escape or Android's back button
import { useEffect, useRef } from "react"

const handlers: Array<() => void> = []

const closeTopmost = () => handlers[handlers.length - 1]?.()

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key !== "Escape" || handlers.length === 0) return
  // Keep Gemini from also reacting, e.g. by stopping a response
  e.preventDefault()
  e.stopImmediatePropagation()
  closeTopmost()
}

/*
 * Android's back button goes back in history, so an open modal keeps one extra
 * entry for it to consume. Gemini's router never hears about that entry: the
 * URL doesn't change and the popstate event is stopped here.
 */
const IS_ANDROID = navigator.userAgent.includes("Android")
const ENTRY_MARKER = "gbrModal"

let hasEntry = false
let isRemovingEntry = false

const syncHistory = () => {
  // history.back() is asynchronous: handlePopState picks up from here
  if (isRemovingEntry) return

  const isOpen = handlers.length > 0
  if (isOpen && !hasEntry) {
    history.pushState({ ...history.state, [ENTRY_MARKER]: true }, "")
    hasEntry = true
  } else if (!isOpen && hasEntry) {
    hasEntry = false
    // If Gemini has navigated meanwhile, going back would undo that instead
    if (history.state?.[ENTRY_MARKER]) {
      isRemovingEntry = true
      history.back()
    }
  }
}

const handlePopState = (e: PopStateEvent) => {
  if (isRemovingEntry) {
    isRemovingEntry = false
    e.stopImmediatePropagation()
    syncHistory()
  } else if (hasEntry) {
    hasEntry = false
    e.stopImmediatePropagation()
    closeTopmost()
    // Another modal may still be open below the one that closed
    setTimeout(syncHistory, 100)
  }
}

window.addEventListener("keydown", handleKeyDown, true)
if (IS_ANDROID) window.addEventListener("popstate", handlePopState, true)

export const useDismiss = (isOpen: boolean, onDismiss: () => void) => {
  const latest = useRef(onDismiss)
  latest.current = onDismiss

  useEffect(() => {
    if (!isOpen) return

    const handler = () => latest.current()
    handlers.push(handler)
    if (IS_ANDROID) syncHistory()

    return () => {
      handlers.splice(handlers.indexOf(handler), 1)
      if (IS_ANDROID) syncHistory()
    }
  }, [isOpen])
}
