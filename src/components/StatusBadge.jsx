import React from 'react';

const StatusBadge = ({ status }) => {
  return (
    <span className={`status-badge ${status}`} role="status">
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default StatusBadge;