import { motion } from "framer-motion";
import { Plus, Star } from "lucide-react";
import { ClothingItem } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  item: ClothingItem;
}

const ProductCard = ({ item }: ProductCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="glass-card rounded-xl overflow-hidden hover-lift text-sm w-full max-w-[260px]"
    >
      <div className="relative">
        {/* Decreased image area height */}
        <div className="aspect-[1/0.85] bg-gradient-to-br from-muted to-background flex items-center justify-center text-6xl">
          {item.image}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center"
        >
          <Button size="sm" className="gradient-primary text-xs">
            <Plus size={16} className="mr-1" />
            Quick Add
          </Button>
        </motion.div>

        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">
          AI {item.aiMatch}%
        </div>
      </div>

      <div className="p-3">
        <h3 className="font-semibold mb-0.5 text-sm truncate">
          AI Match: {item.aiMatch}%
        </h3>
        <h3 className="font-semibold mb-0.5 text-sm truncate">{item.name}</h3>
        <p className="text-xs text-muted-foreground mb-1 truncate">
          {item.brand}
        </p>

        <div className="flex items-center justify-between mb-2">
          <span className="text-base font-bold">${item.price}</span>
          <div className="flex items-center space-x-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < item.rating ? "fill-accent text-accent" : "text-muted"
                }
              />
            ))}
          </div>
        </div>

        <Button variant="outline" size="sm" className="w-full text-xs py-1">
          Add to Outfit
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
