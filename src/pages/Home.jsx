import React, { useEffect, useState } from 'react'
import { fetchMenu } from '../services/api';
import Header from '../components/Header';
import CategoryTab from '../components/CategoryTab';
import DishCard from '../components/DishCard';

function Home() {
    const [menu, setMenu] = useState([]);
    const [activeTab, setActiveTab] = useState(0);
    const [cartCount, setCartCount] = useState(0);
    useEffect(() => {
        const loadMenu = async () => {
            try {
                const response = await fetchMenu();
                console.log(response.data);

                const tableMenu =
                    response.data?.data?.[0]?.table_menu_list || [];

                setMenu(tableMenu);
            } catch (error) {
                console.error("API Error:", error);
            }
        };

        loadMenu();
    }, []);

    const updateCart = (value) => {
        setCartCount(prev => Math.max(prev + value, 0));
    };
    return (
        <>
            <Header cartCount={cartCount} />

            {menu.length > 0 && (
                <>
                    <CategoryTab
                        categories={menu}
                        active={activeTab}
                        setActive={setActiveTab}
                    />

                    <div className="p-4">
                        {menu[activeTab]?.category_dishes?.map(dish => (
                            <DishCard
                                key={dish.dish_id}
                                dish={dish}
                                updateCart={updateCart}
                            />
                        ))}
                    </div>
                </>
            )}
        </>
    )
}

export default Home