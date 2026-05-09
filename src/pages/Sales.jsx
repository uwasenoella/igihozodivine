import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, DollarSign, Package } from 'lucide-react';

function Sales() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    product_id: '',
    quantity: '',
    sellingprice: ''
  });
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchSales();
    fetchProducts();
  }, []);

  const fetchSales = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/sales');
      setSales(response.data);
    } catch (error) {
      console.error('Error fetching sales:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleProductSelect = (productId) => {
    const product = products.find(p => p.id === parseInt(productId));
    setSelectedProduct(product);
    setFormData({
      ...formData,
      product_id: productId,
      sellingprice: product?.sellingprice || ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/sales', formData);
      fetchSales();
      fetchProducts(); // Refresh products to update quantities
      setShowModal(false);
      setFormData({ product_id: '', quantity: '', sellingprice: '' });
      setSelectedProduct(null);
    } catch (error) {
      alert(error.response?.data?.error || 'Error recording sale');
    }
  };

  const totalSales = sales.reduce((sum, sale) => sum + sale.total_amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Sales</h1>
        <div className="flex space-x-4">
          <div className="bg-green-100 px-4 py-2 rounded-lg">
            <p className="text-sm text-green-600">Total Sales</p>
            <p className="text-xl font-bold text-green-700">${totalSales}</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all flex items-center space-x-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>New Sale</span>
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Product</th>
                <th className="px-6 py-3 text-left text-gray-600">Quantity</th>
                <th className="px-6 py-3 text-left text-gray-600">Unit Price</th>
                <th className="px-6 py-3 text-left text-gray-600">Total Amount</th>
                <th className="px-6 py-3 text-left text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium">{sale.product_name}</td>
                  <td className="px-6 py-3">{sale.quantity}</td>
                  <td className="px-6 py-3">${sale.sellingprice}</td>
                  <td className="px-6 py-3 font-semibold text-green-600">${sale.total_amount}</td>
                  <td className="px-6 py-3">{new Date(sale.date).toLocaleString()}</td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-500">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    No sales recorded yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
              <h2 className="text-white text-xl font-semibold">Record New Sale</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Product</label>
                <select
                  value={formData.product_id}
                  onChange={(e) => handleProductSelect(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Product</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.product_name} (Stock: {product.quantity}) - ${product.sellingprice}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  min="1"
                  max={selectedProduct?.quantity || 0}
                />
                {selectedProduct && (
                  <p className="text-sm text-gray-500 mt-1">Available stock: {selectedProduct.quantity}</p>
                )}
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Selling Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.sellingprice}
                  onChange={(e) => setFormData({...formData, sellingprice: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              {formData.quantity && formData.sellingprice && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    Total Amount: ${(formData.quantity * formData.sellingprice).toFixed(2)}
                  </p>
                </div>
              )}
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg hover:opacity-90 transition-all"
                >
                  Record Sale
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sales;