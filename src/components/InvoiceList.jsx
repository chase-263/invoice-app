import React from 'react';
import StatusBadge from './StatusBadge';
import FilterBar from './FilterBar';
import EmptyState from './EmptyState';
import { formatCurrency, formatDate } from '../utils/helpers';

const InvoiceList = ({ invoices, onNewInvoice, onSelectInvoice }) => {
  const [filter, setFilter] = React.useState('all');

  // Filter invoices based on selected status
  const filtered = invoices.filter(inv =>
    filter === 'all' ? true : inv.status === filter
  );

  return (
    <div className="invoice-list-page">

      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Invoices</h1>
          <p className="page-subtitle">
            {filtered.length === 0
  ? 'No invoices'
  : window.innerWidth < 768
    ? `${filtered.length} invoice${filtered.length !== 1 ? 's' : ''}`
    : `There are ${filtered.length} total invoice${filtered.length !== 1 ? 's' : ''}`
}
          </p>
        </div>

        <div className="page-header-right">
          <FilterBar
            currentFilter={filter}
            onFilterChange={setFilter}
            invoiceCount={filtered.length}
          />

          {/* New Invoice Button */}
          <button
            className="btn btn-primary new-invoice-btn"
            onClick={onNewInvoice}
            aria-label="Create new invoice"
          >
            <span className="new-btn-icon" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path
                  d="M6.313 0v4.688H11v1.624H6.313V11H4.687V6.312H0V4.688h4.688V0z"
                  fill="white"
                />
              </svg>
            </span>
            New <span className="new-btn-text-full"> Invoice</span>
          </button>
        </div>
      </div>

      {/* Invoice List or Empty State */}
      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="invoices-list" aria-label="Invoices list">
          {filtered.map(invoice => (
            <li key={invoice.id}>
              <button
                className="invoice-card"
                onClick={() => onSelectInvoice(invoice.id)}
                aria-label={`View invoice ${invoice.id} for ${invoice.clientName}`}
              >
                <span className="invoice-id">
                  <span className="invoice-id-hash" aria-hidden="true">#</span>
                  {invoice.id}
                </span>
                <span className="invoice-due">
                  Due {formatDate(invoice.paymentDue)}
                </span>
                <span className="invoice-client">{invoice.clientName}</span>
                <span className="invoice-amount">
                  {formatCurrency(invoice.total)}
                </span>
                <StatusBadge status={invoice.status} />
                <span className="invoice-arrow" aria-hidden="true">
                  <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
                    <path
                      d="M1 1l4 4-4 4"
                      stroke="#7C5DFA"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default InvoiceList;