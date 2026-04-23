import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import InvoiceList from './components/InvoiceList';
import InvoiceDetail from './components/InvoiceDetail';
import InvoiceForm from './components/InvoiceForm';
import DeleteModal from './components/DeleteModal';
import useInvoices from './hooks/useInvoices';

function App() {
  const { invoices, addInvoice, updateInvoice, deleteInvoice, markAsPaid } = useInvoices();
  const [view, setView] = useState('list');
  const [selectedId, setSelectedId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const selectedInvoice = invoices.find(inv => inv.id === selectedId);

  const handleSelectInvoice = (id) => {
    setSelectedId(id);
    setView('detail');
  };

  const handleMarkAsPaid = (status) => {
    if (status === 'pending') {
      updateInvoice(selectedId, { status: 'pending' });
    } else {
      markAsPaid(selectedId);
    }
  };

  const handleDeleteConfirm = () => {
    deleteInvoice(selectedId);
    setShowDeleteModal(false);
    setSelectedId(null);
    setView('list');
  };

  const handleSaveInvoice = (invoice) => {
    if (selectedId && view === 'detail') {
      updateInvoice(invoice.id, invoice);
    } else {
      addInvoice(invoice);
    }
    setShowForm(false);
    if (view !== 'detail') setView('list');
  };

  return (
    <ThemeProvider>
      <div className="app-layout">
        <Header />
        <main className="main-content">

          {view === 'list' && (
            <InvoiceList
              invoices={invoices}
              onNewInvoice={() => {
                setSelectedId(null);
                setShowForm(true);
              }}
              onSelectInvoice={handleSelectInvoice}
            />
          )}

          {view === 'detail' && selectedInvoice && (
            <InvoiceDetail
              invoice={selectedInvoice}
              onBack={() => setView('list')}
              onEdit={() => setShowForm(true)}
              onDelete={() => setShowDeleteModal(true)}
              onMarkAsPaid={handleMarkAsPaid}
            />
          )}

        </main>

        {/* Invoice Form Overlay */}
        {showForm && (
          <InvoiceForm
            invoice={view === 'detail' ? selectedInvoice : null}
            onSave={handleSaveInvoice}
            onCancel={() => setShowForm(false)}
          />
        )}

        {/* Delete Modal */}
        {showDeleteModal && selectedInvoice && (
          <DeleteModal
            invoiceId={selectedInvoice.id}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}

      </div>
    </ThemeProvider>
  );
}

export default App;