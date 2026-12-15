from fastapi import APIRouter

router = APIRouter(prefix="/nutrition", tags=["Nutrition & Health"])

@router.get("")
def get_nutrition_guidelines():
    return {
        "foods_to_prefer": [
            {
                "id": "leafy-greens",
                "name": "Leafy Green Vegetables",
                "category": "Vegetables",
                "description": "Spinach, kale, and collard greens are extremely low in calories while rich in vitamin C, antioxidants, and magnesium.",
                "serving_idea": "Enjoy fresh in salads, steamed as a side dish, or blended into morning smoothies."
            },
            {
                "id": "whole-grains",
                "name": "Whole Grains & Complex Carbs",
                "category": "Grains",
                "description": "Oats, quinoa, brown rice, and barley contain soluble fiber that slows carbohydrate absorption and stabilizes blood sugar.",
                "serving_idea": "Choose whole grain oats for breakfast or swap white rice for quinoa at dinner."
            },
            {
                "id": "legumes",
                "name": "Beans, Lentils & Chickpeas",
                "category": "Legumes",
                "description": "Low glycemic index foods packed with plant-based protein and dietary fiber to promote satiety and metabolic health.",
                "serving_idea": "Add lentils to vegetable soups or mix black beans into salads and bowls."
            },
            {
                "id": "nuts-seeds",
                "name": "Nuts & Chia Seeds",
                "category": "Healthy Fats",
                "description": "Almonds, walnuts, and chia seeds deliver omega-3 fatty acids and healthy fats that improve insulin sensitivity.",
                "serving_idea": "A small handful (1 oz) of raw almonds or 1 tbsp of chia seeds stirred into oatmeal."
            },
            {
                "id": "whole-fruits",
                "name": "Whole Berries & Apples",
                "category": "Fruits",
                "description": "Blueberries, strawberries, and apples contain natural fibers and polyphenols that prevent rapid sugar spikes.",
                "serving_idea": "Eat fresh whole fruit rather than drinking fruit juices."
            },
            {
                "id": "lean-proteins",
                "name": "Lean Poultry & Fish",
                "category": "Proteins",
                "description": "Skinless chicken breast, wild salmon, and tofu provide essential amino acids without excess saturated fats.",
                "serving_idea": "Grill or bake salmon with lemon and herbs twice per week."
            }
        ],
        "foods_to_limit": [
            {
                "name": "Sugar-Sweetened Beverages",
                "description": "Sodas, sweetened teas, and energy drinks cause rapid blood glucose spikes without providing satiety."
            },
            {
                "name": "Refined Carbohydrates",
                "description": "White bread, pastries, sugary cereals, and processed snacks convert quickly into glucose."
            },
            {
                "name": "Trans & Excess Saturated Fats",
                "description": "Deep-fried foods and high-fat processed meats contribute to insulin resistance and cardiovascular risk."
            }
        ],
        "lifestyle_habits": [
            {
                "title": "Regular Physical Activity",
                "icon": "Activity",
                "advice": "Aim for at least 150 minutes of moderate aerobic exercise (such as brisk walking) per week, plus 2 strength sessions."
            },
            {
                "title": "Quality Sleep Hygeine",
                "icon": "Moon",
                "advice": "Prioritize 7-8 hours of uninterrupted sleep. Poor sleep elevates cortisol and disrupts glucose metabolism."
            },
            {
                "title": "Consistent Hydration",
                "icon": "Droplet",
                "advice": "Drink 8-10 glasses of water daily. Staying hydrated helps your kidneys flush excess blood sugar through urine."
            },
            {
                "title": "Routine Health Monitoring",
                "icon": "HeartPulse",
                "advice": "Regularly check blood glucose and HbA1c levels as recommended by your physician."
            }
        ]
    }
