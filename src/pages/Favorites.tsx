import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import OutfitCard from '@/components/OutfitCard';
import ProductCard from '@/components/ProductCard';
import { mockOutfits, mockClothingItems } from '@/lib/mockData';

const Favorites = () => {
  const favoriteItems = mockClothingItems.slice(0, 4);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-3">
        <Heart size={32} className="text-primary fill-primary" />
        <h1 className="text-3xl font-bold">Favorites</h1>
      </div>

      {/* Favorite Outfits */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Saved Outfits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockOutfits.map((outfit, index) => (
            <motion.div
              key={outfit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <OutfitCard outfit={outfit} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Favorite Items */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">Favorite Items</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
            >
              <ProductCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Empty State Placeholder */}
      {favoriteItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Heart size={64} className="mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
          <p className="text-muted-foreground">
            Start adding items and outfits to your favorites!
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Favorites;
