import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, AlertCircle, TrendingUp, DollarSign, ShoppingCart, Truck } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Home() {
  const [stats, setStats] = useState({ totalProducts: 0, lowStockItems: 0, todaySales: 0, totalStockValue: 0 });
  const [recentSales, setRecentSales] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, salesRes, lowStockRes] = await Promise.all([
        axios.get('http://localhost:5000/api/stats'),
        axios.get('http://localhost:5000/api/sales'),
        axios.get('http://localhost:5000/api/low-stock-alerts')
      ]);
      setStats(statsRes.data);
      setRecentSales(salesRes.data.slice(0, 5));
      setLowStock(lowStockRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const statCards = [
    { title: 'Total Products', value: stats.totalProducts, icon: Package, color: 'bg-blue-500' },
    { title: 'Low Stock Items', value: stats.lowStockItems, icon: AlertCircle, color: 'bg-red-500' },
    { title: "Today's Sales", value: `$${stats.todaySales}`, icon: TrendingUp, color: 'bg-green-500' },
    { title: 'Stock Value', value: `$${stats.totalStockValue}`, icon: DollarSign, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Low Stock Alert */}
      {lowStock.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="w-6 h-6 text-red-500 mr-2" />
            <h3 className="text-red-800 font-semibold">Low Stock Alert!</h3>
          </div>
          <div className="mt-2">
            {lowStock.map(product => (
              <p key={product.id} className="text-red-700">
                {product.product_name}: Only {product.quantity} units left
              </p>
            ))}
          </div>
        </div>
      )}
      
      {/* Recent Sales Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
          <h2 className="text-white font-semibold text-lg flex items-center">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Recent Sales
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr><th className="px-6 py-3 text-left text-gray-600">Product</th>
                <th className="px-6 py-3 text-left text-gray-600">Quantity</th>
                <th className="px-6 py-3 text-left text-gray-600">Total Amount</th>
                <th className="px-6 py-3 text-left text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentSales.map((sale, index) => (
                <tr key={index} className="border-t">
                  <td className="px-6 py-3">{sale.product_name}</td>
                  <td className="px-6 py-3">{sale.quantity}</td>
                  <td className="px-6 py-3">${sale.total_amount}</td>
                  <td className="px-6 py-3">{new Date(sale.date).toLocaleDateString()}</td>
                </tr>
              ))}
              {recentSales.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-gray-500">No sales recorded yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Home;