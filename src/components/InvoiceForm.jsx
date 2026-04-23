import React, { useState, useEffect, useRef } from 'react';
import { generateId, calcPaymentDue, calcTotal } from '../utils/helpers';

const emptyItem = { name: '', quantity: 1, price: 0, total: 0 };

const emptyForm = {
  senderAddress: { street: '', city: '', postCode: '', country: '' },
  clientName: '',
  clientEmail: '',
  clientAddress: { street: '', city: '', postCode: '', country: '' },
  createdAt: new Date().toISOString().split('T')[0],
  paymentTerms: 30,
  description: '',
  items: [{ ...emptyItem }],
};

const InvoiceForm = ({ invoice, onSave, onCancel }) => {
  const isEditing = !!invoice;
  const firstInputRef = useRef(null);

  const [form, setForm] = useState(() => {
    if (invoice) return { ...invoice };
    return { ...emptyForm };
  });

  const [errors, setErrors] = useState({});

  // Focus first input when form opens
  useEffect(() => {
    firstInputRef.current?.focus();

    // Close on ESC
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  // ===== CHANGE HANDLERS =====
  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleAddressChange = (type, field, value) => {
    setForm(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value }
    }));
    const key = `${type}.${field}`;
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = form.items.map((item, i) => {
      if (i !== index) return item;
      const updated = { ...item, [field]: value };
      updated.total = Number(updated.quantity) * Number(updated.price);
      return updated;
    });
    setForm(prev => ({
      ...prev,
      items: updatedItems,
      total: calcTotal(updatedItems)
    }));
  };

  const handleAddItem = () => {
    setForm(prev => ({
      ...prev,
      items: [...prev.items, { ...emptyItem }]
    }));
  };

  const handleRemoveItem = (index) => {
    setForm(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  // ===== VALIDATION =====
  const validate = () => {
    const newErrors = {};

    if (!form.senderAddress.street.trim())
      newErrors['senderAddress.street'] = 'Required';
    if (!form.senderAddress.city.trim())
      newErrors['senderAddress.city'] = 'Required';
    if (!form.senderAddress.postCode.trim())
      newErrors['senderAddress.postCode'] = 'Required';
    if (!form.senderAddress.country.trim())
      newErrors['senderAddress.country'] = 'Required';
    if (!form.clientName.trim())
      newErrors.clientName = "Client name is required";
    if (!form.clientEmail.trim()) {
      newErrors.clientEmail = "Client email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.clientEmail)) {
      newErrors.clientEmail = "Valid email is required";
    }
    if (!form.clientAddress.street.trim())
      newErrors['clientAddress.street'] = 'Required';
    if (!form.clientAddress.city.trim())
      newErrors['clientAddress.city'] = 'Required';
    if (!form.clientAddress.postCode.trim())
      newErrors['clientAddress.postCode'] = 'Required';
    if (!form.clientAddress.country.trim())
      newErrors['clientAddress.country'] = 'Required';
    if (!form.description.trim())
      newErrors.description = "Description is required";
    if (form.items.length === 0)
      newErrors.items = "At least one item is required";

    form.items.forEach((item, i) => {
      if (!item.name.trim())
        newErrors[`item.${i}.name`] = 'Required';
      if (Number(item.quantity) <= 0)
        newErrors[`item.${i}.quantity`] = 'Must be > 0';
      if (Number(item.price) <= 0)
        newErrors[`item.${i}.price`] = 'Must be > 0';
    });

    return newErrors;
  };

  // ===== SUBMIT =====
  const handleSubmit = (status) => {
    if (status !== 'draft') {
      const newErrors = validate();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }

    const paymentDue = calcPaymentDue(form.createdAt, form.paymentTerms);
    const total = calcTotal(form.items);

    const finalInvoice = {
      ...form,
      id: isEditing ? invoice.id : generateId(),
      status: isEditing ? invoice.status : status,
      paymentDue,
      total,
    };

    onSave(finalInvoice);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="form-backdrop"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Form Panel */}
      <div
        className="form-panel"
        role="dialog"
        aria-modal="true"
        aria-label={isEditing ? 'Edit Invoice' : 'New Invoice'}
      >
        <div className="form-inner">
          <h2 className="form-title">
            {isEditing
              ? <>Edit <span className="form-title-hash">#</span>{invoice.id}</>
              : 'New Invoice'
            }
          </h2>

          {/* Bill From */}
          <fieldset className="form-section">
            <legend className="form-section-title">Bill From</legend>
            <div className="form-group">
              <label htmlFor="senderStreet">
                Street Address
                {errors['senderAddress.street'] && (
                  <span className="error-text">{errors['senderAddress.street']}</span>
                )}
              </label>
              <input
                id="senderStreet"
                ref={firstInputRef}
                type="text"
                value={form.senderAddress.street}
                onChange={e => handleAddressChange('senderAddress', 'street', e.target.value)}
                className={errors['senderAddress.street'] ? 'error' : ''}
                aria-invalid={!!errors['senderAddress.street']}
              />
            </div>
            <div className="form-row-3">
              <div className="form-group">
                <label htmlFor="senderCity">
                  City
                  {errors['senderAddress.city'] && (
                    <span className="error-text">{errors['senderAddress.city']}</span>
                  )}
                </label>
                <input
                  id="senderCity"
                  type="text"
                  value={form.senderAddress.city}
                  onChange={e => handleAddressChange('senderAddress', 'city', e.target.value)}
                  className={errors['senderAddress.city'] ? 'error' : ''}
                  aria-invalid={!!errors['senderAddress.city']}
                />
              </div>
              <div className="form-group">
                <label htmlFor="senderPostCode">
                  Post Code
                  {errors['senderAddress.postCode'] && (
                    <span className="error-text">{errors['senderAddress.postCode']}</span>
                  )}
                </label>
                <input
                  id="senderPostCode"
                  type="text"
                  value={form.senderAddress.postCode}
                  onChange={e => handleAddressChange('senderAddress', 'postCode', e.target.value)}
                  className={errors['senderAddress.postCode'] ? 'error' : ''}
                  aria-invalid={!!errors['senderAddress.postCode']}
                />
              </div>
              <div className="form-group">
                <label htmlFor="senderCountry">
                  Country
                  {errors['senderAddress.country'] && (
                    <span className="error-text">{errors['senderAddress.country']}</span>
                  )}
                </label>
                <input
                  id="senderCountry"
                  type="text"
                  value={form.senderAddress.country}
                  onChange={e => handleAddressChange('senderAddress', 'country', e.target.value)}
                  className={errors['senderAddress.country'] ? 'error' : ''}
                  aria-invalid={!!errors['senderAddress.country']}
                />
              </div>
            </div>
          </fieldset>

          {/* Bill To */}
          <fieldset className="form-section">
            <legend className="form-section-title">Bill To</legend>
            <div className="form-group">
              <label htmlFor="clientName">
                Client's Name
                {errors.clientName && (
                  <span className="error-text">{errors.clientName}</span>
                )}
              </label>
              <input
                id="clientName"
                type="text"
                value={form.clientName}
                onChange={e => handleChange('clientName', e.target.value)}
                className={errors.clientName ? 'error' : ''}
                aria-invalid={!!errors.clientName}
              />
            </div>
            <div className="form-group">
              <label htmlFor="clientEmail">
                Client's Email
                {errors.clientEmail && (
                  <span className="error-text">{errors.clientEmail}</span>
                )}
              </label>
              <input
                id="clientEmail"
                type="email"
                value={form.clientEmail}
                onChange={e => handleChange('clientEmail', e.target.value)}
                className={errors.clientEmail ? 'error' : ''}
                aria-invalid={!!errors.clientEmail}
                placeholder="e.g. email@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="clientStreet">
                Street Address
                {errors['clientAddress.street'] && (
                  <span className="error-text">{errors['clientAddress.street']}</span>
                )}
              </label>
              <input
                id="clientStreet"
                type="text"
                value={form.clientAddress.street}
                onChange={e => handleAddressChange('clientAddress', 'street', e.target.value)}
                className={errors['clientAddress.street'] ? 'error' : ''}
                aria-invalid={!!errors['clientAddress.street']}
              />
            </div>
            <div className="form-row-3">
              <div className="form-group">
                <label htmlFor="clientCity">
                  City
                  {errors['clientAddress.city'] && (
                    <span className="error-text">{errors['clientAddress.city']}</span>
                  )}
                </label>
                <input
                  id="clientCity"
                  type="text"
                  value={form.clientAddress.city}
                  onChange={e => handleAddressChange('clientAddress', 'city', e.target.value)}
                  className={errors['clientAddress.city'] ? 'error' : ''}
                  aria-invalid={!!errors['clientAddress.city']}
                />
              </div>
              <div className="form-group">
                <label htmlFor="clientPostCode">
                  Post Code
                  {errors['clientAddress.postCode'] && (
                    <span className="error-text">{errors['clientAddress.postCode']}</span>
                  )}
                </label>
                <input
                  id="clientPostCode"
                  type="text"
                  value={form.clientAddress.postCode}
                  onChange={e => handleAddressChange('clientAddress', 'postCode', e.target.value)}
                  className={errors['clientAddress.postCode'] ? 'error' : ''}
                  aria-invalid={!!errors['clientAddress.postCode']}
                />
              </div>
              <div className="form-group">
                <label htmlFor="clientCountry">
                  Country
                  {errors['clientAddress.country'] && (
                    <span className="error-text">{errors['clientAddress.country']}</span>
                  )}
                </label>
                <input
                  id="clientCountry"
                  type="text"
                  value={form.clientAddress.country}
                  onChange={e => handleAddressChange('clientAddress', 'country', e.target.value)}
                  className={errors['clientAddress.country'] ? 'error' : ''}
                  aria-invalid={!!errors['clientAddress.country']}
                />
              </div>
            </div>
          </fieldset>

          {/* Invoice Details */}
          <fieldset className="form-section">
            <legend className="form-section-title visually-hidden">
              Invoice Details
            </legend>
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="createdAt">Invoice Date</label>
                <input
                  id="createdAt"
                  type="date"
                  value={form.createdAt}
                  onChange={e => handleChange('createdAt', e.target.value)}
                  disabled={isEditing}
                />
              </div>
              <div className="form-group">
                <label htmlFor="paymentTerms">Payment Terms</label>
                <select
                  id="paymentTerms"
                  value={form.paymentTerms}
                  onChange={e => handleChange('paymentTerms', e.target.value)}
                >
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={14}>Net 14 Days</option>
                  <option value={30}>Net 30 Days</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="description">
                Project Description
                {errors.description && (
                  <span className="error-text">{errors.description}</span>
                )}
              </label>
              <input
                id="description"
                type="text"
                value={form.description}
                onChange={e => handleChange('description', e.target.value)}
                className={errors.description ? 'error' : ''}
                aria-invalid={!!errors.description}
                placeholder="e.g. Graphic Design Service"
              />
            </div>
          </fieldset>

          {/* Item List */}
          <div className="form-items-section">
            <h3 className="form-items-title">Item List</h3>

            {errors.items && (
              <p className="error-text" role="alert">{errors.items}</p>
            )}

            {form.items.length > 0 && (
              <div className="items-header" aria-hidden="true">
                <span>Item Name</span>
                <span>Qty.</span>
                <span>Price</span>
                <span>Total</span>
                <span></span>
              </div>
            )}

            {form.items.map((item, index) => (
              <div key={index} className="item-row">
                <div className="form-group item-name-group">
                  <label
                    htmlFor={`item-name-${index}`}
                    className="mobile-only-label"
                  >
                    Item Name
                  </label>
                  <input
                    id={`item-name-${index}`}
                    type="text"
                    value={item.name}
                    onChange={e => handleItemChange(index, 'name', e.target.value)}
                    className={errors[`item.${index}.name`] ? 'error' : ''}
                    aria-invalid={!!errors[`item.${index}.name`]}
                    aria-label="Item name"
                  />
                </div>
                <div className="form-group item-qty-group">
                  <label
                    htmlFor={`item-qty-${index}`}
                    className="mobile-only-label"
                  >
                    Qty.
                  </label>
                  <input
                    id={`item-qty-${index}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={e => handleItemChange(index, 'quantity', e.target.value)}
                    className={errors[`item.${index}.quantity`] ? 'error' : ''}
                    aria-invalid={!!errors[`item.${index}.quantity`]}
                    aria-label="Item quantity"
                  />
                </div>
                <div className="form-group item-price-group">
                  <label
                    htmlFor={`item-price-${index}`}
                    className="mobile-only-label"
                  >
                    Price
                  </label>
                  <input
                    id={`item-price-${index}`}
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={e => handleItemChange(index, 'price', e.target.value)}
                    className={errors[`item.${index}.price`] ? 'error' : ''}
                    aria-invalid={!!errors[`item.${index}.price`]}
                    aria-label="Item price"
                  />
                </div>
                <div className="form-group item-total-group">
                  <label className="mobile-only-label">Total</label>
                  <span
                    className="item-total-display"
                    aria-label={`Item total: ${item.total.toFixed(2)}`}
                  >
                    {item.total.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  className="item-delete-btn"
                  onClick={() => handleRemoveItem(index)}
                  aria-label={`Remove item ${item.name || index + 1}`}
                >
                  <svg width="13" height="16" viewBox="0 0 13 16" fill="none">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M8.44 0l1.562 1.5H13V3H0V1.5h2.998L4.56 0h3.88zM1 4.5h11L10.5 16h-8L1 4.5z"
                      fill="#888EB0"
                    />
                  </svg>
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-secondary add-item-btn"
              onClick={handleAddItem}
            >
              + Add New Item
            </button>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            {!isEditing ? (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onCancel}
                >
                  Discard
                </button>
                <div className="form-actions-right">
                  <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => handleSubmit('draft')}
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSubmit('pending')}
                  >
                    Save & Send
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onCancel}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleSubmit(invoice.status)}
                >
                  Save Changes
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </>
  );
};

export default InvoiceForm;