import React, { useState } from 'react';
import Auth from './components/Auth';
import Home from './pages/Home';
import Products from './pages/Products';
import StockMovements from './pages/StockMovements';
import Sales from './pages/Sales';
import Alerts from './pages/Alerts';
import { Package, ShoppingCart, Truck, AlertCircle, LayoutDashboard } from 'lucide-react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  if (!isAuthenticated) {
    return <Auth onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />;
      case 'products': return <Products />;
      case 'movements': return <StockMovements />;
      case 'sales': return <Sales />;
      case 'alerts': return <Alerts />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between flex-wrap py-3">
            <div className="flex items-center space-x-2">
              <Package className="w-8 h-8" />
              <h1 className="text-xl font-bold">CR.ARICENT Mini Store</h1>
            </div>
            
            <div className="flex space-x-2 mt-2 sm:mt-0">
              <button
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  currentPage === 'home' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
              <button
                onClick={() => setCurrentPage('products')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  currentPage === 'products' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'
                }`}
              >
                <Package className="w-4 h-4" />
                <span className="hidden sm:inline">Products</span>
              </button>
              <button
                onClick={() => setCurrentPage('movements')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  currentPage === 'movements' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span className="hidden sm:inline">Stock</span>
              </button>
              <button
                onClick={() => setCurrentPage('sales')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  currentPage === 'sales' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Sales</span>
              </button>
              <button
                onClick={() => setCurrentPage('alerts')}
                className={`px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  currentPage === 'alerts' ? 'bg-white text-blue-600' : 'hover:bg-blue-700'
                }`}
              >
                <AlertCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Alerts</span>
              </button>
            </div>
            
            <button
              onClick={() => setIsAuthenticated(false)}
              className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;