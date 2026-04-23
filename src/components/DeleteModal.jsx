import React, { useEffect, useRef } from 'react';

const DeleteModal = ({ invoiceId, onConfirm, onCancel }) => {
  const cancelBtnRef = useRef(null);
  const deleteBtnRef = useRef(null);

  useEffect(() => {
    // Focus cancel button when modal opens
    cancelBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
        return;
      }

      // Trap focus inside modal with Tab key
      if (e.key === 'Tab') {
        const focusable = [cancelBtnRef.current, deleteBtnRef.current];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          // Shift+Tab — going backwards
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          // Tab — going forwards
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <h2 id="modal-title" className="modal-title">
          Confirm Deletion
        </h2>
        <p id="modal-description" className="modal-description">
          Are you sure you want to delete invoice #{invoiceId}?
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button
            ref={cancelBtnRef}
            className="btn btn-secondary"
            onClick={onCancel}
            aria-label="Cancel deletion"
          >
            Cancel
          </button>
          <button
            ref={deleteBtnRef}
            className="btn btn-danger"
            onClick={onConfirm}
            aria-label={`Confirm deletion of invoice ${invoiceId}`}
          >
            Delete
          </button>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;