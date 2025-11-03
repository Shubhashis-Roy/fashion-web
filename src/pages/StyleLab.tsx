import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Upload, Sparkles } from "lucide-react";
import ColorPalette from "@/components/ColorPalette";
import { colorPalettes } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import ColorWizard from "@/components/ColorWizard";

const StyleLab = () => {
  const [analysisStep, setAnalysisStep] = useState<
    "upload" | "analyzing" | "results"
  >("upload");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const userColors = [
    "#e11d48",
    "#f97316",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
  ];

  const palettes = [
    {
      id: "coastal",
      name: "Coastal Blues",
      colors: [
        "#e2f1f8",
        "#b7d8f0",
        "#7fb3e1",
        "#3c8ccf",
        "#1e5fae",
        "#0f3f7f",
      ],
    },
    {
      id: "urban",
      name: "Urban Neutrals",
      colors: [
        "#f5f5f4",
        "#e7e5e4",
        "#d6d3d1",
        "#a8a29e",
        "#78716c",
        "#44403c",
      ],
    },
    {
      id: "earth",
      name: "Earth Tones",
      colors: [
        "#f1efe3",
        "#dac7a2",
        "#b7926a",
        "#8a6a4e",
        "#5e4a3a",
        "#2f2620",
      ],
    },
  ];

  const simulateAnalysis = () => {
    setAnalysisStep("analyzing");
    setTimeout(() => setAnalysisStep("results"), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target?.result as string);
      simulateAnalysis();
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target?.result as string);
      simulateAnalysis();
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-3xl font-bold">Style Lab</h1>

      {/* AI Analysis Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-8"
      >
        <h2 className="text-2xl font-semibold mb-6">AI Style Analysis</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Upload */}
          <motion.div
            whileHover={analysisStep === "upload" ? { scale: 1.02 } : {}}
            className={`glass-card rounded-xl p-6 text-center ${
              analysisStep === "upload" ? "border-2 border-primary" : ""
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <Camera size={48} className="mx-auto mb-4 text-primary" />
            <h3 className="font-semibold mb-2">Upload Photo</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Take or upload outfit photo
            </p>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {uploadedImage ? (
              <div className="mt-4">
                <img
                  src={uploadedImage}
                  alt="Uploaded preview"
                  className="w-full h-40 object-cover rounded-lg shadow-md"
                />
              </div>
            ) : (
              analysisStep === "upload" && (
                <div className="space-y-2">
                  <Button
                    onClick={handleUploadClick}
                    className="w-full gradient-primary"
                  >
                    <Upload size={16} className="mr-2" />
                    Upload
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Camera size={16} className="mr-2" />
                    Take Photo
                  </Button>
                  <div className="text-xs text-muted-foreground pt-2 italic">
                    or drag & drop an image here
                  </div>
                </div>
              )
            )}
          </motion.div>

          {/* Analyzing */}
          <motion.div
            animate={
              analysisStep === "analyzing"
                ? { scale: [1, 1.02, 1] }
                : { scale: 1 }
            }
            transition={{
              repeat: analysisStep === "analyzing" ? Infinity : 0,
              duration: 1.5,
            }}
            className={`glass-card rounded-xl p-6 text-center ${
              analysisStep === "analyzing" ? "border-2 border-secondary" : ""
            }`}
          >
            <Sparkles size={48} className="mx-auto mb-4 text-secondary" />
            <h3 className="font-semibold mb-2">AI Analyzing</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {analysisStep === "analyzing"
                ? "Processing..."
                : "Waiting for upload"}
            </p>
            {analysisStep === "analyzing" && (
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full gradient-secondary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                />
              </div>
            )}
          </motion.div>

          {/* Results */}
          <motion.div
            whileHover={analysisStep === "results" ? { scale: 1.02 } : {}}
            className={`glass-card rounded-xl p-6 text-center ${
              analysisStep === "results" ? "border-2 border-accent" : ""
            }`}
          >
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="font-semibold mb-2">Results!</h3>
            <p className="text-sm text-muted-foreground mb-2">
              {analysisStep === "results"
                ? "Analysis complete"
                : "Results pending"}
            </p>
            {analysisStep === "results" && (
              <div className="space-y-2">
                <div className="text-3xl font-bold text-accent">88%</div>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Color:</span>
                    <span className="font-medium">Excellent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fit:</span>
                    <span className="font-medium">Great</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Style:</span>
                    <span className="font-medium">Modern</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        <div className="p-4">
          <ColorWizard
            userColors={userColors}
            palettes={palettes}
            onApply={(p) => console.log("Applied palette:", p)}
          />
        </div>
      </motion.div>

      {/* Color Wizard Section stays the same */}
    </div>
  );
};

export default StyleLab;
