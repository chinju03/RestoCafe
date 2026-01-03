import React, { useState } from 'react'

function DishCard({ dish, updateCart }) {
    const [count, setCount] = useState(0)

    const increment = () => {
        setCount(prev => prev + 1)
        updateCart(1)
    }

    const decrement = () => {
        if (count > 0) {
            setCount(prev => prev - 1)
            updateCart(-1)
        }
    }
    return (
        <>
            <div className="flex justify-between border-b py-4">

                {/* LEFT SIDE */}
                <div className="flex gap-3 max-w-[70%]">

                    {/* Veg / Non-Veg Indicator */}
                    <div className="pt-1">
                        {dish.dish_Type === 1 ? (
                            <span className="text-green-600">🟢</span>
                        ) : (
                            <span className="text-red-600">🔴</span>
                        )}
                    </div>

                    <div>
                        <h3 className="font-semibold">{dish.dish_name}</h3>

                        <p className="text-sm font-medium">
                            {dish.dish_currency} {dish.dish_price}
                        </p>

                        <p className="text-sm text-gray-500">
                            {dish.dish_description}
                        </p>

                        {/* Customization Text */}
                        {dish.addonCat?.length > 0 && (
                            <p className="text-red-500 text-sm font-medium">
                                Customizations available
                            </p>
                        )}

                        {/* Not Available */}
                        {!dish.dish_Availability && (
                            <p className="text-gray-400 text-sm">
                                Not Available
                            </p>
                        )}
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex flex-col items-end gap-2">

                    {/* Dish Image */}
                    <img
                        src={dish.dish_image}
                        alt={dish.dish_name}
                        className="w-24 h-20 rounded object-cover"
                    />

                    <div className="flex items-center bg-green-600 text-white rounded">
                        <button
                            className="px-3 py-1"
                            onClick={decrement}
                        >
                            -
                        </button>
                        <span className="px-3">{count}</span>
                        <button
                            className="px-3 py-1"
                            onClick={increment}
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DishCard