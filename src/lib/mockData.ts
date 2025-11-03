export interface ClothingItem {
  id: string;
  name: string;
  category: 'tops' | 'bottoms' | 'shoes' | 'accessories';
  color: string;
  price: number;
  rating: number;
  image: string;
  brand: string;
  aiMatch: number;
  tags: string[];
}

export interface Outfit {
  id: string;
  name: string;
  items: ClothingItem[];
  score: number;
  occasion: string;
}

export const mockClothingItems: ClothingItem[] = [
  {
    id: '1',
    name: 'Classic Red Tee',
    category: 'tops',
    color: '#FF6B6B',
    price: 29.99,
    rating: 4,
    image: '👕',
    brand: 'Nike',
    aiMatch: 95,
    tags: ['casual', 'summer', 'cotton']
  },
  {
    id: '2',
    name: 'Denim Jacket',
    category: 'tops',
    color: '#4A90E2',
    price: 89.99,
    rating: 5,
    image: '🧥',
    brand: 'Levi\'s',
    aiMatch: 87,
    tags: ['casual', 'spring', 'denim']
  },
  {
    id: '3',
    name: 'White Sneakers',
    category: 'shoes',
    color: '#FFFFFF',
    price: 79.99,
    rating: 4,
    image: '👟',
    brand: 'Adidas',
    aiMatch: 92,
    tags: ['casual', 'sport', 'comfortable']
  },
  {
    id: '4',
    name: 'Blue Shorts',
    category: 'bottoms',
    color: '#4ECDC4',
    price: 45.99,
    rating: 4,
    image: '🩳',
    brand: 'Zara',
    aiMatch: 88,
    tags: ['casual', 'summer', 'comfortable']
  },
  {
    id: '5',
    name: 'Brown Watch',
    category: 'accessories',
    color: '#8B4513',
    price: 129.99,
    rating: 5,
    image: '⌚',
    brand: 'Fossil',
    aiMatch: 90,
    tags: ['formal', 'elegant', 'leather']
  },
  {
    id: '6',
    name: 'Black Jeans',
    category: 'bottoms',
    color: '#2C3E50',
    price: 69.99,
    rating: 5,
    image: '👖',
    brand: 'H&M',
    aiMatch: 94,
    tags: ['casual', 'versatile', 'denim']
  },
  {
    id: '7',
    name: 'Yellow Summer Dress',
    category: 'tops',
    color: '#FFD166',
    price: 59.99,
    rating: 4,
    image: '👗',
    brand: 'Zara',
    aiMatch: 89,
    tags: ['summer', 'elegant', 'bright']
  },
  {
    id: '8',
    name: 'Leather Boots',
    category: 'shoes',
    color: '#654321',
    price: 129.99,
    rating: 5,
    image: '👢',
    brand: 'Timberland',
    aiMatch: 91,
    tags: ['winter', 'formal', 'leather']
  }
];

export const mockOutfits: Outfit[] = [
  {
    id: 'outfit1',
    name: 'Casual Comfort',
    items: [mockClothingItems[0], mockClothingItems[3], mockClothingItems[2]],
    score: 92,
    occasion: 'Weekend outing'
  },
  {
    id: 'outfit2',
    name: 'Urban Style',
    items: [mockClothingItems[1], mockClothingItems[5], mockClothingItems[2]],
    score: 88,
    occasion: 'City exploring'
  }
];

export const colorPalettes = [
  {
    name: 'Coastal Blues',
    colors: ['#4ECDC4', '#2EC4B6', '#006BA6', '#B8F2E6', '#5FA8D3']
  },
  {
    name: 'Urban Neutrals',
    colors: ['#2C3E50', '#95A5A6', '#ECF0F1', '#BDC3C7', '#7F8C8D']
  },
  {
    name: 'Earth Tones',
    colors: ['#8B4513', '#D2691E', '#DEB887', '#F5DEB3', '#CD853F']
  },
  {
    name: 'Vibrant Mix',
    colors: ['#FF6B6B', '#FFD166', '#06FFA5', '#4ECDC4', '#F8A5C2']
  }
];
