import React from 'react'

function Header({ cartCount }) {
    return (
        <>
            <div className="flex justify-between items-center p-4 bg-black text-white">
                <h1 className="text-xl font-bold">Resto Cafe</h1>

                <div className="relative">
                    🛒
                    <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                        {cartCount}
                    </span>
                </div>
            </div>
        </>
    )
}

export default Header