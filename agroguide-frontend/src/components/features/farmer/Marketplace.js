// src/components/features/farmer/Marketplace.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, CheckCircle, AlertCircle, Package, Leaf } from 'lucide-react';
import { marketplaceService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderData, setOrderData] = useState({ quantity: 1 });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [filter, setFilter] = useState('all'); // all, seeds, pesticide
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await marketplaceService.getAllProducts();
      setProducts(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load products' });
    } finally {
      setLoading(false);
    }
  };

  const handleOrderProduct = async (product) => {
    try {
      if (!orderData.quantity || orderData.quantity <= 0) {
        setMessage({ type: 'error', text: 'Please enter valid quantity' });
        return;
      }

      await marketplaceService.createOrder({
        product: product.id,
        quantity: orderData.quantity
      });

      setMessage({ type: 'success', text: 'Order placed successfully!' });
      setSelectedProduct(null);
      setOrderData({ quantity: 1 });
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.detail || 'Failed to place order' });
    }
  };

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white rounded-lg transition"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Marketplace</h1>
              <p className="text-gray-600">Order seeds and pesticides for your farm</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'all' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => setFilter('seeds')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'seeds' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Leaf className="inline mr-2" size={16} />
            Seeds
          </button>
          <button
            onClick={() => setFilter('pesticide')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              filter === 'pesticide' ? 'bg-red-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Package className="inline mr-2" size={16} />
            Pesticides
          </button>
        </div>

        {/* Message Alert */}
        {message.text && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-lg flex items-center ${
              message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}
          >
            {message.type === 'success' ? <CheckCircle className="mr-2" /> : <AlertCircle className="mr-2" />}
            {message.text}
          </motion.div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* Product Image Placeholder */}
              <div className={`h-48 flex items-center justify-center ${
                product.category === 'seeds' 
                  ? 'bg-gradient-to-br from-green-400 to-emerald-500' 
                  : 'bg-gradient-to-br from-red-400 to-pink-500'
              }`}>
                {product.category === 'seeds' ? (
                  <Leaf size={64} className="text-white opacity-50" />
                ) : (
                  <Package size={64} className="text-white opacity-50" />
                )}
              </div>

              {/* Product Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.category === 'seeds' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {product.category === 'seeds' ? 'Seeds' : 'Pesticide'}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{product.description}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-purple-600 text-lg">₹{product.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Seller:</span>
                    <span>{product.seller?.username || 'N/A'}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProduct(product)}
                  className="w-full mt-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold flex items-center justify-center"
                >
                  <ShoppingCart size={18} className="mr-2" />
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">No products available in this category</p>
          </div>
        )}
      </div>

      {/* Order Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-8 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold mb-4">Place Order</h2>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2"><strong>Product:</strong> {selectedProduct.name}</p>
              <p className="text-sm text-gray-600 mb-2"><strong>Category:</strong> {selectedProduct.category}</p>
              <p className="text-sm text-gray-600 mb-4"><strong>Price per Unit:</strong> ₹{selectedProduct.price}</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={orderData.quantity}
                onChange={(e) => setOrderData({ quantity: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Enter quantity"
              />
              <p className="text-xs text-gray-500 mt-1">
                Total Price: ₹{(parseFloat(orderData.quantity) * parseFloat(selectedProduct.price) || 0).toFixed(2)}
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setSelectedProduct(null);
                  setOrderData({ quantity: 1 });
                }}
                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleOrderProduct(selectedProduct)}
                className="flex-1 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Confirm Order
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
