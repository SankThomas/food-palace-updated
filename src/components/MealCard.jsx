import { Link } from "react-router-dom";

export default function MealCard({ meal }) {
  return (
    <Link to={`/meal/${meal.idMeal}`} className="group">
      <div className="bg-surface rounded-card shadow-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="aspect-square overflow-hidden">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <h3 className="text-lg font-medium truncate">{meal.strMeal}</h3>

          <p className="text-sm text-muted mt-1">View Recipe &rarr;</p>
        </div>
      </div>
    </Link>
  );
}
