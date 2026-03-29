import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Clock, 
  Star, 
  ShieldCheck, 
  Zap, 
  Heart, 
  ChefHat, 
  Instagram, 
  Twitter, 
  Facebook, 
  Mail, 
  Phone,
  ShoppingBag
} from 'lucide-react';
import Navbar from './components/Navbar';
import FoodCard from './components/FoodCard';
import CategoryFilter from './components/CategoryFilter';
import CartSidebar from './components/CartSidebar';
import ProductModal from './components/ProductModal';
import { FOOD_ITEMS, CATEGORIES, REVIEWS } from './constants';
import { FoodItem, CartItem } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return FOOD_ITEMS;
    return FOOD_ITEMS.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const addToCart = (item: FoodItem, quantity: number = 1, extras: string[] = []) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...item, quantity, extras }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-brand-red selection:text-white">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
      />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-red/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-orange/10 blur-[100px] rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 text-center lg:text-left space-y-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-brand-orange text-xs font-bold uppercase tracking-widest"
                >
                  <Zap size={14} fill="currentColor" />
                  Fastest Delivery in 30 Minutes
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl md:text-7xl font-display font-extrabold leading-[1.1] tracking-tight"
                >
                  Savor the <span className="text-gradient">Flavor</span> of Premium Dining.
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                >
                  Experience the ultimate fusion of taste and speed. From artisanal pizzas to gourmet burgers, we bring the city's finest flavors straight to your doorstep.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
                >
                  <button className="btn-primary flex items-center gap-3 group">
                    Order Now
                    <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <button className="btn-secondary flex items-center gap-3">
                    View Menu
                  </button>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-8 justify-center lg:justify-start pt-4"
                >
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-dark-bg overflow-hidden bg-dark-surface">
                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-dark-bg bg-brand-orange flex items-center justify-center text-[10px] font-bold">
                      +2k
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1 text-brand-yellow">
                      {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-xs text-gray-500 font-medium">Over 2,400+ Happy Customers</p>
                  </div>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex-1 relative"
              >
                <div className="relative z-10 w-full max-w-[500px] mx-auto">
                  <div className="absolute inset-0 bg-brand-red/20 blur-[100px] rounded-full animate-pulse" />
                  <img 
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000" 
                    alt="Delicious Pizza"
                    className="w-full h-auto rounded-[40px] shadow-2xl shadow-black/50 border border-white/10 relative z-10"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Stats */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl shadow-xl z-20 border-brand-orange/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-orange/20 rounded-xl flex items-center justify-center text-brand-orange">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Delivery</p>
                        <p className="text-sm font-bold">30 Minutes</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                    className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl shadow-xl z-20 border-brand-red/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-red/20 rounded-xl flex items-center justify-center text-brand-red">
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Quality</p>
                        <p className="text-sm font-bold">100% Fresh</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-20 bg-dark-surface/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-display font-bold">Browse by <span className="text-brand-red">Category</span></h2>
                <p className="text-gray-500 max-w-md">Find exactly what you're craving from our diverse selection of world-class cuisines.</p>
              </div>
              <CategoryFilter 
                categories={CATEGORIES} 
                selectedId={selectedCategory} 
                onSelect={setSelectedCategory} 
              />
            </div>

            <div id="menu" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <FoodCard 
                    key={item.id} 
                    item={item} 
                    onAdd={(item: FoodItem) => addToCart(item)}
                    onSelect={(item: FoodItem) => setSelectedItem(item)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center space-y-4 group">
                <div className="w-20 h-20 bg-brand-red/10 rounded-3xl flex items-center justify-center text-brand-red mx-auto group-hover:bg-brand-red group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                  <Zap size={32} />
                </div>
                <h3 className="text-xl font-bold">Fast Delivery</h3>
                <p className="text-gray-500 text-sm">Our fleet of riders ensures your food arrives hot and fresh within 30 minutes.</p>
              </div>
              <div className="text-center space-y-4 group">
                <div className="w-20 h-20 bg-brand-orange/10 rounded-3xl flex items-center justify-center text-brand-orange mx-auto group-hover:bg-brand-orange group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                  <ChefHat size={32} />
                </div>
                <h3 className="text-xl font-bold">Master Chefs</h3>
                <p className="text-gray-500 text-sm">Every dish is prepared by world-class chefs using premium, locally sourced ingredients.</p>
              </div>
              <div className="text-center space-y-4 group">
                <div className="w-20 h-20 bg-brand-yellow/10 rounded-3xl flex items-center justify-center text-brand-yellow mx-auto group-hover:bg-brand-yellow group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                  <Heart size={32} />
                </div>
                <h3 className="text-xl font-bold">Loyalty Rewards</h3>
                <p className="text-gray-500 text-sm">Earn points with every order and unlock exclusive discounts and free meals.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Special Offer Section */}
        <section id="offers" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-linear-to-r from-brand-red to-brand-orange rounded-[40px] p-8 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[100%] bg-white blur-[80px] rounded-full" />
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                <div className="flex-1 space-y-6 text-center md:text-left">
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">Limited Time Offer</span>
                  <h2 className="text-4xl md:text-6xl font-display font-extrabold leading-tight">Get 50% OFF on your first order!</h2>
                  <p className="text-white/80 text-lg max-w-md mx-auto md:mx-0">Use code <span className="font-bold text-white uppercase bg-black/20 px-3 py-1 rounded-lg">WELCOME50</span> at checkout. Valid for new users only.</p>
                  <button className="bg-white text-brand-red font-bold py-4 px-10 rounded-full hover:bg-dark-bg hover:text-white transition-all duration-300 shadow-xl">
                    Claim Offer Now
                  </button>
                </div>
                <div className="flex-1">
                  <motion.img 
                    animate={{ rotate: [0, 5, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800" 
                    alt="Special Offer" 
                    className="w-full h-auto rounded-3xl shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-24 bg-dark-surface/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-bold">What Our <span className="text-brand-orange">Foodies</span> Say</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Don't just take our word for it. Join thousands of satisfied customers who enjoy our premium delivery service every day.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((review) => (
                <div key={review.id} className="glass-card p-8 rounded-3xl space-y-6 border-white/5">
                  <div className="flex items-center gap-1 text-brand-yellow">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-300 italic leading-relaxed">"{review.comment}"</p>
                  <div className="flex items-center gap-4">
                    <img src={review.avatar} alt={review.user} className="w-12 h-12 rounded-full border-2 border-brand-orange/30" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-sm">{review.user}</p>
                      <p className="text-xs text-gray-500">Verified Customer</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark-surface pt-20 pb-10 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
                  <span className="text-lg">🔥</span>
                </div>
                <span className="text-xl font-display font-extrabold tracking-tighter">
                  SIZZLE<span className="text-brand-red">&</span>SERVE
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Bringing the city's finest flavors straight to your doorstep. Quality, speed, and taste in every bite.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold">Quick Links</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-red transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Our Menu</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Special Offers</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Delivery Areas</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold">Support</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-red transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Track Order</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-brand-red" />
                  <span>123 Flavor Street, Food City, FC 12345</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-brand-red" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-brand-red" />
                  <span>hello@sizzleserve.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-dark-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
            <p>© 2026 Sizzle & Serve. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-gray-400">Privacy</a>
              <a href="#" className="hover:text-gray-400">Terms</a>
              <a href="#" className="hover:text-gray-400">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="w-full btn-primary py-4 shadow-2xl shadow-brand-red/40 flex items-center justify-center gap-3"
        >
          <ShoppingBag size={20} />
          View Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </div>

      {/* Overlays */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <ProductModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
        onAddToCart={(item, quantity, extras) => addToCart(item, quantity, extras)}
      />
    </div>
  );
}
