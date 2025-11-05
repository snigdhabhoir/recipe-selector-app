import React from "react";
import { FaArrowLeft } from "react-icons/fa";

// Predefined recipes for each category
const recipesData = {
  "Main Course": [
    { name: "Pasta Primavera", description: "Delicious pasta with fresh veggies.", image: "🍝", color: "bg-green-200" },
    { name: "Grilled Chicken", description: "Juicy grilled chicken with herbs.", image: "🍗", color: "bg-yellow-200" },
  ],
  Beverages: [
    { name: "Lemonade", description: "Refreshing homemade lemonade.", image: "🍋", color: "bg-blue-200" },
    { name: "Mojito", description: "Minty and cool mojito.", image: "🍹", color: "bg-teal-200" },
  ],
  Starters: [
    { name: "Spring Rolls", description: "Crispy veggie spring rolls.", image: "🥟", color: "bg-purple-200" },
    { name: "Garlic Bread", description: "Buttery garlic bread slices.", image: "🍞", color: "bg-pink-200" },
  ],
};

function RecipePage({ category, goBack }) {
  const recipes = recipesData[category] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-10">
      {/* Back Button */}
      <button
        onClick={goBack}
        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg mb-8 transition"
      >
        <FaArrowLeft /> Back
      </button>

      {/* Category Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-10 text-center">{category} Recipes</h1>

      {/* Recipe Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((r) => (
          <div
            key={r.name}
            className={`${r.color} p-6 rounded-3xl shadow-2xl transform transition hover:scale-105 hover:rotate-1`}
          >
            <div className="text-6xl mb-4 text-center">{r.image}</div>
            <h2 className="text-2xl font-bold mb-2 text-center">{r.name}</h2>
            <p className="text-gray-700 text-center">{r.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipePage;
