import { Apple, Egg, Wheat } from "lucide-react";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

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

interface NutritionResultsProps {
  data: NutritionData;
}

const MacroIcon = ({ macro }: { macro: string }) => {
  switch (macro) {
    case "Protein":
      return <Egg className="h-4 w-4 text-primary" />;
    case "Carbs":
      return <Wheat className="h-4 w-4 text-sky" />;
    case "Fat":
      return <Apple className="h-4 w-4 text-accent" />;
    default:
      return null;
  }
};

export const NutritionResults: React.FC<NutritionResultsProps> = ({ data }) => {
  const macros = [
    {
      name: "Protein",
      value: data.total.protein,
      color: "bg-primary",
      unit: "g",
    },
    { name: "Carbs", value: data.total.carbs, color: "bg-sky", unit: "g" },
    { name: "Fat", value: data.total.fat, color: "bg-accent", unit: "g" },
  ];

  const totalMacros = data.total.protein + data.total.carbs + data.total.fat;

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Main Nutrition Card */}
      <Card className="shadow-soft border transition-smooth hover:shadow-glow">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-3xl font-bold text-foreground">
            {data.total.calories}{" "}
            <span className="text-xl font-normal text-muted-foreground">
              kcal
            </span>
          </CardTitle>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            <span className="text-sm text-muted-foreground">
              {data.food.length} food items detected
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {/* Macros Breakdown */}
          <div className="space-y-4">
            {macros.map((macro) => {
              const percentage =
                totalMacros > 0 ? (macro.value / totalMacros) * 100 : 0;
              return (
                <div key={macro.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <MacroIcon macro={macro.name} />
                      <span className="font-medium text-foreground">
                        {macro.name}
                      </span>
                    </div>
                    <span className="font-medium text-foreground">
                      {macro.value % 1 === 0
                        ? macro.value
                        : macro.value.toFixed(1)}
                      <span className="text-muted-foreground text-sm">
                        {" "}
                        {macro.unit}
                      </span>
                    </span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{percentage.toFixed(0)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Individual Food Items */}
      {data.food.length > 0 && (
        <Card className="shadow-soft">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground">
              Food Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.food.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-start p-4 bg-muted/30 rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-lg">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground text-lg">
                      {item.calories}
                      <span className="text-sm font-normal text-muted-foreground">
                        {" "}
                        kcal
                      </span>
                    </p>
                    <div className="flex gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Egg className="h-3 w-3 text-primary" />
                        <span className="text-xs text-muted-foreground">
                          {item.protein % 1 === 0
                            ? item.protein
                            : item.protein.toFixed(1)}
                          g
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Wheat className="h-3 w-3 text-sky" />
                        <span className="text-xs text-muted-foreground">
                          {item.carbs % 1 === 0
                            ? item.carbs
                            : item.carbs.toFixed(1)}
                          g
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Apple className="h-3 w-3 text-accent" />
                        <span className="text-xs text-muted-foreground">
                          {item.fat % 1 === 0 ? item.fat : item.fat.toFixed(1)}g
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
