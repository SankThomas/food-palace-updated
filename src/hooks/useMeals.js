import { useEffect, useState, useMemo } from "react";
import {
  searchMeals,
  getMealById,
  getMealsByCategory,
} from "../api/meals.service";

const PAGE_SIZE = 8;

export default function useMeals(searchQuery, mealId, category) {
  const [allMeals, setAllMeals] = useState([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      setError(null);
      setVisibleCount(PAGE_SIZE);

      try {
        let results = [];

        if (searchQuery) {
          results = await searchMeals(searchQuery);
        } else if (category) {
          results = await getMealsByCategory(category);
        }

        setAllMeals(results);
      } catch {
        setError("Failed to fetch meals");
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [searchQuery, category]);

  // Fetch single meal
  useEffect(() => {
    if (!mealId) return;

    const fetchMeal = async () => {
      setLoading(true);
      try {
        const result = await getMealById(mealId);
        setMeal(result);
      } catch {
        setError("Failed to fetch meal details");
      } finally {
        setLoading(false);
      }
    };

    fetchMeal();
  }, [mealId]);

  const meals = useMemo(
    () => allMeals.slice(0, visibleCount),
    [allMeals, visibleCount],
  );

  const hasMore = visibleCount < allMeals.length;

  const loadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  return { meals, meal, loading, error, loadMore, hasMore };
}
