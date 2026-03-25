import React, { useState, useEffect } from 'react';

const ItemForm = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        description: item.description
      });
    }
  }, [item]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (item) {
      onSave(item.id, formData);
    } else {
      onSave(formData);
    }
  };

  return (
    <div className="card">
      <h3>{item ? 'Edit Item' : 'Add New Item'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="form-control"
            rows="3"
            required
          />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" className="btn">
            {item ? 'Update' : 'Create'}
          </button>
          <button type="button" onClick={onCancel} className="btn" style={{ backgroundColor: '#6c757d' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItemForm;
