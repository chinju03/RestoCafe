import React from 'react'

function CategoryTab({ categories, active, setActive }) {
  return (
    <>
    <div className="flex overflow-x-auto border-b">
      {categories.map((cat, index) => (
        <button
          key={index}
          onClick={() => setActive(index)}
          className={`px-6 py-3 whitespace-nowrap ${
            active === index
              ? "border-b-2 border-red-500 text-red-500"
              : ""
          }`}
        >
          {cat.menu_category}
        </button>
      ))}
    </div>
    </>
  )
}

export default CategoryTab