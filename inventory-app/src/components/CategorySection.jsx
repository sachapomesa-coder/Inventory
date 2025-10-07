import React from "react";
import ItemCard from "./ItemCard";

export default function CategorySection({ category, items, setData, data }) {
  return (
    <section className="mb-10">
      <h2
        className="text-2xl font-semibold mb-4 border-l-4 pl-3"
        style={{ borderColor: category.color }}
      >
        {category.name}
      </h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4">
        {items.length > 0 ? (
          items.map((item) => (
            <ItemCard key={item.id} item={item} data={data} setData={setData} />
          ))
        ) : (
          <p className="text-gray-500">Aucun élément dans cette catégorie.</p>
        )}
      </div>
    </section>
  );
}