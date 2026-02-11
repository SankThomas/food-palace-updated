import { useParams, Link } from "react-router-dom";
import useMeals from "../hooks/useMeals";
import { extractIngredients } from "../lib/utils";

export default function MealDetail() {
  const { id } = useParams();
  const { meal, loading, error } = useMeals(null, id);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 animate-pulse">
        <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-6" />
        <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-card mb-8" />
      </div>
    );
  }

  if (error) {
    return <div className="p-10 text-red-500">{error}</div>;
  }

  if (!meal) return null;

  const ingredients = extractIngredients(meal);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="text-sm text-muted hover:text-primary transition">
        ← Back
      </Link>

      <h1 className="text-4xl font-semibold mt-4 mb-8 tracking-tight">
        {meal.strMeal}
      </h1>

      <div className="rounded-card overflow-hidden shadow-card mb-8">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full object-cover"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-10">
        <div>
          <h2 className="text-xl font-semibold mb-4">Ingredients</h2>

          <ul className="space-y-3">
            {ingredients.map((item, idx) => (
              <li
                key={idx}
                className="flex justify-between border-b border-border pb-2 text-muted"
              >
                <span>{item.ingredient}</span>
                <span>{item.measure}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Instructions</h2>
          <p className="leading-relaxed text-muted whitespace-pre-line">
            {meal.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
}
