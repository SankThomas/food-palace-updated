import { useState } from "react";
import useDebounce from "../hooks/useDebounce";
import useMeals from "../hooks/useMeals";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import MealCard from "../components/MealCard";
import SkeletonCard from "../components/SkeletonCard";
import CategoryTabs from "../components/CategoryTabs";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Seafood");

  const debouncedSearch = useDebounce(search, 500);

  const { meals, loading, error, loadMore, hasMore } = useMeals(
    debouncedSearch,
    null,
    category,
  );

  const lastElementRef = useInfiniteScroll(loadMore, hasMore);

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-semibold mb-6 tracking-tight">
        Discover Recipes
      </h1>

      <input
        type="text"
        placeholder="Search meals..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-96 px-5 py-3 rounded-pill border border-border bg-surface focus:ring-2 focus:ring-primary/40 mb-8"
      />

      {!debouncedSearch && (
        <CategoryTabs selected={category} onSelect={setCategory} />
      )}

      {error && <p className="text-red-500">{error}</p>}

      {meals.length === 0 && (
        <p className="text-primary">
          This meal does not exist. Try adjusting your search results
        </p>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {meals.map((meal, index) => {
          if (index === meals.length - 1) {
            return (
              <div ref={lastElementRef} key={meal.idMeal}>
                <MealCard meal={meal} />
              </div>
            );
          }
          return <MealCard key={meal.idMeal} meal={meal} />;
        })}

        {loading &&
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    </div>
  );
}
