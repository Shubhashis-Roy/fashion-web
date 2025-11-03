import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface FiltersPanelProps {
  selectedFilters: { summer: boolean; casual: boolean; formal: boolean };
  setSelectedFilters: React.Dispatch<
    React.SetStateAction<{ summer: boolean; casual: boolean; formal: boolean }>
  >;
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
  priceRange: number[];
  setPriceRange: React.Dispatch<React.SetStateAction<number[]>>;
  selectedBrands: string[];
  setSelectedBrands: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColors: string[];
  setSelectedColors: React.Dispatch<React.SetStateAction<string[]>>;
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  brands: string[];
}

const FiltersPanel = ({
  selectedFilters,
  setSelectedFilters,
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedBrands,
  setSelectedBrands,
  selectedColors,
  setSelectedColors,
  setSortBy,
  brands,
}: FiltersPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-lg font-semibold mb-4">Filters</h3>

      <div className="space-y-6">
        {/* Collection Filters */}
        <div className="flex flex-wrap gap-3">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedFilters.summer}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  summer: e.target.checked,
                })
              }
              className="w-4 h-4 rounded border-muted accent-primary"
            />
            <span className="text-sm">☀️ Summer Collection</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedFilters.casual}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  casual: e.target.checked,
                })
              }
              className="w-4 h-4 rounded border-muted accent-primary"
            />
            <span className="text-sm">👕 Casual Wear</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedFilters.formal}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  formal: e.target.checked,
                })
              }
              className="w-4 h-4 rounded border-muted accent-primary"
            />
            <span className="text-sm">🎩 Formal Wear</span>
          </label>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedCategory("all");
              setPriceRange([0, 200]);
              setSelectedBrands(["all"]);
              setSelectedColors([]);
              setSelectedFilters({
                summer: false,
                casual: false,
                formal: false,
              });
              setSortBy("popular");
            }}
          >
            Clear Filters
          </Button>
        </div>

        {/* Color Selector */}
        <div>
          <label className="text-sm font-medium mb-2 block">🔴 Color</label>
          <div className="flex gap-2 flex-wrap">
            {[
              "#FF6B6B",
              "#4ECDC4",
              "#FFD166",
              "#95E1D3",
              "#F38181",
              "#AA96DA",
              "#FCBAD3",
              "#A8E6CF",
            ].map((color) => (
              <button
                key={color}
                onClick={() => {
                  setSelectedColors((prev) =>
                    prev.includes(color)
                      ? prev.filter((c) => c !== color)
                      : [...prev, color]
                  );
                }}
                className={`w-8 h-8 rounded-full border-2 hover:scale-110 transition-transform ${
                  selectedColors.includes(color)
                    ? "border-primary ring-2 ring-primary ring-offset-2"
                    : "border-border"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Price Slider */}
        <div>
          <div className="flex items-center mb-2">
            <label className="text-sm font-medium">
              💰 Price: ${priceRange[0]} - ${priceRange[1]}
            </label>

            <Button
              size="sm"
              variant={
                priceRange[0] !== 0 || priceRange[1] !== 200
                  ? "default"
                  : "outline"
              }
              onClick={() => setPriceRange([0, 200])}
              className="ml-10"
            >
              Reset
            </Button>
          </div>

          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={200}
            step={5}
            className="w-full"
          />
        </div>

        {/* Brand Filters */}
        <div>
          <label className="text-sm font-medium mb-2 block">🏷️ Brand</label>
          <div className="flex gap-2 flex-wrap">
            {brands.map((brand) => (
              <Button
                key={brand}
                size="sm"
                variant={
                  brand === "All"
                    ? selectedBrands.includes("all")
                      ? "default"
                      : "outline"
                    : selectedBrands.includes(brand.toLowerCase())
                    ? "default"
                    : "outline"
                }
                onClick={() => {
                  if (brand === "All") {
                    setSelectedBrands(["all"]);
                  } else {
                    const brandLower = brand.toLowerCase();
                    setSelectedBrands((prev) => {
                      const filtered = prev.filter((b) => b !== "all");
                      if (filtered.includes(brandLower)) {
                        const newBrands = filtered.filter(
                          (b) => b !== brandLower
                        );
                        return newBrands.length === 0 ? ["all"] : newBrands;
                      } else {
                        return [...filtered, brandLower];
                      }
                    });
                  }
                }}
              >
                {brand}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FiltersPanel;
