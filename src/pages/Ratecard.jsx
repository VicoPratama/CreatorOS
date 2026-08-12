import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import './Ratecard.css';

const Ratecard = () => {
  const { ratecards, addRatecard, updateRatecard, deleteRatecard } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const handleOpenModal = (item = null) => {
    if (item) {
      setActiveItem(item.id);
      setTitle(item.title);
      setPrice(item.price.toString());
      setDescription(item.description);
    } else {
      setActiveItem(null);
      setTitle('');
      setPrice('');
      setDescription('');
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveItem(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    const data = {
      title,
      price: parseInt(price) || 0,
      description
    };

    if (activeItem) {
      updateRatecard(activeItem, data);
    } else {
      addRatecard({ ...data, id: `r${Date.now()}` });
    }
    handleCloseModal();
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this service package?')) {
      deleteRatecard(id);
    }
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number);
  };

  return (
    <div className="ratecard-page">
      <header className="page-header">
        <div>
          <h1 className="serif-title">Service Packages & Ratecard</h1>
          <p className="text-small" style={{marginTop: '8px'}}>Manage your pricing packages for potential clients.</p>
        </div>
        <button className="btn-primary-small" onClick={() => handleOpenModal()}>
          <Plus size={16} /> New Package
        </button>
      </header>

      <div className="ratecards-grid">
        {ratecards.map(item => (
          <div key={item.id} className="card ratecard-item" onClick={() => handleOpenModal(item)}>
            <h3 className="card-title-text" style={{ fontSize: '1.2rem' }}>{item.title}</h3>
            <div className="ratecard-price">{formatRupiah(item.price)}</div>
            <p className="ratecard-desc">{item.description}</p>
            
            <div className="ratecard-actions">
               <button className="icon-btn" onClick={(e) => { e.stopPropagation(); handleOpenModal(item); }}><Edit2 size={16} /></button>
               <button className="icon-btn text-danger" onClick={(e) => handleDelete(e, item.id)}><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h2 className="modal-title">{activeItem ? 'Edit Package' : 'New Package'}</h2>
              <button className="icon-btn close-btn" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSave}>
              <div className="form-group" style={{marginBottom: '1rem'}}>
                <label>Package Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Dedicated YouTube Video"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{marginBottom: '1rem'}}>
                <label>Price (IDR)</label>
                <input 
                  type="number" 
                  className="form-input" 
                  placeholder="e.g. 1500000"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{marginBottom: '1.5rem'}}>
                <label>Description / Deliverables</label>
                <textarea 
                  className="form-input" 
                  placeholder="Describe what's included in this package..."
                  rows={4}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-outline" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn-primary-small">{activeItem ? 'Save Changes' : 'Create Package'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ratecard;
