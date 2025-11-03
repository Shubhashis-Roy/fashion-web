import { useState } from "react";
import { mockClothingItems } from "@/lib/mockData";
import FiltersPanel from "@/components/FiltersPanel";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";

const Wardrobe = () => {
  // 🔹 Basic search + category
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // 🔹 FiltersPanel states
  const [selectedFilters, setSelectedFilters] = useState({
    summer: false,
    casual: false,
    formal: false,
  });
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(["all"]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("popular");

  const categories = [
    { id: "all", label: "All Items", icon: "🏠" },
    { id: "tops", label: "Tops", icon: "👕" },
    { id: "bottoms", label: "Bottoms", icon: "👖" },
    { id: "shoes", label: "Shoes", icon: "👟" },
    { id: "accessories", label: "Accessories", icon: "💎" },
  ];

  const brands = ["Nike", "Adidas", "Zara", "Uniqlo", "All"];

  // 🔹 Filtering logic (reuses Dashboard logic)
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

    // Search filter
    if (!item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Collection filters
    const activeFilters = Object.entries(selectedFilters)
      .filter(([_, active]) => active)
      .map(([key]) => key);

    if (activeFilters.length > 0) {
      const hasMatchingTag = activeFilters.some((tag) =>
        item.tags.includes(tag)
      );
      if (!hasMatchingTag) return false;
    }

    // Color filter
    if (selectedColors.length > 0 && !selectedColors.includes(item.color)) {
      return false;
    }

    return true;
  });

  // 🔹 Sorting logic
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
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">👗 My Wardrobe</h1>

        {/* Search Box */}
        <input
          type="text"
          placeholder="Search your wardrobe..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 px-4 py-2 rounded-lg border glass-card focus:outline-none focus:ring-2 focus:ring-primary transition"
        />
      </div>

      {/* Category Tabs */}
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

      {/* Filters Panel (reused from Dashboard) */}
      <FiltersPanel
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        selectedBrands={selectedBrands}
        setSelectedBrands={setSelectedBrands}
        selectedColors={selectedColors}
        setSelectedColors={setSelectedColors}
        setSortBy={setSortBy}
        brands={brands}
      />

      {/* Results Header */}
      <div className="flex items-center justify-between mt-6">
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

      {/* Wardrobe Items Grid */}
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
    </div>
  );
};

export default Wardrobe;
