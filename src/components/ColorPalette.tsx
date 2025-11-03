import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ColorPaletteProps {
  name: string;
  colors: string[];
}

const ColorPalette = ({ name, colors }: ColorPaletteProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card rounded-xl p-4"
    >
      <h4 className="font-semibold mb-3">{name}</h4>
      <div className="flex gap-2 mb-4">
        {colors.map((color, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.2 }}
            className="w-12 h-12 rounded-lg shadow-md cursor-pointer"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <Button size="sm" variant="outline" className="w-full">
        <Check size={14} className="mr-2" />
        Apply
      </Button>
    </motion.div>
  );
};

export default ColorPalette;
