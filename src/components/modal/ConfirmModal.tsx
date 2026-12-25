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

// components/ConfirmModal.tsx
import React from "react"

import { useDismiss } from "../../hooks/useDismiss"

interface ConfirmModalProps {
  title: string
  description: React.ReactNode
  onConfirm: () => void
  confirmText: string
  onCancel?: () => void
  cancelText?: string
  variant?: "danger" | "primary"
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  title,
  description,
  onConfirm,
  onCancel,
  confirmText,
  cancelText,
  variant = "danger"
}) => {
  // Without a cancel button there is only something to acknowledge
  useDismiss(true, onCancel ?? onConfirm)

  return (
    <>
      <style>{`
        .gbr-modal-overlay {
          position: fixed;
          inset: 0;
          background-color: var(--gbr-shadow-primary, rgba(0, 0, 0, 0.6));
          z-index: 9999999;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 16px;
          box-sizing: border-box;
        }

        .gbr-confirm-modal {
          background-color: var(--gbr-bg-secondary, #1f1f1f);
          color: var(--gbr-color-primary, #e6e6e6);
          padding: 24px;
          border-radius: 32px;
          max-width: 448px;
          max-height: 100%;
          overflow-y: auto;
          width: 100%;
          box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.28);
          font-family: "Google Sans Flex", "Google Sans", "Helvetica Neue", Roboto, Arial, sans-serif;
          box-sizing: border-box;
        }

        .gbr-confirm-modal-title {
          margin: 0 0 16px 0;
          font-size: 20px;
          font-weight: 470;
          line-height: 29px;
          font-variation-settings: "ROND" 20, "slnt" 0, "wdth" 94;
          text-align: left;
        }

        .gbr-confirm-modal-text {
          margin: 0 0 16px 0;
          font-size: 15px;
          line-height: 24px;
          text-align: left;
        }

        .gbr-confirm-modal-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 8px;
        }

        .gbr-confirm-modal-btn {
          height: 36px;
          padding: 0 16px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          border: none;
          background-color: var(--gbr-bg-button, #171717);
          color: var(--gbr-color-primary, #e6e6e6);
          font-family: inherit;
          transition: opacity 0.15s;
        }

        .gbr-confirm-modal-btn:hover {
          opacity: 0.85;
        }

        .gbr-confirm-modal-btn-delete {
          background-color: var(--gbr-color-danger, #ff605c);
          color: var(--gbr-color-on-accent, #131314);
        }
      `}</style>
      <div className="gbr-modal-overlay">
        <div className="gbr-confirm-modal">
          <h3 className="gbr-confirm-modal-title">{title}</h3>
          <div className="gbr-confirm-modal-text">{description}</div>
          <div className="gbr-confirm-modal-actions">
            {onCancel && cancelText && (
              <button onClick={onCancel} className="gbr-confirm-modal-btn">
                {cancelText}
              </button>
            )}
            <button
              onClick={onConfirm}
              className={`gbr-confirm-modal-btn ${variant === "danger" ? "gbr-confirm-modal-btn-delete" : ""}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ConfirmModal
