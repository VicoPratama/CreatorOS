import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Printer, Plus, Trash2 } from 'lucide-react';
import './Invoice.css';

const Invoice = () => {
  const { ratecards, addInvoice } = useAppContext();
  
  // Invoice State
  const [clientName, setClientName] = useState('Acme Corp');
  const [clientEmail, setClientEmail] = useState('hello@acmecorp.com');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  
  // Selected Items
  const [selectedItems, setSelectedItems] = useState([]);
  
  // Discount
  const [discount, setDiscount] = useState(0);

  const handleAddItem = (ratecardId) => {
    if (!ratecardId) return;
    const item = ratecards.find(r => r.id === ratecardId);
    if (item) {
      setSelectedItems([...selectedItems, { ...item, uniqueId: Date.now() }]);
    }
  };

  const handleRemoveItem = (uniqueId) => {
    setSelectedItems(selectedItems.filter(item => item.uniqueId !== uniqueId));
  };

  const calculateSubtotal = () => {
    return selectedItems.reduce((total, item) => total + item.price, 0);
  };

  const calculateTotal = () => {
    return Math.max(0, calculateSubtotal() - discount);
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number);
  };

  const handlePrint = () => {
    // Save to history before print
    if (selectedItems.length > 0 && clientName) {
      addInvoice({
        id: `INV-${Date.now()}`,
        clientName,
        date: invoiceDate,
        total: calculateTotal()
      });
    }
    window.print();
  };

  return (
    <div className="invoice-page">
      <header className="page-header">
        <div>
          <h1 className="serif-title">Invoice Generator</h1>
          <p className="text-small" style={{marginTop: '8px'}}>Create and export professional invoices without payment gateways.</p>
        </div>
        <button className="btn-primary-small" onClick={handlePrint} disabled={selectedItems.length === 0}>
          <Printer size={16} /> Print / Export PDF
        </button>
      </header>

      <div className="invoice-layout">
        {/* Left: Settings Panel */}
        <div className="card invoice-form">
          <h3 className="section-title">Invoice Details</h3>
          
          <div className="form-group">
            <label>Client Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={clientName}
              onChange={e => setClientName(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label>Client Email</label>
            <input 
              type="email" 
              className="form-input" 
              value={clientEmail}
              onChange={e => setClientEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Invoice Date</label>
            <input 
              type="date" 
              className="form-input" 
              value={invoiceDate}
              onChange={e => setInvoiceDate(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label>Due Date</label>
            <input 
              type="date" 
              className="form-input" 
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
            />
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0' }} />
          
          <h3 className="section-title">Add Services</h3>
          <div className="form-group">
            <select 
              className="form-input" 
              onChange={(e) => {
                handleAddItem(e.target.value);
                e.target.value = ""; // reset select
              }}
              defaultValue=""
            >
              <option value="" disabled>-- Select from Ratecard --</option>
              {ratecards.map(r => (
                <option key={r.id} value={r.id}>{r.title} - {formatRupiah(r.price)}</option>
              ))}
            </select>
          </div>

          {selectedItems.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selectedItems.map((item, idx) => (
                <div key={item.uniqueId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)', padding: '8px 12px', borderRadius: '6px' }}>
                  <span className="text-small" style={{ fontWeight: 500 }}>{idx + 1}. {item.title}</span>
                  <button className="icon-btn text-danger" onClick={() => handleRemoveItem(item.uniqueId)}>
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Discount (IDR)</label>
            <input 
              type="number" 
              className="form-input" 
              value={discount}
              onChange={e => setDiscount(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Right: Preview Panel */}
        <div className="invoice-preview-container">
          <div className="invoice-preview">
            
            <div className="invoice-header-print">
               <h1>CreatorOS</h1>
               <div className="invoice-meta-print">
                 <p style={{ fontWeight: 700, fontSize: '1.2rem', color: '#1a1a1a', marginBottom: '1rem' }}>INVOICE</p>
                 <p><strong>Date:</strong> {invoiceDate || '-'}</p>
                 <p><strong>Due Date:</strong> {dueDate || '-'}</p>
                 <p><strong>Invoice No:</strong> INV-{new Date(invoiceDate || Date.now()).getTime().toString().slice(-6)}</p>
               </div>
            </div>

            <div className="invoice-bill-to">
              <h3>Billed To</h3>
              <p>{clientName || 'Client Name'}</p>
              <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '4px' }}>{clientEmail}</p>
            </div>

            <table className="invoice-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedItems.length === 0 ? (
                  <tr>
                     <td colSpan="2" style={{ textAlign: 'center', color: '#999', padding: '3rem 0' }}>
                       No items added yet. Select services from the left panel.
                     </td>
                  </tr>
                ) : (
                  selectedItems.map(item => (
                    <tr key={item.uniqueId}>
                      <td>
                        <div className="invoice-item-title">{item.title}</div>
                        <div className="invoice-item-desc">{item.description}</div>
                      </td>
                      <td>{formatRupiah(item.price)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="invoice-summary">
               <div className="summary-box">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatRupiah(calculateSubtotal())}</span>
                  </div>
                  {discount > 0 && (
                    <div className="summary-row">
                      <span>Discount</span>
                      <span>-{formatRupiah(discount)}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total Due</span>
                    <span>{formatRupiah(calculateTotal())}</span>
                  </div>
               </div>
            </div>

            <div className="invoice-footer-print">
               <p>Thank you for your business!</p>
               <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>Please process payment within the due date specified above.</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
