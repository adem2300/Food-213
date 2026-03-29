export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  deliveryTime: string;
  calories?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
  extras?: string[];
}
