import React, { useEffect, useState } from "react";
import CategorySection from "./components/CategorySection";

function App() {
  const [data, setData] = useState({ categories: [], items: [] });

  useEffect(() => {
    fetch("/inventaire-2025-10-07.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
        Inventaire 2025
      </h1>
      {data.categories.map((category) => {
        const categoryItems = data.items.filter(
          (item) => item.category_id === category.id
        );
        return (
          <CategorySection
            key={category.id}
            category={category}
            items={categoryItems}
            setData={setData}
            data={data}
          />
        );
      })}
    </div>
  );
}

export default App;