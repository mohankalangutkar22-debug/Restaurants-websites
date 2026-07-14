import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Reservations } from './components/Reservations';
import { Gallery } from './components/Gallery';
import { Events } from './components/Events';
import { Attractions } from './components/Attractions';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { Blog } from './components/Blog';
import { LocationMap } from './components/LocationMap';
import { Careers } from './components/Careers';
import { GiftCards } from './components/GiftCards';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import type { MenuItem, CartItem, User, Booking } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'site' | 'customer' | 'admin'>('site');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Cart states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Load user session if saved
  useEffect(() => {
    const savedUser = localStorage.getItem('session_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (role: 'ADMIN' | 'CUSTOMER' | null) => {
    if (role === null) {
      localStorage.removeItem('session_user');
      setCurrentUser(null);
      setActiveTab('site');
    } else if (role === 'CUSTOMER') {
      const mockCustomer: User = {
        id: 'USR-2918',
        name: 'Mohan Kumar',
        email: 'mohan@gmail.com',
        phone: '9876543210',
        role: 'CUSTOMER',
        points: 350,
        tier: 'SILVER',
      };
      localStorage.setItem('session_user', JSON.stringify(mockCustomer));
      setCurrentUser(mockCustomer);
      setActiveTab('customer');
    } else {
      const mockAdmin: User = {
        id: 'ADM-9988',
        name: 'Chef Rohan (Staff)',
        email: 'rohan.chef@canopydeck.com',
        role: 'ADMIN',
        points: 0,
        tier: 'PLATINUM',
      };
      localStorage.setItem('session_user', JSON.stringify(mockAdmin));
      setCurrentUser(mockAdmin);
      setActiveTab('admin');
    }
  };

  const handleAddToCart = (dish: MenuItem) => {
    setCartItems((prev) => {
      const match = prev.find((item) => item.menuItem.id === dish.id);
      if (match) {
        return prev.map((item) =>
          item.menuItem.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { menuItem: dish, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.menuItem.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.menuItem.id !== id));
  };

  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (orderId: string, pointsEarned: number) => {
    // Save order in history
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      total: subtotal + 30, // items + packaging fee
      itemsCount: cartItems.reduce((acc, i) => acc + i.quantity, 0),
      status: 'Paid & Delivered',
    };
    allOrders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(allOrders));

    // Update loyalty points
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        points: currentUser.points + pointsEarned,
        tier: currentUser.points + pointsEarned >= 1500 ? 'GOLD' as const : currentUser.tier,
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('session_user', JSON.stringify(updatedUser));
    }

    setCartItems([]);
  };

  const handleBookingCreated = (_booking: Booking) => {
    // If logged in, award points for booking tables
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        points: currentUser.points + 50, // 50 bonus points for booking table
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('session_user', JSON.stringify(updatedUser));
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0) + (cartItems.length > 0 ? 30 : 0);

  return (
    <div className="min-h-screen bg-cream-light dark:bg-charcoal-dark text-charcoal dark:text-cream select-none transition-colors duration-300">
      
      {/* Header Navigation */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={currentUser}
        onLogin={handleLogin}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Pages Switch */}
      {activeTab === 'customer' && currentUser ? (
        <CustomerDashboard
          currentUser={currentUser}
          onBackToSite={() => setActiveTab('site')}
        />
      ) : activeTab === 'admin' ? (
        <AdminDashboard
          onBackToSite={() => setActiveTab('site')}
        />
      ) : (
        <>
          {/* Main Website Sections */}
          <Hero />
          <About />
          <Menu onAddToCart={handleAddToCart} />
          <Reservations onBookingCreated={handleBookingCreated} currentUser={currentUser} />
          <Gallery />
          <Events />
          <Attractions />
          <Reviews />
          <FAQ />
          <Blog />
          <LocationMap />
          <Careers />
          <GiftCards />
          <Footer />
        </>
      )}

      {/* Cart & Checkout Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={handleOpenCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        totalAmount={totalAmount}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Floating Smart AI Agent */}
      {activeTab === 'site' && <Chatbot />}
    </div>
  );
}

export default App;
