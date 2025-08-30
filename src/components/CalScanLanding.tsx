import { useToast } from "@/hooks/use-toast";
import CryptoJS from "crypto-js";
import { Award, Camera, Sparkles, Zap } from "lucide-react";
import React, { useState } from "react";
import { Footer } from "./Footer";
import { ImageUpload } from "./ImageUpload";
import { NutritionResults } from "./NutritionResults";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface FoodItem {
  name: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface NutritionData {
  status: string;
  food: FoodItem[];
  total: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export const CalScanLanding: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [nutritionData, setNutritionData] = useState<NutritionData | null>(
    null
  );
  const { toast } = useToast();

  // Real API call to webhook
  const analyzeImage = async (file: File): Promise<NutritionData> => {
    const formData = new FormData();
    formData.append("image", file);

    const metaObj = {
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
    };

    const meta = JSON.stringify(metaObj);
    formData.append("meta", meta);

    const secret = import.meta.env.VITE_SHARED_SECRET;

    const signature = CryptoJS.HmacSHA256(meta, secret).toString();

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/proxy/calscan/sendData`,
      {
        method: "POST",
        headers: { "x-signature": signature },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Failed to analyze image");
    }

    const data = await response.json();
    // The response now has the output directly
    return data.output;
  };

  const handleImageUpload = async (file: File) => {
    setIsAnalyzing(true);
    try {
      // In a real app, replace this with your actual API endpoint
      const data = await analyzeImage(file);
      setNutritionData(data);
      toast({
        title: "Analysis Complete!",
        description: `Found ${data.food.length} food items with ${data.total.calories} calories total.`,
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Please try again with a clearer image.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setNutritionData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-hero-image">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-16 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 text-primary-foreground">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">
                AI-Powered Nutrition Analysis
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
              CalScan
              <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                {" "}
                AI
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
              Snap a photo of your meal and get instant macro nutrition analysis
              powered by advanced AI
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="flex items-center gap-2 backdrop-blur-sm rounded-full px-4 py-2 text-primary-foreground/80">
                <Zap className="h-5 w-5" />
                <span className="text-sm">Instant Results</span>
              </div>
              <div className="flex items-center gap-2 backdrop-blur-sm rounded-full px-4 py-2 text-primary-foreground/80">
                <Camera className="h-5 w-5" />
                <span className="text-sm">Camera Ready</span>
              </div>
              <div className="flex items-center gap-2 backdrop-blur-sm rounded-full px-4 py-2 text-primary-foreground/80">
                <Award className="h-5 w-5" />
                <span className="text-sm">90%+ Accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {nutritionData ? "Your Nutrition Analysis" : "Upload Your Meal"}
            </h2>
            <p className="text-muted-foreground text-lg">
              {nutritionData
                ? "Here's the nutritional breakdown of your meal"
                : "Take a photo or upload an image to get started"}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
            {/* Image Upload */}
            <div className="w-full lg:w-1/2">
              <ImageUpload
                onImageUpload={handleImageUpload}
                isAnalyzing={isAnalyzing}
              />
            </div>

            {/* Results */}
            <div className="w-full lg:w-1/2">
              {nutritionData ? (
                <div className="space-y-4">
                  <NutritionResults data={nutritionData} />
                  <div className="text-center">
                    <Button variant="outline" onClick={resetAnalysis}>
                      Analyze Another Meal
                    </Button>
                  </div>
                </div>
              ) : (
                <Card className="p-[3.2rem] shadow-soft text-center">
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Ready to Analyze
                    </h3>
                    <p className="text-muted-foreground">
                      Upload an image to see detailed nutrition information
                      including calories, macros, and more.
                    </p>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              How CalScan AI Works
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our advanced AI technology analyzes your food photos to provide
              accurate nutritional information
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 text-center shadow-soft hover:shadow-glow transition-smooth">
              <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">1. Capture</h4>
              <p className="text-muted-foreground text-sm">
                Take a photo of your meal using your camera or upload from
                gallery
              </p>
            </Card>

            <Card className="p-6 text-center shadow-soft hover:shadow-glow transition-smooth">
              <div className="w-12 h-12 bg-sky-light rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-6 w-6 text-sky" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">2. Analyze</h4>
              <p className="text-muted-foreground text-sm">
                Our AI identifies food items and calculates nutritional content
              </p>
            </Card>

            <Card className="p-6 text-center shadow-soft hover:shadow-glow transition-smooth">
              <div className="w-12 h-12 bg-accent-light rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">3. Results</h4>
              <p className="text-muted-foreground text-sm">
                Get detailed macro breakdown with calories, protein, carbs, and
                fats
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
