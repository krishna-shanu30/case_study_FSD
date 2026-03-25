import React, { useState, useEffect } from 'react';
import { itemService, authService } from '../services/api';
import ItemForm from './ItemForm';

const Dashboard = ({ setIsAuthenticated }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUserData();
    loadItems();
  }, []);

  const loadUserData = async () => {
    try {
      const res = await authService.getProfile();
      setUser(res.data);
    } catch (err) {
      console.error('Failed to load user data');
    }
  };

  const loadItems = async () => {
    try {
      const res = await itemService.getItems();
      setItems(res.data);
    } catch (err) {
      setError('Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  const handleCreateItem = async (itemData) => {
    try {
      const res = await itemService.createItem(itemData);
      setItems([...items, res.data]);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create item');
    }
  };

  const handleUpdateItem = async (id, itemData) => {
    try {
      const res = await itemService.updateItem(id, itemData);
      setItems(items.map(item => item.id === id ? res.data : item));
      setEditingItem(null);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update item');
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await itemService.deleteItem(id);
      setItems(items.filter(item => item.id !== id));
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete item');
    }
  };

  const startEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="container"><p>Loading...</p></div>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Welcome{user ? `, ${user.username}` : ''}!</h1>
        <div>
          <button onClick={() => setShowForm(true)} className="btn" style={{ marginRight: '10px' }}>
            Add New Item
          </button>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {showForm && (
        <ItemForm
          item={editingItem}
          onSave={editingItem ? handleUpdateItem : handleCreateItem}
          onCancel={cancelEdit}
        />
      )}

      <div className="item-list">
        {items.length === 0 ? (
          <p>No items found. Create your first item!</p>
        ) : (
          items.map(item => (
            <div key={item.id} className="item-card">
              <div className="item-header">
                <div className="item-title">{item.name}</div>
                <div className="item-actions">
                  <button 
                    onClick={() => startEdit(item)}
                    className="btn"
                    style={{ marginRight: '5px' }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteItem(item.id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="item-description">{item.description}</div>
              <small>Created: {new Date(item.createdAt).toLocaleString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
