import { motion } from 'motion/react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function CategoryFilter({ categories, selectedId, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
      {categories.map((category) => (
        <motion.button
          key={category.id}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(category.id)}
          className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300 whitespace-nowrap ${
            selectedId === category.id
              ? 'bg-brand-red border-brand-red text-white shadow-lg shadow-brand-red/20'
              : 'bg-dark-surface border-dark-border text-gray-400 hover:border-brand-red/50 hover:text-white'
          }`}
        >
          <span className="text-xl">{category.icon}</span>
          <span className="font-semibold text-sm">{category.name}</span>
        </motion.button>
      ))}
    </div>
  );
}
