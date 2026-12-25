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

// components/SidebarCollapsedButton.tsx
import React, { useState } from "react"

interface SidebarCollapsedButtonProps {
  icon: string
  label: string
  onClick: () => void
}

const SidebarCollapsedButton: React.FC<SidebarCollapsedButtonProps> = ({
  icon,
  label,
  onClick
}) => {
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 })

  // The tooltip is position: fixed, so the sidebar's overflow can't clip it
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setTooltipPos({ top: rect.top + rect.height / 2, left: rect.right + 8 })
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onClick()
  }

  return (
    <div className="side-nav-collapsed-btn-wrapper" onMouseEnter={handleMouseEnter}>
      <button
        onClick={handleClick}
        className="side-nav-collapsed-btn"
        aria-label={label}
      >
        <span className="google-symbols side-nav-icon icon-gray">{icon}</span>
      </button>

      <div className="gbr-collapsed-tooltip" style={tooltipPos}>
        <div>
          <div
            className="mdc-tooltip mat-mdc-tooltip"
            style={{ transformOrigin: "left center" }}
          >
            <div className="mat-mdc-tooltip-surface">
              {label}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SidebarCollapsedButton
