import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Save, Target } from 'lucide-react';
import { ClothingItem } from '@/lib/mockData';
import { Button } from '@/components/ui/button';

interface OutfitBuilderProps {
  items: ClothingItem[];
}

const OutfitBuilder = ({ items }: OutfitBuilderProps) => {
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([
    items[0],
    items[3],
    items[2],
    items[4],
  ]);

  const aiMatch = 88;

  const shuffleOutfit = () => {
    const shuffled = [...items].sort(() => Math.random() - 0.5).slice(0, 4);
    setSelectedItems(shuffled);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Outfit Builder</h2>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary font-semibold"
        >
          <Target size={20} />
          <span>AI Match: {aiMatch}%</span>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {selectedItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="glass-card rounded-xl p-4 text-center cursor-pointer hover-lift"
          >
            <div className="text-6xl mb-3">{item.image}</div>
            <p className="font-medium text-sm mb-1">{item.name}</p>
            <p className="text-xs text-muted-foreground">{item.category}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-3">
        <Button onClick={shuffleOutfit} variant="outline" className="flex-1">
          <Shuffle size={16} className="mr-2" />
          Shuffle
        </Button>
        <Button className="flex-1 gradient-primary">
          <Save size={16} className="mr-2" />
          Save Outfit
        </Button>
      </div>
    </motion.div>
  );
};

export default OutfitBuilder;
