import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Wallet, Users, Clock, Plus, Pencil, Trash2, X, Image as ImageIcon, Star } from 'lucide-react';
import api from '../lib/api';
import { toast } from 'react-toastify';
import { Button } from '../components/ui/Button';
import { fallbackImage } from '../data/products';

const statusColors = {
  placed: 'bg-blue-100 text-blue-700',
  processing: 'bg-yellow-100 text-yellow-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
};

const orderStatuses = ['placed', 'processing', 'shipped', 'delivered'];

const categories = ['fashion-apparel', 'accessories', 'jewelry', 'bags', 'digital-products', 'bundles'];
const sizesOptions = ['XS', 'S', 'M', 'L', 'XL'];

const categoryLabels = {
  'fashion-apparel': 'Fashion Apparel',
  accessories: 'Accessories',
  jewelry: 'Jewelry',
  bags: 'Bags',
  'digital-products': 'Digital Products',
  bundles: 'Bundles',
};

const inputClass =
  'w-full bg-zg-bg border border-zg-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-zg-gold';
const labelClass = 'block text-[10px] font-bold uppercase tracking-widest text-zg-text-muted mb-1.5';

const ProductFormModal = ({ initial, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    name: initial?.name || '',
    description: initial?.description || '',
    price: initial?.price ?? '',
    category: initial?.category || 'fashion-apparel',
    type: initial?.type || 'physical',
    stock: initial?.stock ?? 0,
    badge: initial?.badge || '',
    colorsText: (initial?.colors || []).join(', '),
    sizes: initial?.sizes || [],
    images: initial?.images?.length ? [...initial.images] : [''],
  });

  const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const setImage = (idx, value) =>
    setForm((prev) => {
      const images = [...prev.images];
      images[idx] = value;
      return { ...prev, images };
    });

  const addImage = () => setForm((prev) => ({ ...prev, images: [...prev.images, ''] }));
  const removeImage = (idx) =>
    setForm((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));

  const toggleSize = (size) =>
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim() || form.price === '' || form.price < 0) {
      return toast.error('Name, description and a valid price are required');
    }

    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category,
      type: form.type,
      stock: Number(form.stock) || 0,
      badge: form.badge.trim() || undefined,
      images: form.images.map((u) => u.trim()).filter(Boolean),
    };

    const colorsArr = form.colorsText.split(',').map((c) => c.trim()).filter(Boolean);
    if (colorsArr.length) payload.colors = colorsArr;
    if (form.sizes.length) payload.sizes = form.sizes;

    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-start justify-center overflow-y-auto py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl border border-zg-border/40"
      >
        <div className="flex items-center justify-between px-8 py-6 border-b border-zg-border">
          <h3 className="text-2xl font-hero text-zg-text-main">{initial ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose} className="text-zg-text-muted hover:text-zg-gold transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className={labelClass}>Name</label>
              <input className={inputClass} value={form.name} onChange={set('name')} placeholder="Product name" required />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>
              <textarea
                className={`${inputClass} min-h-[90px]`}
                value={form.description}
                onChange={set('description')}
                placeholder="Product description"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Price (Rs.)</label>
              <input type="number" min="0" className={inputClass} value={form.price} onChange={set('price')} placeholder="e.g. 2500" required />
            </div>

            <div>
              <label className={labelClass}>Stock</label>
              <input type="number" min="0" className={inputClass} value={form.stock} onChange={set('stock')} />
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <select className={inputClass} value={form.category} onChange={set('category')}>
                {categories.map((c) => (
                  <option key={c} value={c}>{categoryLabels[c]}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Type</label>
              <select className={inputClass} value={form.type} onChange={set('type')}>
                <option value="physical">Physical</option>
                <option value="digital">Digital</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Badge (optional)</label>
              <input className={inputClass} value={form.badge} onChange={set('badge')} placeholder="e.g. NEW, BEST SELLER, SAVE 15%" />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Colors (comma separated, optional)</label>
              <input className={inputClass} value={form.colorsText} onChange={set('colorsText')} placeholder="e.g. #E8D5C4, #1A1A1A" />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Sizes (optional)</label>
              <div className="flex space-x-2">
                {sizesOptions.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`w-11 h-11 rounded-lg border text-sm font-medium transition-all ${
                      form.sizes.includes(size)
                        ? 'bg-zg-dark text-white border-zg-dark'
                        : 'border-zg-border text-zg-text-secondary hover:border-zg-gold'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Images (URLs)</label>
              <div className="space-y-2">
                {form.images.map((url, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-zg-bg border border-zg-border flex-shrink-0">
                      {url ? (
                        <img src={url} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = fallbackImage; }} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-zg-text-muted">
                          <ImageIcon className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <input className={inputClass} value={url} onChange={(e) => setImage(idx, e.target.value)} placeholder="https://..." />
                    {form.images.length > 1 && (
                      <button type="button" onClick={() => removeImage(idx)} className="text-zg-text-muted hover:text-red-500 transition-colors flex-shrink-0">
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" onClick={addImage} className="text-xs font-bold uppercase tracking-widest text-zg-gold hover:underline">
                  + Add image
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-8">
            <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit">{initial ? 'Save Changes' : 'Create Product'}</Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export const Admin = () => {
  const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdmin = storedUser?.role === 'admin';

  const [stats, setStats] = useState({ totalOrdersToday: 0, totalRevenue: 0, totalCustomers: 0, pendingOrders: 0 });
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [confirmDeleteReviewId, setConfirmDeleteReviewId] = useState(null);

  useEffect(() => {
    if (!isAdmin) return;

    const fetchAll = async () => {
      try {
        const [statsRes, ordersRes, customersRes, productsRes, reviewsRes] = await Promise.all([
          api.get('/admin/dashboard'),
          api.get('/admin/orders'),
          api.get('/admin/customers'),
          api.get('/products'),
          api.get('/reviews/all'),
        ]);
        setStats(statsRes.data);
        setOrders(ordersRes.data);
        setCustomers(customersRes.data);
        setProducts(productsRes.data);
        setReviews(reviewsRes.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load admin data');
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [isAdmin]);

  const handleStatusChange = async (orderId, status) => {
    try {
      const { data } = await api.put(`/orders/${orderId}/status`, { status });
      setOrders((prev) => prev.map((o) => (o._id === orderId ? data : o)));
      toast.success(`Order status updated to ${status}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  const openCreateProduct = () => {
    setEditingProduct(null);
    setConfirmDeleteId(null);
    setShowProductForm(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setConfirmDeleteId(null);
    setShowProductForm(true);
  };

  const handleProductSubmit = async (payload) => {
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product created');
      }
      setShowProductForm(false);
      setEditingProduct(null);
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await api.delete(`/products/${productId}`);
      setProducts((prev) => prev.filter((p) => p._id !== productId));
      setConfirmDeleteId(null);
      toast.success('Product deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete product');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await api.delete(`/reviews/${reviewId}`);
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
      setConfirmDeleteReviewId(null);
      toast.success('Review deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete review');
    }
  };

  if (!isAdmin) return <Navigate to="/" replace />;

  const statCards = [
    { label: 'Total Orders', value: orders.length, icon: Package },
    { label: 'Total Revenue', value: `Rs. ${stats.totalRevenue.toLocaleString()}`, icon: Wallet },
    { label: 'Total Customers', value: stats.totalCustomers, icon: Users },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: Clock },
  ];

  const tabs = [
    { key: 'orders', label: 'Orders' },
    { key: 'customers', label: 'Customers' },
    { key: 'products', label: 'Products' },
    { key: 'reviews', label: 'Reviews' },
  ];

  return (
    <div className="pt-24 pb-20 bg-zg-bg min-h-screen">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-hero text-zg-text-main mb-2 text-center">Admin Dashboard</h1>
        <p className="text-center text-zg-text-muted text-sm mb-12">Manage orders, customers and products</p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map((card) => (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              key={card.label}
              className="bg-white rounded-2xl p-6 shadow-sm border border-zg-border/40"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-zg-accent rounded-full flex items-center justify-center text-zg-gold">
                  <card.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zg-text-muted font-bold">{card.label}</p>
                  <p className="text-2xl font-bold text-zg-text-main">{card.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 border-b border-zg-border mb-10 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-xs font-bold uppercase tracking-widest border-b-2 -mb-px whitespace-nowrap transition-colors ${
                activeTab === tab.key ? 'border-zg-gold text-zg-gold' : 'border-transparent text-zg-text-muted hover:text-zg-text-main'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="animate-spin h-10 w-10 border-t-2 border-zg-gold rounded-full"></div>
          </div>
        ) : (
          <>
            {activeTab === 'orders' && (
              <section>
                <div className="bg-white rounded-2xl shadow-sm border border-zg-border/40 overflow-x-auto">
                  <table className="w-full text-sm min-w-[760px]">
                    <thead>
                      <tr className="border-b border-zg-border text-left text-[10px] uppercase tracking-widest text-zg-text-muted">
                        <th className="px-6 py-4 font-bold">Customer</th>
                        <th className="px-6 py-4 font-bold">Order #</th>
                        <th className="px-6 py-4 font-bold">Items</th>
                        <th className="px-6 py-4 font-bold">Total</th>
                        <th className="px-6 py-4 font-bold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-10 text-center text-zg-text-muted font-light italic">No orders yet</td>
                        </tr>
                      ) : (
                        orders.map((order) => (
                          <tr key={order._id} className="border-b border-zg-border/30 last:border-0">
                            <td className="px-6 py-4">
                              <p className="font-semibold text-zg-text-main">{order.user?.name || 'Unknown'}</p>
                              <p className="text-xs text-zg-text-muted">{order.user?.email}</p>
                            </td>
                            <td className="px-6 py-4 text-zg-text-secondary">{order.orderNumber}</td>
                            <td className="px-6 py-4 text-zg-text-secondary">
                              <div className="max-w-[220px]">
                                {order.items?.map((item, idx) => (
                                  <p key={idx} className="truncate">{item.name || 'Product'} x{item.quantity}</p>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 font-bold text-zg-gold">Rs. {order.finalAmount?.toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-2">
                                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>
                                  {order.status}
                                </span>
                                <select
                                  value={order.status}
                                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                  className="border border-zg-border rounded-lg px-2 py-1.5 text-xs bg-white focus:outline-none focus:border-zg-gold"
                                >
                                  {orderStatuses.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                  ))}
                                </select>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeTab === 'customers' && (
              <section>
                <div className="bg-white rounded-2xl shadow-sm border border-zg-border/40 overflow-x-auto">
                  <table className="w-full text-sm min-w-[560px]">
                    <thead>
                      <tr className="border-b border-zg-border text-left text-[10px] uppercase tracking-widest text-zg-text-muted">
                        <th className="px-6 py-4 font-bold">Name</th>
                        <th className="px-6 py-4 font-bold">Email</th>
                        <th className="px-6 py-4 font-bold">Signed Up</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.length === 0 ? (
                        <tr>
                          <td colSpan="3" className="px-6 py-10 text-center text-zg-text-muted font-light italic">No customers yet</td>
                        </tr>
                      ) : (
                        customers.map((customer) => (
                          <tr key={customer._id} className="border-b border-zg-border/30 last:border-0">
                            <td className="px-6 py-4 font-semibold text-zg-text-main">{customer.name}</td>
                            <td className="px-6 py-4 text-zg-text-secondary">{customer.email}</td>
                            <td className="px-6 py-4 text-zg-text-secondary">
                              {new Date(customer.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeTab === 'products' && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-hero text-zg-text-main">Products</h3>
                  <Button onClick={openCreateProduct}>
                    <Plus className="w-4 h-4 mr-2" /> Add New Product
                  </Button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-zg-border/40 overflow-x-auto">
                  <table className="w-full text-sm min-w-[760px]">
                    <thead>
                      <tr className="border-b border-zg-border text-left text-[10px] uppercase tracking-widest text-zg-text-muted">
                        <th className="px-6 py-4 font-bold">Product</th>
                        <th className="px-6 py-4 font-bold">Category</th>
                        <th className="px-6 py-4 font-bold">Price</th>
                        <th className="px-6 py-4 font-bold">Stock</th>
                        <th className="px-6 py-4 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-10 text-center text-zg-text-muted font-light italic">No products yet</td>
                        </tr>
                      ) : (
                        products.map((product) => (
                          <tr key={product._id} className="border-b border-zg-border/30 last:border-0">
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="w-14 h-[60px] rounded-lg overflow-hidden bg-zg-bg border border-zg-border flex-shrink-0">
                                  <img
                                    src={product.images?.[0] || fallbackImage}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
                                  />
                                </div>
                                <div>
                                  <p className="font-semibold text-zg-text-main">{product.name}</p>
                                  <p className="text-[10px] uppercase tracking-widest text-zg-text-muted">{product.type}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-zg-text-secondary">{categoryLabels[product.category] || product.category}</td>
                            <td className="px-6 py-4 font-bold text-zg-gold">Rs. {product.price?.toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                                product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-end space-x-2">
                                <button
                                  onClick={() => openEditProduct(product)}
                                  className="w-9 h-9 rounded-lg border border-zg-border flex items-center justify-center text-zg-text-secondary hover:text-zg-gold hover:border-zg-gold transition-colors"
                                  title="Edit"
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirmDeleteId === product._id) {
                                      handleDeleteProduct(product._id);
                                    } else {
                                      setConfirmDeleteId(product._id);
                                      setTimeout(() => setConfirmDeleteId((cur) => (cur === product._id ? null : cur)), 3000);
                                    }
                                  }}
                                  className={`w-9 h-9 rounded-lg border flex items-center justify-center text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                    confirmDeleteId === product._id
                                      ? 'bg-red-500 text-white border-red-500'
                                      : 'border-zg-border text-zg-text-secondary hover:text-red-500 hover:border-red-300'
                                  }`}
                                  title="Delete"
                                >
                                  {confirmDeleteId === product._id ? <span>Sure?</span> : <Trash2 className="w-4 h-4" />}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeTab === 'reviews' && (
              <section>
                <h3 className="text-2xl font-hero text-zg-text-main mb-6">Reviews</h3>

                <div className="bg-white rounded-2xl shadow-sm border border-zg-border/40 overflow-x-auto">
                  <table className="w-full text-sm min-w-[760px]">
                    <thead>
                      <tr className="border-b border-zg-border text-left text-[10px] uppercase tracking-widest text-zg-text-muted">
                        <th className="px-6 py-4 font-bold">Customer</th>
                        <th className="px-6 py-4 font-bold">Product</th>
                        <th className="px-6 py-4 font-bold">Rating</th>
                        <th className="px-6 py-4 font-bold">Comment</th>
                        <th className="px-6 py-4 font-bold">Date</th>
                        <th className="px-6 py-4 font-bold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reviews.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-6 py-10 text-center text-zg-text-muted font-light italic">No reviews yet</td>
                        </tr>
                      ) : (
                        reviews.map((review) => (
                          <tr key={review._id} className="border-b border-zg-border/30 last:border-0">
                            <td className="px-6 py-4 font-semibold text-zg-text-main">{review.user?.name || 'Anonymous'}</td>
                            <td className="px-6 py-4 text-zg-text-secondary">{review.product?.name || 'Deleted product'}</td>
                            <td className="px-6 py-4">
                              <div className="flex text-yellow-500">
                                {[1, 2, 3, 4, 5].map((i) => (
                                  <Star key={i} className={`w-3.5 h-3.5 ${i <= review.rating ? 'fill-current' : ''}`} />
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-zg-text-secondary">
                              <p className="max-w-[280px] line-clamp-2">{review.comment}</p>
                            </td>
                            <td className="px-6 py-4 text-zg-text-secondary whitespace-nowrap">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-end">
                                <button
                                  onClick={() => {
                                    if (confirmDeleteReviewId === review._id) {
                                      handleDeleteReview(review._id);
                                    } else {
                                      setConfirmDeleteReviewId(review._id);
                                      setTimeout(() => setConfirmDeleteReviewId((cur) => (cur === review._id ? null : cur)), 3000);
                                    }
                                  }}
                                  className={`w-9 h-9 rounded-lg border flex items-center justify-center text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                    confirmDeleteReviewId === review._id
                                      ? 'bg-red-500 text-white border-red-500'
                                      : 'border-zg-border text-zg-text-secondary hover:text-red-500 hover:border-red-300'
                                  }`}
                                  title="Delete"
                                >
                                  {confirmDeleteReviewId === review._id ? <span>Sure?</span> : <Trash2 className="w-4 h-4" />}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {showProductForm && (
        <ProductFormModal
          initial={editingProduct}
          onClose={() => { setShowProductForm(false); setEditingProduct(null); }}
          onSubmit={handleProductSubmit}
        />
      )}
    </div>
  );
};
