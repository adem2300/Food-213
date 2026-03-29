import { Star, Clock, Plus, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { FoodItem } from '../types';

interface FoodCardProps {
  key?: string | number;
  item: FoodItem;
  onAdd: (item: FoodItem) => void;
  onSelect: (item: FoodItem) => void;
}

export default function FoodCard({ item, onAdd, onSelect }: FoodCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group relative glass-card rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-brand-red/10"
    >
      <div 
        className="relative h-56 overflow-hidden cursor-pointer"
        onClick={() => onSelect(item)}
      >
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-t from-dark-bg/80 via-transparent to-transparent opacity-60" />
        
        {item.isBestSeller && (
          <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
            <Flame size={12} fill="currentColor" />
            BEST SELLER
          </div>
        )}
        
        {item.isNew && (
          <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
            NEW ARRIVAL
          </div>
        )}

        <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-medium border border-white/10">
          <Star size={14} className="text-brand-yellow fill-brand-yellow" />
          <span>{item.rating}</span>
          <span className="text-gray-400">({item.reviews})</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 
            className="text-lg font-display font-bold leading-tight cursor-pointer hover:text-brand-red transition-colors"
            onClick={() => onSelect(item)}
          >
            {item.name}
          </h3>
          <span className="text-xl font-display font-extrabold text-brand-orange">
            ${item.price.toFixed(2)}
          </span>
        </div>
        
        <p className="text-gray-400 text-sm line-clamp-2 mb-4 h-10">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <Clock size={14} />
            <span>{item.deliveryTime}</span>
          </div>
          
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => onAdd(item)}
            className="w-10 h-10 bg-brand-red hover:bg-brand-orange text-white rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-brand-red/20"
          >
            <Plus size={20} strokeWidth={3} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
