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

// utils/theme.ts — Colors shared by everything the extension adds to Gemini

/**
 * Custom properties inherit into shadow roots, so defining them on the page is
 * enough for every component. (`:host-context()` would be the alternative, but
 * Firefox doesn't support it.) Values are measured from Gemini's own UI.
 */
const THEME_CSS = `
  :root {
    --gbr-bg-primary: #f6f6f6;
    --gbr-bg-secondary: #ffffff;
    --gbr-bg-tertiary: rgba(0, 0, 0, 0.08);
    --gbr-bg-button: #f2f0f0;
    --gbr-color-primary: #000000;
    --gbr-color-secondary: rgba(0, 0, 0, 0.55);
    --gbr-color-accent: #0b57d0;
    --gbr-color-hover: #1466d8;
    --gbr-color-success: #1b642e;
    --gbr-color-danger: #e84141;
    --gbr-color-on-accent: #ffffff;
    --gbr-border-primary: #d3d4d4;
    --gbr-shadow-primary: rgba(0, 0, 0, 0.32);
    --gbr-tooltip-bg: #000000;
    --gbr-tooltip-color: #f2f0f0;
    --gbr-color-star: #f9ab00;
    --gbr-color-bookmark: #0b57d0;
    --gbr-color-document: #0b57d0;
  }

  :root:has(body.dark-theme) {
    --gbr-bg-primary: #131314;
    --gbr-bg-secondary: #1f1f1f;
    --gbr-bg-tertiary: rgba(230, 230, 230, 0.08);
    --gbr-bg-button: #171717;
    --gbr-color-primary: #e6e6e6;
    --gbr-color-secondary: rgba(255, 255, 255, 0.55);
    --gbr-color-accent: #a8c7fa;
    --gbr-color-hover: #c2e7ff;
    --gbr-color-success: #34a853;
    --gbr-color-danger: #ff605c;
    --gbr-color-on-accent: #131314;
    --gbr-border-primary: #444746;
    --gbr-shadow-primary: rgba(0, 0, 0, 0.6);
    --gbr-tooltip-bg: #e6e6e6;
    --gbr-tooltip-color: #171717;
    --gbr-color-star: #fbbc04;
    --gbr-color-bookmark: #a8c7fa;
    --gbr-color-document: #7cc0ff;
  }

  @media (max-width: 960px) {
    :root:has(body.dark-theme) {
      --gbr-color-primary: #e0e0e0;
    }
  }
`

/**
 * Plasmo gives every shadow container the highest z-index. Parts that sit inside
 * the sidebar drop it, or they would show through the overlay of our modals.
 */
export const INLINE_CONTAINER_CSS = `
  #plasmo-shadow-container {
    z-index: auto !important;
  }
`

/** Add a stylesheet to the page once, however many content scripts ask for it */
export const injectPageStyle = (id: string, css: string) => {
  if (document.getElementById(id)) return
  const style = document.createElement("style")
  style.id = id
  style.textContent = css
  document.head.appendChild(style)
}

export const injectTheme = () => injectPageStyle("gbr-theme", THEME_CSS)
