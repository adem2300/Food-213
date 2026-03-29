import { X, Plus, Minus, Star, Clock, Flame, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FoodItem } from '../types';
import { useState } from 'react';

interface ProductModalProps {
  item: FoodItem | null;
  onClose: () => void;
  onAddToCart: (item: FoodItem, quantity: number, extras: string[]) => void;
}

const EXTRAS = [
  { id: 'extra-cheese', name: 'Extra Cheese', price: 1.50 },
  { id: 'extra-sauce', name: 'Extra Sauce', price: 0.75 },
  { id: 'extra-bacon', name: 'Extra Bacon', price: 2.50 },
  { id: 'extra-jalapenos', name: 'Extra Jalapeños', price: 1.00 },
];

export default function ProductModal({ item, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  if (!item) return null;

  const toggleExtra = (id: string) => {
    setSelectedExtras(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const totalPrice = (item.price + selectedExtras.reduce((sum, id) => {
    const extra = EXTRAS.find(e => e.id === id);
    return sum + (extra?.price || 0);
  }, 0)) * quantity;

  return (
    <AnimatePresence>
      {item && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl max-h-[90vh] bg-dark-bg border border-dark-border z-[90] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-dark-bg via-transparent to-transparent opacity-60" />
              <button 
                onClick={onClose}
                className="absolute top-4 left-4 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {item.isBestSeller && (
                      <span className="bg-brand-orange/10 text-brand-orange text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <Flame size={12} fill="currentColor" />
                        BEST SELLER
                      </span>
                    )}
                    <span className="bg-white/5 text-gray-400 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <Clock size={12} />
                      {item.deliveryTime}
                    </span>
                  </div>
                  <h2 className="text-3xl font-display font-bold leading-tight">{item.name}</h2>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-brand-yellow mb-1 justify-end">
                    <Star size={16} fill="currentColor" />
                    <span className="font-bold">{item.rating}</span>
                  </div>
                  <span className="text-gray-500 text-xs">({item.reviews} reviews)</span>
                </div>
              </div>

              <p className="text-gray-400 mb-8 leading-relaxed">
                {item.description}
              </p>

              <div className="space-y-6 mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Customize Your Order</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EXTRAS.map((extra) => (
                    <button
                      key={extra.id}
                      onClick={() => toggleExtra(extra.id)}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                        selectedExtras.includes(extra.id)
                          ? 'bg-brand-red/10 border-brand-red text-brand-red'
                          : 'bg-dark-surface border-dark-border text-gray-400 hover:border-white/20'
                      }`}
                    >
                      <span className="text-sm font-semibold">{extra.name}</span>
                      <span className="text-xs font-bold">+${extra.price.toFixed(2)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6 mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Frequently Added Together</h3>
                <div className="flex items-center gap-4 p-4 glass-card rounded-2xl border-brand-orange/20">
                  <div className="w-12 h-12 bg-dark-surface rounded-xl flex items-center justify-center text-2xl">🍟</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Add Fries & Drink Combo</p>
                    <p className="text-xs text-gray-500">Save 15% on this deal</p>
                  </div>
                  <button className="text-brand-orange font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Add for $4.99 <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="sticky bottom-0 bg-dark-bg pt-4 border-t border-dark-border mt-auto">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center bg-dark-surface rounded-2xl border border-dark-border p-1">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-xl transition-colors text-gray-400 hover:text-white"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-xl transition-colors text-gray-400 hover:text-white"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-widest">Total Price</p>
                    <p className="text-3xl font-display font-extrabold text-brand-orange">${totalPrice.toFixed(2)}</p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    onAddToCart(item, quantity, selectedExtras);
                    onClose();
                  }}
                  className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-3"
                >
                  <Plus size={24} strokeWidth={3} />
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
