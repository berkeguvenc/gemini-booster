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

// components/modal/BodyPortal.tsx
import cssText from "data-text:~style.css"
import React, { useEffect, useState } from "react"
import { createPortal } from "react-dom"

/**
 * Renders children in their own shadow root under <body>.
 *
 * Modals opened from inside Gemini's sidebar need this: the sidebar has a
 * `mask-image`, which clips even `position: fixed` descendants.
 */
const BodyPortal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [container, setContainer] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const host = document.createElement("gbr-modal-host")
    const style = document.createElement("style")
    style.textContent = cssText
    const root = document.createElement("div")

    host.attachShadow({ mode: "open" }).append(style, root)
    document.body.appendChild(host)
    setContainer(root)

    return () => host.remove()
  }, [])

  return container ? createPortal(children, container) : null
}

export default BodyPortal
