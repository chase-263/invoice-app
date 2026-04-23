import React from 'react';

const EmptyState = () => {
  return (
    <div className="empty-state" role="status" aria-live="polite">
      <img
        src="/illustration-empty.svg"
        alt=""
        aria-hidden="true"
        className="empty-illustration"
        onError={(e) => e.target.style.display = 'none'}
      />
      <h2 className="empty-title">There is nothing here</h2>
      <p className="empty-description">
        Create an invoice by clicking the{' '}
        <strong>New Invoice</strong> button and get started
      </p>
    </div>
  );
};

export default EmptyState;