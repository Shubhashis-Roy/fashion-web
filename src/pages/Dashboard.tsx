import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Award } from "lucide-react";
import OutfitCard from "@/components/OutfitCard";
import OutfitBuilder from "@/components/OutfitBuilder";
import ProductCard from "@/components/ProductCard";
import { mockOutfits, mockClothingItems } from "@/lib/mockData";

const Dashboard = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(["all"]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("popular");
  const [selectedFilters, setSelectedFilters] = useState({
    summer: false,
    casual: false,
    formal: false,
  });

  const categories = [
    { id: "all", label: "All Items", icon: "🏠" },
    { id: "tops", label: "Tops", icon: "👕" },
    { id: "bottoms", label: "Bottoms", icon: "👖" },
    { id: "shoes", label: "Shoes", icon: "👟" },
    { id: "accessories", label: "Accessories", icon: "💎" },
  ];

  // Filter logic
  const filteredItems = mockClothingItems.filter((item) => {
    // Category filter
    if (selectedCategory !== "all" && item.category !== selectedCategory) {
      return false;
    }

    // Price filter
    if (item.price < priceRange[0] || item.price > priceRange[1]) {
      return false;
    }

    // Brand filter
    if (
      !selectedBrands.includes("all") &&
      !selectedBrands.includes(item.brand.toLowerCase())
    ) {
      return false;
    }

    // Collection filters
    const activeFilters = Object.entries(selectedFilters)
      .filter(([_, isActive]) => isActive)
      .map(([key]) => key);
    if (activeFilters.length > 0) {
      const hasMatchingTag = activeFilters.some((filter) =>
        item.tags.includes(filter)
      );
      if (!hasMatchingTag) return false;
    }

    // Color filter
    if (selectedColors.length > 0 && !selectedColors.includes(item.color)) {
      return false;
    }

    return true;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "ai-match":
        return b.aiMatch - a.aiMatch;
      case "popular":
      default:
        return b.rating - a.rating;
    }
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 gradient-primary text-primary-foreground"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Daily Outfit</h3>
            <Sparkles size={24} />
          </div>
          <p className="text-3xl font-bold mb-2">Ready!</p>
          <p className="text-sm opacity-90">Perfect for sunny days</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6 gradient-secondary text-secondary-foreground"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">AI Recommends</h3>
            <TrendingUp size={24} />
          </div>
          <p className="text-3xl font-bold mb-2">3 New</p>
          <p className="text-sm opacity-90">Outfits matched for you</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6 bg-accent text-accent-foreground"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Style Score</h3>
            <Award size={24} />
          </div>
          <p className="text-3xl font-bold mb-2">92%</p>
          <p className="text-sm opacity-90">Excellent harmony</p>
        </motion.div>
      </div>

      {/* Outfit Builder */}
      <OutfitBuilder items={mockClothingItems} />

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === category.id
                ? "bg-primary text-primary-foreground"
                : "glass-card hover:bg-muted"
            }`}
          >
            <span>{category.icon}</span>
            <span className="font-medium">{category.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {sortedItems.length} item{sortedItems.length !== 1 && "s"}
        </p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-1 rounded-lg glass-card text-sm"
        >
          <option value="popular">Popular</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="ai-match">AI Match</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {sortedItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex justify-center"
          >
            <ProductCard item={item} />
          </motion.div>
        ))}
      </div>

      {/* Recommended Outfits */}
      <div>
        <h2 className="text-2xl font-bold mb-6">AI Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockOutfits.map((outfit, index) => (
            <motion.div
              key={outfit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <OutfitCard outfit={outfit} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
