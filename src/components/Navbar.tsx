import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-lg border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <motion.div 
              initial={{ rotate: -20 }}
              animate={{ rotate: 0 }}
              className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center shadow-lg shadow-brand-red/30"
            >
              <span className="text-2xl">🔥</span>
            </motion.div>
            <span className="text-2xl font-display font-extrabold tracking-tighter">
              SIZZLE<span className="text-brand-red">&</span>SERVE
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#menu" className="hover:text-white transition-colors">Menu</a>
            <a href="#offers" className="hover:text-white transition-colors">Offers</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white">
              <Search size={22} />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white">
              <User size={22} />
            </button>
            <button 
              onClick={onCartClick}
              className="relative p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0 right-0 w-5 h-5 bg-brand-red text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-dark-bg"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
