import React from "react";

export default function ItemCard({ item, data, setData }) {
  const updateQuantity = (delta) => {
    const updated = {
      ...data,
      items: data.items.map((i) =>
        i.id === item.id ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
      ),
    };
    setData(updated);
    localStorage.setItem("inventoryData", JSON.stringify(updated));
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between">
      <div>
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-40 object-cover rounded-md mb-3"
          />
        ) : (
          <div className="w-full h-40 bg-gray-200 flex items-center justify-center rounded-md mb-3 text-gray-500 italic">
            Pas d'image
          </div>
        )}
        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
        <p className="text-sm text-gray-600">{item.description}</p>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <button
            onClick={() => updateQuantity(-1)}
            className="px-3 py-1 bg-red-500 text-white rounded-md"
          >
            -
          </button>
          <span className="font-semibold text-lg">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(1)}
            className="px-3 py-1 bg-green-500 text-white rounded-md"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}