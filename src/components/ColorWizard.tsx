import { motion } from "framer-motion";
import { Paintbrush } from "lucide-react";

type Palette = {
  id: string;
  name: string;
  colors: string[];
};

interface ColorWizardProps {
  userColors: string[];
  palettes: Palette[];
  onApply?: (palette: Palette) => void;
}

export default function ColorWizard({
  userColors,
  palettes,
  onApply,
}: ColorWizardProps) {
  return (
    <div className="w-full">
      {/* Card container */}
      <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden w-full">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 bg-muted/40">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
            <Paintbrush size={18} className="text-primary" />
          </div>
          <h2 className="text-base font-semibold tracking-wide">
            COLOR WIZARD
          </h2>
        </div>

        {/* Body */}
        <div className="p-5 space-y-6">
          {/* Your Colors */}
          <section>
            <div className="text-sm font-medium mb-3">Your Colors:</div>
            <div className="flex flex-wrap items-center gap-2">
              {userColors.map((c, i) => (
                <div
                  key={i}
                  title={c}
                  className="h-8 w-8 rounded-full ring-2 ring-black/5"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </section>

          {/* Recommended Palettes */}
          <section>
            <div className="text-sm font-medium mb-3">
              Recommended Palettes:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
              {palettes.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="rounded-xl border bg-background shadow-sm overflow-hidden"
                >
                  <div className="px-3 pt-3">
                    <div className="text-sm font-semibold">{p.name}</div>
                  </div>

                  {/* Swatches */}
                  <div className="px-3 pt-2 pb-3">
                    <div className="grid grid-cols-3 gap-1.5">
                      {p.colors.slice(0, 6).map((c, i) => (
                        <div
                          key={i}
                          className="h-8 rounded-md ring-1 ring-black/10"
                          style={{ backgroundColor: c }}
                          title={c}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Apply Button */}
                  <div className="px-3 pb-3">
                    <button
                      onClick={() => onApply?.(p)}
                      className="w-full text-sm font-medium rounded-lg border bg-white hover:bg-muted/60 transition px-3 py-1.5"
                    >
                      Apply
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
