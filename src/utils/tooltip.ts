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

// utils/tooltip.ts — Tooltip that looks and behaves like Gemini's own
import type { FocusEvent, MouseEvent } from "react"

export type TooltipPlacement = "above" | "below" | "right"

const VIEWPORT_MARGIN = 8
const GAP: Record<TooltipPlacement, number> = { above: 6, below: 8, right: 8 }

let tooltipEl: HTMLElement | null = null

export const hideTooltip = () => {
  tooltipEl?.remove()
  tooltipEl = null
  document.removeEventListener("click", hideTooltip, true)
  document.removeEventListener("scroll", hideTooltip, true)
}

/** Lives in <body>, so neither the sidebar nor the chat can clip it */
export const showTooltip = (
  anchor: HTMLElement,
  text: string,
  placement: TooltipPlacement
) => {
  hideTooltip()
  // Touch screens emulate hover on tap, which would leave the tooltip behind
  if (window.matchMedia("(hover: none)").matches) return

  const el = document.createElement("div")
  el.setAttribute("aria-hidden", "true")
  el.textContent = text
  el.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2147483647;
    box-sizing: border-box;
    max-width: calc(100vw - ${VIEWPORT_MARGIN * 2}px);
    padding: 8px 16px;
    border-radius: 12px;
    background: var(--gbr-tooltip-bg);
    color: var(--gbr-tooltip-color);
    font: 400 13px/21px "Google Sans Flex", "Google Sans", "Helvetica Neue", sans-serif;
    font-variation-settings: "ROND" 0, "slnt" 0, "wdth" 92;
    letter-spacing: normal;
    white-space: nowrap;
    pointer-events: none;
  `
  document.body.appendChild(el)

  const target = anchor.getBoundingClientRect()
  const { width, height } = el.getBoundingClientRect()

  let top: number
  let left: number
  if (placement === "right") {
    top = target.top + (target.height - height) / 2
    left = target.right + GAP.right
  } else {
    const above = target.top - GAP.above - height
    const below = target.bottom + GAP.below
    const fitsAbove = above >= VIEWPORT_MARGIN
    const fitsBelow = below + height <= window.innerHeight - VIEWPORT_MARGIN
    const useAbove = placement === "above" ? fitsAbove || !fitsBelow : !fitsBelow
    top = useAbove ? above : below
    left = target.left + (target.width - width) / 2
  }

  const maxLeft = window.innerWidth - width - VIEWPORT_MARGIN
  el.style.top = `${top}px`
  el.style.left = `${Math.max(VIEWPORT_MARGIN, Math.min(left, maxLeft))}px`

  tooltipEl = el
  document.addEventListener("click", hideTooltip, true)
  document.addEventListener("scroll", hideTooltip, true)
}

/** Props that give a React button an accessible name and a tooltip */
export const tooltipProps = (
  text: string,
  placement: TooltipPlacement = "below"
) => ({
  "aria-label": text,
  onMouseEnter: (e: MouseEvent<HTMLElement>) =>
    showTooltip(e.currentTarget, text, placement),
  onMouseLeave: hideTooltip,
  onFocus: (e: FocusEvent<HTMLElement>) => {
    if (e.currentTarget.matches(":focus-visible"))
      showTooltip(e.currentTarget, text, placement)
  },
  onBlur: hideTooltip
})
