import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './AdminPage.css';

const AdminPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Authentication States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginPasscode, setLoginPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [verifying, setVerifying] = useState(false);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' | 'edit'
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Delete Dialog States
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef(null);

  // Initialize and check token
  useEffect(() => {
    const token = localStorage.getItem('admin_passcode');
    if (token) {
      setIsAuthenticated(true);
      fetchProducts();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Auth headers helper
  const getAuthHeaders = () => {
    const passcode = localStorage.getItem('admin_passcode') || '';
    return {
      Authorization: `Bearer ${passcode}`
    };
  };

  // Handle API unauthorized errors globally
  const handleAuthError = (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('admin_passcode');
      setIsAuthenticated(false);
      alert('Your session has expired or passcode is invalid. Please log in again.');
    }
  };

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/products');
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Could not fetch products. Please ensure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle Login passcode submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginPasscode) return;

    try {
      setVerifying(true);
      setLoginError('');
      const response = await axios.post('http://localhost:3000/products/verify-admin', {
        passcode: loginPasscode
      });

      if (response.data.success) {
        localStorage.setItem('admin_passcode', loginPasscode);
        setIsAuthenticated(true);
        setLoginPasscode('');
      }
    } catch (err) {
      console.error(err);
      setLoginError('Invalid passcode. Access denied.');
    } finally {
      setVerifying(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_passcode');
    setIsAuthenticated(false);
    setProducts([]);
  };

  // Compute Statistics
  const totalProducts = products.length;
  const uniqueCategories = [...new Set(products.map(p => p.category).filter(Boolean))];
  const totalCategories = uniqueCategories.length;
  const averagePrice = totalProducts > 0
    ? products.reduce((acc, p) => acc + Number(p.price), 0) / totalProducts
    : 0;

  // Open modal for Create
  const handleOpenCreate = () => {
    setModalMode('create');
    setSelectedProduct(null);
    setName('');
    setPrice('');
    setDescription('');
    setCategory('');
    setImage('');
    setIsModalOpen(true);
  };

  // Open modal for Edit
  const handleOpenEdit = (product) => {
    setModalMode('edit');
    setSelectedProduct(product);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setCategory(product.category);
    setImage(product.image);
    setIsModalOpen(true);
  };

  // Open Delete Confirmation
  const handleOpenDelete = (product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  // Handle image file upload to backend
  const handleImageUpload = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WEBP, etc.)');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      setUploading(true);
      const response = await axios.post('http://localhost:3000/products/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          ...getAuthHeaders()
        },
      });

      if (response.data.url) {
        setImage(response.data.url);
      } else {
        alert('Upload failed: ' + (response.data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      handleAuthError(err);
      alert('Error uploading image. Please check credentials or server connection.');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleImageUpload(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  };

  const handleRemovePreview = (e) => {
    e.stopPropagation();
    setImage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Form Submit (Add/Edit Product)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !category) {
      alert('Please fill in Name, Price, and Category.');
      return;
    }

    const productData = {
      name,
      price: parseFloat(price),
      description,
      category,
      image: image || '',
    };

    try {
      if (modalMode === 'create') {
        await axios.post('http://localhost:3000/products', productData, {
          headers: getAuthHeaders()
        });
      } else {
        await axios.put(`http://localhost:3000/products/${selectedProduct.id}`, productData, {
          headers: getAuthHeaders()
        });
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
      handleAuthError(err);
      alert('Failed to save product. Please try again.');
    }
  };

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;

    try {
      await axios.delete(`http://localhost:3000/products/${productToDelete.id}`, {
        headers: getAuthHeaders()
      });
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      handleAuthError(err);
      alert('Failed to delete product. Please try again.');
    }
  };

  // Unauthenticated Lock Screen View
  if (!isAuthenticated) {
    return (
      <div className="admin-page login-screen animate-fade">
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <div className="glass-panel login-card" style={{ maxWidth: '450px', width: '100%', textAlign: 'center' }}>
            <div className="login-icon" style={{ color: 'var(--color-accent)', marginBottom: '1.5rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto' }}>
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <h1 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>Shop Administration</h1>
            <p style={{ color: 'var(--color-secondary)', fontSize: '0.9rem', marginBottom: '2.5rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Oakora Furniture</p>
            
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group" style={{ textAlign: 'left' }}>
                <label htmlFor="passcode">Admin Access Passcode</label>
                <input
                  type="password"
                  id="passcode"
                  className="form-control"
                  placeholder="••••••••••••"
                  value={loginPasscode}
                  onChange={(e) => setLoginPasscode(e.target.value)}
                  style={{ textAlign: 'center', fontSize: '1.2rem', letterSpacing: '3px' }}
                  required
                />
              </div>

              {loginError && (
                <div style={{ color: '#e53e3e', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  {loginError}
                </div>
              )}

              <button type="submit" className="btn-solid" style={{ width: '100%', borderRadius: '8px' }} disabled={verifying}>
                {verifying ? 'Verifying...' : 'Access Dashboard'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Dashboard View
  return (
    <div className="admin-page animate-fade">
      <div className="container">
        {/* HEADER */}
        <header className="admin-header">
          <div>
            <h1>Shop Management</h1>
            <p className="admin-subtitle">Oakora Artisanal Dashboard</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button className="btn-outline" onClick={handleLogout} style={{ border: '1px solid var(--color-border)', color: 'var(--color-secondary)', padding: '1rem 2rem', borderRadius: '8px', fontSize: '0.85rem' }}>
              Log Out
            </button>
            <button className="btn-solid" onClick={handleOpenCreate} style={{ padding: '1rem 2rem', borderRadius: '8px' }}>
              + Add New Product
            </button>
          </div>
        </header>

        {/* STATISTICS */}
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Inventory Items</span>
            <span className="stat-value">{loading ? '...' : totalProducts}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Product Categories</span>
            <span className="stat-value">{loading ? '...' : totalCategories}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Avg. Catalog Value</span>
            <span className="stat-value">
              {loading ? '...' : `$${averagePrice.toFixed(2)}`}
            </span>
          </div>
        </section>

        {/* ERROR STATE */}
        {error && (
          <div style={{ backgroundColor: 'rgba(229, 62, 62, 0.1)', color: '#e53e3e', border: '1px solid rgba(229, 62, 62, 0.2)', padding: '1.5rem', borderRadius: '12px', marginBottom: '3rem', fontFamily: 'var(--font-body)' }}>
            <strong>Connection Error:</strong> {error}
            <button className="btn-outline" onClick={fetchProducts} style={{ display: 'block', marginTop: '1rem', padding: '0.5rem 1.5rem', fontSize: '0.8rem' }}>
              Retry Connection
            </button>
          </div>
        )}

        {/* DATA CONTAINER */}
        <section className="admin-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', margin: 0 }}>Product Catalog</h2>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-secondary)' }}>
              Showing {products.length} entries
            </span>
          </div>

          {loading ? (
            <div className="upload-loading">
              <div className="spinner"></div>
              <p>Loading Oakora pieces...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center" style={{ padding: '4rem 0', border: '1px dashed var(--color-border)', borderRadius: '12px' }}>
              <p style={{ color: 'var(--color-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>No products in catalog yet.</p>
              <button className="btn-outline" onClick={handleOpenCreate}>Create your first product</button>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Preview</th>
                    <th>Product details</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <img
                          src={product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=150&q=80'}
                          alt={product.name}
                          className="admin-prod-thumb"
                        />
                      </td>
                      <td>
                        <div className="prod-details-col">
                          <span className="prod-name">{product.name}</span>
                          <span className="prod-desc-short">{product.description || 'No description provided.'}</span>
                        </div>
                      </td>
                      <td>
                        <span className="prod-cat">{product.category}</span>
                      </td>
                      <td>
                        <span className="prod-price">${Number(product.price).toFixed(2)}</span>
                      </td>
                      <td>
                        <div className="action-buttons" style={{ justifyContent: 'flex-end' }}>
                          <button
                            className="btn-icon"
                            onClick={() => handleOpenEdit(product)}
                            title="Edit Piece"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                            </svg>
                          </button>
                          <button
                            className="btn-icon delete-btn"
                            onClick={() => handleOpenDelete(product)}
                            title="Delete Piece"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h18" />
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* CREATE / EDIT PRODUCT MODAL */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="admin-modal">
            <div className="modal-header">
              <h2>{modalMode === 'edit' ? 'Modify Piece' : 'Add New Piece'}</h2>
              <button className="btn-close" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {/* Product Name */}
                <div className="form-group">
                  <label htmlFor="name">Piece Name</label>
                  <input
                    type="text"
                    id="name"
                    className="form-control"
                    placeholder="e.g. Oakora Lounge Chair"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Price and Category */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="price">Price ($ USD)</label>
                    <input
                      type="number"
                      id="price"
                      step="0.01"
                      min="0"
                      className="form-control"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="category">Collection / Category</label>
                    <input
                      type="text"
                      id="category"
                      className="form-control"
                      placeholder="e.g. Chairs, Tables, Bedroom"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      list="categories-list"
                      required
                    />
                    <datalist id="categories-list">
                      {uniqueCategories.map(cat => (
                        <option key={cat} value={cat} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* Description */}
                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    className="form-control"
                    rows="4"
                    placeholder="Describe the materials, craftsmanship, dimensions, and styling..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* Product Image Selection & Upload */}
                <div className="form-group">
                  <label>Product Picture</label>
                  {uploading ? (
                    <div className="upload-loading" style={{ border: '1px dashed var(--color-border)', borderRadius: '8px' }}>
                      <div className="spinner"></div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)' }}>Uploading image to server...</p>
                    </div>
                  ) : image ? (
                    <div className="upload-preview-wrapper">
                      <img src={image} alt="Upload preview" className="upload-preview" />
                      <button
                        type="button"
                        className="btn-remove-preview"
                        onClick={handleRemovePreview}
                        title="Remove image"
                      >
                        &times;
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`upload-container ${dragActive ? 'drag-active' : ''}`}
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                      <div className="upload-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 10px' }}>
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                      </div>
                      <p className="upload-text">Drag & drop your product image here, or <strong>browse</strong></p>
                      <p className="upload-hint">Supports PNG, JPG, JPEG, WEBP files</p>
                    </div>
                  )}

                  {/* Manual URL Input Option */}
                  <div style={{ marginTop: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-secondary)' }}>Or paste an image URL:</span>
                    <input
                      type="url"
                      className="form-control"
                      style={{ marginTop: '0.4rem', padding: '0.6rem 1rem', fontSize: '0.85rem' }}
                      placeholder="https://example.com/image.jpg"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="form-actions">
                  <button type="button" className="btn-modal-cancel" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-modal-save">
                    {modalMode === 'edit' ? 'Apply Changes' : 'Save Piece'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="admin-modal confirm-modal">
            <h3 className="confirm-title">Remove Catalog Piece</h3>
            <p className="confirm-text">
              Are you sure you want to delete <strong>{productToDelete?.name}</strong>? This action will remove the piece permanently from the website catalog.
            </p>
            <div className="confirm-actions">
              <button className="btn-modal-cancel" onClick={() => setIsDeleteModalOpen(false)}>
                Cancel
              </button>
              <button className="btn-confirm-delete" onClick={handleDeleteConfirm}>
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
