import { useState, useEffect } from 'react';
import { sampleInvoices } from '../data/sampleData';

const useInvoices = () => {
  // Load invoices from localStorage or use sample data
  const [invoices, setInvoices] = useState(() => {
    try {
      const saved = localStorage.getItem('invoices');
      return saved ? JSON.parse(saved) : sampleInvoices;
    } catch {
      return sampleInvoices;
    }
  });

  // Save to localStorage every time invoices change
  useEffect(() => {
    localStorage.setItem('invoices', JSON.stringify(invoices));
  }, [invoices]);

  // CREATE — Add new invoice
  const addInvoice = (invoice) => {
    setInvoices(prev => [invoice, ...prev]);
  };

  // UPDATE — Edit existing invoice
  const updateInvoice = (id, updatedInvoice) => {
    setInvoices(prev =>
      prev.map(inv => inv.id === id ? { ...inv, ...updatedInvoice } : inv)
    );
  };

  // DELETE — Remove invoice
  const deleteInvoice = (id) => {
    setInvoices(prev => prev.filter(inv => inv.id !== id));
  };

  // MARK AS PAID — Only pending can become paid
  const markAsPaid = (id) => {
    setInvoices(prev =>
      prev.map(inv =>
        inv.id === id && inv.status === 'pending'
          ? { ...inv, status: 'paid' }
          : inv
      )
    );
  };

  return {
    invoices,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    markAsPaid,
  };
};

export default useInvoices;