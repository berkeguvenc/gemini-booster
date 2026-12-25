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

// utils/action-button.ts — Buttons placed in Gemini's own message action rows
import { PULSE_ANIMATION_MS } from "../constants"
import { injectPageStyle, injectTheme } from "./theme"
import { hideTooltip, showTooltip, type TooltipPlacement } from "./tooltip"

/**
 * Sizes and colors follow the native buttons in the same row:
 *  - Angular: 32px under responses, 36px under prompts and on narrow screens
 *  - React: 32px, 44px on narrow screens; dimmed under prompts
 */
const ACTION_BUTTON_CSS = `
  .gb-action-btn {
    --gb-size: 32px;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--gb-size);
    height: var(--gb-size);
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 9999px;
    background-color: transparent;
    color: var(--gbr-color-primary);
    cursor: pointer;
    vertical-align: middle;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .gb-save-container .gb-action-btn {
    --gb-size: 36px;
  }

  [data-testid="user-turn-actions"] .gb-action-btn {
    --gb-size: 32px;
    color: var(--gbr-color-secondary);
  }

  .gb-action-btn .google-symbols {
    font-family: "Google Symbols";
    font-size: 20px;
    line-height: 1;
    user-select: none;
    font-variation-settings: "FILL" 0, "GRAD" 0, "ROND" 100, "opsz" 20, "wght" 320;
  }

  @media (max-width: 960px) {
    .gb-action-btn {
      --gb-size: 36px;
    }

    [data-test-id="model-response"] .gb-action-btn,
    [data-testid="user-turn-actions"] .gb-action-btn {
      --gb-size: 44px;
    }

    .gb-action-btn .google-symbols {
      font-size: 24px;
      font-variation-settings: "FILL" 0, "GRAD" 0, "ROND" 100, "opsz" 24, "wght" 300;
    }
  }

  @media (hover: hover) {
    .gb-action-btn:hover {
      background-color: var(--gbr-bg-tertiary);
    }
  }

  .gb-action-btn:focus-visible {
    outline: 2px solid var(--gbr-color-accent);
  }

  .gb-action-btn.is-active .google-symbols {
    font-variation-settings: "FILL" 1, "GRAD" 0, "ROND" 100, "opsz" 20, "wght" 320;
  }

  .gb-action-btn.gb-fav-btn.is-active {
    color: var(--gbr-color-star);
  }

  .gb-action-btn.gb-save-btn.is-active {
    color: var(--gbr-color-bookmark);
  }

  /* Angular reveals the prompt actions on hover; React fades the whole row itself */
  .gb-save-container {
    display: inline-flex;
    opacity: 0;
    transition: opacity 0.2s ease;
    vertical-align: middle;
  }

  .user-query-container:hover .gb-save-container,
  .luminous-actions-container:focus-within .gb-save-container,
  [data-testid="user-turn-actions"] .gb-save-container {
    opacity: 1;
  }

  @keyframes gb-pulse-anim {
    50% { transform: scale(1.35); }
  }

  .gb-action-btn.is-pulsing {
    animation: gb-pulse-anim 0.3s ease-out;
  }
`

export const injectActionButtonStyles = () => {
  injectTheme()
  injectPageStyle("gbr-action-btn-styles", ACTION_BUTTON_CSS)
}

interface ActionButtonOptions {
  className: string
  icon: string
  isActive: boolean
  /** Read on demand, so it follows language changes */
  getLabel: (isActive: boolean) => string
  tooltipPlacement: TooltipPlacement
  /** Resolves to the new state, or undefined if nothing changed */
  onToggle: () => Promise<boolean | undefined>
}

export const createActionButton = ({
  className,
  icon,
  isActive,
  getLabel,
  tooltipPlacement,
  onToggle
}: ActionButtonOptions): HTMLButtonElement => {
  const btn = document.createElement("button")
  btn.type = "button"
  btn.className = `gb-action-btn ${className}`

  const iconEl = document.createElement("span")
  iconEl.className = "google-symbols notranslate"
  iconEl.setAttribute("aria-hidden", "true")
  iconEl.textContent = icon
  btn.appendChild(iconEl)

  let active = isActive
  const render = () => {
    btn.classList.toggle("is-active", active)
    btn.setAttribute("aria-pressed", String(active))
    btn.setAttribute("aria-label", getLabel(active))
  }
  render()

  const show = () => {
    render()
    showTooltip(btn, getLabel(active), tooltipPlacement)
  }
  btn.addEventListener("mouseenter", show)
  btn.addEventListener("mouseleave", hideTooltip)
  btn.addEventListener("focus", () => {
    if (btn.matches(":focus-visible")) show()
  })
  btn.addEventListener("blur", hideTooltip)

  btn.addEventListener("click", async (e) => {
    e.stopPropagation()
    const next = await onToggle()
    if (next === undefined) return

    active = next
    render()
    btn.classList.add("is-pulsing")
    setTimeout(() => btn.classList.remove("is-pulsing"), PULSE_ANIMATION_MS)
  })

  return btn
}
