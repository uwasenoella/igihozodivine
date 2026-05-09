import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertCircle, Package, ChevronRight } from 'lucide-react';

function Alerts() {
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [recentMovements, setRecentMovements] = useState([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const [lowStockRes, movementsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/low-stock-alerts'),
        axios.get('http://localhost:5000/api/stock-movements')
      ]);
      setLowStockProducts(lowStockRes.data);
      setRecentMovements(movementsRes.data.slice(0, 10));
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  const getAlertLevel = (quantity) => {
    if (quantity === 0) return { color: 'red', text: 'Critical - Out of Stock' };
    if (quantity < 5) return { color: 'orange', text: 'Very Low Stock' };
    return { color: 'yellow', text: 'Low Stock' };
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Stock Alerts</h1>
      
      {/* Low Stock Products */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-red-600 to-orange-600 px-6 py-4">
          <h2 className="text-white font-semibold text-lg flex items-center">
            <AlertCircle className="w-5 h-5 mr-2" />
            Low Stock Products ({lowStockProducts.length})
          </h2>
        </div>
        <div className="divide-y">
          {lowStockProducts.map((product) => {
            const alert = getAlertLevel(product.quantity);
            return (
              <div key={product.id} className="p-6 hover:bg-gray-50 transition-all">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{product.product_name}</h3>
                    <p className="text-gray-600">Category: {product.category}</p>
                    <div className="mt-2">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                        ${alert.color === 'red' ? 'bg-red-100 text-red-800' : 
                          alert.color === 'orange' ? 'bg-orange-100 text-orange-800' : 
                          'bg-yellow-100 text-yellow-800'}`}>
                        {alert.text}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-red-600">{product.quantity}</p>
                    <p className="text-sm text-gray-500">units remaining</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Buying Price</p>
                    <p className="font-semibold">${product.buyingprice}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Selling Price</p>
                    <p className="font-semibold">${product.sellingprice}</p>
                  </div>
                </div>
              </div>
            );
          })}
          {lowStockProducts.length === 0 && (
            <div className="p-12 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-green-500" />
              <h3 className="text-xl font-semibold text-gray-700">No Low Stock Items</h3>
              <p className="text-gray-500 mt-2">All products have sufficient stock levels</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Recent Stock Movements */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
          <h2 className="text-white font-semibold text-lg flex items-center">
            <ChevronRight className="w-5 h-5 mr-2" />
            Recent Stock Movements
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Product</th>
                <th className="px-6 py-3 text-left text-gray-600">Type</th>
                <th className="px-6 py-3 text-left text-gray-600">Quantity</th>
                <th className="px-6 py-3 text-left text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentMovements.map((movement) => (
                <tr key={movement.id} className="border-t">
                  <td className="px-6 py-3">{movement.product_name}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      movement.movement_type === 'IN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {movement.movement_type}
                    </span>
                  </td>
                  <td className="px-6 py-3">{movement.quantity}</td>
                  <td className="px-6 py-3">{new Date(movement.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Alerts;