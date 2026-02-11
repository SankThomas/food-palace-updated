import { useEffect, useState } from "react";
import { getCategories } from "../api/meals.service";

export default function CategoryTabs({ selected, onSelect }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await getCategories();
      setCategories(data);
    };

    load();
  }, []);

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 mb-8">
      {categories.map((cat) => (
        <button
          key={cat.strCategory}
          onClick={() => onSelect(cat.strCategory)}
          className={`
            px-4 py-2 text-sm rounded-pill whitespace-nowrap transition
            ${
              selected === cat.strCategory
                ? "bg-primary text-white"
                : "bg-surface border border-border hover:bg-gray-100 dark:hover:bg-gray-800"
            }
          `}
        >
          {cat.strCategory}
        </button>
      ))}
    </div>
  );
}
