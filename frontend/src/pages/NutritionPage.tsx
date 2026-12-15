import React, { useState } from 'react';
import { 
  Apple, 
  Utensils, 
  XCircle, 
  Activity, 
  Moon, 
  Droplet, 
  HeartPulse, 
  Menu,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Info,
  Flame
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { useAuth } from '../context/AuthContext';

export const NutritionPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nutritionCategories = [
    {
      title: '1. Vegetables',
      category: 'Vegetables',
      description: 'Spinach, kale, broccoli, and peppers are rich in dietary fiber, vitamins A/C/K, and antioxidants while maintaining an extremely low glycemic impact.',
      serving: 'Fill at least 50% of your lunch and dinner plate with non-starchy vegetables.'
    },
    {
      title: '2. Whole Grains',
      category: 'Complex Carbs',
      description: 'Steel-cut oats, quinoa, brown rice, and barley contain soluble beta-glucan fiber that slows starch breakdown and reduces post-meal glucose spikes.',
      serving: 'Choose 100% whole grain options over refined white flour products.'
    },
    {
      title: '3. Legumes',
      category: 'Plant Proteins',
      description: 'Lentils, chickpeas, black beans, and edamame offer low-glycemic plant protein and resistant starch that nourish gut microbiota and support satiety.',
      serving: 'Incorporate 1/2 cup of cooked lentils or beans into soups, salads, or grain bowls.'
    },
    {
      title: '4. Lean Proteins',
      category: 'Proteins',
      description: 'Skinless poultry, wild salmon, cod, eggs, and organic tofu supply essential amino acids without adding excessive saturated fats.',
      serving: 'Aim for a palm-sized portion (approx. 20–30g protein) per main meal.'
    },
    {
      title: '5. Nuts & Seeds',
      category: 'Healthy Fats',
      description: 'Raw almonds, walnuts, chia seeds, and flaxseeds deliver plant-based omega-3 alpha-linolenic acid (ALA) and magnesium.',
      serving: 'Enjoy a small handful (1 oz / 28g) of raw nuts as a satisfying afternoon snack.'
    },
    {
      title: '6. Whole Fruits',
      category: 'Fruits',
      description: 'Blueberries, raspberries, strawberries, and crisp green apples contain protective polyphenols and fiber. Whole fruits spike blood sugar far less than juices.',
      serving: 'Opt for 1 serving of fresh whole fruit rather than processed fruit juices.'
    },
    {
      title: '7. Healthy Fats',
      category: 'Fats',
      description: 'Extra virgin olive oil and fresh avocados provide monounsaturated oleic acid, helping support healthy lipid profiles and cellular insulin sensitivity.',
      serving: 'Use 1 tablespoon of cold-pressed extra virgin olive oil as a salad dressing.'
    },
    {
      title: '8. Hydration',
      category: 'Fluids',
      description: 'Pure water and unsweetened herbal teas help the kidneys filter and excrete excess blood glucose while preventing dehydration-induced sugar concentration.',
      serving: 'Aim for 8 to 10 glasses (2 to 2.5 liters) of fluid throughout the day.'
    }
  ];

  const foodsToLimit = [
    {
      name: 'Sugar-Sweetened Beverages',
      desc: 'Regular sodas, sweetened teas, fruit juices, and energy drinks cause rapid blood glucose spikes without offering nutritional satiety.'
    },
    {
      name: 'Refined Carbohydrates',
      desc: 'White bread, pastries, sugary breakfast cereals, and processed snack foods digest quickly into simple sugars.'
    },
    {
      name: 'Trans & Excess Saturated Fats',
      desc: 'Deep-fried items, commercial baked goods, and high-fat processed meats contribute to arterial stiffness and insulin resistance.'
    }
  ];

  const mealIdeas = [
    {
      meal: 'Balanced Breakfast',
      idea: 'Steel-cut oatmeal topped with fresh blueberries, 1 tbsp chia seeds, and a sprinkle of cinnamon.'
    },
    {
      meal: 'Nutritious Lunch',
      idea: 'Grilled chicken breast salad with mixed leafy greens, cherry tomatoes, cucumbers, and olive oil vinaigrette.'
    },
    {
      meal: 'Healthy Dinner',
      idea: 'Baked wild salmon accompanied by steamed broccoli florets and a small serving of cooked quinoa.'
    }
  ];

  const content = (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Educational Nutrition & Lifestyle Guidance
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          General evidence-informed dietary patterns and lifestyle practices for supporting long-term metabolic health.
        </p>
      </div>

      <MedicalDisclaimer variant="compact" />

      {/* General Wellness Banner */}
      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-900 text-xs flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-slate-900">General Wellness Education:</strong>
          <p className="mt-0.5 text-slate-600 leading-relaxed">
            The information below is provided for general health literacy and dietary awareness. DiaPredict does not claim that any specific food treats or cures medical conditions.
          </p>
        </div>
      </div>

      {/* 8 Nutrient-Dense Food Categories */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Utensils className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Nutrient-Dense Food Groups</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {nutritionCategories.map((item, idx) => (
            <div key={idx} className="custom-card p-5 space-y-3 border-t-4 border-t-emerald-500 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 inline-block">
                  {item.category}
                </span>
                <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                <strong className="text-slate-700">Healthy Tip: </strong>{item.serving}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Foods & Ingredients to Limit */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
            <XCircle className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Foods & Ingredients to Limit</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {foodsToLimit.map((item, idx) => (
            <div key={idx} className="custom-card p-5 space-y-2 border-l-4 border-l-rose-500">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>{item.name}</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Portion Awareness & Healthy Plate Concept */}
      <div className="custom-card p-6 space-y-4 bg-gradient-to-r from-blue-50/40 via-white to-white">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
          <Utensils className="w-5 h-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">Portion Awareness & Healthy Plate Concept</h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Visualizing your meal plate helps maintain balanced macronutrients without complex calorie counting:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1">
            <span className="text-base font-extrabold text-emerald-600">50% of Plate</span>
            <strong className="block text-slate-900">Non-Starchy Vegetables</strong>
            <p className="text-[11px] text-slate-500">Leafy greens, broccoli, peppers, salad</p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1">
            <span className="text-base font-extrabold text-blue-600">25% of Plate</span>
            <strong className="block text-slate-900">Lean Proteins</strong>
            <p className="text-[11px] text-slate-500">Poultry, fish, tofu, eggs, beans</p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-1">
            <span className="text-base font-extrabold text-amber-600">25% of Plate</span>
            <strong className="block text-slate-900">Whole Complex Grains</strong>
            <p className="text-[11px] text-slate-500">Quinoa, brown rice, oats, sweet potatoes</p>
          </div>
        </div>
      </div>

      {/* Healthy Meal Ideas */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <Flame className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Healthy Meal Ideas</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {mealIdeas.map((item, idx) => (
            <div key={idx} className="custom-card p-5 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                {item.meal}
              </span>
              <p className="text-xs text-slate-700 leading-relaxed font-medium pt-1">{item.idea}</p>
            </div>
          ))}
        </div>
      </div>

      {/* General Healthy Lifestyle Habits */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Activity className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">General Healthy Lifestyle Habits</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="custom-card p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Regular Aerobic Movement</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Aim for 150 minutes of moderate activity weekly (e.g. brisk walking).</p>
          </div>

          <div className="custom-card p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Moon className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Consistent Sleep Hygiene</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Target 7–8 hours of quality sleep to optimize insulin sensitivity.</p>
          </div>

          <div className="custom-card p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Droplet className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Daily Hydration</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Drink 8–10 glasses of water daily to support kidney function.</p>
          </div>

          <div className="custom-card p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <HeartPulse className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Routine Preventive Checks</h3>
            <p className="text-xs text-slate-600 leading-relaxed">Schedule annual physical examinations with your physician.</p>
          </div>
        </div>
      </div>
    </div>
  );

  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex bg-slate-50">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Apple className="w-5 h-5 text-blue-400" />
              <span className="font-bold text-sm">DiaPredict</span>
            </div>
            <button onClick={() => setMobileOpen(true)} className="p-1 rounded bg-slate-800">
              <Menu className="w-5 h-5" />
            </button>
          </div>
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {content}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 py-10">
        {content}
      </main>
      <Footer />
    </div>
  );
};
