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

// hooks/useEscape.ts — Close the topmost modal with the Escape key
import { useEffect, useRef } from "react"

const handlers: Array<() => void> = []

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key !== "Escape" || handlers.length === 0) return
  // Keep Gemini from also reacting, e.g. by stopping a response
  e.preventDefault()
  e.stopImmediatePropagation()
  handlers[handlers.length - 1]()
}

export const useEscape = (isOpen: boolean, onEscape: () => void) => {
  const latest = useRef(onEscape)
  latest.current = onEscape

  useEffect(() => {
    if (!isOpen) return

    const handler = () => latest.current()
    if (handlers.length === 0)
      window.addEventListener("keydown", handleKeyDown, true)
    handlers.push(handler)

    return () => {
      handlers.splice(handlers.indexOf(handler), 1)
      if (handlers.length === 0)
        window.removeEventListener("keydown", handleKeyDown, true)
    }
  }, [isOpen])
}
