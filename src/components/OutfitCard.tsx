import { motion } from 'framer-motion';
import { Save, Star } from 'lucide-react';
import { Outfit } from '@/lib/mockData';
import { Button } from '@/components/ui/button';

interface OutfitCardProps {
  outfit: Outfit;
  variant?: 'default' | 'compact';
}

const OutfitCard = ({ outfit, variant = 'default' }: OutfitCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card rounded-2xl p-6 hover-lift"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">{outfit.name}</h3>
        <div className="flex items-center space-x-1 text-accent">
          <Star size={16} fill="currentColor" />
          <span className="font-bold">{outfit.score}%</span>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-3 mb-6 text-5xl">
        {outfit.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            {item.image}
          </motion.div>
        ))}
      </div>

      <div className="space-y-2 mb-4">
        <p className="text-sm text-muted-foreground">{outfit.occasion}</p>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
            Color Harmony
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary">
            Excellent Fit
          </span>
        </div>
      </div>

      <Button className="w-full" variant="outline">
        <Save size={16} className="mr-2" />
        Save Outfit
      </Button>
    </motion.div>
  );
};

export default OutfitCard;
