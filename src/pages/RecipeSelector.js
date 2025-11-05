import { useState } from "react";

// Predefined recipes
const recipes = [
  { name: "Pasta Primavera", ingredients: ["pasta", "tomato", "cheese"], description: "Delicious pasta with fresh veggies.", color: "bg-green-200" },
  { name: "Cheese Sandwich", ingredients: ["bread", "cheese"], description: "Quick and tasty cheese sandwich.", color: "bg-yellow-200" },
  { name: "Tomato Soup", ingredients: ["tomato", "cream"], description: "Warm and creamy tomato soup.", color: "bg-red-200" },
  { name: "Fruit Salad", ingredients: ["apple", "banana", "orange"], description: "Healthy and refreshing fruit salad.", color: "bg-orange-200" },
];

// Ingredients to choose from
const ingredientsList = ["pasta", "tomato", "cheese", "bread", "cream", "apple", "banana", "orange"];

function RecipeSelector() {
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);

  const toggleIngredient = (ingredient) => {
    if (selected.includes(ingredient)) {
      setSelected(selected.filter(i => i !== ingredient));
    } else {
      setSelected([...selected, ingredient]);
    }
  };

  const generateRecipe = () => {
    const found = recipes.find(r => r.ingredients.every(i => selected.includes(i)));
    setResult(found || { name: "No recipe found", description: "Try selecting different ingredients!", color: "bg-gray-200" });
  };

  return (
    <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-xl mx-auto mt-10 text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">🍳 Recipe Menu Selector</h1>

      <h2 className="text-xl font-semibold mb-4">Select Ingredients:</h2>
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {ingredientsList.map(ing => (
          <button
            key={ing}
            onClick={() => toggleIngredient(ing)}
            className={`px-4 py-2 rounded-full border transition ${
              selected.includes(ing) ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-green-200"
            }`}
          >
            {ing}
          </button>
        ))}
      </div>

      <button
        onClick={generateRecipe}
        className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-2 rounded-xl mb-6 transition"
      >
        Generate Recipe
      </button>

      {result && (
        <div className={`${result.color} p-6 rounded-2xl shadow-md`}>
          <h3 className="text-2xl font-bold mb-2">{result.name}</h3>
          <p className="text-gray-700">{result.description}</p>
        </div>
      )}
    </div>
  );
}

export default RecipeSelector;
