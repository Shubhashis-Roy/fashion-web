import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

type SliderProps = React.ComponentPropsWithoutRef<
  typeof SliderPrimitive.Root
> & {
  showValue?: boolean; // toggle value bubbles
  value?: number[]; // controlled value
  defaultValue?: number[]; // optional fallback
};

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, showValue = true, value, defaultValue, ...props }, ref) => {
  // Use a read-only snapshot for displaying labels (supports controlled or defaultValue)
  const current = value ?? defaultValue ?? [0, 100];

  return (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex w-full touch-none select-none items-center cursor-pointer mt-10",
        className
      )}
      value={value}
      defaultValue={defaultValue}
      {...props}
    >
      {/* Track (unselected = gray) */}
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-gray-300 cursor-pointer">
        {/* Range (selected = red) */}
        <SliderPrimitive.Range className="absolute h-full bg-red-500 cursor-pointer transition-all duration-300" />
      </SliderPrimitive.Track>

      {/* Left Thumb */}
      <SliderPrimitive.Thumb className="relative block h-5 w-5 rounded-full border-2 border-red-500 bg-white shadow-md ring-offset-background transition-colors cursor-pointer hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
        {showValue && (
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-red-500 px-2 py-0.5 text-xs font-medium text-white shadow-md">
            ${current[0]}
          </span>
        )}
      </SliderPrimitive.Thumb>

      {/* Right Thumb */}
      <SliderPrimitive.Thumb className="relative block h-5 w-5 rounded-full border-2 border-red-500 bg-white shadow-md ring-offset-background transition-colors cursor-pointer hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
        {showValue && (
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-red-500 px-2 py-0.5 text-xs font-medium text-white shadow-md">
            ${current[1]}
          </span>
        )}
      </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
  );
});

Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
