import React from 'react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from '../utils/helpers';

const InvoiceDetail = ({ invoice, onBack, onEdit, onDelete, onMarkAsPaid }) => {
  return (
    <div className="detail-page">

      {/* Back Button */}
      <button
        className="back-btn"
        onClick={onBack}
        aria-label="Go back to invoice list"
      >
        <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
          <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2"/>
        </svg>
        Go back
      </button>

      {/* Status Bar */}
      <div className="detail-status-bar">
        <div className="detail-status-left">
          <span className="detail-status-label">Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="detail-actions">
          {invoice.status !== 'paid' && (
            <button
              className="btn btn-secondary"
              onClick={onEdit}
              aria-label="Edit invoice"
            >
              Edit
            </button>
          )}
          <button
            className="btn btn-danger"
            onClick={onDelete}
            aria-label="Delete invoice"
          >
            Delete
          </button>
          {invoice.status === 'pending' && (
            <button
              className="btn btn-primary"
              onClick={onMarkAsPaid}
              aria-label="Mark invoice as paid"
            >
              Mark as Paid
            </button>
          )}
          {invoice.status === 'draft' && (
            <button
              className="btn btn-primary"
              onClick={() => onMarkAsPaid('pending')}
              aria-label="Send invoice"
            >
              Send Invoice
            </button>
          )}
        </div>
      </div>

      {/* Invoice Body */}
      <div className="detail-card">

        {/* Top */}
        <div className="detail-top">
          <div>
            <p className="detail-id">
              <span className="detail-id-hash">#</span>
              {invoice.id}
            </p>
            <p className="detail-description">{invoice.description}</p>
          </div>
          <address className="detail-sender-address">
            <span>{invoice.senderAddress.street}</span>
            <span>{invoice.senderAddress.city}</span>
            <span>{invoice.senderAddress.postCode}</span>
            <span>{invoice.senderAddress.country}</span>
          </address>
        </div>

        {/* Middle */}
        <div className="detail-middle">
          <div className="detail-info-group">
            <p className="detail-info-label">Invoice Date</p>
            <p className="detail-info-value">{formatDate(invoice.createdAt)}</p>
          </div>

          <div className="detail-info-group">
            <p className="detail-info-label">Bill To</p>
            <p className="detail-info-value">{invoice.clientName}</p>
            <address className="detail-client-address">
              <span>{invoice.clientAddress.street}</span>
              <span>{invoice.clientAddress.city}</span>
              <span>{invoice.clientAddress.postCode}</span>
              <span>{invoice.clientAddress.country}</span>
            </address>
          </div>

          <div className="detail-info-group">
            <p className="detail-info-label">Payment Due</p>
            <p className="detail-info-value">{formatDate(invoice.paymentDue)}</p>
          </div>

          <div className="detail-info-group">
            <p className="detail-info-label">Sent To</p>
            <p className="detail-info-value">{invoice.clientEmail}</p>
          </div>
        </div>

        {/* Items Table */}
        <div className="detail-items">
          <table className="items-table" aria-label="Invoice items">
            <thead className="items-table-head">
              <tr>
                <th scope="col">Item Name</th>
                <th scope="col" className="text-right">QTY.</th>
                <th scope="col" className="text-right">Price</th>
                <th scope="col" className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, index) => (
                <tr key={index} className="items-table-row">
                  <td className="item-name">{item.name}</td>
                  <td className="item-qty text-right">{item.quantity}</td>
                  <td className="item-price text-right">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="item-total text-right">
                    {formatCurrency(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Grand Total */}
          <div className="items-grand-total">
            <span className="grand-total-label">Amount Due</span>
            <span className="grand-total-amount">
              {formatCurrency(invoice.total)}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InvoiceDetail;